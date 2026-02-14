/**
 * AI新闻自动获取服务
 * 使用Hacker News API（免费、无需API Key）抓取AI相关热门文章
 * 降级方案：API不可用时使用本地静态数据
 */

const HN_API_BASE = 'https://hacker-news.firebaseio.com/v0'
const HN_SEARCH_API = 'https://hn.algolia.com/api/v1'

// AI相关关键词
const AI_KEYWORDS = [
    'LLM', 'GPT', 'Claude', 'DeepSeek', 'transformer', 'AI', 'machine learning',
    'deep learning', 'neural network', 'language model', 'chatgpt', 'openai',
    'anthropic', 'llama', 'gemini', 'RAG', 'agent', 'fine-tuning', 'qwen',
    'diffusion', 'multimodal', 'embedding', 'langchain', 'hugging face'
]

/**
 * 从Hacker News Algolia API获取AI相关新闻
 */
export async function fetchLatestAINews(count = 15) {
    try {
        const query = 'AI OR LLM OR GPT OR Claude OR DeepSeek OR "machine learning" OR "deep learning"'
        const response = await fetch(
            `${HN_SEARCH_API}/search_by_date?query=${encodeURIComponent(query)}&tags=story&hitsPerPage=${count * 2}`
        )

        if (!response.ok) throw new Error('HN API request failed')

        const data = await response.json()

        // 过滤和转换新闻数据
        const news = data.hits
            .filter(hit => hit.title && hit.points > 5)
            .slice(0, count)
            .map((hit, index) => ({
                id: `hn-${hit.objectID}`,
                date: new Date(hit.created_at).toLocaleDateString('zh-CN', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                }),
                category: categorizeNews(hit.title),
                title: hit.title,
                summary: hit.story_text
                    ? stripHtml(hit.story_text).slice(0, 150) + '...'
                    : `来自 ${hit.author} | ${hit.num_comments || 0} 评论 | ${hit.points} 赞`,
                source: 'Hacker News',
                url: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
                tags: extractTags(hit.title),
                hot: hit.points > 100
            }))

        return {
            success: true,
            news,
            source: 'live',
            lastUpdated: new Date().toISOString()
        }
    } catch (error) {
        console.warn('自动获取新闻失败，使用本地数据:', error.message)
        return {
            success: false,
            news: [],
            source: 'local',
            error: error.message
        }
    }
}

/**
 * 获取Hacker News热门AI故事
 */
export async function fetchHNTopAIStories(count = 10) {
    try {
        const response = await fetch(`${HN_API_BASE}/topstories.json`)
        if (!response.ok) throw new Error('Failed to fetch top stories')

        const storyIds = await response.json()
        const topIds = storyIds.slice(0, 100)

        // 并发获取故事详情
        const stories = await Promise.all(
            topIds.map(id =>
                fetch(`${HN_API_BASE}/item/${id}.json`).then(r => r.json())
            )
        )

        // 过滤AI相关
        const aiStories = stories
            .filter(story =>
                story && story.title &&
                AI_KEYWORDS.some(kw =>
                    story.title.toLowerCase().includes(kw.toLowerCase())
                )
            )
            .slice(0, count)
            .map(story => ({
                id: `hn-${story.id}`,
                date: new Date(story.time * 1000).toLocaleDateString('zh-CN', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                }),
                category: categorizeNews(story.title),
                title: story.title,
                summary: `${story.score} 赞 | ${story.descendants || 0} 评论`,
                source: 'Hacker News',
                url: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
                tags: extractTags(story.title),
                hot: story.score > 200
            }))

        return aiStories
    } catch {
        return []
    }
}

// 根据标题自动分类
function categorizeNews(title) {
    const lower = title.toLowerCase()
    if (lower.includes('open source') || lower.includes('github') || lower.includes('release'))
        return '开源项目'
    if (lower.includes('paper') || lower.includes('arxiv') || lower.includes('research'))
        return '论文速递'
    if (lower.includes('tool') || lower.includes('library') || lower.includes('framework') || lower.includes('update'))
        return '工具更新'
    return '行业动态'
}

// 从标题提取标签
function extractTags(title) {
    const tags = []
    const keywords = {
        'GPT': 'GPT', 'Claude': 'Claude', 'DeepSeek': 'DeepSeek',
        'LLM': 'LLM', 'Gemini': 'Gemini', 'LLaMA': 'LLaMA',
        'OpenAI': 'OpenAI', 'Anthropic': 'Anthropic', 'Google': 'Google',
        'RAG': 'RAG', 'Agent': 'Agent', 'fine-tun': '微调',
        'transformer': 'Transformer', 'diffusion': 'Diffusion',
        'Qwen': 'Qwen', 'Mistral': 'Mistral', 'open source': '开源'
    }
    for (const [key, tag] of Object.entries(keywords)) {
        if (title.toLowerCase().includes(key.toLowerCase())) {
            tags.push(tag)
        }
    }
    return tags.length > 0 ? tags.slice(0, 3) : ['AI']
}

// 去除HTML标签
function stripHtml(html) {
    return html.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ')
}

// 缓存机制
const CACHE_KEY = 'ai_news_cache'
const CACHE_DURATION = 30 * 60 * 1000 // 30分钟

export function getCachedNews() {
    try {
        const cached = localStorage.getItem(CACHE_KEY)
        if (!cached) return null
        const { data, timestamp } = JSON.parse(cached)
        if (Date.now() - timestamp > CACHE_DURATION) {
            localStorage.removeItem(CACHE_KEY)
            return null
        }
        return data
    } catch {
        return null
    }
}

export function setCachedNews(news) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
            data: news,
            timestamp: Date.now()
        }))
    } catch {
        // localStorage可能不可用
    }
}

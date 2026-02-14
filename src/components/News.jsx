import { useState, useEffect } from 'react'
import { aiNews as localNews, newsCategories, hotTopics } from '../data/news'
import { fetchLatestAINews, getCachedNews, setCachedNews } from '../services/newsService'

function News() {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [allNews, setAllNews] = useState(localNews)
  const [newsSource, setNewsSource] = useState('local')
  const [isLoading, setIsLoading] = useState(true)

  // 自动获取最新新闻
  useEffect(() => {
    async function loadNews() {
      setIsLoading(true)

      // 先检查缓存
      const cached = getCachedNews()
      if (cached && cached.length > 0) {
        setAllNews([...cached, ...localNews])
        setNewsSource('live')
        setIsLoading(false)
        return
      }

      // 从API获取
      const result = await fetchLatestAINews(10)
      if (result.success && result.news.length > 0) {
        setCachedNews(result.news)
        setAllNews([...result.news, ...localNews])
        setNewsSource('live')
      } else {
        setAllNews(localNews)
        setNewsSource('local')
      }
      setIsLoading(false)
    }

    loadNews()
  }, [])

  const filteredNews = selectedCategory === '全部'
    ? allNews
    : allNews.filter(news => news.category === selectedCategory)

  const getCategoryIcon = (category) => {
    const icons = {
      '开源项目': '💻',
      '论文速递': '📄',
      '行业动态': '🌐',
      '工具更新': '🔧'
    }
    return icons[category] || '📰'
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    const result = await fetchLatestAINews(10)
    if (result.success && result.news.length > 0) {
      setCachedNews(result.news)
      setAllNews([...result.news, ...localNews])
      setNewsSource('live')
    }
    setIsLoading(false)
  }

  return (
    <div className="news page-transition">
      <div className="section-header">
        <h2>📰 AI新闻动态</h2>
        <p>实时更新AI领域最新资讯 | 自动获取全球热门AI新闻</p>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <span className={`news-source-badge ${newsSource}`}>
          <span className="pulse-dot"></span>
          {newsSource === 'live' ? '已同步最新新闻' : '使用本地精选新闻'}
        </span>
        <button
          onClick={handleRefresh}
          disabled={isLoading}
          style={{
            marginLeft: '0.75rem',
            padding: '0.25rem 0.65rem',
            border: '1px solid var(--border)',
            background: 'var(--bg-card)',
            color: 'var(--text-secondary)',
            borderRadius: '9999px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '0.75rem',
            fontFamily: 'inherit',
            transition: 'all 0.2s'
          }}
        >
          {isLoading ? '⏳ 刷新中...' : '🔄 刷新新闻'}
        </button>
      </div>

      <div className="news-layout">
        <div className="news-main">
          <div className="category-filter">
            {newsCategories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {getCategoryIcon(category)} {category}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="news-loading">
              <span className="spinner"></span>
              正在获取最新新闻...
            </div>
          ) : (
            <div className="news-list">
              {filteredNews.map((news, index) => (
                <article
                  key={news.id}
                  className={`news-card ${news.hot ? 'hot' : ''}`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="news-meta">
                    <span className="news-date">{news.date}</span>
                    <span className="news-category">
                      {getCategoryIcon(news.category)} {news.category}
                    </span>
                    {news.hot && <span className="hot-badge">🔥 热门</span>}
                    {news.source && (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                        via {news.source}
                      </span>
                    )}
                  </div>
                  <h3 className="news-title">{news.title}</h3>
                  <p className="news-summary">{news.summary}</p>
                  <div className="news-footer">
                    <div className="news-tags">
                      {news.tags.map((tag, index) => (
                        <span key={index} className="tag">#{tag}</span>
                      ))}
                    </div>
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="news-link"
                    >
                      查看详情 →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="news-sidebar">
          <div className="hot-topics">
            <h3>🔥 热门话题</h3>
            <div className="topic-list">
              {hotTopics.map((topic, index) => (
                <div key={index} className="topic-item">
                  <span className="topic-name">{topic.name}</span>
                  <span className="topic-count">{topic.count}篇</span>
                </div>
              ))}
            </div>
          </div>

          <div className="quick-links">
            <h3>🔗 快速入口</h3>
            <div className="quick-link-list">
              <a href="https://arxiv.org/list/cs.AI/recent" target="_blank" rel="noopener noreferrer" className="quick-link">
                📄 arXiv AI论文
              </a>
              <a href="https://huggingface.co/papers" target="_blank" rel="noopener noreferrer" className="quick-link">
                🤗 HF每日论文
              </a>
              <a href="https://github.com/trending" target="_blank" rel="noopener noreferrer" className="quick-link">
                💻 GitHub Trending
              </a>
              <a href="https://news.ycombinator.com" target="_blank" rel="noopener noreferrer" className="quick-link">
                🟠 Hacker News
              </a>
              <a href="https://www.reddit.com/r/MachineLearning/" target="_blank" rel="noopener noreferrer" className="quick-link">
                🤖 r/MachineLearning
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default News

import { useState, useEffect, useRef } from 'react'
import { roadmapData } from '../data/roadmap'
import { aiNews, newsCategories, hotTopics as defaultHotTopics } from '../data/news'
import { videoResources } from '../data/videos'

function Header({ activeTab, setActiveTab }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const searchRef = useRef(null)

  const tabs = [
    { id: 'roadmap', label: '学习路线', icon: '📚' },
    { id: 'news', label: 'AI新闻', icon: '📰' },
    { id: 'daily', label: '每日计划', icon: '📅' },
    { id: 'videos', label: '视频资源', icon: '🎥' }
  ]

  // 全局搜索逻辑
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    const q = searchQuery.toLowerCase()
    const results = []

    // 搜索学习路线
    const stages = Object.values(roadmapData)
    stages.forEach(stage => {
      stage.items.forEach(item => {
        if (item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)) {
          results.push({
            type: '学习路线',
            title: item.title,
            tab: 'roadmap'
          })
        }
      })
    })

    // 搜索新闻
    aiNews.forEach(news => {
      if (news.title.toLowerCase().includes(q) || news.summary.toLowerCase().includes(q)) {
        results.push({
          type: 'AI新闻',
          title: news.title,
          tab: 'news'
        })
      }
    })

    // 搜索视频
    videoResources.forEach(category => {
      category.videos.forEach(video => {
        if (video.title.toLowerCase().includes(q) || video.description.toLowerCase().includes(q)) {
          results.push({
            type: '视频资源',
            title: video.title,
            tab: 'videos'
          })
        }
      })
    })

    setSearchResults(results.slice(0, 8))
    setShowResults(true)
  }, [searchQuery])

  // 点击外部关闭搜索
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleResultClick = (tab) => {
    setActiveTab(tab)
    setShowResults(false)
    setSearchQuery('')
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🤖</span>
          <h1>研一下大模型学习路线</h1>
        </div>

        <nav className="nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="search-box" ref={searchRef} style={{ position: 'relative' }}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="搜索课程、新闻、视频..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => searchQuery.trim() && setShowResults(true)}
          />
          {showResults && searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="search-result-item"
                  onClick={() => handleResultClick(result.tab)}
                >
                  <div className="search-result-type">{result.type}</div>
                  <div className="search-result-title">{result.title}</div>
                </div>
              ))}
            </div>
          )}
          {showResults && searchQuery.trim() && searchResults.length === 0 && (
            <div className="search-results">
              <div className="search-no-results">未找到相关结果</div>
            </div>
          )}
        </div>

        <div className="date-display">
          <span className="date-icon">📆</span>
          {new Date().toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
          })}
        </div>
      </div>
    </header>
  )
}

export default Header

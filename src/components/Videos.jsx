import { useState } from 'react'
import { videoResources } from '../data/videos'

function Videos() {
  const [selectedCategory, setSelectedCategory] = useState(null)

  const getLevelColor = (level) => {
    const colors = {
      '入门': 'level-beginner',
      '进阶': 'level-intermediate',
      '实战': 'level-advanced'
    }
    return colors[level] || ''
  }

  // 默认展开第一个分类
  const toggleCategory = (id) => {
    setSelectedCategory(selectedCategory === id ? null : id)
  }

  return (
    <div className="videos page-transition">
      <div className="section-header">
        <h2>🎥 视频资源库</h2>
        <p>精选B站/YouTube优质学习视频 | 从入门到前沿，持续更新</p>
      </div>

      <div className="video-categories">
        {videoResources.map(category => (
          <div key={category.id} className="video-category">
            <div
              className="category-header"
              onClick={() => toggleCategory(category.id)}
            >
              <h3>{category.category}</h3>
              <span className="category-count">{category.videos.length} 个视频</span>
              <span className="expand-icon" style={{
                transform: selectedCategory === category.id ? 'rotate(90deg)' : 'none',
                transition: 'transform 0.3s ease'
              }}>
                ▶
              </span>
            </div>

            <div className={`category-videos ${selectedCategory === category.id ? 'expanded' : ''}`}>
              {category.videos.map((video, index) => (
                <a
                  key={index}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-item"
                >
                  <div className="video-item-header">
                    <span className="video-platform-badge">{video.platform}</span>
                    <span className={`video-level ${getLevelColor(video.level)}`}>
                      {video.level}
                    </span>
                  </div>
                  <h4 className="video-item-title">{video.title}</h4>
                  <p className="video-item-description">{video.description}</p>
                  <div className="video-item-meta">
                    <span>👨‍🏫 {video.author}</span>
                    <span>⏱️ {video.duration}</span>
                    <span>📅 {video.updateDate}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="video-platforms">
        <h3>🔗 常用学习平台</h3>
        <div className="platform-links">
          <a href="https://www.bilibili.com" target="_blank" rel="noopener noreferrer" className="platform-link">
            <span className="platform-icon">📺</span>
            <span>哔哩哔哩</span>
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="platform-link">
            <span className="platform-icon">▶️</span>
            <span>YouTube</span>
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="platform-link">
            <span className="platform-icon">💻</span>
            <span>GitHub</span>
          </a>
          <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer" className="platform-link">
            <span className="platform-icon">🤗</span>
            <span>Hugging Face</span>
          </a>
          <a href="https://www.kaggle.com" target="_blank" rel="noopener noreferrer" className="platform-link">
            <span className="platform-icon">🏆</span>
            <span>Kaggle</span>
          </a>
          <a href="https://arxiv.org" target="_blank" rel="noopener noreferrer" className="platform-link">
            <span className="platform-icon">📄</span>
            <span>arXiv</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Videos

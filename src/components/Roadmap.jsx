import { useState, useEffect } from 'react'
import { roadmapData } from '../data/roadmap'

// 获取所有ID的初始状态
const getInitialStatus = () => {
  try {
    const saved = localStorage.getItem('roadmap_status')
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

function Roadmap() {
  const stages = [
    roadmapData.foundation,
    roadmapData.advanced,
    roadmapData.practical,
    roadmapData.advanced_practice,
    roadmapData.research
  ]

  // 折叠状态：默认第一个展开
  const [expandedStages, setExpandedStages] = useState(new Set([0]))
  // 学习项状态持久化
  const [itemStatus, setItemStatus] = useState(getInitialStatus)

  useEffect(() => {
    localStorage.setItem('roadmap_status', JSON.stringify(itemStatus))
  }, [itemStatus])

  const toggleStage = (index) => {
    setExpandedStages(prev => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  const toggleItemStatus = (itemId) => {
    setItemStatus(prev => {
      const current = prev[itemId] || 'pending'
      let nextStatus = 'pending'
      if (current === 'pending') nextStatus = 'in_progress'
      else if (current === 'in_progress') nextStatus = 'completed'
      else nextStatus = 'pending'

      return { ...prev, [itemId]: nextStatus }
    })
  }

  const getStageClass = (title) => {
    if (title.includes("第一阶段")) return 'stage-foundation'
    if (title.includes("第二阶段")) return 'stage-advanced'
    if (title.includes("第三阶段")) return 'stage-practical'
    if (title.includes("第四阶段")) return 'stage-advanced-practice'
    if (title.includes("第五阶段")) return 'stage-research'
    return ''
  }

  // 统计数据
  const allItems = stages.flatMap(s => s.items)
  const totalItems = allItems.length

  // 使用持久化的状态进行计算
  const getStatus = (id, defaultStatus) => itemStatus[id] || defaultStatus

  const completedItemsCount = allItems.filter(i => getStatus(i.id, i.status) === 'completed').length
  const inProgressItemsCount = allItems.filter(i => getStatus(i.id, i.status) === 'in_progress').length
  const progressPercent = totalItems > 0 ? Math.round((completedItemsCount / totalItems) * 100) : 0

  return (
    <div className="roadmap page-transition">
      <div className="section-header">
        <h2>📚 大模型学习路线</h2>
        <p>从零基础到大模型工程师/科研人员的完整学习路径 | 共32周系统化学习计划</p>
      </div>

      {/* 进度仪表盘 */}
      <div className="roadmap-progress-dashboard">
        <div className="progress-stat-card">
          <div className="progress-stat-value">{totalItems}</div>
          <div className="progress-stat-label">总学习项</div>
        </div>
        <div className="progress-stat-card">
          <div className="progress-stat-value">{completedItemsCount}</div>
          <div className="progress-stat-label">已完成</div>
        </div>
        <div className="progress-stat-card">
          <div className="progress-stat-value">{inProgressItemsCount}</div>
          <div className="progress-stat-label">进行中</div>
        </div>
        <div className="progress-stat-card">
          <div className="progress-stat-value">{stages.length}</div>
          <div className="progress-stat-label">学习阶段</div>
        </div>
      </div>

      {/* 总体进度条 */}
      <div className="roadmap-overall-progress">
        <h4>📊 总体学习进度</h4>
        <div className="overall-progress-bar">
          <div className="overall-progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <div className="overall-progress-text">
          <span>{completedItemsCount}/{totalItems} 学习项已完成</span>
          <span>{progressPercent}%</span>
        </div>
      </div>

      <div className="roadmap-timeline">
        {stages.map((stage, index) => {
          const isExpanded = expandedStages.has(index)
          return (
            <div
              key={index}
              className={`stage ${getStageClass(stage.title)} ${!isExpanded ? 'stage-collapsed' : ''}`}
            >
              <div className="stage-header" onClick={() => toggleStage(index)}>
                <div className="stage-number" style={{ background: stage.color || '#6366f1' }}>
                  {index + 1}
                </div>
                <div className="stage-info">
                  <h3>{stage.title}</h3>
                  <span className="stage-duration">
                    {stage.duration} · {stage.items.length} 个学习项
                  </span>
                </div>
                <span className={`stage-toggle ${isExpanded ? 'expanded' : ''}`}>
                  ▼
                </span>
              </div>

              <p className="stage-description">{stage.description}</p>

              <div className="stage-items">
                {stage.items.map(item => {
                  const status = getStatus(item.id, item.status)
                  return (
                    <div key={item.id} className="roadmap-item">
                      <div className="item-header">
                        <h4>{item.title}</h4>
                        <span
                          className={`status-badge status-${status}`}
                          onClick={() => toggleItemStatus(item.id)}
                          style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                          title="点击切换状态"
                        >
                          {status === 'completed' ? '✓ 已完成' :
                            status === 'in_progress' ? '⏳ 进行中' : '○ 待学习'}
                        </span>
                      </div>
                      <p className="item-description">{item.description}</p>

                      <div className="video-recommendations">
                        <h5>📺 推荐视频</h5>
                        <div className="video-list">
                          {item.videos.map((video, vIndex) => (
                            <a
                              key={vIndex}
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="video-card ripple-btn"
                            >
                              <div className="video-platform">{video.platform}</div>
                              <div className="video-title">{video.title}</div>
                              <div className="video-author">by {video.author}</div>
                            </a>
                          ))}
                        </div>
                      </div>

                      {item.resources && (
                        <div className="resource-links">
                          <h5>📖 学习资源</h5>
                          <div className="resource-list">
                            {item.resources.map((resource, rIndex) => (
                              <a
                                key={rIndex}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resource-link ripple-btn"
                              >
                                🔗 {resource.title}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Roadmap

import { useState, useEffect } from 'react'
import { dailyTasks as defaultTasks, studyTips } from '../data/roadmap'

// localStorage 持久化 hooks
function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // localStorage 不可用
    }
  }, [key, state])

  return [state, setState]
}

function Daily() {
  const [tasks, setTasks] = usePersistedState('daily_tasks', defaultTasks)
  const [studyHours, setStudyHours] = usePersistedState('study_hours', 0)
  const [streak, setStreak] = usePersistedState('study_streak', 1)
  const [activeWeek, setActiveWeek] = usePersistedState('active_week', 1)

  const weekNames = ['第1周', '第2周', '第3周', '第4周']
  const phaseNames = ['编程基础', '机器学习', '大模型核心', '大模型工程', '前沿科研']

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const resetTasks = () => {
    setTasks(defaultTasks.map(t => ({ ...t, completed: false })))
  }

  const completedCount = tasks.filter(t => t.completed).length
  const progress = (completedCount / tasks.length) * 100

  const today = new Date()
  const weekDays = ['日', '一', '二', '三', '四', '五', '六']
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today)
    date.setDate(today.getDate() - today.getDay() + i)
    return date
  })

  const weeklyGoals = [
    { week: 1, goals: ['Python基础语法 & 数据结构', '环境配置 (VS Code / Conda)', 'Jupyter Notebook 使用'] },
    { week: 2, goals: ['NumPy/Pandas 数据处理', 'Matplotlib 可视化', '线性代数复习'] },
    { week: 3, goals: ['机器学习入门 - 吴恩达', '监督学习算法', 'Scikit-learn 基础'] },
    { week: 4, goals: ['神经网络原理', 'PyTorch 入门', '反向传播手推'] },
    { week: 5, goals: ['Transformer 架构精读', '注意力机制实现', '论文精读1篇'] },
    { week: 6, goals: ['GPT/BERT 原理', 'Hugging Face 使用', 'Tokenizer 实践'] },
    { week: 7, goals: ['Prompt Engineering', 'LangChain 入门', '第一个 Agent'] },
    { week: 8, goals: ['RAG 实战项目', '向量数据库', '知识库问答系统'] }
  ]

  const currentGoals = weeklyGoals.slice((activeWeek - 1) * 2, activeWeek * 2)

  return (
    <div className="daily page-transition">
      <div className="section-header">
        <h2>📅 学习计划</h2>
        <p>系统化学习路径，共32周 | 当前：第{activeWeek}周 · {phaseNames[Math.floor((activeWeek - 1) / 6)] || phaseNames[4]}</p>
      </div>

      <div className="daily-overview">
        <div className="overview-card">
          <div className="overview-icon">📊</div>
          <div className="overview-content">
            <h3>今日进度</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p>{completedCount}/{tasks.length} 任务完成</p>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">⏱️</div>
          <div className="overview-content">
            <h3>今日学习</h3>
            <div className="hours-input">
              <input
                type="number"
                value={studyHours}
                onChange={(e) => setStudyHours(Number(e.target.value))}
                min="0"
                max="24"
              />
              <span>小时</span>
            </div>
            <p>建议2-3小时/天</p>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">🔥</div>
          <div className="overview-content">
            <h3>连续学习</h3>
            <div className="streak-count">{streak}</div>
            <p>天</p>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">📈</div>
          <div className="overview-content">
            <h3>当前阶段</h3>
            <div className="current-phase">{phaseNames[Math.floor((activeWeek - 1) / 6)] || phaseNames[4]}</div>
            <p>共5个阶段</p>
          </div>
        </div>
      </div>

      <div className="week-selector">
        <h3>📆 周数选择</h3>
        <div className="week-buttons">
          {weekNames.map((name, index) => (
            <button
              key={index}
              className={`week-btn ${activeWeek === index + 1 ? 'active' : ''}`}
              onClick={() => setActiveWeek(index + 1)}
            >
              {name}
            </button>
          ))}
          <button className="week-btn" onClick={() => setActiveWeek(Math.max(1, activeWeek - 1))}>←</button>
          <button className="week-btn" onClick={() => setActiveWeek(Math.min(32, activeWeek + 1))}>→</button>
        </div>
      </div>

      <div className="weekly-goals">
        <h3>🎯 本周目标</h3>
        <div className="goals-grid">
          {currentGoals.map((goal, index) => (
            <div key={index} className="goal-card">
              <div className="goal-week">第{activeWeek * 2 - 1 + index}周</div>
              <ul className="goal-list">
                {goal.goals.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="week-calendar">
        <h3>📅 学习日历</h3>
        <div className="calendar-grid">
          {weekDates.map((date, index) => {
            const isCompleted = date < today && date.toDateString() !== today.toDateString()
            return (
              <div
                key={index}
                className={`calendar-day ${date.toDateString() === today.toDateString() ? 'today' : ''} ${isCompleted ? 'completed' : ''}`}
              >
                <div className="day-name">周{weekDays[index]}</div>
                <div className="day-number">{date.getDate()}</div>
                <div className="day-status">
                  {isCompleted ? '✓' : date.toDateString() === today.toDateString() ? '今天' : ''}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="task-list">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>✅ 今日任务</h3>
          <button
            onClick={resetTasks}
            style={{
              padding: '0.25rem 0.65rem',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              color: 'var(--text-muted)',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontSize: '0.72rem',
              fontFamily: 'inherit'
            }}
          >
            🔄 重置任务
          </button>
        </div>
        {tasks.map(task => (
          <div
            key={task.id}
            className={`task-item ${task.completed ? 'completed' : ''}`}
            onClick={() => toggleTask(task.id)}
          >
            <div className="task-checkbox">
              {task.completed ? '✓' : '○'}
            </div>
            <span className="task-text">{task.task}</span>
          </div>
        ))}
      </div>

      <div className="learning-resources">
        <h3>📚 今日学习资源</h3>
        <div className="resource-cards">
          <a href="https://www.bilibili.com/video/BV1MckEY5EYM" target="_blank" rel="noopener noreferrer" className="resource-card">
            <span className="resource-icon">🎓</span>
            <span className="resource-title">吴恩达ML</span>
            <span className="resource-desc">经典入门</span>
          </a>
          <a href="https://zh.d2l.ai/" target="_blank" rel="noopener noreferrer" className="resource-card">
            <span className="resource-icon">📖</span>
            <span className="resource-title">d2l.ai</span>
            <span className="resource-desc">动手学DL</span>
          </a>
          <a href="https://huggingface.co/models" target="_blank" rel="noopener noreferrer" className="resource-card">
            <span className="resource-icon">🤗</span>
            <span className="resource-title">HuggingFace</span>
            <span className="resource-desc">模型库</span>
          </a>
          <a href="https://arxiv.org/list/cs.AI/recent" target="_blank" rel="noopener noreferrer" className="resource-card">
            <span className="resource-icon">📄</span>
            <span className="resource-title">arXiv</span>
            <span className="resource-desc">最新论文</span>
          </a>
          <a href="https://www.kaggle.com/" target="_blank" rel="noopener noreferrer" className="resource-card">
            <span className="resource-icon">🏆</span>
            <span className="resource-title">Kaggle</span>
            <span className="resource-desc">竞赛实战</span>
          </a>
        </div>
      </div>

      <div className="daily-tips">
        <h3>💡 学习建议</h3>
        <ul>
          {studyTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Daily

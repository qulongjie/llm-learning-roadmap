import { useState } from 'react'
import Header from './components/Header'
import Roadmap from './components/Roadmap'
import News from './components/News'
import Daily from './components/Daily'
import Videos from './components/Videos'

function App() {
  const [activeTab, setActiveTab] = useState('roadmap')

  const renderContent = () => {
    switch (activeTab) {
      case 'roadmap':
        return <Roadmap key="roadmap" />
      case 'news':
        return <News key="news" />
      case 'daily':
        return <Daily key="daily" />
      case 'videos':
        return <Videos key="videos" />
      default:
        return <Roadmap key="roadmap" />
    }
  }

  return (
    <div className="app">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
      <footer className="footer">
        <p>🚀 研一下大模型学习路线 | 从零到大模型工程师 | 持续更新中 | 2026</p>
      </footer>
    </div>
  )
}

export default App

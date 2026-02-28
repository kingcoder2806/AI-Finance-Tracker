import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import Home from './pages/Home'

const TABS = ['Dashboard', 'Chat']

export default function App() {
  const [showHome, setShowHome] = useState(true)
  const [activeTab, setActiveTab] = useState('Dashboard')

  if (showHome) {
    return <Home onEnter={() => setShowHome(false)} />
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-white page-enter">
      <header className="border-b border-neutral-800 bg-neutral-900 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <span className="font-bold text-violet-400 text-lg">Finance AI</span>
          <nav className="flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-violet-600 text-white'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'Dashboard' ? <Dashboard /> : <Chat />}
      </main>
    </div>
  )
}

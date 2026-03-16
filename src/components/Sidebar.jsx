import { motion, AnimatePresence } from 'framer-motion'
import './Sidebar.css'
import { Code, History, Terminal, Info, Trash2 } from 'lucide-react'

// eslint-disable-next-line react/prop-types
export default function Sidebar({ history = [], clearHistory, settings = {}, setSettings }) {
  return (
    <aside className="sidebar-container glass">
      <div className="sidebar-header">
        <div className="logo-spark">
          <Code size={24} className="text-cyan-500" />
        </div>
        <h2 className="gradient-text font-bold text-lg">CodeForge</h2>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-list">
          <li className="nav-item active">
            <Terminal size={18} />
            <span>Workspace</span>
          </li>
          <li className="nav-item">
            <Info size={18} />
            <span>How it works</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar-divider"></div>

      <div className="sidebar-history">
        <div className="history-header">
          <div className="flex items-center gap-2">
            <History size={16} className="text-muted" />
            <span className="text-xs uppercase font-semibold text-muted tracking-wider">Recent Forge</span>
          </div>
          {history.length > 0 && (
            <button onClick={clearHistory} className="clear-history-btn">
              <Trash2 size={14} />
            </button>
          )}
        </div>

        <ul className="history-list">
          <AnimatePresence>
            {history.map((item) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="history-item"
              >
                <span className="history-query truncate">{item.query}</span>
                <span className="history-time">{item.timestamp}</span>
              </motion.li>
            ))}
          </AnimatePresence>
          {history.length === 0 && (
            <div className="empty-history text-center text-xs text-muted py-8">
              No recent generations
            </div>
          )}
        </ul>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-settings">
        <div className="settings-header">
          <Terminal size={14} className="text-muted" />
          <span className="text-xs uppercase font-semibold text-muted tracking-wider">API Settings</span>
        </div>
        
        <div className="settings-form">
          <div className="form-group">
            <label className="text-xs text-muted">Provider</label>
            <select 
              value={settings.provider || 'openai'} 
              onChange={(e) => {
                const p = e.target.value;
                setSettings({ 
                  provider: p, 
                  model: p === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o' 
                });
              }}
              className="settings-select"
            >
              <option value="openai">OpenAI</option>
              <option value="groq">Groq</option>
            </select>
          </div>

          <div className="form-group">
            <label className="text-xs text-muted">Model</label>
            <select 
              value={settings.model} 
              onChange={(e) => setSettings({ model: e.target.value })}
              className="settings-select"
            >
              {settings.provider === 'openai' ? (
                <>
                  <option value="gpt-4o">GPT-4o</option>
                  <option value="gpt-3.5-turbo">GPT-3.5</option>
                </>
              ) : (
                <>
                  <option value="llama-3.3-70b-versatile">Llama 3.3 70B</option>
                  <option value="llama-3.1-8b-instant">Llama 3.1 8B</option>
                </>
              )}
            </select>
          </div>

          <div className="form-group">
            <label className="text-xs text-muted">API Key</label>
            <input 
              type="password" 
              placeholder="Enter Key..." 
              value={settings.apiKey || ''} 
              onChange={(e) => setSettings({ apiKey: e.target.value })}
              className="settings-input"
            />
          </div>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">SD</div>
          <div className="user-info">
            <span className="user-name">Developer</span>
            <span className="user-role">Senior Tier</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

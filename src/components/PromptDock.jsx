import { useState } from 'react'
import './PromptDock.css'
import { motion } from 'framer-motion'
import { Sparkles, Send } from 'lucide-react'

// eslint-disable-next-line react/prop-types
export default function PromptDock({ onGenerate, isLoading }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim() && !isLoading) {
      onGenerate(query)
      setQuery('')
    }
  }

  return (
    <motion.div 
      className="prompt-dock-container glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="prompt-form">
        <div className="prompt-input-wrapper">
          <Sparkles size={18} className="sparkle-icon" />
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe the component or logic you need... (e.g., 'React Auth Form with Validation')"
            className="prompt-input"
            rows={1}
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                handleSubmit(e)
              }
            }}
          />
        </div>
        <button 
          type="submit" 
          className={`generate-btn ${isLoading ? 'loading' : ''}`}
          disabled={!query.trim() || isLoading}
        >
          {isLoading ? (
            <span className="spinner"></span>
          ) : (
            <Send size={16} />
          )}
          <span>{isLoading ? 'Forging...' : 'Forge Code'}</span>
        </button>
      </form>
    </motion.div>
  )
}

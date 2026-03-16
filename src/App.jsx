import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Workspace from './components/Workspace'
import PromptDock from './components/PromptDock'
import { generateCode } from './services/apiService'
import './App.css'

function App() {
  const [currentResult, setCurrentResult] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [history, setHistory] = useState([])
  
  // API settings
  const [apiKey, setApiKey] = useState('')
  const [provider, setProvider] = useState('openai')
  const [model, setModel] = useState('gpt-4o')

  // Auto-fill API keys from .env if available
  useEffect(() => {
    const envKey = provider === 'groq' 
      ? import.meta.env.VITE_GROQ_API_KEY 
      : import.meta.env.VITE_OPENAI_API_KEY;
    if (envKey) {
      setApiKey(envKey)
    } else {
       setApiKey('') 
    }
  }, [provider])

  const handleGenerate = async (queryText) => {
    setIsGenerating(true)
    setCurrentResult(null)
    
    try {
      const response = await generateCode({ 
        query: queryText, 
        apiKey, 
        provider, 
        model 
      })
      setCurrentResult(response)
      setHistory([
        { id: Date.now(), query: queryText, timestamp: new Date().toLocaleTimeString() },
        ...history
      ])
    } catch (error) {
      alert(`Generation Failed: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="app-container">
      <Sidebar 
        history={history} 
        clearHistory={() => setHistory([])} 
        settings={{ apiKey, provider, model }}
        setSettings={({ apiKey, provider, model }) => {
          if (apiKey !== undefined) setApiKey(apiKey)
          if (provider !== undefined) setProvider(provider)
          if (model !== undefined) setModel(model)
        }}
      />
      
      <main className="main-content">
        <Workspace 
          result={currentResult} 
          isLoading={isGenerating} 
        />
        
        <PromptDock 
          onGenerate={handleGenerate} 
          isLoading={isGenerating} 
        />
      </main>
    </div>
  )
}

export default App

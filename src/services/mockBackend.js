export async function mockGenerateCode(query) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2500))

  const lowerQuery = query.toLowerCase()

  if (lowerQuery.includes('auth') || lowerQuery.includes('login')) {
    return {
      files: {
        'AuthForm.jsx': `import { useState } from 'react'
import { motion } from 'framer-motion'

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true)
  
  return (
    <div className="auth-container">
      <motion.div 
        layout
        className="auth-card"
      >
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <form>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button type="submit">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <button 
          className="toggle-btn"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? 'Need an account?' : 'Have an account?'}
        </button>
      </motion.div>
    </div>
  )
}`,
        'AuthForm.css': `.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.auth-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}`
      },
      explanation: "This component provides a togglable Auth Card using state layout controls for smooth transitions on mount resizing states cycles frame togglers.",
      revisions: "Consider integrating with Firebase or Supabase auth callbacks hooks. Implement debounce limits triggers throttle limits."
    }
  }

  // Fallback generic Multi-file structure
  return {
    files: {
      'Component.jsx': `export default function Component() {
  return (
    <div className="premium-box">
      <h1>Generated Output</h1>
      <p>Custom component logic placeholder</p>
    </div>
  )
}`,
      'Component.css': `.premium-box {
  padding: 2rem;
  background: var(--bg-panel);
  border-radius: 12px;
}`
    },
    explanation: "Generic template node output loaded successfully trigger cycle.",
    revisions: "Customize fields to match layout hooks triggers."
  }
}

import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 32, fontFamily: 'sans-serif', color: '#102B50' }}>
          <h1>Something went wrong</h1>
          <pre style={{ whiteSpace: 'pre-wrap', color: '#991b1b' }}>
            {String(this.state.error?.stack || this.state.error)}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

window.addEventListener('error', (event) => {
  const root = document.getElementById('root')
  if (root && !root.innerHTML) {
    root.innerHTML = `<pre style="padding:24px;color:#991b1b">${event.message}\n${event.filename}:${event.lineno}</pre>`
  }
})

window.addEventListener('unhandledrejection', (event) => {
  const root = document.getElementById('root')
  if (root && !root.innerHTML) {
    root.innerHTML = `<pre style="padding:24px;color:#991b1b">Unhandled Rejection: ${event.reason}</pre>`
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>
)

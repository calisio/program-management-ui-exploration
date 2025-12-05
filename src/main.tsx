import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Initialize Mock Service Worker for development
async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') {
    return
  }

  const { worker } = await import('./mocks/browser')

  // Start the mock service worker
  return worker.start({
    onUnhandledRequest: 'warn',
  })
}

// Set up data-theme for DaisyUI
document.documentElement.setAttribute('data-theme', 'unlocked')

enableMocking().then(() => {
  const rootElement = document.getElementById('root')
  if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  } else {
    throw new Error('Root element not found')
  }
})
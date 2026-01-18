import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CryptoProvider } from './context/CryptoContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <ThemeProvider>
      <CryptoProvider>
        <App />
      </CryptoProvider>
    </ThemeProvider>
  // </StrictMode>,
)

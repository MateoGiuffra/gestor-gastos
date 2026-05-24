import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.tsx'
import '@/styles/index.css'
import './i18n/config'
import { AuthProvider } from '@/context/AuthContext'
import { AccountProvider } from '@/context/AccountContext'
import { Toaster } from 'sonner'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <AccountProvider>
        <Toaster 
          theme="dark" 
          position="top-right" 
          richColors 
          closeButton
          toastOptions={{
            style: {
              background: '#0a0f0a',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              color: '#ecfdf5',
            }
          }}
        />
        <App />
      </AccountProvider>
    </AuthProvider>
  </React.StrictMode>,
)

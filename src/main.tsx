import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import App from '@/App'
import { AuthProvider } from '@/lib/auth'
import { SiteProvider } from '@/lib/site'
import '@/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <SiteProvider>
          <App />
          <Toaster position="top-center" closeButton />
        </SiteProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

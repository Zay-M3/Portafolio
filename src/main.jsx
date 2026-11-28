import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from '@router/index'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import './index.css'

createRoot(document.getElementById('root')).render(
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>
)

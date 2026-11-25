import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './context/AuthContext.jsx'
import { UserProvider } from './context/userProvider.jsx'
import { OrderProvider } from './context/OrderProvider.jsx'

createRoot(document.getElementById('root')).render(

  <BrowserRouter >


    <AuthProvider>

      <StrictMode>

        <OrderProvider>

          <App />

        </OrderProvider>

      </StrictMode>


    </AuthProvider>

  </BrowserRouter>
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ThemeContext from './context/ThemeContext.jsx'
import CartContext from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartContext>
      <ThemeContext>
        <App />
      </ThemeContext>
      </CartContext>
    </BrowserRouter>    
  </StrictMode>,
)

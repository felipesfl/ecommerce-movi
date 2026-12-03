import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home.jsx'
import PaginaProduto from './PaginaProduto.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PaginaProduto />
  </StrictMode>,
)

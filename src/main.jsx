import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import GetRequestComponent from './componentes/GetRequestComponent'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GetRequestComponent url="https://sensores.cmasccp.cl" interval={10000} />
    <GetRequestComponent url="https://servidor.cmasccp.cl" interval={10000} />
    <GetRequestComponent url="https://google.com/" interval={60000} />
    <GetRequestComponent url="https://www.transunion.com" interval={60000} />
  </StrictMode>,
)

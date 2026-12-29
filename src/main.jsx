import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Chat from './pages/Chat.jsx'
import Rag from './pages/Rag.jsx'
import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import EndedBanner from './components/EndedBanner.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="aiagent" element={<><Chat /><EndedBanner /></>} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="rag" element={<Rag />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

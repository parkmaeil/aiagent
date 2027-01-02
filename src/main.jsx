import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Rag from './pages/Rag.jsx'
import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Card from './pages/Card.jsx'
import NoticeBar from './components/NoticeBar.jsx'
import { NoticeList, NoticeDetail, NotFound } from './pages/Notice.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
      <NoticeBar />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="aiagent" element={<Navigate to="/" replace />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="rag" element={<Rag />} />
        <Route path="card" element={<Card />} />
        <Route path="notice" element={<NoticeList />} />
        <Route path="notice/:slug" element={<NoticeDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

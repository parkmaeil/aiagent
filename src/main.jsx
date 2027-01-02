import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Rag from './pages/Rag.jsx'
import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Card from './pages/Card.jsx'
import NoticeBar from './components/NoticeBar.jsx'
import { NoticeList, NoticeDetail, NotFound } from './pages/Notice.jsx'

// 다른 페이지로 넘어가면 맨 위에서 시작합니다 (#위치가 있으면 그 페이지가 직접 내려갑니다)
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname])
  return null
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
      <ScrollToTop />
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

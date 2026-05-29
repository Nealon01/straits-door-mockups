import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Landing from './landing/Landing.jsx'
import HeritageApp from './concepts/heritage/HeritageApp.jsx'
import ShowroomApp from './concepts/showroom/ShowroomApp.jsx'
import IndustrialApp from './concepts/industrial/IndustrialApp.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/heritage/*" element={<HeritageApp />} />
        <Route path="/showroom/*" element={<ShowroomApp />} />
        <Route path="/industrial/*" element={<IndustrialApp />} />
      </Routes>
    </>
  )
}

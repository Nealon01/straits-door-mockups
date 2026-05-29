import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Interior from './pages/Interior.jsx'
import Exterior from './pages/Exterior.jsx'
import Hardware from './pages/Hardware.jsx'
import Commercial from './pages/Commercial.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import './industrial.css'

export default function IndustrialApp() {
  return (
    <Layout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="interior" element={<Interior />} />
        <Route path="exterior" element={<Exterior />} />
        <Route path="hardware" element={<Hardware />} />
        <Route path="commercial" element={<Commercial />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}

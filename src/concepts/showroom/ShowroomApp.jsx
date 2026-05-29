import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Interior from './pages/Interior.jsx'
import Exterior from './pages/Exterior.jsx'
import Hardware from './pages/Hardware.jsx'
import Shop from './pages/Shop.jsx'
import Configurator from './pages/Configurator.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import './showroom.css'

export default function ShowroomApp() {
  const [cart, setCart] = useState([])
  return (
    <Layout cart={cart}>
      <Routes>
        <Route index element={<Home />} />
        <Route path="interior" element={<Interior />} />
        <Route path="exterior" element={<Exterior />} />
        <Route path="hardware" element={<Hardware />} />
        <Route path="shop" element={<Shop cart={cart} setCart={setCart} />} />
        <Route path="configurator" element={<Configurator />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}

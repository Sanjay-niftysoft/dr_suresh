import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from '../component/Home.jsx'
import AboutDoctor from '../component/AboutDoctor.jsx'
import Contact from '../component/Contact.jsx'
import ServiceDetails from '../pages/ServiceDetails.jsx'
import Specialisations from '../pages/Specialisations.jsx'
import Gallery from '../pages/Gallery.jsx'
import UnderConstruction from '../component/UnderConstruction.jsx'
import WhatsAppButton from '../Core/WhatsAppButton.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

function AppRoutes() {
  return (
    <BrowserRouter basename="/demo/drsuresh">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-doctor" element={<AboutDoctor />} />
        <Route path="/appointment" element={<Contact />} />
        <Route path="/services" element={<Navigate to="/services/targeted-therapy" replace />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/specialisations" element={<Specialisations />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <WhatsAppButton />
    </BrowserRouter>
  )
}

export default AppRoutes

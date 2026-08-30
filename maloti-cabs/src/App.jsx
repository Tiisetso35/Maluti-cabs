import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import Booking from './pages/Booking.jsx'

const PAGE_TITLES = {
  '/': 'Maloti Cabs — Rides through the Mountain Kingdom',
  '/contact': 'Contact Us — Maloti Cabs',
  '/book': 'Book a Ride — Maloti Cabs',
}

function App() {
  const location = useLocation()

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] || 'Maloti Cabs'
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/book" element={<Booking />} />
    </Routes>
  )
}

export default App
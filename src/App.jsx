import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Navbar from './components/Navbar'
import RentCar from './pages/RentCar'
import DomesticTour from './pages/DomesticTour'
import InternationalTour from './pages/InternationalTour'
import DayTour from './pages/DayTour'
import ContactUs from './pages/ContactUs'
import Footer from './components/Footer'

const App = () => {
  const [theme, setTheme] = useState('dark')
  const [showScroll, setShowScroll] = useState(false)

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('gtm-theme')
    if (storedTheme === 'light' || storedTheme === 'dark') {
      setTheme(storedTheme)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('gtm-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      <Navbar theme={theme} toggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))} />
      <main className='pt-24'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about-us' element={<AboutUs />} />
          <Route path='/rent-car' element={<RentCar />} />
          <Route path='/domestic-tour' element={<DomesticTour />} />
          <Route path='/international-tour' element={<InternationalTour />} />
          <Route path='/day-tour' element={<DayTour />} />
          <Route path='/contact-us' element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
      {showScroll && (
        <button
          type='button'
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className='fixed bottom-8 right-8 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl shadow-black/40 transition hover:bg-cyan-500 hover:text-slate-900 md:bottom-10 md:right-10'
          aria-label='Scroll to top'
        >
          ↑
        </button>
      )}
    </div>
  )
}

export default App

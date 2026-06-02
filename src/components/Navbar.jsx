import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/rent-car', label: 'Rent a Car' },
  { to: '/domestic-tour', label: 'Domestic Tour' },
  { to: '/international-tour', label: 'International Tour' },
  { to: '/day-tour', label: 'Day Tour' },
  { to: '/contact-us', label: 'Contact' },
]

const Navbar = ({ theme, toggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const themeIcon = theme === 'light' ? '🌙' : '☀️'
  const themeLabel = theme === 'light' ? 'Dark' : 'Light'

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-slate-800/60 bg-slate-950/95 backdrop-blur-lg'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-5 py-4'>
        <Link to='/' className='flex items-center gap-3'>
          <img src='/images/logo.png' alt='GlobalTripMasters' className='h-10 w-10 rounded-lg object-cover shadow-sm' />
          <div>
            <p className='text-sm uppercase tracking-[0.2em] text-slate-400'>GlobalTripMasters</p>
            <span className='text-lg font-semibold text-slate-100'>Travel made easy</span>
          </div>
        </Link>

        <nav className='hidden items-center gap-4 md:flex'>
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className='text-sm font-medium text-slate-200 transition hover:text-cyan-300'
            >
              {item.label}
            </Link>
          ))}
          <button
            type='button'
            onClick={toggleTheme}
            className='inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300'
          >
            <span>{themeIcon}</span>
            <span>{themeLabel}</span>
          </button>
        </nav>

        <button
          type='button'
          onClick={() => setMobileOpen((open) => !open)}
          className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 md:hidden'
          aria-label='Toggle navigation'
          aria-expanded={mobileOpen}
        >
          <span className='text-2xl'>{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden border-t border-slate-800/60 bg-slate-950/95 transition-all duration-300 ${
          mobileOpen ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className='mx-auto flex max-w-7xl flex-col gap-3 px-5'>
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className='rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-900 hover:text-cyan-300'
            >
              {item.label}
            </Link>
          ))}
          <button
            type='button'
            onClick={() => {
              toggleTheme()
              setMobileOpen(false)
            }}
            className='mt-3 inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300'
          >
            <span>{themeIcon}</span>
            <span>{themeLabel} mode</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar

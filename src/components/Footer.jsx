import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='border-t border-slate-800/80 bg-slate-950/95 text-slate-300'>
      <div className='mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 md:flex-row md:items-start md:justify-between'>
        <div className='max-w-xl space-y-4'>
          <div className='flex items-center gap-3'>
            <img src='/images/logo.png' alt='Logo' className='h-12 w-12 rounded-lg object-cover' />
            <div>
              <p className='text-sm uppercase tracking-[0.2em] text-cyan-300'>GlobalTripMasters</p>
              <p className='text-lg font-semibold text-slate-100'>Travel made easy</p>
            </div>
          </div>
          <p className='text-slate-400'>
            Plan your next trip with confidence. Book flights, trains, cabs and hotels in one place, with clear pricing and friendly support.
          </p>
          <div>
            <p className='text-sm font-semibold text-slate-100'>Address</p>
            <p className='text-sm text-slate-400'>123 Travel Avenue, Mumbai, India</p>
          </div>
          <div>
            <p className='text-sm font-semibold text-slate-100'>Contact</p>
            <p className='text-sm text-slate-400'>+91 1800 123 456</p>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-8 sm:grid-cols-3'>
          <div className='space-y-3'>
            <h4 className='text-sm font-semibold text-slate-100'>Company</h4>
            <Link to='/' className='block text-sm text-slate-400 transition hover:text-cyan-300'>Home</Link>
            <Link to='/about-us' className='block text-sm text-slate-400 transition hover:text-cyan-300'>About Us</Link>
            <Link to='/contact-us' className='block text-sm text-slate-400 transition hover:text-cyan-300'>Contact</Link>
          </div>
          <div className='space-y-3'>
            <h4 className='text-sm font-semibold text-slate-100'>Explore</h4>
            <Link to='/rent-car' className='block text-sm text-slate-400 transition hover:text-cyan-300'>Rent a Car</Link>
            <Link to='/domestic-tour' className='block text-sm text-slate-400 transition hover:text-cyan-300'>Domestic Tours</Link>
            <Link to='/international-tour' className='block text-sm text-slate-400 transition hover:text-cyan-300'>International Tours</Link>
          </div>
          <div className='space-y-3'>
            <h4 className='text-sm font-semibold text-slate-100'>Support</h4>
            <Link to='#' className='block text-sm text-slate-400 transition hover:text-cyan-300'>Privacy Policy</Link>
            <Link to='#' className='block text-sm text-slate-400 transition hover:text-cyan-300'>Terms of Service</Link>
            <Link to='#' className='block text-sm text-slate-400 transition hover:text-cyan-300'>FAQ</Link>
          </div>
        </div>
      </div>

      <div className='border-t border-slate-800/70 bg-slate-950/95 py-4'>
        <div className='mx-auto flex max-w-7xl flex-col gap-4 px-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between'>
          <p>© 2026 GlobalTripMasters. All rights reserved.</p>
          <div className='flex flex-wrap gap-4'>
            <Link to='#' className='transition hover:text-cyan-300'>Privacy policy</Link>
            <Link to='#' className='transition hover:text-cyan-300'>Terms of Service</Link>
            <Link to='#' className='transition hover:text-cyan-300'>Cookie settings</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

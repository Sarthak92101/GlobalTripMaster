import React from 'react'
import { Link } from 'react-router-dom'

const HomeHeroThree = () => {
  return (
    <>
      <section className='w-screen bg-slate-950 text-slate-100'>
        <div className='mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center gap-8 px-6 py-16 text-center md:px-10'>
          <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Destination</p>
          <h2 className='text-5xl font-semibold'>Where to go next</h2>
          <p className='max-w-3xl text-lg text-slate-400'>Discover the world's most beautiful places with journeys designed around comfort and discovery.</p>

          <div className='grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center'>
            <div className='space-y-6 text-left'>
              <p className='text-cyan-300 uppercase tracking-[0.3em] text-sm'>Popular destinations</p>
              <h3 className='text-4xl font-semibold text-slate-100'>Popular destinations await</h3>
              <p className='text-slate-400 text-lg leading-relaxed'>From mountain peaks to sandy shores, find your ideal escape with curated routes built for unforgettable travel experiences.</p>
              <div className='flex flex-wrap gap-4'>
                <button className='rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400'>Explore destinations</button>
                <button className='rounded-2xl border border-cyan-500 px-6 py-3 text-slate-100 transition hover:bg-slate-800/80'>View packages</button>
              </div>
            </div>
            <img src='/images/CU7.jpg' alt='Popular destination' className='w-full rounded-3xl object-cover shadow-2xl shadow-black/50' />
          </div>
        </div>
      </section>

      <section className='w-screen bg-slate-900 text-slate-100'>
        <div className='mx-auto flex min-h-[80vh] max-w-7xl flex-col gap-10 px-6 py-16 md:px-10'>
          <div className='text-center'>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Process</p>
            <h2 className='mt-4 text-5xl font-semibold'>Three simple steps</h2>
            <p className='mt-4 max-w-3xl text-lg text-slate-400 mx-auto'>Travel planning made straightforward, from search to booking to departure.</p>
          </div>

          <div className='grid gap-8 lg:grid-cols-[1.3fr_0.7fr]'>
            <div className='rounded-3xl border border-cyan-500/20 bg-slate-950/90 p-8 shadow-2xl shadow-black/40 transition hover:-translate-y-1'>
              <div className='space-y-6'>
                <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Step One</p>
                <h3 className='text-3xl font-bold text-slate-100'>Search</h3>
                <p className='text-slate-400'>Tell us where and when you want to go.</p>
                <button className='mt-4 inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'>Next <i className='ri-arrow-right-s-line text-lg' /></button>
              </div>
              <img src='/images/CU8.jpg' className='mt-8 w-full rounded-3xl object-cover' alt='search step' />
            </div>

            <div className='grid gap-6'>
              <div className='rounded-3xl border border-cyan-500/20 bg-slate-950/90 p-6 shadow-2xl shadow-black/20 transition hover:-translate-y-1'>
                <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Step Two</p>
                <h3 className='mt-3 text-3xl font-bold text-slate-100'>Book</h3>
                <p className='mt-3 text-slate-400'>Choose your option and secure your booking.</p>
                <div className='mt-6 flex items-center justify-between'>
                  <button className='rounded-2xl bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700'>Next</button>
                  <img src='/images/CU9.jpg' className='h-44 w-28 rounded-3xl object-cover' alt='book step' />
                </div>
              </div>
              <div className='rounded-3xl border border-cyan-500/20 bg-slate-950/90 p-6 shadow-2xl shadow-black/20 transition hover:-translate-y-1'>
                <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Step Three</p>
                <h3 className='mt-3 text-3xl font-bold text-slate-100'>Travel</h3>
                <p className='mt-3 text-slate-400'>Pack your bags and enjoy your journey.</p>
                <div className='mt-6 flex items-center justify-between'>
                  <button className='rounded-2xl bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700'>Done</button>
                  <img src='/images/CU10.jpg' className='h-44 w-28 rounded-3xl object-cover' alt='travel step' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='w-screen bg-slate-950 text-slate-100'>
        <div className='mx-auto flex min-h-[80vh] max-w-7xl flex-col gap-10 px-6 py-16 md:px-10 lg:flex-row lg:items-center lg:justify-between'>
          <div className='space-y-6 lg:max-w-2xl'>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Story</p>
            <h2 className='text-4xl font-semibold'>Connecting travelers with the world.</h2>
            <p className='text-slate-400 text-lg leading-relaxed'>GlobalTripMasters was founded on the belief that travel booking should be simple, transparent, and reliable. We bring flights, trains, cabs, and hotels together so your journey is planned in minutes.</p>
            <div className='flex flex-wrap gap-4'>
              <Link to='/contact-us'>
                <button className='rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400'>Contact us</button>
              </Link>
              <Link to='/about-us'>
                <button className='rounded-2xl border border-cyan-500 px-6 py-3 text-slate-100 transition hover:bg-cyan-500/10'>Learn more</button>
              </Link>
            </div>
          </div>
          <img src='/images/CU11.jpg' alt='Mission image' className='w-full rounded-3xl object-cover shadow-2xl shadow-black/40 lg:w-[44%]' />
        </div>
      </section>
    </>
  )
}

export default HomeHeroThree

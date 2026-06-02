import React from 'react'

const HomeHeroFour = () => {
  return (
    <div className='w-screen bg-slate-950 text-slate-100'>
      <div className='min-h-[40vh] flex flex-col items-center justify-center gap-6 px-5 py-16 text-center'>
        <p className='text-cyan-300 text-sm uppercase tracking-[0.3em]'>Testimonials</p>
        <h1 className='text-5xl font-semibold'>★★★★★</h1>
        <p className='max-w-3xl text-lg leading-relaxed text-slate-300'>“GlobalTripMasters made planning my European trip effortless. I booked flights, trains, and hotels all in one place with confidence that every detail was taken care of.”</p>
        <div className='flex flex-col items-center gap-4 sm:flex-row'>
          <img src='/images/Photo.jpg' alt='Customer' className='h-20 w-20 rounded-full object-cover shadow-2xl shadow-black/50' />
          <div className='text-center sm:text-left'>
            <h4 className='text-xl font-semibold text-slate-100'>John Doe</h4>
            <p className='text-slate-400'>Marketing Manager, XYZ Company</p>
          </div>
        </div>
      </div>

      <div className='relative min-h-[60vh]'>
        <img src='/images/CU12.jpg' alt='Deals newsletter' className='h-full w-full object-cover brightness-50' />
        <div className='absolute inset-0 bg-slate-950/80' />
        <div className='absolute inset-0 flex flex-col items-center justify-center gap-6 px-5 text-center'>
          <h1 className='text-4xl font-semibold text-slate-100 sm:text-5xl'>Stay updated on travel deals</h1>
          <p className='max-w-2xl text-slate-300'>Get exclusive offers and travel tips delivered to your inbox weekly.</p>
          <div className='flex flex-col gap-4 sm:flex-row'>
            <input type='text' placeholder='Enter your email' className='w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-slate-100 outline-none transition focus:border-cyan-400' />
            <button className='rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400'>Subscribe now</button>
          </div>
          <p className='text-sm text-slate-400'>By subscribing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </div>
    </div>
  )
}

export default HomeHeroFour

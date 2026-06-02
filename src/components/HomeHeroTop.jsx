import React from 'react'

const HomeHeroTop = () => {
  return (
    <div className='w-screen h-screen relative bg-slate-950'>
      <img
        src="/images/CU1.jpg"
        alt="Travel"
        className='h-full w-full object-cover brightness-50'
      />
      <div className='absolute inset-0 bg-slate-950/70' />
      <div className='absolute inset-0 flex flex-col items-center justify-center gap-6 text-center px-4'>
        <h2 className='text-cyan-300 text-6xl sm:text-7xl font-semibold leading-tight'>
          Explore the world with us
        </h2>
        <p className='max-w-2xl rounded-3xl border border-cyan-400/20 bg-slate-900/70 px-6 py-4 text-slate-200 shadow-lg shadow-slate-950/40'>
          Find your next adventure. Search flights, trains, cabs, and hotels all in one place.
        </p>
        <div className='flex flex-col gap-4 sm:flex-row'>
          <button className='rounded-2xl bg-cyan-500 px-6 py-3 text-slate-950 font-semibold transition hover:bg-cyan-400'>Search now</button>
          <button className='rounded-2xl border border-cyan-500 bg-transparent px-6 py-3 text-cyan-300 transition hover:bg-cyan-500/10'>Learn more</button>
        </div>
      </div>
    </div>


  )
}

export default HomeHeroTop

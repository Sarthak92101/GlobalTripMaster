import React from 'react'
import "remixicon/fonts/remixicon.css";

const HomeHeroTwo = () => {
  return (
    <section className='w-screen bg-slate-900 py-16 text-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center'>
        <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Services</p>
        <h2 className='text-5xl font-semibold'>Book Your Journey</h2>
        <p className='max-w-2xl text-lg text-slate-400'>Everything you need to plan your trip — flights, trains, cabs, and hotels in one place.</p>
      </div>

      <div className='mx-auto mt-12 flex flex-wrap justify-center gap-8 px-6 md:px-10'>
        {[
          {
            title: 'Flights',
            description: 'Search and book flights to any destination',
            label: 'Fast flights worldwide',
            image: '/images/Flight.jpg',
          },
          {
            title: 'Train',
            description: 'Reserve your seat on a train across continents',
            label: 'Comfortable rail travel',
            image: '/images/Train.jpg',
          },
          {
            title: 'Cabs',
            description: 'Get from point A to point B with ease',
            label: 'Reliable ground transport',
            image: '/images/Cabs.jpg',
          },
          {
            title: 'Hotels',
            description: 'Find the perfect place to stay for your trip',
            label: 'Rest your head anywhere',
            image: '/images/Hotels.jpg',
          },
        ].map((service) => (
          <div key={service.title} className='max-w-[320px] overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-black/40 transition hover:-translate-y-1'>
            <img src={service.image} alt={service.title} className='h-56 w-full object-cover' />
            <div className='p-6'>
              <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>{service.title}</p>
              <h3 className='mt-4 text-3xl font-bold text-slate-100'>{service.label}</h3>
              <p className='mt-4 text-slate-400'>{service.description}</p>
              <div className='mt-6 flex items-center justify-between gap-2 text-cyan-300'>
                <span className='font-semibold'>Book now</span>
                <i className='ri-arrow-right-s-line text-xl' />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HomeHeroTwo

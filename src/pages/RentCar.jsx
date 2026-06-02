import React from 'react'

const fleet = [
  {
    title: 'Economy Sedan',
    description: 'Perfect for city travel and short tours, with comfortable seating and fuel efficiency.',
    image: '/images/Cabs.jpg',
    price: '₹ 1,299 / day',
  },
  {
    title: 'Premium SUV',
    description: 'Spacious, air-conditioned and ideal for family trips or long-distance travel.',
    image: '/images/CU5.jpg',
    price: '₹ 2,499 / day',
  },
  {
    title: 'Luxury Sedan',
    description: 'Executive travel with style, premium amenities, and extra comfort.',
    image: '/images/CU4.jpg',
    price: '₹ 3,999 / day',
  },
]

const RentCar = () => {
  return (
    <section className='min-h-screen bg-slate-950 px-5 py-24 text-slate-100'>
      <div className='mx-auto max-w-6xl'>
        <div className='grid gap-8 lg:grid-cols-2 lg:items-center'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Rent a Car</p>
            <h1 className='text-4xl font-semibold sm:text-5xl'>Smooth rides for every journey.</h1>
            <p className='max-w-2xl text-slate-400'>Choose from comfortable sedans, family SUVs, and premium cars for airport transfers, city tours, or long-distance travel. Our vehicles are clean, reliable, and supported by experienced drivers.</p>
            <div className='flex flex-wrap gap-4'>
              <button className='rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400'>Book a Ride</button>
              <button className='rounded-2xl border border-slate-700 px-6 py-3 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300'>Contact Sales</button>
            </div>
          </div>
          <div className='rounded-3xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl shadow-cyan-500/10'>
            <img src='/images/Cabs.jpg' alt='Car rental' className='h-full w-full rounded-3xl object-cover' />
          </div>
        </div>

        <div className='mt-16 space-y-8'>
          <div className='grid gap-6 md:grid-cols-3'>
            {fleet.map((car) => (
              <article key={car.title} className='overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-lg transition hover:-translate-y-1 hover:border-cyan-400'>
                <img src={car.image} alt={car.title} className='h-56 w-full object-cover' />
                <div className='p-6'>
                  <h2 className='text-xl font-semibold text-slate-100'>{car.title}</h2>
                  <p className='mt-3 text-slate-400'>{car.description}</p>
                  <div className='mt-5 flex items-center justify-between'>
                    <p className='text-lg font-semibold text-cyan-300'>{car.price}</p>
                    <button className='rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'>Reserve</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className='rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-slate-300'>
            <h2 className='text-2xl font-semibold text-slate-100'>Why rent with GlobalTripMasters?</h2>
            <ul className='mt-6 grid gap-4 md:grid-cols-3'>
              <li className='rounded-3xl border border-slate-800 bg-slate-950/80 p-5'>
                <p className='font-semibold text-slate-100'>Trusted drivers</p>
                <p className='mt-2 text-slate-400'>Experienced professionals committed to safe, comfortable journeys.</p>
              </li>
              <li className='rounded-3xl border border-slate-800 bg-slate-950/80 p-5'>
                <p className='font-semibold text-slate-100'>Flexible plans</p>
                <p className='mt-2 text-slate-400'>Hourly, daily, and long-distance packages built around your schedule.</p>
              </li>
              <li className='rounded-3xl border border-slate-800 bg-slate-950/80 p-5'>
                <p className='font-semibold text-slate-100'>Transparent pricing</p>
                <p className='mt-2 text-slate-400'>No hidden costs, with easy quotes for every trip.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RentCar

import React from 'react'

const packages = [
  {
    title: 'Golden Triangle Escape',
    duration: '05 Nights / 06 Days',
    price: '₹ 14,499',
    description: 'New Delhi, Agra, and Jaipur with premium hotels and guided sightseeing.',
    image: '/images/CU8.jpg',
  },
  {
    title: 'Kerala Backwaters',
    duration: '07 Nights / 08 Days',
    price: '₹ 18,999',
    description: 'Houseboat stay and lush hill stations for a peaceful, scenic journey.',
    image: '/images/CU7.jpg',
  },
  {
    title: 'Rajasthan Heritage Trail',
    duration: '06 Nights / 07 Days',
    price: '₹ 16,499',
    description: 'Palaces, forts, and royal experiences across Jaipur and Udaipur.',
    image: '/images/CU9.jpg',
  },
]

const DomesticTour = () => {
  return (
    <section className='min-h-screen bg-slate-950 px-5 py-24 text-slate-100'>
      <div className='mx-auto max-w-6xl'>
        <div className='mb-12 max-w-3xl space-y-4'>
          <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Domestic Tours</p>
          <h1 className='text-4xl font-semibold sm:text-5xl'>Discover India’s most unforgettable journeys.</h1>
          <p className='text-slate-400'>Experience culture, wilderness, beaches, and heritage with carefully curated domestic tour packages that make every trip effortless.</p>
        </div>

        <div className='grid gap-8 xl:grid-cols-3'>
          {packages.map((pkg) => (
            <article key={pkg.title} className='overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-xl transition hover:-translate-y-1 hover:border-cyan-400'>
              <img src={pkg.image} alt={pkg.title} className='h-72 w-full object-cover' />
              <div className='p-6'>
                <p className='text-sm uppercase tracking-[0.2em] text-cyan-300'>{pkg.duration}</p>
                <h2 className='mt-4 text-2xl font-semibold text-slate-100'>{pkg.title}</h2>
                <p className='mt-3 text-slate-400'>{pkg.description}</p>
                <div className='mt-6 flex items-center justify-between gap-4'>
                  <span className='text-xl font-semibold text-slate-100'>{pkg.price}</span>
                  <button className='rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'>Book now</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DomesticTour

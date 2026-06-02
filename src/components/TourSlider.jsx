import React, { useEffect, useRef, useState } from 'react'

const tours = [
  {
    title: 'Goa Tour Package',
    nights: '03 Nights / 04 Days',
    price: '₹ 7,999',
    image: 'https://www.travelindiatours.in/images/tours/domestic/goa-tour.jpg',
    cta: 'Enquire Now',
  },
  {
    title: 'Kashmir Tour Package',
    nights: '04 Nights / 05 Days',
    price: '₹ 18,999',
    image: 'https://www.travelindiatours.in/images/tours/domestic/kashmir-tour.jpg',
    cta: 'Enquire Now',
  },
  {
    title: 'North East Tour Package',
    nights: '07 Nights / 08 Days',
    price: '₹ 33,999',
    image: 'https://www.travelindiatours.in/images/tours/domestic/north-east-tour.jpg',
    cta: 'Enquire Now',
  },
  {
    title: 'Rajasthan Tour Package',
    nights: '05 Nights / 06 Days',
    price: '₹ 5,499',
    image: 'https://www.travelindiatours.in/images/tours/domestic/rajasthan-tour.png',
    cta: 'Enquire Now',
  },
  {
    title: 'Kerala Tour Package',
    nights: '05 Nights / 06 Days',
    price: '₹ 14,999',
    image: 'https://www.travelindiatours.in/images/tours/domestic/kerala-tour.jpg',
    cta: 'Enquire Now',
  },
  {
    title: 'Golden Triangle Tour Package',
    nights: '04 Nights / 05 Days',
    price: '₹ 14,999',
    image: 'https://www.travelindiatours.in/images/tours/domestic/golden-triangle-tour.jpg',
    cta: 'Enquire Now',
  },
]

const TourSlider = () => {
  const scrollRef = useRef(null)
  const cardRefs = useRef([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % tours.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const cardEl = cardRefs.current[active]
    const container = scrollRef.current
    if (cardEl && container) {
      container.scrollTo({ left: cardEl.offsetLeft - container.offsetLeft, behavior: 'smooth' })
    }
  }, [active])

  const scrollByCard = (direction) => {
    setActive((prev) => {
      const next = prev + direction
      if (next < 0) return tours.length - 1
      if (next >= tours.length) return 0
      return next
    })
  }

  return (
    <section className='bg-slate-950 py-16 text-slate-100'>
      <div className='mx-auto max-w-7xl px-5'>
        <div className='mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
          <div>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Domestic Tours</p>
            <h2 className='text-4xl font-semibold sm:text-5xl'>Top domestic tour packages</h2>
            <p className='mt-3 max-w-2xl text-slate-400'>Explore best-selling tour packages across India with curated inclusions and instant enquiries.</p>
          </div>
          <div className='flex gap-3'>
            <button
              onClick={() => scrollByCard(-1)}
              className='inline-flex h-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900 px-4 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300'
              aria-label='Previous tour'
            >
              ←
            </button>
            <button
              onClick={() => scrollByCard(1)}
              className='inline-flex h-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900 px-4 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300'
              aria-label='Next tour'
            >
              →
            </button>
          </div>
        </div>

        <div ref={scrollRef} className='flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth'>
          {tours.map((tour, idx) => {
            const isActive = idx === active
            return (
              <article
                key={tour.title}
                ref={(el) => (cardRefs.current[idx] = el)}
                className='snap-center min-w-[300px] max-w-[340px] flex-shrink-0 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1'
              >
                <img
                  src={tour.image}
                  alt={tour.title}
                  className='h-72 w-full object-cover'
                  loading='lazy'
                />
                <div className='space-y-4 p-5'>
                  <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>{tour.nights}</p>
                  <h3 className='text-2xl font-semibold text-slate-100'>{tour.title}</h3>
                  <p className='text-slate-400'>{tour.price} per person</p>
                  <button className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'}`}>
                    {tour.cta}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TourSlider


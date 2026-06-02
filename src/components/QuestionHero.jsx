import React, { useState } from 'react'

const faqItems = [
  {
    question: 'How do I book a train ticket?',
    answer: 'Search your journey, choose seats, and complete payment online. We provide clear availability and seat options for all major routes.',
  },
  {
    question: 'Can I cancel or modify my booking?',
    answer: 'Yes. Cancellation and modification policies vary by provider, and our booking summary will display all applicable fees before you confirm.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept credit/debit cards, net banking, UPI, and popular digital wallets to make payments easy and secure.',
  },
  {
    question: 'How do I choose the best hotel for my stay?',
    answer: 'Filter hotels by price, rating, location, and amenities, then compare customer reviews to find the best fit for your trip.',
  },
  {
    question: 'Are there any discounts or offers available?',
    answer: 'Yes, seasonal offers and bundle deals are updated frequently. Check the homepage for current promotions and exclusive discounts.',
  },
  {
    question: 'How do I book a cab?',
    answer: 'Enter your pickup location and destination, select a vehicle type, and confirm your booking to get instant ride options.',
  },
  {
    question: 'Is my personal information secure?',
    answer: 'Absolutely. We use encrypted payment and account systems to protect your data and ensure secure transactions.',
  },
  {
    question: 'Can I book multiple services in one go?',
    answer: 'Yes, our platform supports bundle bookings so you can arrange flights, hotels, and cabs together for more convenience.',
  },
]

const QuestionHero = () => {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className='bg-slate-900 py-20 text-slate-100'>
      <div className='mx-auto max-w-6xl px-5'>
        <div className='mb-10 space-y-3 text-center'>
          <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>FAQs</p>
          <h2 className='text-4xl font-semibold sm:text-5xl'>Answers to the questions travelers ask most.</h2>
          <p className='mx-auto max-w-2xl text-slate-400'>Everything you need to know about booking, pricing, cancellations, and support before you travel.</p>
        </div>

        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <button
                key={item.question}
                type='button'
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className='group overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/90 p-6 text-left shadow-lg transition hover:border-cyan-400'
                aria-expanded={isOpen}
              >
                <div className='flex items-start justify-between gap-4'>
                  <span className='text-lg font-semibold text-slate-100'>{item.question}</span>
                  <span className='text-xl text-cyan-300 transition group-hover:text-cyan-200'>
                    {isOpen ? '−' : '+'}
                  </span>
                </div>
                {isOpen && <p className='mt-4 text-slate-400'>{item.answer}</p>}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default QuestionHero

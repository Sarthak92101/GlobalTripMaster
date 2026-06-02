import React from 'react'

const ContactUs = () => {
  return (
    <section className='min-h-screen bg-slate-950 py-16 text-slate-100'>
      <div className='mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center'>
        <div className='space-y-6'>
          <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Contact</p>
          <h1 className='text-4xl font-semibold sm:text-5xl'>Let's plan your next great trip.</h1>
          <p className='max-w-xl text-slate-400'>Reach out to our travel team for personalized itineraries, group bookings, or special assistance. We make it easy to create a seamless experience from inquiry to arrival.</p>
          <div className='space-y-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6'>
            <div>
              <p className='text-sm text-slate-400'>Phone</p>
              <p className='text-lg font-medium text-slate-100'>+91 1800 123 456</p>
            </div>
            <div>
              <p className='text-sm text-slate-400'>Email</p>
              <p className='text-lg font-medium text-slate-100'>hello@globaltripmasters.com</p>
            </div>
            <div>
              <p className='text-sm text-slate-400'>Office</p>
              <p className='text-lg font-medium text-slate-100'>Mumbai, India</p>
            </div>
          </div>
        </div>

        <div className='rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-cyan-500/10'>
          <h2 className='mb-6 text-3xl font-semibold text-slate-100'>Send us a message</h2>
          <form className='grid gap-4'>
            <label className='space-y-2 text-sm text-slate-300'>
              Name
              <input type='text' placeholder='Your name' className='w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400' />
            </label>
            <label className='space-y-2 text-sm text-slate-300'>
              Email
              <input type='email' placeholder='your@email.com' className='w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400' />
            </label>
            <label className='space-y-2 text-sm text-slate-300'>
              Subject
              <input type='text' placeholder='How can we help?' className='w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400' />
            </label>
            <label className='space-y-2 text-sm text-slate-300'>
              Message
              <textarea rows='5' placeholder='Tell us about your trip' className='w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400'></textarea>
            </label>
            <button type='submit' className='rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400'>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactUs

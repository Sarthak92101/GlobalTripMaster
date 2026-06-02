import React from 'react'
import HomeHeroTop from '../components/HomeHeroTop'
import HomeHeroTwo from '../components/HomeHeroTwo'
import HomeHeroThree from '../components/HomeHeroThree'
import HomeHeroFour from '../components/HomeHeroFour'
import QuestionHero from '../components/QuestionHero'
import TourSlider from '../components/TourSlider'
import InternationalSlider from '../components/InternationalSlider'
import DayToursGrid from '../components/DayTours'

const Home = () => {
  return (
    <div className='overflow-hidden bg-slate-950 text-slate-100'>
      <HomeHeroTop />
      <TourSlider />
      <InternationalSlider />
      <DayToursGrid />
      <HomeHeroTwo />
      <HomeHeroThree />
      <QuestionHero />
      <HomeHeroFour />
    </div>
  )
}

export default Home

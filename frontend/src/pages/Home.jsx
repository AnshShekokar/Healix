import React from 'react'
import Header from '../components/Header'
import CareRibbon from '../components/CareRibbon'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import HowItWorks from '../components/HowItWorks'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div>
      <Header />
      <CareRibbon />
      <SpecialityMenu />
      <TopDoctors />
      <HowItWorks />
      <Banner />
    </div>
  )
}

export default Home

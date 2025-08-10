import React from 'react'
import Banner from '../components/Banner'
import Crads from '../components/Grid'
import Teachers from '../components/Teachers'
import Contactus from './Contactus'
import Information from '../components/Information'



const Home = () => {
  return (
    <div>
        <Banner />
        <Crads />
        <Information />
        <Teachers />
        <Contactus />
    </div>
  )
}

export default Home
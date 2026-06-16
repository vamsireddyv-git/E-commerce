import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import Hero from '../components/Hero.jsx'
import LatestCollection from '../components/LatestCollection.jsx'
import BestSellers from '../components/BestSellers.jsx'
import Items from '../components/Items.jsx'
import BestSellersTitle from '../components/BestSellerTitle.jsx'
import OurPolicy from '../components/OurPolicy.jsx'
import Subscribe from '../components/Subscribe.jsx'
const Home = () => {
  return (
    <div>
      <Hero/>
      <LatestCollection/>
      <Items/>
      <BestSellersTitle/>
      <BestSellers/>
      <OurPolicy/>
      <Subscribe/>      
    </div>
  )
}

export default Home
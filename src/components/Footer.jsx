import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='pt-15'>
        <div className="flex flex-col gap-10 sm:flex-row sm:gap-50">
            <div className="pr-30">
                <img src={assets.logo} alt="Forver Logo" className='w-25 mb-7 '/>
                <p className='text-sm leading-relaxed'>We believe in the power of simplicity. Our collections focus on clean lines, breathable fabrics, and effortless silhouettes designed to be the foundation of your daily wardrobe. Timeless, sustainable, and crafted for real life</p>
            </div>
            <div>
                <h1 className='font-bold tracking-wide pb-5'>COMAPNY</h1>
                <ul className='tracking-wide'>
                    <li className='pb-1 text-sm text-gray-800'><Link to='/'>Home</Link></li>
                    <li className='pb-1 text-sm text-gray-800'><Link to='/about'>About Us</Link></li>
                    <li className='pb-1 text-sm text-gray-800'><Link to='/*'>Delivery</Link></li>
                    <li className='pb-1 text-sm text-gray-800 whitespace-nowrap'><Link to='/privacy'>Privacy policy</Link></li>
                </ul>
            </div>
            <div>
                <h1 className='font-bold tracking-wide pb-5'>GET IN TOUCH</h1>
                <ul>
                    <li className='tracking-wide pb-1 text-sm text-gray-800'>+91 987654321</li>
                    <li className='pb-1 text-sm text-gray-800'>contact@vamsireddy.com</li>
                </ul>
            </div>
        </div>
        <hr className='my-10 border-1 border-gray-300'/>
        <div className="text-center mb-5 font-bold text-sm tracking-wider">
            <p>Copyright2026&copy; forever.com - All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer
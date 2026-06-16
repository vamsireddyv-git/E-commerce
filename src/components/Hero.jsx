import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
        <div className='w-full sm:w-1/2 py-10 sm:py-20 px-5 sm:px-10 flex items-center justify-center'>
            <div className="flex flex-col">
                <div className="flex items-center gap-2">
                    <p className='w-15 border bg-black h-[2px]'></p>
                    <p className='font-medium text-sm'>OUR BESTSELLERS</p>
                </div>
                <div className="second">
                    <h1 className='prata-regular font-semibold text-4xl leading-relaxed tracking-wide'>Latest Arrivals</h1>
                </div>
                <div className="flex items-center gap-2">
                    <p className='font-medium text-sm'>SHOP NOW</p>
                    <p className='w-15 border bg-black h-[2px]'></p>
                </div>
                
            </div>
        </div>
        <div className='w-full sm:w-1/2'>
            <img src={assets.hero_img} className='w-full h-full' alt="" />
        </div>
    </div>
  )
}

export default Hero
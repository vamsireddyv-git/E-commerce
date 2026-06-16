import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import Subscribe from '../components/Subscribe.jsx'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <div className='flex flex-col items-center gap-2'>
        <div className="flex gap-1 items-center mt-6">
        <h1 className='text-xl'>ABOUT</h1>
        <h1 className='text-2xl font-bold'>US</h1>
        <hr className='border-1 border-black w-13 bg-black h-[2px]'/>
      </div>
      </div>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img src={assets.about_img} alt="" className="w-full md:max-w-[450px] " />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
        <p>Welcome to a curated wardrobe of quiet luxury. We believe in the power of less. Designed with clean lines, premium fabrics, and neutral tones, our collections are made for the modern minimalist. Elevate your everyday with intentional, timeless pieces that seamlessly blend comfort and effortless sophistication.</p>
        <p>Designed with clean lines, premium fabrics, and neutral tones, our collections are made for the modern minimalist. Every seam is intentional, every fabric is meticulously sourced, and every silhouette is crafted to transition seamlessly from morning light to evening hours. We create clothing that acts as a canvas for your life, allowing your true individuality to stand out. Elevate your everyday with intentional, timeless pieces that seamlessly blend comfort and effortless sophistication</p>
        <b >Our Mission</b>
        <p>"Our mission is to replace excess with excellence. We are dedicated to creating high-quality, minimalist essentials that seamlessly combine comfort and sophistication, empowering you to build a wardrobe that lasts a lifetime."</p>
        </div>
      </div>
      <div className="text-xl py-4">
        <div className="text-2xl text-center pt-8 border-t">
        <div className='flex flex-col items-center gap-2'>
        <div className="flex gap-1 items-center mt-6">
        <h1 className='text-xl'>WHY</h1>
        <h1 className='text-2xl font-bold'>CHOOSE US</h1>
        <hr className='border-1 border-black w-13 bg-black h-[2px]'/>
      </div>
      </div>
      </div>
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance</b>
          <p className="text-gray-600">We uphold the highest standards of quality in every piece we create, ensuring durability and comfort.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience</b>
          <p className="text-gray-600">We make shopping easy and enjoyable, with a seamless online experience and fast, reliable delivery.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Environmental Responsibility</b>
          <p className="text-gray-600">We are committed to sustainable practices, using eco-friendly materials and processes to minimize our environmental footprint.</p>
        </div>
      </div>
      <Subscribe />
    </div>
  )
}

export default About
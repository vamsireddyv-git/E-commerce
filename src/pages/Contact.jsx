import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import Subscribe from '../components/Subscribe'

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <div className="text-2xl text-center pt-8 border-t">
        <div className='flex flex-col items-center gap-2'>
        <div className="flex gap-1 items-center mt-6">
        <h1 className='text-xl'>CONTACT</h1>
        <h1 className='text-2xl font-bold'>US</h1>
        <hr className='border-1 border-black w-13 bg-black h-[2px]'/>
      </div>
      </div>
      </div>
      </div>
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img src={assets.contact_img} alt="" className="w-full md:max-w-[450px]"/>
        <div className="flex flex-col justify-center items-start gap-6">
          <p className="text-lg font-semibold">Our Contact Information</p>
          <p>Email: info@company.com</p>
          <p>Phone: +1 (123) 456-7890</p>
          <p>Address: 123 Main Street, City, State 12345</p>
          <p>Hours: Mon-Fri 9:00 AM - 6:00 PM</p>
          <p>Careers</p>
          <button className="bg-black text-white py-2 px-6 hover:bg-gray-800">View Open Positions</button>
        </div>
      </div>
      <Subscribe/>
    </div>
  )
}

export default Contact
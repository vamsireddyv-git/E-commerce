import React, { useState } from 'react'

const Subscribe = () => {

    const [subscribed , setSubscribed] = useState(false);

    const confirmEmail = (e) =>{
        e.preventDefault();
        setSubscribed(true);
    }
  return (
    <div className='flex flex-col items-center pb-20'>
        <div className="flex flex-col gap-5 items-center">
            <p className='font-stretch-100% font-bold sm:text-xl'>Subscribe now & get 20% off</p>
            <p className='text-gray-500 pb-5'>Drop your email below for further assistance</p>
        </div>
        <div className="flex items-center">
            <input type="email" placeholder='Enter your email' className='border-1 outline-none border-gray-600 p-[7px] w-full sm:w-[350px]' required/>
            <button className='bg-black text-white h-10 text-[10px] cursor-pointer w-25 sm:p-[10px] sm:text-[10px]' onClick={confirmEmail}>{subscribed == true ? 'SUBSRCIBED' : 'SUBSRCIBE'}</button>
        </div>
         <p className='pt-5'>{subscribed && 'Thanks for Subscribing ! Have a good day'}</p>
    </div>
  )
}

export default Subscribe
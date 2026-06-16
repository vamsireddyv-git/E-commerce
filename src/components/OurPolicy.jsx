import {assets} from '../assets/frontend_assets/assets.js'

const OurPolicy = () => {
  return (
    <>
    <div className='gap-10 py-20 flex-col sm:gap-20 md:gap-30 md:flex-row lg:gap-40 flex justify-center items-center'>
        <div className="flex flex-col items-center text-center cursor-pointer">
            <img src={assets.exchange_icon} alt="" className='w-8'/>
            <p className='font-bold mt-4 whitespace-nowrap wor'>Easy Exchange Policy</p>
            <p className='text-gray-500'>We offer hassel free exchange policy</p>
        </div>
        <div className="flex flex-col items-center text-center cursor-pointer">
            <img src={assets.quality_icon} alt="" className='w-8'/>
            <p className='font-bold mt-4 whitespace-nowrap'>7 Days Return Policy</p>
            <p className='text-gray-500'>We provide 7 days free return policy</p>
        </div>
        <div className="flex flex-col items-center text-center cursor-pointer">
            <img src={assets.support_img} alt="" className='w-8'/>
            <p className='font-bold mt-4 whitespace-nowrap'>Best Customer Care</p>
            <p className='text-gray-500'>We provide 24/7 support</p>
        </div>
    </div>
    </>
  )
}

export default OurPolicy
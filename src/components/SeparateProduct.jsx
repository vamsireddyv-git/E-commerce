import React from 'react'
import { Link } from 'react-router-dom';

const SeparateProduct = ({latestProducts,currency}) => {
  return (
    <>
        {latestProducts.map((item,idx)=>{
          return(
            <Link to={`/product/${item._id}`}  key={idx} >
                <div className='p-1 cursor-pointer overflow-hidden'>
                      <img key={idx} src={item.image} alt="" className='hover:scale-105 transition-all duration-500 '/>
                    <p  className='my-2 mr-5 text-[13px] sm:whitespace-nowrap'>{item.name}</p>
                    <span className='text-gray-800 align-text-bottom font-bold text-[15px]'>{currency}{item.price}</span>
                </div>
            </Link>
            )
        })}        
   </>
  )
}

export default SeparateProduct
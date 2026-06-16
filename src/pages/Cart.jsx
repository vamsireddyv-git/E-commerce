import React from 'react'
import { useContext, useEffect, useState } from 'react'
import {ItemsData} from '../contexts/ShopContext.jsx'
import { assets } from '../assets/frontend_assets/assets';
import CartCost from '../components/CartCost.jsx';

const Cart = () => {
  const {products, currency, cartItems} = useContext(ItemsData);
  const [cartData, setCartData] = useState([]);

  useEffect(()=>{
    let data = [];
    for(const items in cartItems){
      for(const size in cartItems[items]){
        if(cartItems[items][size]>0){
          data.push({
            _id: items,
            size:size,
            quantity: cartItems[items][size]
          })
        }
      }
    }
    setCartData(data);
  },[cartItems]);

  return (
    <>
    <div className='border-t pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex flex-col gap-2'>
        <div className="flex gap-1 items-center mt-6">
        <h1 className='text-xl'>My</h1>
        <h1 className='text-2xl font-bold'>Cart</h1>
        <hr className='border-1 border-black w-13 bg-black h-[2px]'/>
         
      </div>
      </div>
      <div className="flex flex-col gap-6 mt-10">
        {cartData.map((item,index)=>{
          let productData = products.find((product)=> product._id === item._id);
          return(
            <div key={index} className="flex items-center gap-6">
              <img src={productData.image} className='w-16' alt="" />
              <div>
                <p className='font-medium'>{productData.name}</p>
                <p className='text-lg font-bold'>${(productData.price * item.quantity).toFixed(2)}</p>
              </div>
              <p className='ml-auto'>Size: {item.size}</p>
              <p className='ml-auto'>Qty: {item.quantity}</p>
              <img src={assets.bin_icon} alt="" className=' ml-4 w-4 cursor-pointer'/>
            </div>
          )
        })}
      </div>
    </div>
    <CartCost/>
    </>
  )
}

export default Cart
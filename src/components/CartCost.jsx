import React from 'react'
import { useContext } from 'react'
import { ItemsData } from '../contexts/ShopContext.jsx'

const CartCost = () => {
    const {getCartAmount,deliveryCost,currency} = useContext(ItemsData);
  return (
    <div className='mt-10'>
        <div className="w-full">
            <div className='flex flex-col mb-10 gap-2'>
        <div className="flex gap-1 items-center mt-6">
        <h1 className='text-xl'>Cart</h1>
        <h1 className='text-2xl font-bold'>Value</h1>
        <hr className='border-1 border-black w-13 bg-black h-[2px]'/>
         
      </div>
      </div>
            <div className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>{currency} {getCartAmount().toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                    <p>Delivery</p>
                    <p>{currency} {deliveryCost.toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                    <p className="font-bold">Total</p>
                    <p className="font-bold">{currency} {(getCartAmount() + deliveryCost).toFixed(2)}</p>
                </div>
                <div className="bg-black text-white py-3 px-6 rounded-full text-center cursor-pointer hover:bg-gray-800 transition duration-300">
            <button>Place Order</button>
        </div>
        <div className="text-xs text-gray-500 mt-2">
            * Taxes and shipping calculated at checkout
        </div>
            </div>
            
        </div>
        
    </div>
  )
}

export default CartCost
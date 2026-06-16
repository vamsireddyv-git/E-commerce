import React, { useContext, useEffect, useState } from 'react'
import { ItemsData } from '../contexts/ShopContext'
import SeparateProduct from './SeparateProduct';

const RelatedProducts = ({category,subCategory}) => {

    const {products,currency}  = useContext(ItemsData);
    const [related , setRelated] = useState([]);

    useEffect(()=>{
        if(products.length > 0){
            let productsCopy = products.slice();
            productsCopy = productsCopy.filter((item) => category === item.category)
            productsCopy = productsCopy.filter((item) => subCategory === item.subCategory)
            setRelated(productsCopy.slice(0,5));
            
        }
    },[products])
  return (
    <div className='mt-20'>
        <div className='flex flex-col items-center gap-2'>
         <div className="flex gap-1 items-center mt-6">
            <h1 className='text-xl'>RELATED</h1>
            <h1 className='text-2xl font-bold'>PRODUCTS</h1>
            <hr className='border-1 border-black w-13 bg-black h-[2px]'/>
         </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 mt-5 gap-3">
            <SeparateProduct latestProducts={related} currency={currency}/>
        </div>
    </div>
  )
}

export default RelatedProducts
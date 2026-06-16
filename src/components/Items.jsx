import React, { useContext } from 'react'
import {ItemsData} from '../contexts/ShopContext'
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SeparateProduct from './SeparateProduct';

const Items = ({seller = []}) => {
    const {products,currency} = useContext(ItemsData);
    const [latestProducts, setlatestProducts] = useState([]);

    useEffect(() => {
        setlatestProducts(products.slice(0,10));
    },[])
    
  return (
    <>
      <div className='grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 '>
        <SeparateProduct latestProducts={latestProducts} currency={currency}/>
      </div>
   </> 
  )
}

export default Items
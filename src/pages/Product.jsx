import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ItemsData } from '../contexts/ShopContext';
import { assets } from '../assets/frontend_assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const {productId} = useParams();
  const {products, currency, addToCart} = useContext(ItemsData);
  const [productData , setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = async () => {

    products.map((item)=>{
      if(item._id === productId){
        setProductData(item);
        setImage(item.image[0]);        
        return null;
      }
    })
  }  

  useEffect(()=>{
    fetchProductData();
  },[productId])

  return productData ? (
    <div className='border-t pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll sm:justify-normal justify-between">
            {
              productData.image.map((item , index) => (
               <img onClick={()=>setImage(item)} src={item} alt="" key={index} className='w-[24%] sm:w-full flex shrink-0 cursor-pointer'/>
              ))
            }
          </div>
          <div className="w-full sm:w-[80%] h-auto">
            <img src={image} alt="" />
          </div>
        </div>
        {/* Product data */}
        <div className="flex-1 ">
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='text-sm'>({Math.floor(Math.random()*1232)})</p>
          </div>
          <p className='font-medium text-xl my-5'>{currency} {productData.price}</p>
          <p className='text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item,index) =>(
                <button onClick={()=>setSize(item)} key={index} className={`cursor-pointer bg-gray-200 py-2 px-4 ${size === item ? 'border' : ''}`}>{item}</button>
              ))}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id,size)}className='bg-black text-white py-3 px-8 active:bg-gray-600 cursor-pointer'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5'/>
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% original product</p>
            <p>Cash on Delivery is availble</p>
            <p>Easy returns and Exchange within 7 days</p>
          </div>
        </div>
      </div>
      {/* Description and Review section */}
      <div className="mt-20">
        <div className="flex">
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi, sequi eum ipsa deleniti iste doloribus nulla atque voluptas iusto repellendus voluptatum quisquam, consectetur exercitationem ea quidem sed autem impedit tenetur, perferendis quos minus voluptatibus et ab. Sunt tempore eligendi asperiores!</p>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora, architecto deleniti illum cum eum cupiditate ex eaque quas labore sed nobis molestiae enim, nihil voluptatem ipsam veritatis porro similique nam nisi amet vero sequi! Tenetur modi dolorem nesciunt quia! Esse consectetur sequi asperiores at labore tempora impedit quam voluptates laborum.</p>
        </div>
      </div>
      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : <div className="opacity-0"></div>
}

export default Product
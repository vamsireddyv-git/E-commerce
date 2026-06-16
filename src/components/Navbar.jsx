import React, { useContext, useState } from 'react'
import {  Link, NavLink } from 'react-router-dom'
import {products,assets} from '../assets/frontend_assets/assets.js'
import { ItemsData } from '../contexts/ShopContext.jsx';
import SearchBar from './SearchBar.jsx';

const Navbar = () => {
const [visible, setVisible] = useState(false);
const {setShowSearch, cartItems, setCartItems, getCartCount} = useContext(ItemsData);
localStorage.removeItem('cartItems');

  return (
    <>
    <div className='flex items-center justify-between py-5 font-medium'>

      <Link to='/'><img src={assets.logo} className='w-36' alt=""/></Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-500 decoration-none'>

        <NavLink to='/' className='flex flex-col items-center gap-1 hover:-translate-y-1 transition-all duration-150 ease-in-out'>
          <p className='text-black navlink'>Home</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700  hidden'/>
        </NavLink>

        <NavLink to='/collection' className='flex flex-col items-center gap-1 hover:-translate-y-1 transition-all duration-150 ease-in-out'>
          <p className='text-black navlink'>Collection</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to='/about' className='flex flex-col items-center gap-1 hover:-translate-y-1 transition-all duration-150 ease-in-out'>
          <p className='text-black navlink'>About</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to='/contact' className='flex flex-col items-center gap-1 hover:-translate-y-1 transition-all duration-150 ease-in-out'>
          <p className='text-black navlink'>Contact</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden'/>
        </NavLink>

      </ul>
      <div className="flex items-center gap-6">
        <img onClick={()=>{setShowSearch(true)}} src={assets.search_icon} className='w-4.5 cursor-pointer' alt="" />
        <div className="group relative">
          <Link to='/login'>
            <img src={assets.profile_icon} className='w-4.5 cursor-pointer' alt="" />
          </Link>

            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-800 rounded">
                <p className='cursor-pointer hover:text-black p-2'>My Profile</p>
                <Link to='/cart' className='cursor-pointer hover:text-black p-2'>Cart</Link>
                <p className='cursor-pointer hover:text-black p-2'>Log Out</p>
              </div>
            </div>
        </div>
        <Link to='/cart' className={`relative`}>
          <img src={assets.cart_icon} className='w-4.5 cursor-pointer' alt="" />
          <span className={`absolute bottom-[-2px] left-[8px] bg-black text-white w-3 h-3 text-center text-[8px] rounded-full`}>{getCartCount()}</span>
        </Link>
        <img onClick={()=>{setVisible(true)}}src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" />
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
          <div onClick={()=>{setVisible(false)}} className="z-100 flex flex-col text-gray cursor-pointer">
            <div className="flex items-center gap-4 p-3">
              <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
              <p>Back</p>
            </div>
            <Link className='py-2 pl-6 border-b-2 ' to='/'>Home</Link>
            <Link className='py-2 pl-6 border-b-2 ' to='/collection'>Collection</Link>
            <Link className='py-2 pl-6 border-b-2 ' to='/about'>About</Link>
            <Link className='py-2 pl-6 border-b-2 ' to='/contact'>Contact</Link>
          </div>
        </div>
    </div>
    </div>
    <SearchBar/>
    </>
  )
}

export default Navbar
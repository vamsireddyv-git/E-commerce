import { useContext, useEffect, useState } from "react"
import { ItemsData } from "../contexts/ShopContext"
import { assets } from "../assets/frontend_assets/assets";
import { useLocation } from "react-router-dom";

const SearchBar = () => {

    const {search , setSearch , showSearch , setShowSearch} = useContext(ItemsData);
    const [visible , setVisible] = useState(false);

    const location = useLocation();

    useEffect(()=>{
      if(location.pathname.includes('collection')){
        setVisible(true);
      }else{
        setVisible(false);
      }
    },[location]);

  return (
        <div className={`overflow-hiddentransition-all duration-500 ease-in-out border-t bg-gray-50 border-gray-600 ${(showSearch && visible) ? 'max-h-24 opacity-100 p-4':'max-h-0 opacity-0 p-0'}`}>
            <div className="flex items-center justify-center">
               <input className="border outline-none border-gray-600 w-full sm:w-1/2 h-10 rounded-4xl  text-sm p-2 relative " type="text" placeholder="Start searching" value={search} onChange={(e)=>setSearch(e.target.value)}/>
               <img src={assets.search_icon} alt="" className="w-5 absolute cursor-pointer  right-[100px] ml-2 sm:right-11/32 "/>
               <img onClick={()=>setShowSearch(false)}  src={assets.cross_icon} alt="" className="w-4 absolute sm:right-10/32 
               right-[70px] cursor-pointer hover:rotate-360 duration-1000 transition-all"/>
            </div>
        </div>
  )
}

export default SearchBar
import React, { useContext, useState, useEffect} from 'react';
import { ItemsData } from '../contexts/ShopContext';
import { assets } from '../assets/frontend_assets/assets';
import SeparateProduct from '../components/SeparateProduct';

const Collection = () => {
  const { products , currency, search, showSearch} = useContext(ItemsData);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setsortType] = useState("relevent");

  const toggleCategory = (e) =>{
    if(category.includes(e.target.value)){
      setCategory(prev => prev.filter(item => item != e.target.value))
    }else{
      setCategory(prev => [...prev,e.target.value])
    }
  }

  const toggleSubCategory = (e) =>{
    if(category.includes(e.target.value)){
      setSubCategory(prev => prev.filter(item => item != e.target.value))
    }else{
      setSubCategory(prev => [...prev,e.target.value])
    }
  }

  const applyFilters = () => {
    let productsCopy = products.slice();
    
    if(search){
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }
    
    if(category.length > 0 ){
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }
    if(subCategory.length > 0){
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }
    setFilters(productsCopy)
  }

  const sortProducts = () =>{
    let filterProductsCopy = filters.slice();
    
    switch(sortType){
      case 'low-high': 
      setFilters(filterProductsCopy.sort((a,b) => (a.price - b.price)))
      break;

      case 'high-low': 
      setFilters(filterProductsCopy.sort((a,b) => (b.price - a.price)))
      break;

      default : 
      applyFilters();
      break;
    }
  }

  useEffect(() => {
    applyFilters();
  },[category,subCategory,search,showSearch]);

  useEffect(() => {
    sortProducts();
  },[sortType]);

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">

        {/* Filter Menu */}
        <div className="min-w-60">
          <p
            onClick={() => setShowFilter(!showFilter)}
            className="my-2 text-xl flex items-center gap-2 cursor-pointer">FILTERS<img className={`w-2 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="Filter"/></p>

          {/* Category Filters */}
          <div
            className={`border border-gray-300 pl-5 py-3 mt-6 ${
              showFilter ? '' : 'hidden'
            } sm:block`}
          >
            <p className="mb-3 text-sm font-medium">CATEGORIES</p>

            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className="flex gap-2">
                <input className="w-3" type="checkbox" value="Men" onChange={toggleCategory}/> Men
              </p>
              <p className="flex gap-2">
                <input className="w-3" type="checkbox" value="Women" onChange={toggleCategory} /> Women
              </p>
              <p className="flex gap-2">
                <input className="w-3" type="checkbox" value="Kids" onChange={toggleCategory} /> Kids
              </p>
            </div>
          </div>

          {/* Subcategory */}
          <div
            className={`border border-gray-300 pl-5 py-3 my-5 ${
              showFilter ? '' : 'hidden'
            } sm:block`}
          >
            <p className="mb-3 text-sm font-medium">TYPE</p>

            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className="flex gap-2">
                <input className="w-3" type="checkbox" value="Topwear"  onChange={toggleSubCategory}/> Top Wear
              </p>
              <p className="flex gap-2">
                <input className="w-3" type="checkbox" value="Bottomwear" onChange={toggleSubCategory} /> Bottom Wear
              </p>
              <p className="flex gap-2">
                <input className="w-3" type="checkbox" value="Winterwear" onChange={toggleSubCategory} /> Winter Wear
              </p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex-1 ">
          <div className="flex justify-between items-center mt-6">
            <div className="flex gap-1 items-center">
              <h1 className="text-xl">ALL</h1>
              <h1 className="text-xl font-bold sm:text-2xl">COLLECTIONS</h1>
              <hr className=" hidden border-1 border-black w-13 bg-black h-[2px] sm:block" />
            </div>

            <select onChange={(e) => {setsortType(e.target.value)}}className="border-2 border-gray-300 text-sm px-2 py-1 outline-none rounded">
              <option value="relevant">Relevant</option>
              <option value="low-high" >Price: Low to High</option>
              <option value="high-low" >Price: High to Low</option>
            </select>
            </div>
            <div className='grid grid-cols-2 gap-5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4  pt-5 '>
                  <SeparateProduct latestProducts={filters} currency={currency}/>
            </div>
        </div>
      </div>
    </>
  );
};

export default Collection;
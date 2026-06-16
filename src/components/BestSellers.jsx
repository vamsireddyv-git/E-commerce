import {useContext,useState, useEffect} from 'react'
import {ItemsData} from '../contexts/ShopContext'
import SeparateProduct from './SeparateProduct';

const BestSellers = () => {
    const {products,currency} = useContext(ItemsData);
    
    const [bestSellers, setBestSellers] = useState([]);
    useEffect(() => {
        const bestProducts = products.filter((product) => product.bestseller === true);
        setBestSellers(bestProducts);
    }, [products]);
  return (
        <>
        <div className='grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
            <SeparateProduct latestProducts={bestSellers} currency={currency}/>
        </div>     
       </>     
  )
}

export default BestSellers
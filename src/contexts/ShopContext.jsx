import { createContext, useEffect, useState } from "react";
import { products } from "../assets/frontend_assets/assets";
import { toast } from 'react-toastify';


export const ItemsData = createContext();

const ShopContext = ({children}) => {
    const currency = '$';
    const deliveryCost = 10;

    const [search , setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems , setCartItems] = useState({});

    const addToCart = async (itemId,size) =>{
        if(!size){
            toast.error('Please select a size');
            return;
        }
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] +=1;
            }else{
                cartData[itemId][size] = 1;
            }
        }else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);
    }
    
    const getCartCount = () => {
        let totalCount = 0;
        for (let itemId in cartItems) {
            for (let size in cartItems[itemId]) {
                totalCount += cartItems[itemId][size];
            }
        }
        return totalCount;
    };

    const deleteCartItem = (itemId,size) => {
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] -= 1;
                if(cartData[itemId][size] <= 0){
                    delete cartData[itemId][size];
                }
            }
        }
        setCartItems(cartData);
    };

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            const product = products.find(p => p._id === itemId);
            if (product) {
                for (const size in cartItems[itemId]) {
                    totalAmount += product.price * cartItems[itemId][size];
                }
            }
        }
        return totalAmount;
    };

    const value ={
        products,
        currency,
        deliveryCost,
        search,setSearch,
        showSearch,setShowSearch,
        cartItems,addToCart,
        getCartCount,
        deleteCartItem,
        getCartAmount
    }
    return(
        <ItemsData.Provider value={value}>
            {children}
        </ItemsData.Provider>
    )
}
export default ShopContext;
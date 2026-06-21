import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function useCart(){
    return useContext(CartContext);
}

export function CartProvider({children}){
    const { token, isAuthenticated } = useAuth();
    const [cartItems, setCartItems] = useState([]);

     useEffect(() => {
        if (isAuthenticated && token) {
            fetchCart();
        } else {
            setCartItems([]);
        }
    }, [isAuthenticated, token]);    

    const fetchCart = async() => {
        try{
            const response = await fetch('http://localhost:5000/api/cart',{
                headers:{
                    'Authorization': `Bearer ${token}`
                }
            });
            const data = await response.json();
            setCartItems(data);
        }
        catch(error) {
            console.error('Ошибка загрузки корзины:', error);
        }
    }

    const addToCart = async(productId,quantity = 1) => {
        try{
            const response = await fetch('http://localhost:5000/api/cart/add',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body:JSON.stringify({productId,quantity})
            });
            
            if (response.ok) {
                await fetchCart();
                return true;
            }
            return false;
        }
        catch(error) {
            console.error('Ошибка добавления товара в корзину:', error);
        }
    }

    const updateQuantity = async(itemId,quantity) => {
        try{
            const response = await fetch('http://localhost:5000/api/cart/update',{
                method:'PUT',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body:JSON.stringify({itemId,quantity})
            });
            
            if (response.ok) {
                await fetchCart();
            }
        }
        catch(error) {
            console.error('Ошибка обновления корзины:', error);
        }
    }

    const removeFromCart = async(itemId) => {
        try{
            const response = await fetch(`http://localhost:5000/api/cart/${itemId}`,{
                method:'DELETE',
                headers:{
                    'Authorization': `Bearer ${token}`
                },  
            });
            
            if (response.ok) {
                await fetchCart();
            }
        }
        catch(error) {
            console.error('Ошибка удаления товара из корзины:', error);
        }
    }

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const value = {
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        getTotalPrice,
        getTotalItems,
        fetchCart 
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}
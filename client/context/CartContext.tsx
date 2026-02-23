'use client';

import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCart, addToCart as apiAddToCart, removeFromCart as apiRemoveFromCart } from '@/lib/api';
import { useAuth } from './AuthContext';

interface CartItem {
    _id: string;
    product: any;
    variant: any;
    plan: any;
    planDetails: any;
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    loading: boolean;
    addItem: (item: any) => Promise<void>;
    removeItem: (itemId: string) => Promise<void>;
    cartCount: number;
}

const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            getCart()
                .then(res => {
                    setCart(res.data);
                    setLoading(false);
                })
                .catch(err => console.error(err));
        } else {
            setCart([]);
            setLoading(false);
        }
    }, [isAuthenticated]);

    const addItem = async (item: any) => {
        if (!isAuthenticated) {
            alert("Please login to add items to cart");
            return;
        }
        try {
            const res = await apiAddToCart(item);
            setCart(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const removeItem = async (itemId: string) => {
        try {
            const res = await apiRemoveFromCart(itemId);
            setCart(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <CartContext.Provider value={{ cart, loading, addItem, removeItem, cartCount: cart.length }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);

'use client';

import Link from 'next/link';
import { ShoppingBag, Search, Menu, User, ShoppingCart, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const { cartCount } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:bg-blue-700 transition-colors">
                                <ShoppingBag size={20} />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">EMI Store</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Home</Link>
                        <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Products</Link>
                        <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">EMI Plans</Link>
                        <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Support</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Cart Icon */}
                        <Link href="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-gray-700 hidden sm:block">Hi, {user?.name.split(' ')[0]}</span>
                                <button onClick={logout} className="p-2 text-gray-500 hover:text-red-500 transition-colors" title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="hidden md:flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all font-medium text-sm">
                                Sign In
                            </Link>
                        )}

                        <button className="p-2 text-gray-900 md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4">
                    <Link href="/" className="block text-gray-600 font-medium">Home</Link>
                    <Link href="#" className="block text-gray-600 font-medium">Products</Link>
                    {!isAuthenticated && (
                        <Link href="/login" className="block text-blue-600 font-medium">Sign In</Link>
                    )}
                </div>
            )}
        </nav>
    );
}

'use client';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartPage() {
    const { cart, removeItem, loading } = useCart();
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
            <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700">Go to Login</Link>
        </div>
    );

    if (loading) return <div className="p-12 text-center">Loading cart...</div>;

    if (cart.length === 0) return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
            <Link href="/" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200">
                Start Shopping
            </Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
                    {cart.map((item) => (
                        <div key={item._id} className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-6 items-start">
                            <div className="relative w-24 h-24 bg-gray-50 rounded-xl flex-shrink-0 border border-gray-100">
                                {item.variant?.images?.[0] || item.product?.variants?.[0]?.images?.[0] ? (
                                    <Image
                                        src={item.variant?.images?.[0] || item.product.variants[0].images[0]}
                                        alt={item.product?.title || 'Product'}
                                        fill
                                        className="object-contain p-2"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-300">
                                        <ShoppingBag size={32} />
                                    </div>
                                )}
                            </div>

                            <div className="flex-grow">
                                <h3 className="text-lg font-bold text-gray-900">{item.product.title}</h3>
                                <p className="text-sm text-gray-500 mb-1">{item.variant.storage} | {item.variant.color}</p>

                                {item.planDetails && (
                                    <div className="mt-2 inline-block bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                                        <span className="text-xs font-semibold text-blue-700">
                                            EMI: ₹{Math.round((item.variant.price * (1 + (item.planDetails.interestRate / 100) * (item.planDetails.months / 12))) / item.planDetails.months).toLocaleString('en-IN')}/mo
                                            for {item.planDetails.months} months
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col items-end gap-4">
                                <span className="text-xl font-bold text-gray-900">₹{item.variant.price.toLocaleString('en-IN')}</span>
                                <button
                                    onClick={() => removeItem(item._id)}
                                    className="flex items-center gap-1 text-red-500 hover:text-red-600 text-sm font-medium"
                                >
                                    <Trash2 size={16} /> Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="p-8 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-sm text-gray-500">
                            * Final EMI approval subject to bank checks.
                        </div>
                        <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg">
                            Proceed to Checkout <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

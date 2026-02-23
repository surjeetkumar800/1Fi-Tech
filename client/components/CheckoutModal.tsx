'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X, ShoppingBag, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { Product, EMIPlan, Variant } from '@/types';
import Link from 'next/link';
import Image from 'next/image';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
    variant: Variant;
    plan: EMIPlan;
}

export default function CheckoutModal({ isOpen, onClose, product, variant, plan }: CheckoutModalProps) {
    if (!plan || !variant) return null;

    const monthlyAmount = Math.round((variant.price * (1 + (plan.interestRate / 100) * (plan.months / 12))) / plan.months);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4"
                        onClick={onClose}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="bg-white rounded-[2rem] w-full max-w-xl overflow-hidden relative shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header Gradient */}
                            <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white"
                                >
                                    <X size={20} />
                                </button>

                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                                    <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border-4 border-white">
                                        <CheckCircle2 className="text-green-500 w-12 h-12" />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-14 pb-10 px-8 lg:px-12 text-center">
                                <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Order Confirmed!</h2>
                                <p className="text-gray-500 text-lg mb-8 font-medium">Your premium device is on its way.</p>

                                {/* Order Summary Card */}
                                <div className="bg-gray-50 rounded-[1.5rem] p-6 text-left mb-8 border border-gray-100 shadow-sm">
                                    <div className="flex gap-6 items-center">
                                        <div className="relative w-24 h-24 flex-shrink-0 bg-white rounded-xl p-2 border border-gray-100">
                                            <Image src={variant.images[0]} alt="Product" fill className="object-contain" />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-bold text-gray-900 text-lg leading-tight">{product.title}</h4>
                                                    <p className="text-sm text-gray-500 font-medium">{variant.storage} | {variant.color}</p>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-xl font-black text-blue-600">
                                                        ₹{monthlyAmount.toLocaleString('en-IN')}
                                                    </div>
                                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Per Month</p>
                                                </div>
                                            </div>

                                            <div className="mt-4 flex items-center gap-4 text-xs font-bold text-gray-600">
                                                <span className="bg-white px-2 py-1 rounded border border-gray-200">{plan.months} Months Tenure</span>
                                                <span className="bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100">{plan.interestRate}% Interest</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Features/Trust Badges */}
                                <div className="grid grid-cols-3 gap-4 mb-10">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                                            <Truck size={20} />
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fast Delivery</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Secure Payment</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                                            <ShoppingBag size={20} />
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Original Goods</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <Link
                                        href="/"
                                        className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-[0_10px_20px_-5px_rgba(37,99,235,0.3)] group"
                                    >
                                        Continue Shopping <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <button
                                        onClick={onClose}
                                        className="w-full bg-white text-gray-500 font-bold py-3 hover:text-gray-900 transition-colors"
                                    >
                                        Back to details
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

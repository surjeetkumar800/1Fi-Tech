'use client';

import { useState } from 'react';
import { Product, Variant } from '@/types';
import ProductGallery from '@/components/ProductGallery';
import ProductDetails from '@/components/ProductDetails';
import EMIPlans from '@/components/EMIPlans';
import CheckoutModal from '@/components/CheckoutModal';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface ProductPageContentProps {
    product: Product;
}

export default function ProductPageContent({ product }: ProductPageContentProps) {
    const [selectedVariant, setSelectedVariant] = useState<Variant>(product.variants[0]);
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const { addItem } = useCart();
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    const selectedPlan = product.emiPlans.find(p => p._id === selectedPlanId);

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }
        if (!selectedPlan) return;
        await addItem({
            productId: product._id,
            variant: selectedVariant,
            planId: selectedPlan._id,
            planDetails: selectedPlan,
            quantity: 1
        });
        alert('Added to cart!');
    };

    const handleBuyNow = () => {
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }
        if (selectedPlanId) {
            setIsCheckoutOpen(true);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-6">
                    <Link href="/" className="inline-flex items-center text-gray-500 hover:text-gray-900 transition-colors gap-2 font-medium">
                        <ArrowLeft size={20} />
                        Back to Products
                    </Link>
                </div>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 p-6 lg:p-12">

                        {/* Left Column: Gallery */}
                        <div className="space-y-8">
                            <ProductGallery images={selectedVariant.images} />

                            <div className="hidden lg:block text-center text-sm text-gray-500">
                                <p>Images are for illustration purposes only.</p>
                            </div>
                        </div>

                        {/* Right Column: Details & EMI */}
                        <div className="space-y-8">
                            <ProductDetails
                                product={product}
                                selectedVariant={selectedVariant}
                                onVariantChange={setSelectedVariant}
                            />

                            <div className="h-px bg-gray-100" />

                            <EMIPlans
                                plans={product.emiPlans}
                                selectedPlan={selectedPlanId}
                                onSelect={setSelectedPlanId}
                                price={selectedVariant.price}
                            />

                            <div className="pt-6 flex gap-4">
                                <motion.button
                                    whileHover={selectedPlanId ? { scale: 1.02 } : {}}
                                    whileTap={selectedPlanId ? { scale: 0.98 } : {}}
                                    disabled={!selectedPlanId}
                                    onClick={handleBuyNow}
                                    className={`flex-1 py-4 text-lg font-bold rounded-xl shadow-lg transition-all ${selectedPlanId
                                        ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-200'
                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    {isAuthenticated ? (selectedPlanId ? 'Buy Now' : 'Select EMI') : 'Login to Buy'}
                                </motion.button>
                                <motion.button
                                    whileHover={selectedPlanId ? { scale: 1.02 } : {}}
                                    whileTap={selectedPlanId ? { scale: 0.98 } : {}}
                                    disabled={!selectedPlanId}
                                    onClick={handleAddToCart}
                                    className={`flex-1 py-4 text-lg font-bold rounded-xl border-2 transition-all ${selectedPlanId
                                        ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                                        : 'border-gray-200 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    {isAuthenticated ? 'Add to Cart' : 'Login First'}
                                </motion.button>
                            </div>
                            {!selectedPlanId && <p className="text-center text-sm font-medium text-red-500 mt-3 bg-red-50 p-2 rounded-lg border border-red-100">Please select an EMI plan to proceed.</p>}
                            {!isAuthenticated && selectedPlanId && <p className="text-center text-sm font-medium text-blue-600 mt-3">You will be asked to login during checkout.</p>}
                        </div>
                    </div>
                </div>
            </div>

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                product={product}
                variant={selectedVariant}
                plan={selectedPlan!}
            />
        </div>
    );
}

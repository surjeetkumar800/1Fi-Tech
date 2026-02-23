'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Product, Variant } from '@/types';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface ProductDetailsProps {
    product: Product;
    selectedVariant: Variant;
    onVariantChange: (variant: Variant) => void;
}

export default function ProductDetails({ product, selectedVariant, onVariantChange }: ProductDetailsProps) {

    // Group variants by storage (assuming color varies per storage or vice verca). 
    // Actually, usually variants are combinations. 
    // For simplicity, let's just list available colors and storages based on the variants list.

    // Get unique storages
    const storages = Array.from(new Set(product.variants.map(v => v.storage)));
    // Get unique colors
    const colors = Array.from(new Set(product.variants.map(v => v.color)));

    // This simple logic assumes full combo availability or just selects the first match.
    // A better way is to filter available options based on selection.

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                <p className="text-gray-500 mt-1">{selectedVariant.storage} | {selectedVariant.color}</p>
            </div>

            <div className="space-y-1">
                <h2 className="text-4xl font-bold text-gray-900">₹{selectedVariant.price.toLocaleString('en-IN')}</h2>
                <p className="text-lg text-gray-500 line-through">₹{selectedVariant.mrp.toLocaleString('en-IN')}</p>
            </div>

            <div className="space-y-4">
                <div>
                    <span className="text-sm font-medium text-gray-900">Storage</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {storages.map(storage => {
                            const isSelected = selectedVariant.storage === storage;
                            // Check if this storage is compatible with current color? 
                            // For now simple switch: find first variant with this storage.
                            const isAvailable = product.variants.some(v => v.storage === storage);

                            return (
                                <button
                                    key={storage}
                                    disabled={!isAvailable}
                                    onClick={() => {
                                        const newVariant = product.variants.find(v => v.storage === storage && v.color === selectedVariant.color)
                                            || product.variants.find(v => v.storage === storage);
                                        if (newVariant) onVariantChange(newVariant);
                                    }}
                                    className={cn(
                                        "px-4 py-2 rounded-lg border text-sm font-medium transition-all",
                                        isSelected ? "border-blue-600 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-700 hover:border-gray-300"
                                    )}
                                >
                                    {storage}
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div>
                    <span className="text-sm font-medium text-gray-900">Color</span>
                    <div className="flex flex-wrap gap-3 mt-2">
                        {colors.map(color => {
                            const isSelected = selectedVariant.color === color;
                            return (
                                <button
                                    key={color}
                                    onClick={() => {
                                        const newVariant = product.variants.find(v => v.color === color && v.storage === selectedVariant.storage)
                                            || product.variants.find(v => v.color === color);
                                        if (newVariant) onVariantChange(newVariant);
                                    }}
                                    className={cn(
                                        "relative h-10 w-10 rounded-full border-2 transition-all flex items-center justify-center",
                                        isSelected ? "border-blue-600 scale-110" : "border-transparent hover:scale-105"
                                    )}
                                    style={{ backgroundColor: getColorHex(color) }}
                                    title={color}
                                >
                                    {isSelected && <Check size={16} className={cn("text-white drop-shadow-md", color.toLowerCase() === 'white' || color.toLowerCase() === 'silver' ? 'text-black' : '')} />}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
                <ul className="space-y-2 text-sm text-gray-600">
                    {product.features?.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                            {feature}
                        </li>
                    ))}
                    {!product.features && (
                        <>
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-blue-500" />Dispatch in 24 hours</li>
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-blue-500" />Free Shipping</li>
                        </>
                    )}
                </ul>
            </div>
        </div>
    );
}

// Helper for demo colors
function getColorHex(name: string): string {
    const map: Record<string, string> = {
        'Silver': '#e2e4e1',
        'Titanium': '#8e8e93',
        'Titanium Grey': '#808080',
        'Titanium Black': '#333333',
        'Flowy Emerald': '#008f5d',
        'Black': '#000000',
        'Blue': '#0000ff'
    };
    return map[name] || '#cccccc';
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
    images: string[];
}

// Utility for class merging if not present yet
// I will assume clsx and tailwind-merge are installed (they are) and utils is created or I'll just inline it here for now or fix imports.
// Wait, I didn't create @/lib/utils. I should check or create it. 
// Standard Next.js cn utility:
/*
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
*/
// I'll create this file as well in the same turn.

export default function ProductGallery({ images }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    if (!images || images.length === 0) return <div className="aspect-square bg-gray-100 rounded-2xl" />;

    return (
        <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-gray-50 border border-gray-100">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedImage}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="h-full w-full flex items-center justify-center p-8"
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src={images[selectedImage]}
                                alt="Product"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide justify-center">
                {images.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={cn(
                            "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300",
                            selectedImage === idx ? "border-blue-600 scale-105" : "border-transparent bg-gray-50 hover:bg-gray-100"
                        )}
                    >
                        <div className="absolute inset-0 p-2">
                            <Image src={img} alt="Thumbnail" fill className="object-contain" />
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}

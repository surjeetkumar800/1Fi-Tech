'use client';

import { useState, useEffect } from 'react';
import { getProducts } from '@/lib/api';
import { Product } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '@/components/SearchBar';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data);
      setFilteredProducts(data);
      setLoading(false);
    });
  }, []);

  const handleSearch = (query: string) => {
    const lower = query.toLowerCase();
    const filtered = products.filter(p =>
      p.title.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower)
    );
    setFilteredProducts(filtered);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h3 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
            Premium EMI Store
          </h3>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Discover the latest technology with our flexible EMI plans backed by mutual funds. Upgrade your lifestyle today.
          </p>
        </div>

        <SearchBar onSearch={handleSearch} />

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <Link href={`/products/${product.slug}`} key={product._id} className="group h-full bg-red-500">
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-gray-100 h-full flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full mb-6 bg-gray-50 rounded-2xl overflow-hidden p-6 group-hover:bg-blue-50/30 transition-colors">
                      <Image
                        src={product.variants[0].images[0]}
                        alt={product.title}
                        fill
                        className="object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex-grow">
                      <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{product.title}</h2>
                      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Starting from</span>
                        <span className="text-lg font-bold text-gray-900">₹{product.variants[0].price.toLocaleString('en-IN')}</span>
                      </div>
                      <span className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold shadow-md shadow-blue-200 group-hover:bg-blue-700 transition-colors">
                        View Options
                      </span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

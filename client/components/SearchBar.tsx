'use client';

import { Search } from 'lucide-react';

interface SearchBarProps {
    onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
    return (
        <div className="relative max-w-lg mx-auto mb-12">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
                type="text"
                className="block w-full pl-11 pr-4 py-4 border-none rounded-2xl bg-white shadow-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 text-lg transition-shadow"
                placeholder="Search for smartphones..."
                onChange={(e) => onSearch(e.target.value)}
            />
        </div>
    );
}

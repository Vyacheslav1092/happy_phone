'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Navigation: React.FC = () => {
    const pathname = usePathname();

    return (
        <nav className="bg-white shadow-sm border-b">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="text-xl font-bold text-blue-600">
                        Доставка
                    </Link>
                    <div className="flex gap-4">
                        <Link
                            href="/"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                pathname === '/'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            Новая заявка
                        </Link>
                        <Link
                            href="/orders"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                pathname === '/orders'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            История заявок
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};
'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';

interface OrderSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export const OrderSearch: React.FC<OrderSearchProps> = ({ value, onChange }) => {
    return (
        <div className="relative">
            <Input
                type="text"
                placeholder="Поиск по имени получателя или городу..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pl-10"
            />
            <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
            </svg>
        </div>
    );
};
'use client';

import React from 'react';
import { CARGO_TYPES, CargoType } from '@/lib/types/order';

interface OrderFiltersProps {
    selectedType: CargoType | 'all';
    onTypeChange: (type: CargoType | 'all') => void;
}

export const OrderFilters: React.FC<OrderFiltersProps> = ({ selectedType, onTypeChange }) => {
    return (
        <div className="flex gap-2 flex-wrap">
            <button
                onClick={() => onTypeChange('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedType === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
                Все
            </button>
            {Object.entries(CARGO_TYPES).map(([value, label]) => (
                <button
                    key={value}
                    onClick={() => onTypeChange(value as CargoType)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedType === value
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
};
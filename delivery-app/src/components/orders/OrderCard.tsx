'use client';

import React from 'react';
import Link from 'next/link';
import { Order, CARGO_TYPES, ORDER_STATUSES } from '@/lib/types/order';

interface OrderCardProps {
    order: Order;
    onDelete: (id: string) => void;
}

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

export const OrderCard: React.FC<OrderCardProps> = ({ order, onDelete }) => {
    const [formattedDate, setFormattedDate] = React.useState('');

    React.useEffect(() => {
        setFormattedDate(new Date(order.createdAt).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }));
    }, [order.createdAt]);

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
                <Link href={`/orders/${order.id}`} className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">{order.sender.city}</span>
                        <span className="text-gray-400">→</span>
                        <span className="font-semibold">{order.receiver.city}</span>
                    </div>
                    <p className="text-sm text-gray-600">
                        Отправитель: {order.sender.name}
                    </p>
                    <p className="text-sm text-gray-600">
                        Тип груза: {CARGO_TYPES[order.receiver.cargoType]}
                    </p>
                    {formattedDate && (
                        <p className="text-xs text-gray-400 mt-2">{formattedDate}</p>
                    )}
                </Link>

                <button
                    onClick={() => onDelete(order.id)}
                    className="ml-4 p-2 text-gray-400 hover:text-red-600 transition-colors"
                    aria-label="Удалить заявку"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            <div className="flex justify-between items-center">
        <span className={`text-xs px-2 py-1 rounded-full ${statusColors[order.status]}`}>
          {ORDER_STATUSES[order.status]}
        </span>
            </div>
        </div>
    );
};
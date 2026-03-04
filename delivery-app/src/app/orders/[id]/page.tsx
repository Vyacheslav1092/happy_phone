'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useOrders } from '@/contexts/OrderContext';
import { CARGO_TYPES, ORDER_STATUSES } from '@/lib/types/order';

export default function OrderDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { getOrder } = useOrders();

    const order = getOrder(params.id as string);

    if (!order) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 mb-4">Заявка не найдена</p>
                <Link
                    href="/orders"
                    className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                    Вернуться к списку заявок
                </Link>
            </div>
        );
    }

    const formattedDate = new Date(order.createdAt).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <div className="bg-white rounded-lg shadow-sm p-6">
            <button
                onClick={() => router.back()}
                className="mb-6 text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Назад
            </button>

            <h1 className="text-2xl font-bold mb-6">Детали заявки</h1>

            <div className="space-y-6">
                <div>
          <span className={`text-sm px-3 py-1 rounded-full ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
          }`}>
            {ORDER_STATUSES[order.status]}
          </span>
                    <p className="text-sm text-gray-500 mt-2">Создано: {formattedDate}</p>
                </div>

                <div className="border-t border-b py-4">
                    <h2 className="font-semibold text-lg mb-3">Маршрут</h2>
                    <div className="flex items-center gap-4">
                        <div className="flex-1 text-right">
                            <p className="font-medium">{order.sender.city}</p>
                            <p className="text-sm text-gray-500">Отправление</p>
                        </div>
                        <div className="text-gray-400">→</div>
                        <div className="flex-1">
                            <p className="font-medium">{order.receiver.city}</p>
                            <p className="text-sm text-gray-500">Назначение</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h2 className="font-semibold text-lg mb-3">Отправитель</h2>
                        <div className="space-y-2">
                            <p>
                                <span className="text-sm text-gray-500">Имя:</span>
                                <br />
                                <span className="font-medium">{order.sender.name}</span>
                            </p>
                            <p>
                                <span className="text-sm text-gray-500">Телефон:</span>
                                <br />
                                <span className="font-medium">{order.sender.phone}</span>
                            </p>
                        </div>
                    </div>

                    <div>
                        <h2 className="font-semibold text-lg mb-3">Получатель и посылка</h2>
                        <div className="space-y-2">
                            <p>
                                <span className="text-sm text-gray-500">Имя получателя:</span>
                                <br />
                                <span className="font-medium">{order.receiver.name}</span>
                            </p>
                            <p>
                                <span className="text-sm text-gray-500">Тип груза:</span>
                                <br />
                                <span className="font-medium">{CARGO_TYPES[order.receiver.cargoType]}</span>
                            </p>
                            <p>
                                <span className="text-sm text-gray-500">Вес:</span>
                                <br />
                                <span className="font-medium">{order.receiver.weight} кг</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
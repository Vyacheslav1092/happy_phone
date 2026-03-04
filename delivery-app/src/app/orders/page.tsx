'use client';

import React, { useState, useMemo } from 'react';
import { OrderCard } from '@/components/orders/OrderCard';
import { OrderFilters } from '@/components/orders/OrderFilters';
import { OrderSearch } from '@/components/orders/OrderSearch';
import { Dialog } from '@/components/ui/Dialog';
import { useOrders } from '@/contexts/OrderContext';
import { CargoType } from '@/lib/types/order';

export default function OrdersPage() {
    const { orders, deleteOrder } = useOrders();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState<CargoType | 'all'>('all');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            // Поиск
            const matchesSearch = searchQuery === '' ||
                order.receiver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                order.receiver.city.toLowerCase().includes(searchQuery.toLowerCase());

            // Фильтр по типу груза
            const matchesType = selectedType === 'all' || order.receiver.cargoType === selectedType;

            return matchesSearch && matchesType;
        });
    }, [orders, searchQuery, selectedType]);

    const handleDeleteClick = (id: string) => {
        setOrderToDelete(id);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (orderToDelete) {
            deleteOrder(orderToDelete);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm p-6">
            <h1 className="text-2xl font-bold">История заявок</h1>

            <div className="space-y-4 mb-8">
                <OrderSearch value={searchQuery} onChange={setSearchQuery} />
                <OrderFilters selectedType={selectedType} onTypeChange={setSelectedType} />
            </div>

            {filteredOrders.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">Заявок не найдено</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredOrders.map(order => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            onDelete={handleDeleteClick}
                        />
                    ))}
                </div>
            )}

            <Dialog
                isOpen={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Удаление заявки"
                message="Вы уверены, что хотите удалить эту заявку? Это действие нельзя отменить."
                confirmText="Удалить"
                cancelText="Отмена"
            />
        </div>
    );
}
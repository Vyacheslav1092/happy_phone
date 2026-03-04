'use client';

import React, { createContext, useContext } from 'react';
import { Order, OrderFormData } from '@/lib/types/order';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

interface OrderContextType {
    orders: Order[];
    addOrder: (orderData: OrderFormData) => void;
    deleteOrder: (id: string) => void;
    getOrder: (id: string) => Order | undefined;
    updateOrderStatus: (id: string, status: Order['status']) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
    const [orders, setOrders] = useLocalStorage<Order[]>('orders', []);

    const addOrder = (orderData: OrderFormData) => {
        const newOrder: Order = {
            id: uuidv4(),
            ...orderData,
            createdAt: new Date().toISOString(),
            status: 'pending',
        };
        setOrders([newOrder, ...orders]);
    };

    const deleteOrder = (id: string) => {
        setOrders(orders.filter(order => order.id !== id));
    };

    const getOrder = (id: string) => {
        return orders.find(order => order.id === id);
    };

    const updateOrderStatus = (id: string, status: Order['status']) => {
        setOrders(orders.map(order =>
            order.id === id ? { ...order, status } : order
        ));
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder, deleteOrder, getOrder, updateOrderStatus }}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrders() {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error('useOrders должен быть использован в OrderProvider');
    }
    return context;
}
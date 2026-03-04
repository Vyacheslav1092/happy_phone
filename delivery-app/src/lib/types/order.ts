export type CargoType = 'documents' | 'fragile' | 'regular';

export interface SenderInfo {
    name: string;
    phone: string;
    city: string;
}

export interface ReceiverInfo {
    name: string;
    city: string;
    cargoType: CargoType;
    weight: number;
}

export interface Order {
    id: string;
    sender: SenderInfo;
    receiver: ReceiverInfo;
    createdAt: string;
    status: 'pending' | 'delivered' | 'cancelled';
    termsAccepted: boolean;
}

export type OrderFormData = {
    sender: SenderInfo;
    receiver: ReceiverInfo;
    termsAccepted: boolean;
};

export const CARGO_TYPES: Record<CargoType, string> = {
    documents: 'Документы',
    fragile: 'Хрупкое',
    regular: 'Обычное',
};

export const ORDER_STATUSES: Record<Order['status'], string> = {
    pending: 'В обработке',
    delivered: 'Доставлено',
    cancelled: 'Отменено',
};
import { z } from 'zod';

export const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

export const senderSchema = z.object({
    name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
    phone: z.string().regex(phoneRegex, 'Формат: +7 (999) 999-99-99'),
    city: z.string().min(1, 'Город обязателен'),
});

export const receiverSchema = z.object({
    name: z.string().min(1, 'Имя получателя обязательно'),
    city: z.string().min(1, 'Город назначения обязателен'),
    cargoType: z.enum(['documents', 'fragile', 'regular']),
    weight: z.number()
        .min(0.1, 'Вес должен быть не менее 0.1 кг')
        .max(30, 'Вес не может превышать 30 кг'),
});

export const orderSchema = z.object({
    sender: senderSchema,
    receiver: receiverSchema,
    termsAccepted: z.boolean().refine(val => val === true, {
        message: 'Необходимо принять условия',
    }),
});
'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { SenderInfo } from '@/lib/types/order';
import { senderSchema } from '@/lib/schemas/orderSchemas';
import { formatPhoneNumber } from '@/lib/utils/validation';
import { z } from 'zod';

interface StepOneProps {
    data: SenderInfo;
    onUpdate: (data: Partial<SenderInfo>) => void;
    onNext: () => void;
}

export const StepOne: React.FC<StepOneProps> = ({ data, onUpdate, onNext }) => {
    const [errors, setErrors] = useState<Partial<Record<keyof SenderInfo, string>>>({});

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhoneNumber(e.target.value);
        onUpdate({ phone: formatted });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        try {
            senderSchema.parse(data);
            setErrors({});
            onNext();
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formattedErrors: Record<string, string> = {};
                error.errors.forEach((err) => {
                    if (err.path[0]) {
                        formattedErrors[err.path[0] as string] = err.message;
                    }
                });
                setErrors(formattedErrors);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Имя отправителя"
                value={data.name}
                onChange={(e) => onUpdate({ name: e.target.value })}
                error={errors.name}
                placeholder="Введите имя"
            />

            <Input
                label="Телефон"
                value={data.phone}
                onChange={handlePhoneChange}
                error={errors.phone}
                placeholder="+7 (999) 999-99-99"
            />

            <Input
                label="Город отправления"
                value={data.city}
                onChange={(e) => onUpdate({ city: e.target.value })}
                error={errors.city}
                placeholder="Введите город"
            />

            <div className="flex justify-end">
                <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Далее
                </button>
            </div>
        </form>
    );
};
'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ReceiverInfo, CARGO_TYPES } from '@/lib/types/order';
import { receiverSchema } from '@/lib/schemas/orderSchemas';
import { z } from 'zod';

interface StepTwoProps {
    data: ReceiverInfo;
    senderCity: string;
    onUpdate: (data: Partial<ReceiverInfo>) => void;
    onNext: () => void;
    onPrev: () => void;
}

export const StepTwo: React.FC<StepTwoProps> = ({
                                                                data,
                                                                senderCity,
                                                                onUpdate,
                                                                onNext,
                                                                onPrev,
                                                            }) => {
    const [errors, setErrors] = useState<Partial<Record<keyof ReceiverInfo, string>>>({});

    const cargoTypeOptions = Object.entries(CARGO_TYPES).map(([value, label]) => ({
        value,
        label,
    }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (data.city === senderCity) {
            setErrors({ city: 'Город назначения не может совпадать с городом отправления' });
            return;
        }

        try {
            receiverSchema.parse(data);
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
                label="Имя получателя"
                value={data.name}
                onChange={(e) => onUpdate({ name: e.target.value })}
                error={errors.name}
                placeholder="Введите имя получателя"
            />

            <Input
                label="Город назначения"
                value={data.city}
                onChange={(e) => onUpdate({ city: e.target.value })}
                error={errors.city}
                placeholder="Введите город назначения"
            />

            <Select
                label="Тип груза"
                value={data.cargoType}
                onChange={(e) => onUpdate({ cargoType: e.target.value as any })}
                options={cargoTypeOptions}
                error={errors.cargoType}
            />

            <Input
                label="Вес (кг)"
                type="number"
                step="0.1"
                min="0.1"
                max="30"
                value={data.weight}
                onChange={(e) => onUpdate({ weight: parseFloat(e.target.value) || 0 })}
                error={errors.weight}
            />

            <div className="flex justify-between">
                <button
                    type="button"
                    onClick={onPrev}
                    className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                    Назад
                </button>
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
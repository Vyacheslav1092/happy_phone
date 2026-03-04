'use client';

import React from 'react';
import { OrderFormData, CARGO_TYPES } from '@/lib/types/order';

interface StepThreeProps {
    data: OrderFormData;
    onTermsChange: (accepted: boolean) => void;
    onSubmit: () => void;
    onPrev: () => void;
}

export const StepThree: React.FC<StepThreeProps> = ({
                                                              data,
                                                              onTermsChange,
                                                              onSubmit,
                                                              onPrev,
                                                          }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.termsAccepted) {
            onSubmit();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <h3 className="font-semibold text-lg">Данные отправителя</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-600">Имя</p>
                        <p className="font-medium">{data.sender.name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Телефон</p>
                        <p className="font-medium">{data.sender.phone}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Город отправления</p>
                        <p className="font-medium">{data.sender.city}</p>
                    </div>
                </div>

                <h3 className="font-semibold text-lg mt-6">Данные получателя и посылки</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-600">Имя получателя</p>
                        <p className="font-medium">{data.receiver.name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Город назначения</p>
                        <p className="font-medium">{data.receiver.city}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Тип груза</p>
                        <p className="font-medium">{CARGO_TYPES[data.receiver.cargoType]}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Вес</p>
                        <p className="font-medium">{data.receiver.weight} кг</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center">
                <input
                    type="checkbox"
                    id="terms"
                    checked={data.termsAccepted}
                    onChange={(e) => onTermsChange(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                    Я согласен с условиями обработки заказа
                </label>
            </div>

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
                    disabled={!data.termsAccepted}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-green-300"
                >
                    Отправить заявку
                </button>
            </div>
        </form>
    );
};
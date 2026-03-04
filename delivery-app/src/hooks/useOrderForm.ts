'use client';

import { useState } from 'react';
import { SenderInfo, ReceiverInfo, OrderFormData } from '@/lib/types/order';

const initialSender: SenderInfo = {
    name: '',
    phone: '',
    city: '',
};

const initialReceiver: ReceiverInfo = {
    name: '',
    city: '',
    cargoType: 'regular',
    weight: 1,
};

export function useOrderForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const [senderInfo, setSenderInfo] = useState<SenderInfo>(initialSender);
    const [receiverInfo, setReceiverInfo] = useState<ReceiverInfo>(initialReceiver);
    const [termsAccepted, setTermsAccepted] = useState(false);

    const updateSenderInfo = (data: Partial<SenderInfo>) => {
        setSenderInfo(prev => ({ ...prev, ...data }));
    };

    const updateReceiverInfo = (data: Partial<ReceiverInfo>) => {
        setReceiverInfo(prev => ({ ...prev, ...data }));
    };

    const nextStep = () => {
        setCurrentStep(prev => Math.min(prev + 1, 3));
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const resetForm = () => {
        setSenderInfo(initialSender);
        setReceiverInfo(initialReceiver);
        setTermsAccepted(false);
        setCurrentStep(1);
    };

    const getFormData = (): OrderFormData => ({
        sender: senderInfo,
        receiver: receiverInfo,
        termsAccepted,
    });

    return {
        currentStep,
        senderInfo,
        receiverInfo,
        termsAccepted,
        setTermsAccepted,
        updateSenderInfo,
        updateReceiverInfo,
        nextStep,
        prevStep,
        resetForm,
        getFormData,
    };
}
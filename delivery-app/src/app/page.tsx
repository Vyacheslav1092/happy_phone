'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Stepper } from '@/components/ui/Stepper';
import { StepOne } from '@/components/forms/StepOne';
import { StepTwo } from '@/components/forms/StepTwo';
import { StepThree } from '@/components/forms/StepThree';
import { useOrderForm } from '@/hooks/useOrderForm';
import { useOrders } from '@/contexts/OrderContext';

const steps = ['Отправитель', 'Получатель', 'Подтверждение'];

export default function Home() {
  const router = useRouter();
  const { addOrder } = useOrders();
  const {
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
  } = useOrderForm();

  const handleSubmit = () => {
    addOrder(getFormData());
    resetForm();
    router.push('/orders');
  };

  return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold mb-6">Оформление заявки на доставку</h1>

        <Stepper currentStep={currentStep} steps={steps} />

        {currentStep === 1 && (
            <StepOne
                data={senderInfo}
                onUpdate={updateSenderInfo}
                onNext={nextStep}
            />
        )}

        {currentStep === 2 && (
            <StepTwo
                data={receiverInfo}
                senderCity={senderInfo.city}
                onUpdate={updateReceiverInfo}
                onNext={nextStep}
                onPrev={prevStep}
            />
        )}

        {currentStep === 3 && (
            <StepThree
                data={{
                  sender: senderInfo,
                  receiver: receiverInfo,
                  termsAccepted,
                }}
                onTermsChange={setTermsAccepted}
                onSubmit={handleSubmit}
                onPrev={prevStep}
            />
        )}
      </div>
  );
}
'use client';

import React from 'react';

interface StepperProps {
    currentStep: number;
    steps: string[];
}

export const Stepper: React.FC<StepperProps> = ({currentStep, steps}) => {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                    <React.Fragment key={step}>
                        <div className="flex flex-col items-center">
                            <div
                                className={`
                  w-8 h-8 rounded-full flex items-center justify-center font-semibold
                  ${index + 1 <= currentStep
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                }
                `}
                            >
                                {index + 1}
                            </div>
                            <span className="text-sm mt-1 text-gray-600">{step}</span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`
                  flex-1 h-1 mx-2
                  ${index + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'}
                `}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};
'use client';

import { useState } from 'react';
import { ArrowRight, ArrowLeft, Coins, TrendingUp, Target } from 'lucide-react';
import { useRouter } from 'next/navigation';

const steps = [
  {
    title: 'Welcome to Runda',
    description: 'Save money effortlessly with automatic round-ups on every purchase.',
    icon: Coins,
    detail: 'Every time you spend money, we round up to the nearest euro and save the difference for you.',
  },
  {
    title: 'Watch Your Savings Grow',
    description: 'Small amounts add up faster than you think.',
    icon: TrendingUp,
    detail: 'A €0.50 round-up 10 times a day = €5/day = €1,825/year in savings.',
  },
  {
    title: 'Set Your Goals',
    description: 'Save for what matters to you.',
    icon: Target,
    detail: 'Vacation, emergency fund, new car — create goals and track your progress in real-time.',
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-2xl w-full space-y-8">
        {/* Progress indicator */}
        <div className="flex gap-2 justify-center">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'w-8 bg-primary'
                  : index < currentStep
                  ? 'w-2 bg-primary/50'
                  : 'w-2 bg-border'
              }`}
            />
          ))}
        </div>

        {/* Step content */}
        <div className="text-center space-y-6 animate-fade-in">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-12 h-12 text-primary" />
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-semibold">
            {currentStepData.title}
          </h1>

          <p className="text-xl text-text-secondary max-w-xl mx-auto">
            {currentStepData.description}
          </p>

          <div className="card text-left max-w-lg mx-auto">
            <p className="text-text-secondary">
              {currentStepData.detail}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 justify-between items-center pt-8">
          <button
            onClick={handleBack}
            className={`btn-secondary inline-flex items-center gap-2 ${
              currentStep === 0 ? 'invisible' : ''
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <button onClick={handleNext} className="btn-primary inline-flex items-center gap-2">
            {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Skip */}
        <div className="text-center">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-text-tertiary hover:text-text-secondary transition-colors"
          >
            Skip tutorial
          </button>
        </div>
      </div>
    </div>
  );
}

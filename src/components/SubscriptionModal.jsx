import React from 'react';
import { X, Check, Crown } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export default function SubscriptionModal({ onClose }) {
  const { subscriptionTier, upgradeSubscription } = useSubscription();

  const plans = [
    {
      id: 'freeloader',
      name: 'Freeloader',
      price: 'Free',
      features: [
        'Basic music recommendations',
        'Limited playlist generation',
        'Ad-supported experience',
      ],
      color: 'border-textSecondary',
      buttonColor: 'btn-secondary',
    },
    {
      id: 'groovemaster',
      name: 'Groove Master',
      price: '$5/month',
      features: [
        'Full AI recommendations',
        'Unlimited playlist generation',
        'No ads',
        'Advanced mood analysis',
      ],
      color: 'border-accent',
      buttonColor: 'btn-primary',
      popular: true,
    },
    {
      id: 'maestro',
      name: 'Maestro',
      price: '$10/month',
      features: [
        'Everything in Groove Master',
        'Music creation tools',
        'Audio effects & filters',
        'Priority support',
      ],
      color: 'border-yellow-400',
      buttonColor: 'btn-primary',
    },
  ];

  const handleUpgrade = (planId) => {
    upgradeSubscription(planId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative bg-surface rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Crown className="w-6 h-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold text-textPrimary">Choose Your Plan</h2>
          </div>
          <button onClick={onClose} className="text-textSecondary hover:text-textPrimary">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`
                relative border-2 rounded-lg p-6 transition-all
                ${plan.color}
                ${subscriptionTier === plan.id ? 'bg-primary/10' : 'bg-bg/50'}
              `}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-textPrimary mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-primary mb-1">{plan.price}</div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-textSecondary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleUpgrade(plan.id)}
                disabled={subscriptionTier === plan.id}
                className={`
                  w-full btn ${plan.buttonColor}
                  ${subscriptionTier === plan.id ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                {subscriptionTier === plan.id ? 'Current Plan' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-textSecondary text-sm">
            All plans include 14-day free trial. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
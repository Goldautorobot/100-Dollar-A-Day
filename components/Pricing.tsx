import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PLANS } from '../constants';
import { Plan } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import CheckoutModal from './CheckoutModal';

// Fix: Define component props with an interface and use React.FC to correctly handle the 'key' prop.
interface PlanCardProps {
  plan: Plan;
  onSelect: (plan: Plan) => void;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, onSelect }) => {
  return (
    <Card className={`h-full flex flex-col p-8 border-2 transition-all duration-300
      ${plan.highlight ? 'bg-brand-gold/5 border-brand-gold shadow-2xl shadow-brand-gold/10' : 'bg-brand-gray border-gray-800 hover:border-brand-gold/50'}`}>
        {plan.highlight && (
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-gold text-brand-dark px-3 py-1 rounded-full text-sm font-semibold">
                Most Popular
            </div>
        )}
      <div className="flex-grow">
        <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
        <p className={`mt-4 ${plan.highlight ? 'text-brand-gold' : 'text-gray-400'}`}>{plan.type}</p>
        <p className="mt-2">
          <span className="text-5xl font-extrabold text-white">${plan.price}</span>
        </p>
        <ul className="mt-8 space-y-4">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="flex-shrink-0 h-6 w-6 text-green-500 mr-3" />
              <span className="text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10">
        <Button onClick={() => onSelect(plan)} className="w-full" variant={plan.highlight ? 'primary' : 'outline'}>
          {plan.ctaText}
        </Button>
      </div>
    </Card>
  );
};


const Pricing = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

    const handlePlanSelect = (plan: Plan) => {
        setSelectedPlan(plan);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedPlan(null);
    };

    return (
        <section className="py-20 bg-brand-dark" id="pricing">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Choose Your Plan</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">One-time payment for lifetime access. No monthly fees, ever.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {PLANS.map(plan => (
                        <PlanCard key={plan.id} plan={plan} onSelect={handlePlanSelect} />
                    ))}
                </div>
            </div>
            {selectedPlan && <CheckoutModal isOpen={isModalOpen} onClose={handleCloseModal} plan={selectedPlan} />}
        </section>
    );
};

export default Pricing;
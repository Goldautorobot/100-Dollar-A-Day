
import React from 'react';
import { ShoppingCart, Send, Download } from 'lucide-react';
import { Card } from './ui/Card';

const StepCard = ({ icon: Icon, title, description, step }: { icon: React.ElementType, title: string, description: string, step: number }) => (
    <Card className="bg-brand-gray border border-gray-800 p-8 text-center h-full relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-dark rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl border-4 border-brand-gray">
            {step}
        </div>
        <div className="mb-6 mt-6">
            <Icon className="h-12 w-12 text-brand-gold mx-auto" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </Card>
);

const HowItWorks = () => {
    return (
        <section className="py-20" id="features">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Get Started in 3 Simple Steps</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">From purchase to profit, our process is straightforward and fully supported.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    <StepCard
                        step={1}
                        icon={ShoppingCart}
                        title="Buy Plan & Pay"
                        description="Choose the plan that fits your needs and complete the payment using USDT TRC20."
                    />
                    <StepCard
                        step={2}
                        icon={Send}
                        title="Send Screenshot"
                        description="Upload your payment screenshot and transaction ID for our team to verify."
                    />
                    <StepCard
                        step={3}
                        icon={Download}
                        title="Get Activated"
                        description="Receive your EA file, license, and installation guide via email. Premium users get full source code."
                    />
                </div>
                 <p className="text-center text-gray-400 mt-12">
                    Full VPS setup and installation support is included with all plans. We'll ensure you're up and running smoothly.
                </p>
            </div>
        </section>
    );
};

export default HowItWorks;

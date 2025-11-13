
import React from 'react';
import { Button } from './ui/Button';
import { WHATSAPP_CHANNEL_URL } from '../constants';
import { ShieldCheck, Repeat, MessageSquarePlus } from 'lucide-react';

const TrustBadge = ({ icon: Icon, title, subtitle }: { icon: React.ElementType, title: string, subtitle: string }) => (
    <div className="flex items-center text-left p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
        <Icon className="w-8 h-8 text-brand-gold mr-4 flex-shrink-0" />
        <div>
            <h4 className="font-semibold text-white">{title}</h4>
            <p className="text-sm text-gray-400">{subtitle}</p>
        </div>
    </div>
);

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden" id="home">
            <div className="absolute inset-0 bg-brand-dark">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(https://www.transparenttextures.com/patterns/carbon-fibre.png)' }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-brand-dark to-brand-dark"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <p className="text-lg md:text-xl text-brand-gold font-medium mb-4">Hello, I am Ibrahim – Professional EA Trader 👨‍💻</p>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                    "100$ A Day"
                    <br />
                    <span className="text-gray-300">Professional EA</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-10">
                    Designed to generate consistent results. Lifetime upgrades & full support included.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <a href="#pricing">
                        <Button size="lg">Buy Now</Button>
                    </a>
                    <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
                        <Button size="lg" variant="outline">Join WhatsApp Channel</Button>
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <TrustBadge icon={Repeat} title="Lifetime Upgrades" subtitle="Always stay updated" />
                    <TrustBadge icon={ShieldCheck} title="Loss Protection" subtitle="Built-in safety net" />
                    <TrustBadge icon={MessageSquarePlus} title="24/7 Support" subtitle="We're here to help" />
                </div>
            </div>
        </section>
    );
};

export default Hero;

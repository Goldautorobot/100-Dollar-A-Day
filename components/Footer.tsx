
import React from 'react';
import { DollarSign } from 'lucide-react';
import { CONTACT_PHONE, WHATSAPP_CHANNEL_URL } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-brand-gray border-t border-brand-gold/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
             <a href="#" className="flex items-center space-x-2 mb-4">
              <DollarSign className="h-8 w-8 text-brand-gold" />
              <span className="text-xl font-bold text-white">100$ A Day</span>
            </a>
            <p className="text-gray-400 text-center md:text-left">
              Professional EA by Ibrahim. Designed for consistent results.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-brand-gold">Features</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-brand-gold">Pricing</a></li>
              <li><a href="#reviews" className="text-gray-400 hover:text-brand-gold">Reviews</a></li>
            </ul>
          </div>
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2">
              <li><a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="text-gray-400 hover:text-brand-gold">{CONTACT_PHONE}</a></li>
              <li><a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-gold">WhatsApp Channel</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p className="text-sm">&copy; {new Date().getFullYear()} 100$ A Day EA. All Rights Reserved.</p>
          <p className="text-xs mt-2">Trading foreign exchange on margin carries a high level of risk, and may not be suitable for all investors. Past performance is not indicative of future results.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

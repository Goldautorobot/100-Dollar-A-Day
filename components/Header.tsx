
import React, { useState } from 'react';
import { Button } from './ui/Button';
import { DollarSign, Menu, X } from 'lucide-react';
import { WHATSAPP_CHANNEL_URL } from '../constants';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-brand-dark/80 backdrop-blur-lg border-b border-brand-gold/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-brand-gold" />
              <span className="text-xl font-bold text-white">100$ A Day</span>
            </a>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-gray-300 hover:text-brand-gold transition-colors duration-300 font-medium">
                {link.name}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
             <Button onClick={() => window.open(WHATSAPP_CHANNEL_URL, '_blank')} variant="outline">
                Join WhatsApp
             </Button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark/95 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">
                {link.name}
              </a>
            ))}
          </div>
           <div className="p-4 border-t border-gray-800">
             <Button onClick={() => window.open(WHATSAPP_CHANNEL_URL, '_blank')} variant="outline" className="w-full">
                Join WhatsApp
             </Button>
           </div>
        </div>
      )}
    </header>
  );
};

export default Header;

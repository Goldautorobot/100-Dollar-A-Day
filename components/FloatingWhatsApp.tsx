
import React from 'react';
import { CONTACT_PHONE } from '../constants';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
    const whatsappUrl = `https://wa.me/${CONTACT_PHONE.replace(/[^0-9]/g, '')}`;

    return (
        <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300 z-30"
            aria-label="Contact on WhatsApp"
        >
            <MessageCircle size={32} />
        </a>
    );
};

export default FloatingWhatsApp;

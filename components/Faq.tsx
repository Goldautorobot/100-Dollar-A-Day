import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../constants';

// Fix: Define component props with an interface and use React.FC to correctly handle the 'key' prop.
interface FaqItemProps {
    question: string;
    answer: string;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-800">
            <button
                className="w-full flex justify-between items-center text-left py-6"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="text-lg font-medium text-white">{question}</h3>
                <ChevronDown
                    className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : 'text-gray-400'}`}
                    size={24}
                />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                 <p className="text-gray-300 pb-6">{answer}</p>
            </div>
        </div>
    );
};


const Faq = () => {
    return (
        <section className="py-20" id="faq">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Have questions? We've got answers.</p>
                </div>

                <div className="max-w-3xl mx-auto">
                    {FAQ_ITEMS.map((item, index) => (
                        <FaqItem key={index} question={item.question} answer={item.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;
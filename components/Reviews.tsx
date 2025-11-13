
import React, { useState } from 'react';
import { REVIEWS } from '../constants';
import { Card } from './ui/Card';
import { ArrowLeft, ArrowRight, ShieldCheck, Image as ImageIcon } from 'lucide-react';

const Reviews = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [imageModalUrl, setImageModalUrl] = useState<string | null>(null);

    const nextReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % REVIEWS.length);
    };

    const prevReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + REVIEWS.length) % REVIEWS.length);
    };

    const openImageModal = (url: string) => {
        setImageModalUrl(url);
    }
    
    const closeImageModal = () => {
        setImageModalUrl(null);
    }

    return (
        <section className="py-20 bg-brand-gray" id="reviews">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Trusted by Traders Worldwide</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Real results from our satisfied clients.</p>
                </div>
                <div className="relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {REVIEWS.map((review) => (
                                <div key={review.id} className="w-full flex-shrink-0 px-4">
                                    <Card className="bg-brand-dark p-8 border border-gray-800">
                                        <div className="flex flex-col md:flex-row items-center gap-6">
                                            <img src={review.avatarUrl} alt={review.name} className="w-24 h-24 rounded-full border-2 border-brand-gold object-cover"/>
                                            <div className="text-center md:text-left">
                                                <p className="text-lg text-gray-300 italic">"{review.quote}"</p>
                                                <div className="mt-4">
                                                    <h4 className="text-xl font-bold text-white">{review.name}</h4>
                                                    <div className="flex items-center justify-center md:justify-start gap-4 mt-1 text-brand-gold">
                                                        <span>{review.plan}</span>
                                                        <span className="text-gray-500">|</span>
                                                        <span>{review.profit}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="md:ml-auto flex-shrink-0 flex flex-col items-center gap-2">
                                                 <button onClick={() => openImageModal(review.paymentProofUrl)} className="flex items-center gap-2 text-gray-400 hover:text-brand-gold transition-colors">
                                                    <ImageIcon className="w-8 h-8"/>
                                                    <span className="text-sm">View Proof</span>
                                                </button>
                                                <span className="flex items-center text-sm text-green-400 mt-2">
                                                    <ShieldCheck className="w-4 h-4 mr-1"/> Verified Purchase
                                                </span>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button onClick={prevReview} className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 bg-brand-dark p-2 rounded-full border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all">
                        <ArrowLeft size={24} />
                    </button>
                    <button onClick={nextReview} className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 bg-brand-dark p-2 rounded-full border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all">
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>
            
            {imageModalUrl && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={closeImageModal}>
                    <img src={imageModalUrl} alt="Payment Proof" className="max-w-full max-h-full object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
                </div>
            )}
        </section>
    );
};

export default Reviews;

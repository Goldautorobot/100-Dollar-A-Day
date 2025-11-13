import React, { useState, ChangeEvent, FormEvent } from 'react';
import { Modal } from './ui/Modal';
import { Plan, PaymentSubmission } from '../types';
import { USDT_TRC20_ADDRESS } from '../constants';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Copy, Upload, User, Mail, Phone, Hash } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';


const CheckoutModal = ({ isOpen, onClose, plan }: { isOpen: boolean, onClose: () => void, plan: Plan }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '+92',
        transactionId: '',
        note: ''
    });
    const [screenshot, setScreenshot] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                toast.error("File is too large. Max size is 5MB.");
                return;
            }
            setScreenshot(file);
        }
    };
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(USDT_TRC20_ADDRESS);
        toast.success('Address copied to clipboard!');
    };
    
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!screenshot) {
            toast.error('Please upload a payment screenshot.');
            return;
        }
        setIsLoading(true);
        const submission: PaymentSubmission = {
            ...formData,
            planId: plan.id,
            amount: plan.price,
            paymentScreenshot: screenshot
        };

        try {
            const response = await api.submitPayment(submission);
            if (response.success) {
                setSuccessMessage(response.message);
                setIsSuccess(true);
            } else {
                toast.error(response.message || 'Submission failed. Please try again.');
            }
        } catch (error) {
            toast.error('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
      return (
         <Modal isOpen={isOpen} onClose={onClose} title="Submission Successful!">
             <div className="text-center">
                 <p className="text-gray-300 mb-6">{successMessage}</p>
                 <Button onClick={onClose}>Close</Button>
             </div>
         </Modal>
      )
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Purchase: ${plan.name}`} size="xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left side: Payment details */}
                <div>
                    <h4 className="font-bold text-lg text-white mb-2">Payment Instructions</h4>
                    <p className="text-sm text-gray-400 mb-4">Send exactly <span className="font-bold text-brand-gold">{plan.price} USDT</span> on the TRC20 network to the address below.</p>
                    
                    <div className="bg-brand-gray p-4 rounded-lg border border-gray-700">
                        <p className="text-xs text-gray-400 mb-1">USDT TRC20 Address:</p>
                        <div className="flex items-center bg-brand-dark p-2 rounded">
                            <input
                                type="text"
                                readOnly
                                value={USDT_TRC20_ADDRESS}
                                className="bg-transparent text-sm text-white w-full outline-none font-mono"
                            />
                            <button onClick={copyToClipboard} className="ml-2 p-1 text-gray-400 hover:text-white">
                                <Copy size={16}/>
                            </button>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500 text-center pt-4">Please copy the address above.</p>
                </div>

                {/* Right side: Submission form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input name="name" placeholder="Your Name" value={formData.name} onChange={handleInputChange} required Icon={User} />
                    <Input name="email" type="email" placeholder="Your Email" value={formData.email} onChange={handleInputChange} required Icon={Mail}/>
                    <Input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} required Icon={Phone}/>
                    <Input name="transactionId" placeholder="Transaction ID (TxID)" value={formData.transactionId} onChange={handleInputChange} required Icon={Hash}/>
                    
                    <div>
                        <label htmlFor="screenshot" className="block text-sm font-medium text-gray-300 mb-2">Upload Payment Screenshot</label>
                        <label htmlFor="screenshot" className="w-full flex items-center justify-center px-4 py-2 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-brand-gold transition-colors">
                            <Upload className="w-5 h-5 text-gray-400 mr-2"/>
                            <span className="text-sm text-gray-400">{screenshot ? screenshot.name : 'Select file...'}</span>
                        </label>
                        <input id="screenshot" name="screenshot" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" required/>
                    </div>
                    
                    <textarea name="note" placeholder="Optional Note (e.g., referral link used)" value={formData.note} onChange={handleInputChange} rows={2} className="w-full bg-brand-gray border border-gray-600 rounded-lg p-2 placeholder-gray-500 text-white focus:outline-none focus:ring-2 focus:ring-brand-gold"></textarea>

                    <p className="text-xs text-gray-500">By purchasing, you agree to our Terms of Service and Refund Policy.</p>
                    
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Submitting...' : `Submit & Activate for $${plan.price}`}
                    </Button>
                </form>
            </div>
        </Modal>
    );
};

export default CheckoutModal;
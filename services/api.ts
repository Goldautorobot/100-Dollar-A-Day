
import { REVIEWS } from '../constants';
import { PaymentSubmission, PaymentRecord, Review } from '../types';

// In a real app, this data would be in a database.
const mockPayments: PaymentRecord[] = [
  {
    id: 'pm_1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+11234567890',
    planId: 'standard',
    amount: 250,
    transactionId: 'TXN123ABC',
    note: 'Used referral link from Ali Khan',
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    paymentScreenshotUrl: `https://picsum.photos/seed/payment1/400/600`,
  },
  {
    id: 'pm_2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+440987654321',
    planId: 'premium',
    amount: 450,
    transactionId: 'TXN456DEF',
    status: 'pending',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    paymentScreenshotUrl: `https://picsum.photos/seed/payment2/400/600`,
  },
  {
    id: 'pm_3',
    name: 'Ahmed Fawad',
    email: 'ahmed.fawad@example.com',
    phone: '+923001234567',
    planId: 'smart',
    amount: 100,
    transactionId: 'TXN789GHI',
    status: 'verified',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    paymentScreenshotUrl: `https://picsum.photos/seed/payment3/400/600`,
  },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  submitPayment: async (submission: PaymentSubmission): Promise<{ success: boolean; message: string }> => {
    console.log('Submitting payment:', submission);
    await sleep(1500);

    if (!submission.paymentScreenshot) {
        return { success: false, message: "Payment screenshot is required." };
    }

    // Simulate file upload and get a URL
    const screenshotUrl = URL.createObjectURL(submission.paymentScreenshot);

    const newPayment: PaymentRecord = {
      id: `pm_${Date.now()}`,
      ...submission,
      paymentScreenshotUrl: screenshotUrl,
      status: 'pending',
      createdAt: new Date(),
    };
    mockPayments.unshift(newPayment);

    return { success: true, message: 'Your payment has been submitted for verification. We will contact you via email shortly with confirmation and setup instructions!' };
  },

  getPendingPayments: async (): Promise<PaymentRecord[]> => {
    await sleep(1000);
    return mockPayments.filter(p => p.status === 'pending');
  },

  getAllPayments: async (): Promise<PaymentRecord[]> => {
    await sleep(1000);
    return [...mockPayments];
  },
  
  verifyPayment: async (paymentId: string): Promise<{ success: boolean }> => {
    await sleep(1000);
    const payment = mockPayments.find(p => p.id === paymentId);
    if (payment) {
      payment.status = 'verified';
      console.log(`Payment ${paymentId} verified. In a real app, an email would be sent.`);
      return { success: true };
    }
    return { success: false };
  },

  rejectPayment: async (paymentId: string): Promise<{ success: boolean }> => {
    await sleep(1000);
    const payment = mockPayments.find(p => p.id === paymentId);
    if (payment) {
      payment.status = 'rejected';
      console.log(`Payment ${paymentId} rejected. In a real app, an email would be sent.`);
      return { success: true };
    }
    return { success: false };
  },

  getReviews: async (): Promise<Review[]> => {
    await sleep(500);
    return REVIEWS;
  },

  adminLogin: async (password: string): Promise<{ success: boolean, token?: string }> => {
    await sleep(1000);
    if (password === 'admin123') { // Super secure password for demo purposes
      return { success: true, token: 'fake-jwt-token' };
    }
    return { success: false };
  }
};
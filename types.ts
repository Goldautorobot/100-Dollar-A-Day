
export interface Plan {
  id: string;
  name: string;
  price: number;
  type: 'One Time Fee';
  features: string[];
  highlight?: boolean;
  ctaText: string;
}

export interface Review {
  id: string;
  name: string;
  plan: string;
  quote: string;
  profit: string;
  avatarUrl: string;
  paymentProofUrl: string;
}

export interface PaymentSubmission {
  name: string;
  email: string;
  phone: string;
  planId: string;
  amount: number;
  transactionId: string;
  paymentScreenshot: File;
  note?: string;
}

export interface PaymentRecord extends Omit<PaymentSubmission, 'paymentScreenshot'> {
  id: string;
  status: 'pending' | 'verified' | 'rejected';
  createdAt: Date;
  paymentScreenshotUrl: string;
}

import { Plan, Review } from './types';

export const USDT_TRC20_ADDRESS = process.env.REACT_APP_USDT_TRC20_ADDRESS || 'TFQfhTRs8gcHLhyCR4v36BR7dqU3hgjPqp';
export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029VbAq1T6H5JM6rgiSME0e';
export const CONTACT_PHONE = '+92 332 4151037';

export const PLANS: Plan[] = [
  {
    id: 'smart',
    name: 'Smart Plan',
    price: 100,
    type: 'One Time Fee',
    features: ['Locked to 1 MT5 Account', 'Lifetime EA Updates', '24/7 Support', 'Referral Link Included'],
    ctaText: 'Get Smart Plan',
  },
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 150,
    type: 'One Time Fee',
    features: ['Locked to 1 MT5 Account', 'Lifetime EA Updates', '24/7 Support', 'Standard Features'],
    ctaText: 'Get Basic Plan',
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    price: 250,
    type: 'One Time Fee',
    features: ['Unlocked for ANY MT5 Account', 'Lifetime EA Updates', 'Priority 24/7 Support', 'Advanced Features'],
    highlight: true,
    ctaText: 'Get Standard Plan',
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: 450,
    type: 'One Time Fee',
    features: ['Unlocked EX5 File', 'Full MQL5 Source Code', 'Use on Unlimited Accounts', 'Direct Developer Support'],
    ctaText: 'Get Premium Plan',
  },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Ali Khan',
    plan: 'Smart Plan',
    quote: 'Absolutely incredible start! The setup was a breeze and the results are speaking for themselves. Highly recommended.',
    profit: 'Made $320 in first 7 days',
    avatarUrl: `https://picsum.photos/seed/ali_khan/100/100`,
    paymentProofUrl: `https://picsum.photos/seed/ali_khan_payment/400/600`,
  },
  {
    id: '2',
    name: 'Usman Raza',
    plan: 'Standard Plan',
    quote: 'The consistency is key for me. This EA delivers exactly that. The unlocked version is perfect for managing multiple accounts.',
    profit: 'Consistent $80/day average',
    avatarUrl: `https://picsum.photos/seed/usman_raza/100/100`,
    paymentProofUrl: `https://picsum.photos/seed/usman_raza_payment/400/600`,
  },
  {
    id: '3',
    name: 'Sara Ahmed',
    plan: 'Basic Plan',
    quote: "As someone new to EAs, the support team was fantastic. They helped me with installation and I was up and running in no time.",
    profit: 'Easy install, great support',
    avatarUrl: `https://picsum.photos/seed/sara_ahmed/100/100`,
    paymentProofUrl: `https://picsum.photos/seed/sara_ahmed_payment/400/600`,
  },
  {
    id: '4',
    name: 'Bilal Iqbal',
    plan: 'Premium Plan',
    quote: "The full MQL5 source code is a game-changer. I was able to tweak it to my exact strategy. Worth every penny for serious traders.",
    profit: 'Source code helped me customize',
    avatarUrl: `https://picsum.photos/seed/bilal_iqbal/100/100`,
    paymentProofUrl: `https://picsum.photos/seed/bilal_iqbal_payment/400/600`,
  },
   {
    id: '5',
    name: 'Fatima Malik',
    plan: 'Standard Plan',
    quote: 'I have tried many EAs before, but this one is the most stable and profitable. The loss protection guarantee gave me peace of mind.',
    profit: 'Reached $1000 profit in 3 weeks',
    avatarUrl: `https://picsum.photos/seed/fatima_malik/100/100`,
    paymentProofUrl: `https://picsum.photos/seed/fatima_malik_payment/400/600`,
  },
   {
    id: '6',
    name: 'Hassan Jameel',
    plan: 'Smart Plan',
    quote: 'The "$100 a day" is not just a name, it\'s a reality. I am consistently hitting my profit targets. Ibrahim knows his stuff.',
    profit: 'Avg profit $95/day',
    avatarUrl: `https://picsum.photos/seed/hassan_jameel/100/100`,
    paymentProofUrl: `https://picsum.photos/seed/hassan_jameel_payment/400/600`,
  },
];

export const FAQ_ITEMS = [
    {
        question: "What is the expected drawdown?",
        answer: "The EA is designed with advanced risk management to keep drawdown minimal, typically below 15%. However, market conditions can vary, and past performance is not indicative of future results."
    },
    {
        question: "What does the 'Loss Protection Guarantee' cover?",
        answer: "Our guarantee ensures that if the EA, under recommended settings, causes a loss exceeding a predefined threshold due to a technical fault in the EA itself (not market volatility), we will offer a free license upgrade or partial refund. It does not cover normal trading losses."
    },
    {
        question: "What is your refund policy?",
        answer: "We offer a 7-day limited refund if you can provide logs and screenshots demonstrating that the EA fails to execute trades on your account as intended, and our support team is unable to resolve the issue. Refunds are not provided for trading losses or if you simply change your mind."
    },
    {
        question: "What is the difference between locked and unlocked licenses?",
        answer: "A 'Locked' license (Smart, Basic plans) is tied to a single MT5 account number that you provide after purchase. An 'Unlocked' license (Standard, Premium plans) can be used on any MT5 account without restriction."
    },
    {
        question: "How quickly will I get support?",
        answer: "We offer 24/7 support. Standard inquiries are typically answered within 8-12 hours. Standard and Premium plan holders receive priority support with a target response time of 1-4 hours."
    }
];
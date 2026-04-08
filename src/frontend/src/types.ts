import type {
  AffiliateLink,
  BlogPost,
  Product,
  Purchase,
  RevenueStats,
  StripeConfiguration,
  StripeSessionStatus,
  Transaction,
  UsageRecord,
  UserSubscriptionPublic,
} from "./backend";

import {
  AiToolType,
  SubscriptionStatus,
  TransactionCategory,
  UserRole,
} from "./backend";

export type {
  BlogPost,
  AffiliateLink,
  UsageRecord,
  RevenueStats,
  Transaction,
  UserSubscriptionPublic,
  Product,
  Purchase,
  StripeSessionStatus,
  StripeConfiguration,
};

export { AiToolType, SubscriptionStatus, TransactionCategory, UserRole };

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: "What is AutoRevenue AI?",
    answer:
      "AutoRevenue AI is an all-in-one automated income platform combining AI writing tools, a digital product store, an affiliate content blog, and pay-per-use AI API tools — all running 24/7 on the Internet Computer.",
  },
  {
    question: "How do I subscribe?",
    answer:
      "Click 'Get Started' on the landing page or visit the AI Writing Tools section. Choose a plan, complete checkout via Stripe, and your subscription activates instantly.",
  },
  {
    question: "How do I download digital products?",
    answer:
      "After purchasing a product from the Digital Store, go to My Account → Purchases. Click 'Download' next to any product you own. Downloads are available immediately after payment.",
  },
  {
    question: "What AI tools are available?",
    answer:
      "We offer two pay-per-use AI tools: Text Summarizer (condenses long content into key points) and Keyword Extractor (pulls SEO keywords from any text). Each tool costs a small fee per use, billed via Stripe.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The AI Writing Subscription is $9.99/month with unlimited text enhancement. Pay-per-use AI tools cost $0.99 per call. Digital products are one-time purchases listed in the Store.",
  },
  {
    question: "How do I earn from the affiliate blog?",
    answer:
      "Our blog features AI-generated content with embedded affiliate links. When visitors click and purchase via those links, you earn commissions automatically — no manual effort required.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Yes. All payments are processed by Stripe, a PCI-DSS Level 1 certified payment processor. We never store your card details on our servers.",
  },
  {
    question: "How do I access the admin panel?",
    answer:
      "The admin panel is available at /admin and requires an admin role. Contact support to request admin access for your account.",
  },
];

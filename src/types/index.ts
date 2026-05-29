export interface AccountSummary {
  accountNumber: string;
  accountType: string;
  availableBalance: number;
  currentBalance: number;
  ownerName: string;
  lastUpdated: string;
  branchName: string;
  branchIFSC: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'credit' | 'debit';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
}

export interface LoanProduct {
  id: string;
  name: string;
  interestRate: number; // percentage
  processingFee: string;
  minAmount: number;
  maxAmount: number;
  minTenure: number; // in months
  maxTenure: number; // in months
  benefits: string[];
  eligibility: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  ifsc: string;
  timing: string;
  city: string;
}

export interface BankingNotification {
  id: string;
  date: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'security';
  read: boolean;
}

export interface TransferPayload {
  beneficiaryName: string;
  beneficiaryAccount: string;
  ifsc: string;
  amount: number;
  remarks?: string;
}

export interface ServiceRequest {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

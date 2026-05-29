import { AccountSummary, Transaction, LoanProduct, Branch, BankingNotification, Testimonial } from '../types';

export const mockAccountSummary: AccountSummary = {
  accountNumber: '502102010045892',
  accountType: 'Savings Bank Account - UBI Premium',
  availableBalance: 145280.50,
  currentBalance: 148500.00,
  ownerName: 'RAJESH KUMAR SHARMA',
  lastUpdated: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  branchName: 'Mumbai Fort Branch',
  branchIFSC: 'UBIN0530107',
};

export const mockTransactions: Transaction[] = [
  {
    id: 'TXN89302148',
    date: '2026-05-28',
    description: 'UPI/Paytm/Merchant_Pay',
    type: 'debit',
    amount: 350.00,
    status: 'completed',
  },
  {
    id: 'TXN89302149',
    date: '2026-05-27',
    description: 'Salary Credit - TECH CORP LTD',
    type: 'credit',
    amount: 95000.00,
    status: 'completed',
  },
  {
    id: 'TXN89302150',
    date: '2026-05-25',
    description: 'ATM Cash WDL - Fort Branch',
    type: 'debit',
    amount: 10000.00,
    status: 'completed',
  },
  {
    id: 'TXN89302151',
    date: '2026-05-24',
    description: 'Net Banking/Electricity Bill-MSEDCL',
    type: 'debit',
    amount: 2450.00,
    status: 'completed',
  },
  {
    id: 'TXN89302152',
    date: '2026-05-22',
    description: 'IMPS Outward/Transfer to Amit/50100293...',
    type: 'debit',
    amount: 15000.00,
    status: 'completed',
  },
  {
    id: 'TXN89302153',
    date: '2026-05-20',
    description: 'Interest Credit - Savings Acct',
    type: 'credit',
    amount: 1250.00,
    status: 'completed',
  },
  {
    id: 'TXN89302154',
    date: '2026-05-18',
    description: 'UPI/Zomato_Order',
    type: 'debit',
    amount: 620.00,
    status: 'completed',
  },
  {
    id: 'TXN89302155',
    date: '2026-05-15',
    description: 'Refund/Amazon_India',
    type: 'credit',
    amount: 1999.00,
    status: 'completed',
  }
];

export const mockLoanProducts: LoanProduct[] = [
  {
    id: 'LOAN_HOME',
    name: 'Union Home Loan',
    interestRate: 8.40,
    processingFee: '0.50% of loan amount (Max ₹10,000)',
    minAmount: 500000,
    maxAmount: 150000000,
    minTenure: 60,
    maxTenure: 360,
    benefits: [
      'No prepayment charges for floating rates',
      'Attractive interest rate concession for women borrowers',
      'Longer repayment period up to 30 years',
      'Simple documentation process'
    ],
    eligibility: 'Salaried or Self-Employed Indian Citizens, Age: 18 - 75 years, Min income: ₹25,000/month',
  },
  {
    id: 'LOAN_EDU',
    name: 'Union Education Loan (Special Offer)',
    interestRate: 9.15,
    processingFee: 'Nil for studies in India, ₹5,000 for abroad',
    minAmount: 100000,
    maxAmount: 15000000,
    minTenure: 36,
    maxTenure: 180,
    benefits: [
      'Covers tuition fees, hostel, books, and laptops',
      'Moratorium period up to course duration + 1 year',
      'No collateral security for loans up to ₹7.5 Lakhs',
      '0.50% interest concession for female students'
    ],
    eligibility: 'Secured admission in recognized institution in India or abroad through entrance test/selection process',
  },
  {
    id: 'LOAN_VEH',
    name: 'Union Vehicle Loan (Car & Two-Wheeler)',
    interestRate: 8.75,
    processingFee: '₹1,000 + GST flat',
    minAmount: 100000,
    maxAmount: 10000000,
    minTenure: 12,
    maxTenure: 84,
    benefits: [
      'Financing up to 90% of on-road price',
      'No prepayment penalty',
      'Quick approvals for pre-approved customers',
      'Concession on interest for electric vehicles'
    ],
    eligibility: 'Indian Citizens, Age: 18 - 70 years, Min Monthly Income: ₹20,000',
  },
  {
    id: 'LOAN_GOLD',
    name: 'Union Gold Loan',
    interestRate: 8.85,
    processingFee: '0.25% of loan amount (Min ₹250)',
    minAmount: 20000,
    maxAmount: 5000000,
    minTenure: 3,
    maxTenure: 12,
    benefits: [
      'High valuation per gram of gold',
      'Instant disbursement over-the-counter',
      'Bullet repayment and EMI options available',
      'Minimal paperwork'
    ],
    eligibility: 'Any individual owning gold ornaments/jewelry of 18k to 22k purity',
  },
  {
    id: 'LOAN_PERS',
    name: 'Union Personal Loan (Clean Loan)',
    interestRate: 11.40,
    processingFee: '1.00% of loan amount',
    minAmount: 50000,
    maxAmount: 1500000,
    minTenure: 12,
    maxTenure: 60,
    benefits: [
      'No collateral security or guarantor needed',
      'Flexible repayment tenures',
      'Competitive interest rate in the PSU bank sector',
      'Can be used for any personal emergency/medical expense'
    ],
    eligibility: 'Salaried employees with Min 1 year service in Govt/Reputed Corporate, Salary Account with UBI is preferred',
  },
  {
    id: 'LOAN_BIZ',
    name: 'Union Business Loan (MSME Growth)',
    interestRate: 9.60,
    processingFee: '0.75% of loan amount',
    minAmount: 500000,
    maxAmount: 50000000,
    minTenure: 12,
    maxTenure: 120,
    benefits: [
      'Working capital and Term loan solutions',
      'Collateral-free loans under CGTMSE up to ₹2 Crores',
      'Fast-track appraisal for MSMEs',
      'Special schemes for women entrepreneurs (Union Nari Shakti)'
    ],
    eligibility: 'Proprietorship, Partnership, or Pvt Ltd companies in business for min 3 years with profitable operations',
  }
];

export const mockBranches: Branch[] = [
  {
    id: 'BR_MUM_FORT',
    name: 'Mumbai Fort Branch (Main Office)',
    address: 'Union Bank Bhavan, 239 Vidhan Bhavan Marg, Nariman Point, Mumbai - 400021',
    phone: '022-22892000',
    ifsc: 'UBIN0530107',
    timing: '10:00 AM - 4:00 PM (Monday to Saturday, closed 2nd & 4th Sat)',
    city: 'Mumbai',
  },
  {
    id: 'BR_DEL_CON',
    name: 'New Delhi Connaught Place Branch',
    address: 'H-40, Connaught Circus, New Delhi - 110001',
    phone: '011-23326122',
    ifsc: 'UBIN0530531',
    timing: '10:00 AM - 4:00 PM (Monday to Saturday, closed 2nd & 4th Sat)',
    city: 'Delhi',
  },
  {
    id: 'BR_BLR_MG',
    name: 'Bengaluru M.G. Road Branch',
    address: 'No. 2, Ground Floor, M.G. Road, Bengaluru - 560001',
    phone: '080-25586112',
    ifsc: 'UBIN0530875',
    timing: '10:00 AM - 4:00 PM (Monday to Saturday, closed 2nd & 4th Sat)',
    city: 'Bengaluru',
  },
  {
    id: 'BR_MAA_MOUNT',
    name: 'Chennai Mount Road Branch',
    address: '159, Anna Salai, Chennai - 600002',
    phone: '044-28522300',
    ifsc: 'UBIN0531022',
    timing: '10:00 AM - 4:00 PM (Monday to Saturday, closed 2nd & 4th Sat)',
    city: 'Chennai',
  },
  {
    id: 'BR_HYD_ABIDS',
    name: 'Hyderabad Abids Branch',
    address: '5-9-250, Abids Road, Hyderabad - 500001',
    phone: '040-23235221',
    ifsc: 'UBIN0531201',
    timing: '10:00 AM - 4:00 PM (Monday to Saturday, closed 2nd & 4th Sat)',
    city: 'Hyderabad',
  },
  {
    id: 'BR_KOL_CHOW',
    name: 'Kolkata Chowringhee Branch',
    address: '3A, Chowringhee Road, Kolkata - 700013',
    phone: '033-22485521',
    ifsc: 'UBIN0531405',
    timing: '10:00 AM - 4:00 PM (Monday to Saturday, closed 2nd & 4th Sat)',
    city: 'Kolkata',
  }
];

export const mockNotifications: BankingNotification[] = [
  {
    id: 'NOTIF_01',
    date: '2026-05-29',
    title: 'Scheduled System Maintenance',
    content: 'Our Internet and Mobile Banking services will be temporarily unavailable on Sunday, June 1st, from 02:00 AM to 05:00 AM IST due to standard security upgrades.',
    type: 'warning',
    read: false,
  },
  {
    id: 'NOTIF_02',
    date: '2026-05-28',
    title: 'Secure OTP Awareness',
    content: 'Union Bank of India NEVER asks for your Password, Card PIN, OTP, or CVV. Please do not share these details with anyone claiming to be a bank official.',
    type: 'security',
    read: false,
  },
  {
    id: 'NOTIF_03',
    date: '2026-05-26',
    title: 'Pre-Approved Loan Offers Active',
    content: 'Congratulations Rajesh! You have a pre-approved vehicle loan of up to ₹8,00,000 available at a special 8.50% interest rate. Explore details under the Dashboard.',
    type: 'info',
    read: true,
  }
];

export const mockTestimonials: Testimonial[] = [
  {
    id: 'TEST_01',
    name: 'Aravind Swamy',
    role: 'Small Business Owner, Chennai',
    content: 'Union Bank of India has supported my MSME business through easy credit facilities and outstanding service. Their digital payments are robust and fast!',
    rating: 5,
  },
  {
    id: 'TEST_02',
    name: 'Priyanka Sen',
    role: 'Software Engineer, Pune',
    content: 'The new Mobile App is highly intuitive. Transferring funds, paying utility bills, and managing my fixed deposits is literally a few clicks now.',
    rating: 5,
  },
  {
    id: 'TEST_03',
    name: 'Prof. Ramesh Rao',
    role: 'Retired Academic, Bengaluru',
    content: 'I have bank accounts with Union Bank for the last 30 years. The security, reliable support, and premium branch environment continue to impress me.',
    rating: 4,
  }
];

export const mockStats = {
  customers: '15 Crore+',
  branches: '8,500+',
  dailyTransactions: '10 Million+',
  loansApproved: '₹2.4 Lakh Cr+',
};

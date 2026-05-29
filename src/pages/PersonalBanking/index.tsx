import React, { useState } from 'react';
import { 
  PiggyBank, CreditCard, Landmark, CalendarRange, 
  Wallet, ShieldCheck, Check, Sparkles 
} from 'lucide-react';
import { ProductCard } from '../../components/cards/ProductCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const PersonalBanking: React.FC = () => {
  const [applyProduct, setApplyProduct] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });

  const products = [
    {
      title: 'Union Savings Bank Account',
      category: 'Savings Account',
      description: 'Ideal everyday banking account with competitive interest payouts, free checkbook and debit card access.',
      interestRate: '3.00% - 4.00% p.a.',
      benefits: [
        'Free Platinum RuPay Debit Card',
        'Unlimited Internet & Mobile Banking',
        'Complimentary Accidental Insurance up to ₹2 Lakhs',
      ],
      features: [
        'Minimum Balance: ₹1,000 for Metro, ₹500 for Semi-Urban/Rural branches',
        'Free 20 checkbook leaves per year',
        'Access to extensive nationwide branch network (8500+)'
      ],
      eligibility: 'Salaried individuals, students, and any resident Indian citizens aged 18 and above.',
      icon: <PiggyBank className="w-6 h-6" />,
    },
    {
      title: 'Union Premium Current Account',
      category: 'Current Account',
      description: 'Engineered for commercial businesses, partnerships, and sole proprietors requiring unrestricted fund flows.',
      interestRate: 'Overdraft Ready',
      benefits: [
        'No limits on cash deposits at base branch',
        'Free daily account statements via Email',
        'Corporate Internet Banking with Maker-Checker controls',
      ],
      features: [
        'Quarterly Average Balance (QAB): ₹10,000',
        'Highly concessionary rates on NEFT, RTGS, and IMPS outward remittances',
        'Sweepin facility available on demand'
      ],
      eligibility: 'Businesses, Sole Proprietorships, HUF, Partnership firms, and Public/Private Limited companies.',
      icon: <Landmark className="w-6 h-6" />,
    },
    {
      title: 'Union Double Deposit Scheme (FD)',
      category: 'Fixed Deposit',
      description: 'Maximise your returns with guaranteed growth. Lock in your assets at attractive returns.',
      interestRate: '7.25% - 7.75% p.a.',
      benefits: [
        'High interest compounding options (Quarterly)',
        'Premature withdrawal allowed with minimal penalty',
        'Loan/Overdraft facility up to 90% of deposit principal',
      ],
      features: [
        'Minimum Deposit: ₹10,000',
        'Flexible tenures ranging from 7 days to 10 years',
        'Auto-renewal facility on maturity'
      ],
      eligibility: 'Resident Indian individuals, Senior Citizens, HUF, and corporate entities.',
      icon: <Wallet className="w-6 h-6" />,
    },
    {
      title: 'Union Cumulative Deposit (RD)',
      category: 'Recurring Deposit',
      description: 'Build a regular investment discipline. Deposit fixed monthly installments and yield compounding benefits.',
      interestRate: '7.10% p.a.',
      benefits: [
        'Allows systematic monthly investments',
        'Interest rate locked throughout selected tenure',
        'Flexible deposit dates within the month',
      ],
      features: [
        'Minimum Monthly Installment: ₹100 only',
        'Tenures from 6 months to 120 months in multiples of 3',
        'Nomination facility mandatory'
      ],
      eligibility: 'Resident individuals, joint accounts, and minor accounts represented by guardians.',
      icon: <CalendarRange className="w-6 h-6" />,
    },
    {
      title: 'Union RuPay Platinum Debit Card',
      category: 'Debit Card',
      description: 'Access cash across any global ATM network. Enjoy secure digital commerce and domestic travel rewards.',
      interestRate: 'Zero Issuance Fee',
      benefits: [
        'Airport lounge access inside major Indian terminals',
        'Exclusive dining and ecommerce merchant cashbacks',
        'High daily POS limit up to ₹2,00,000',
      ],
      features: [
        'Daily ATM cash limit: ₹40,000',
        'Secured with EMV chip & PIN protection',
        'Enabled for contactless (Tap & Pay) operations'
      ],
      eligibility: 'Available to all active Union Bank Savings or Current Account holders.',
      icon: <CreditCard className="w-6 h-6" />,
    },
    {
      title: 'Union Signature Credit Card',
      category: 'Credit Card',
      description: 'Premium card featuring credit privileges, milestone lifestyle rewards, and zero fraud liability.',
      interestRate: 'Up to 50 Days Credit',
      benefits: [
        'Complimentary lounge access across India & Abroad',
        '1.00% fuel surcharge waiver at all filling stations',
        'Reward points redeemable on flights, hotel bookings, and gift vouchers',
      ],
      features: [
        'Annual fee waived on spends exceeding ₹2,50,000',
        'Lost Card Liability protection: ₹1 Lakh cover',
        '24/7 dedicated concierge assistance'
      ],
      eligibility: 'Salaried employees with annual income exceeding ₹5 Lakhs, or self-employed with matching ITR.',
      icon: <CreditCard className="w-6 h-6 text-unionRed" />,
    },
  ];

  const handleApplyClick = (productName: string) => {
    setApplyProduct(productName);
    setSuccess(false);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API Delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    setSuccess(true);
    setFormData({ name: '', phone: '', email: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionBlue/10 text-unionBlue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Personal Banking
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Secure Personal Banking Products
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          Manage your wealth, earn guaranteed compounding returns, and access cashless transactional convenience with our curated packages.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((prod, index) => (
          <ProductCard
            key={index}
            title={prod.title}
            category={prod.category}
            description={prod.description}
            interestRate={prod.interestRate}
            benefits={prod.benefits}
            features={prod.features}
            eligibility={prod.eligibility}
            icon={prod.icon}
            onApply={() => handleApplyClick(prod.title)}
          />
        ))}
      </div>

      {/* Modal Overlay for Apply Action */}
      {applyProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-gray-150 animate-fadeIn">
            <button
              onClick={() => setApplyProduct(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-650 text-xl font-bold"
            >
              ×
            </button>

            {success ? (
              <div className="text-center py-6 space-y-4">
                <div className="bg-success/10 text-success w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-800">Application Submitted!</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Thank you for applying for <span className="font-bold text-unionBlue">{applyProduct}</span>. A banking representative from the nearest branch will contact you within 24 hours.
                </p>
                <Button variant="primary" size="sm" onClick={() => setApplyProduct(null)}>
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-unionRed bg-unionRed/5 px-2.5 py-0.5 rounded">Application Request</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-2">{applyProduct}</h3>
                  <p className="text-xs text-gray-450 mt-1">Please provide contact details to verify eligibility.</p>
                </div>

                <Input
                  label="Your Full Name"
                  placeholder="e.g. Rajesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                
                <Input
                  label="Mobile Number"
                  placeholder="10-digit number"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />

                <Input
                  label="Email Address"
                  placeholder="e.g. rajesh@gmail.com"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />

                <div className="pt-2">
                  <Button type="submit" isLoading={submitting} fullWidth className="font-bold">
                    Submit Application
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
export default PersonalBanking;

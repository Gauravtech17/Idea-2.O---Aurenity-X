import React from 'react';
import { 
  Smartphone, Landmark, CreditCard, ShieldCheck, 
  CheckCircle, ArrowRight, Zap, RefreshCcw, QrCode 
} from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const DigitalBanking: React.FC = () => {
  const services = [
    {
      title: 'Vyom Mobile Banking App',
      description: 'Our flagship mobile banking app that puts all banking products, accounts, and payments inside your pocket.',
      features: ['Account details & download statements', 'One-click FD/RD setup', 'Personalized credit card tracking'],
      benefits: ['Transact anywhere, anytime (24x7)', 'Custom security limits per payment', 'Consolidated asset views'],
      security: 'Biometric Face ID login + SIM binding security encryption.',
      icon: <Smartphone className="w-6 h-6 text-unionBlue" />,
      badge: 'Highly Rated'
    },
    {
      title: 'Retail Internet Banking Portal',
      description: 'Complete dashboard control over high-value fund transfers, corporate sweeps, tax clearing, and demand drafts.',
      features: ['Maker-checker workflow for safety', 'Direct GST and tax payment clearance', 'Bulk payee configurations'],
      benefits: ['Highest limits for online transfers', 'Scheduled payments auto-execution', 'Detailed audit logs'],
      security: 'Dynamic hardware OTP tokens + secure browser transaction locks.',
      icon: <Landmark className="w-6 h-6 text-unionBlue" />
    },
    {
      title: 'Union UPI Remittance',
      description: 'Link your savings accounts to any third-party app or pay merchants instantly with zero transaction costs.',
      features: ['Scan & Pay capabilities', 'UPI Lite for low-value pin-free transfers', 'Request money functionality'],
      benefits: ['Instant debit directly from account', 'Zero processing costs', 'Wide acceptance across India'],
      security: 'Unique 4/6 digit secure UPI PIN verification.',
      icon: <Zap className="w-6 h-6 text-unionBlue" />,
      badge: 'Instant'
    },
    {
      title: 'QR Merchant Payments',
      description: 'Empowering small retail vendors with digital receipts, automated daily account settlements, and audio warnings.',
      features: ['Simulated soundbox audio warnings', 'Integrated accounting dashboards', 'No hardware rental charges'],
      benefits: ['Seamless payments for retail shoppers', 'Attract credit options based on QR history', 'No POS terminal required'],
      security: 'Encrypted QR signatures verifying recipient details.',
      icon: <QrCode className="w-6 h-6 text-unionBlue" />
    },
    {
      title: 'Instant Remittances (IMPS/NEFT)',
      description: 'Transfer funds domestically with real-time settlement using IMPS or automated hourly NEFT batches.',
      features: ['Immediate payment confirmations', 'remittance logs tracking', 'automated status indicators'],
      benefits: ['Extremely low processing commissions', 'Verify recipient name before confirmation', 'Direct bank routing'],
      security: 'SMS verification code + transfer limit checkpoints.',
      icon: <RefreshCcw className="w-6 h-6 text-unionBlue" />
    },
    {
      title: 'Online Bill & Utility Payments',
      description: 'Consolidate house utility bills, recharge mobile cards, and clear credit card balances inside a single screen.',
      features: ['Auto-bill fetching system', 'Broadband and cable recharges', 'LPG gas cylinder bookings'],
      benefits: ['Avoid late payment penalties', 'Earn cashback rewards on transaction logs', 'Consolidated billing histories'],
      security: 'Secured via BBPS billing frameworks.',
      icon: <CreditCard className="w-6 h-6 text-unionBlue" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionBlue/10 text-unionBlue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Fintech Portal
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Next-Generation Digital Banking Channels
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          Unlock round-the-clock convenience. Remit funds, clear bills, scan merchant QR codes, and monitor investments securely.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((srv, idx) => (
          <div 
            key={idx} 
            className="bg-white border border-gray-250 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover-lift relative overflow-hidden"
          >
            {srv.badge && (
              <span className="absolute top-4 right-4 bg-unionRed text-white text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full">
                {srv.badge}
              </span>
            )}
            <div>
              <div className="bg-unionBlue/5 w-12 h-12 rounded-2xl flex items-center justify-center mb-5">
                {srv.icon}
              </div>
              <h3 className="font-bold text-gray-800 text-base md:text-lg mb-2">{srv.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">{srv.description}</p>
              
              {/* Features List */}
              <div className="space-y-1.5 mb-4 border-t pt-3">
                <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400 block mb-1">Key Features</span>
                {srv.features.map((f, i) => (
                  <div key={i} className="flex items-center space-x-1.5 text-xs text-gray-700">
                    <span className="text-unionBlue font-bold">✓</span>
                    <span className="truncate">{f}</span>
                  </div>
                ))}
              </div>

              {/* Benefits List */}
              <div className="space-y-1.5 mb-4 border-t pt-3">
                <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400 block mb-1">Customer Benefits</span>
                {srv.benefits.map((b, i) => (
                  <div key={i} className="flex items-center space-x-1.5 text-xs text-gray-650">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                    <span className="truncate">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Note */}
            <div className="bg-gray-50 border border-gray-150 p-3 rounded-xl flex items-start space-x-2 text-[10px] text-gray-500 mt-4">
              <ShieldCheck className="w-4.5 h-4.5 text-unionRed mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-bold text-gray-700 block uppercase tracking-wider text-[8px]">Security Protocol</span>
                <p className="leading-relaxed mt-0.5">{srv.security}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* App Download Showcase Section */}
      <section className="bg-gradient-to-br from-unionBlue-dark to-unionBlue text-white rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative overflow-hidden">
        {/* Decorative grids */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        <div className="space-y-6 relative z-10">
          <span className="bg-unionRed/20 text-unionRed-light px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Mobile App Ecosystem</span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
            Download Vyom - The Unified Mobile Portal
          </h2>
          <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
            Consolidate your banking needs inside our state-of-the-art smartphone portal. Open accounts, invest in mutual funds, buy travel policies, and pay merchants with instant receipts.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="bg-black hover:bg-gray-950 text-white rounded-xl px-4 py-2 border border-gray-800 flex items-center space-x-2.5 transition-colors">
              <span className="text-xl">🤖</span>
              <div className="text-left">
                <span className="text-[9px] block text-gray-400 font-bold uppercase">Google Play</span>
                <span className="text-xs font-bold">Android Version</span>
              </div>
            </button>
            <button className="bg-black hover:bg-gray-950 text-white rounded-xl px-4 py-2 border border-gray-800 flex items-center space-x-2.5 transition-colors">
              <span className="text-xl">🍏</span>
              <div className="text-left">
                <span className="text-[9px] block text-gray-400 font-bold uppercase">App Store</span>
                <span className="text-xs font-bold">iOS Version</span>
              </div>
            </button>
          </div>
        </div>

        {/* Visual Showcase (Pure CSS rendering of phone frame showing features) */}
        <div className="flex justify-center relative z-10">
          <div className="w-56 h-[320px] rounded-3xl bg-gray-900 border-4 border-gray-700 shadow-2xl p-3 space-y-4 select-none relative">
            <div className="w-20 h-4 bg-gray-700 rounded-b-xl mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-40" />
            
            <div className="pt-4 space-y-3 h-full overflow-hidden">
              <div className="flex justify-between items-center border-b border-gray-800 pb-1.5">
                <span className="text-[9px] font-bold text-unionRed-light uppercase">Union Vyom</span>
                <span className="text-[8px] text-green-500 font-bold">● Active</span>
              </div>
              <div className="bg-gray-800 p-2 rounded-xl text-center border border-gray-700">
                <span className="text-[7px] text-gray-400 block font-bold uppercase">Balance</span>
                <span className="text-xs font-bold text-white">₹1,45,280.50</span>
              </div>
              <div className="space-y-1 bg-gray-800 p-2 rounded-xl border border-gray-700">
                <span className="text-[7px] text-gray-400 block font-bold uppercase">Recent Remittance</span>
                <div className="flex justify-between items-center text-[8px] text-gray-300">
                  <span className="truncate">Zomato Order</span>
                  <span className="font-bold">-₹620</span>
                </div>
                <div className="flex justify-between items-center text-[8px] text-gray-300">
                  <span className="truncate">Salary Credit</span>
                  <span className="font-bold text-green-400">+₹95,000</span>
                </div>
              </div>
              <div className="w-full bg-unionBlue text-[8px] py-1.5 rounded-lg text-center font-bold shadow hover:bg-unionBlue-light">
                Pay Merchant QR
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
export default DigitalBanking;

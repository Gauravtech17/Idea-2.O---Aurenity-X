import React from 'react';
import { ShieldCheck, ShieldAlert, KeyRound, Smartphone, AlertOctagon, HelpCircle } from 'lucide-react';

export const Security: React.FC = () => {
  const guidelines = [
    {
      title: 'One-Time Password (OTP) Safety',
      desc: 'Never share OTP codes, Card PINs, CVV, or passwords with anyone, including individuals claiming to be bank employees or customer care representatives. Union Bank of India will NEVER solicit confidential numbers.',
      icon: <KeyRound className="w-6 h-6 text-unionRed" />
    },
    {
      title: 'Safe UPI & QR Payments',
      desc: 'Remember, entering your UPI PIN is only required to SEND or DEBIT money from your account, never to RECEIVE money. Do not enter your UPI PIN if someone claims they are sending you a refund or cash reward.',
      icon: <Smartphone className="w-6 h-6 text-unionBlue" />
    },
    {
      title: 'Phishing & Email Protection',
      desc: 'Always verify the website URL before loggin in to your portal. The official net banking URL is secured with an HTTPS padlock. Do not click links inside SMS alerts or emails claiming your account is blocked.',
      icon: <ShieldAlert className="w-6 h-6 text-unionRed" />
    },
    {
      title: 'Secure Device Usage',
      desc: 'Avoid logging into your internet banking portal on public Wi-Fi networks (hotels, airports, cafes) or public computer terminals. Keep the Vyom Mobile application updated to prevent security breaches.',
      icon: <ShieldCheck className="w-6 h-6 text-unionBlue" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionRed/10 text-unionRed text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Security Centre
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Protecting Your Wealth & Transactions
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          Stay vigilant against cyber threats. Review crucial safety advice, UPI protocols, and reporting workflows.
        </p>
      </div>

      {/* Guidelines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {guidelines.map((gl, idx) => (
          <div key={idx} className="border border-gray-250 bg-white p-6 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="bg-gray-50 p-3 rounded-2xl w-fit">
              {gl.icon}
            </div>
            <h3 className="font-bold text-gray-850 text-sm md:text-base">{gl.title}</h3>
            <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{gl.desc}</p>
          </div>
        ))}
      </div>

      {/* Reporting Fraud Process (Timeline layout) */}
      <section className="bg-gray-900 text-white rounded-3xl p-8 md:p-12 border-t-8 border-unionRed space-y-8">
        <div className="border-l-4 border-unionRed pl-4">
          <h2 className="text-xl md:text-2xl font-bold flex items-center space-x-2">
            <AlertOctagon className="w-6 h-6 text-unionRed animate-pulse" />
            <span>How to Report Fraudulent Activities</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">Immediate steps to freeze accounts and limit liabilities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3">
            <span className="bg-unionRed text-white text-xs font-extrabold w-6.5 h-6.5 rounded-full flex items-center justify-center">
              1
            </span>
            <h3 className="font-bold text-sm text-white">Block Your Cards</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Block your credit and debit cards immediately via the Vyom App, Net Banking Portal, or by calling our Toll-Free helpline numbers.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3">
            <span className="bg-unionRed text-white text-xs font-extrabold w-6.5 h-6.5 rounded-full flex items-center justify-center">
              2
            </span>
            <h3 className="font-bold text-sm text-white">Email Incident Logs</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Send screenshot receipts and transaction IDs detailing the scam or phishing attempt to our dedicated security email group.
            </p>
            <span className="text-[10px] text-unionRed-light font-bold block font-mono">report.phishing@unionbankofindia.bank</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3">
            <span className="bg-unionRed text-white text-xs font-extrabold w-6.5 h-6.5 rounded-full flex items-center justify-center">
              3
            </span>
            <h3 className="font-bold text-sm text-white">File National cyber Complaint</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Report the online transaction scam within 24 hours at the Government cyber Crime portal to enable tracking.
            </p>
            <a 
              href="https://cybercrime.gov.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10px] text-unionBlue-light hover:underline font-bold block"
            >
              cybercrime.gov.in ↗
            </a>
          </div>
        </div>
      </section>

      {/* BBPS Secure Banner */}
      <section className="bg-gray-50 border border-gray-150 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 text-left">
          <span className="text-2xl">🔒</span>
          <div>
            <span className="font-bold text-xs md:text-sm text-gray-800 block">End-to-End Encryption Secured</span>
            <p className="text-xs text-gray-500 mt-0.5">All banking logins, card operations, and transfers are locked using 256-bit SSL encryption layers.</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs font-bold text-unionBlue bg-unionBlue/5 border border-unionBlue/10 px-3.5 py-1.5 rounded-xl">
          <ShieldCheck className="w-4.5 h-4.5 text-unionBlue" />
          <span>ISO 27001 Certified Security</span>
        </div>
      </section>

    </div>
  );
};
export default Security;

import React from 'react';
import { Percent, Wallet, Calendar, ShieldCheck, Check } from 'lucide-react';
import { Button } from '../ui/Button';

interface LoanCardProps {
  name: string;
  interestRate: number;
  processingFee: string;
  minAmount: number;
  maxAmount: number;
  minTenure: number;
  maxTenure: number;
  benefits: string[];
  eligibility: string;
  onApply: () => void;
}

export const LoanCard: React.FC<LoanCardProps> = ({
  name,
  interestRate,
  processingFee,
  minAmount,
  maxAmount,
  minTenure,
  maxTenure,
  benefits,
  eligibility,
  onApply,
}) => {
  const formatAmount = (num: number) => {
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(1)} Cr`;
    }
    if (num >= 100000) {
      return `₹${(num / 100000).toFixed(1)} Lakh`;
    }
    return `₹${num.toLocaleString('en-IN')}`;
  };

  return (
    <div className="border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col justify-between">
      
      {/* Header and Interest Badge */}
      <div>
        <div className="flex justify-between items-start mb-4 border-b pb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800 tracking-tight">{name}</h3>
            <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">Union Bank Offer</p>
          </div>
          <div className="bg-unionRed/5 text-unionRed px-3 py-1.5 rounded-xl border border-unionRed/15 text-center">
            <span className="text-[9px] uppercase font-bold tracking-wider block text-gray-500">Starts At</span>
            <span className="text-base font-extrabold flex items-center justify-center">
              {interestRate.toFixed(2)}% <span className="text-xs font-medium ml-0.5">p.a</span>
            </span>
          </div>
        </div>

        {/* Loan Parameters (Grid) */}
        <div className="grid grid-cols-3 gap-3 mb-6 bg-gray-50 p-3 rounded-xl border border-gray-150">
          <div className="text-center border-r border-gray-200 last:border-0 pr-2">
            <Percent className="w-4 h-4 text-unionBlue mx-auto mb-1" />
            <span className="text-[9px] text-gray-400 uppercase font-bold block">Processing</span>
            <span className="text-[10px] sm:text-xs font-bold text-gray-700 truncate block mt-0.5" title={processingFee}>
              {processingFee.length > 15 ? 'Concessional' : processingFee}
            </span>
          </div>
          <div className="text-center border-r border-gray-200 last:border-0 px-1">
            <Wallet className="w-4 h-4 text-unionBlue mx-auto mb-1" />
            <span className="text-[9px] text-gray-400 uppercase font-bold block">Max Amount</span>
            <span className="text-xs font-bold text-gray-700 block mt-0.5">
              {formatAmount(maxAmount)}
            </span>
          </div>
          <div className="text-center last:border-0 pl-2">
            <Calendar className="w-4 h-4 text-unionBlue mx-auto mb-1" />
            <span className="text-[9px] text-gray-400 uppercase font-bold block">Tenure Range</span>
            <span className="text-[10px] sm:text-xs font-bold text-gray-700 block mt-0.5">
              {(minTenure / 12).toFixed(0)}-{(maxTenure / 12).toFixed(0)} Years
            </span>
          </div>
        </div>

        {/* Benefits list */}
        <div className="space-y-2 mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Key Advantages</h4>
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-start space-x-2 text-xs text-gray-600">
              <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* Eligibility Text */}
        <div className="mb-6 pt-4 border-t border-gray-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">Eligibility Overview</span>
          <p className="text-xs text-gray-500 leading-relaxed italic">{eligibility}</p>
        </div>
      </div>

      {/* CTA Button */}
      <Button variant="primary" fullWidth onClick={onApply}>
        Apply Now
      </Button>

    </div>
  );
};
export default LoanCard;

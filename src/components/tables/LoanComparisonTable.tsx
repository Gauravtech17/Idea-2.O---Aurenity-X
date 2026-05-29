import React from 'react';
import { Check } from 'lucide-react';
import { LoanProduct } from '../../types';

interface LoanComparisonTableProps {
  products: LoanProduct[];
  onApply: (name: string) => void;
}

export const LoanComparisonTable: React.FC<LoanComparisonTableProps> = ({ products, onApply }) => {
  const formatAmount = (num: number) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(0)} Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(0)} Lakh`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-150 bg-gray-50/50">
        <h3 className="font-bold text-gray-800 text-base">Product Features Comparison</h3>
        <p className="text-xs text-gray-400">Review and contrast terms to find your perfect fit.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100/50 border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wider font-bold">
              <th className="px-6 py-4">Loan Category</th>
              <th className="px-6 py-4">Interest Rate (p.a.)</th>
              <th className="px-6 py-4">Processing Fee</th>
              <th className="px-6 py-4">Limit Range</th>
              <th className="px-6 py-4">Tenure Limit</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-150 text-xs md:text-sm text-gray-700">
            {products.map((prod) => (
              <tr key={prod.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-unionBlue">{prod.name}</td>
                <td className="px-6 py-4 font-bold text-unionRed">{prod.interestRate.toFixed(2)}%</td>
                <td className="px-6 py-4 text-gray-500 text-xs font-medium">{prod.processingFee}</td>
                <td className="px-6 py-4 font-semibold text-gray-800">
                  {formatAmount(prod.minAmount)} - {formatAmount(prod.maxAmount)}
                </td>
                <td className="px-6 py-4 font-semibold text-gray-800">
                  {prod.maxTenure / 12} Years
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => onApply(prod.name)}
                    className="bg-unionBlue hover:bg-unionBlue-dark text-white text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all"
                  >
                    Apply
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default LoanComparisonTable;

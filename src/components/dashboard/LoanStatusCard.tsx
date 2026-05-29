import React from 'react';
import { ArrowUpRight, Calendar, Percent } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LoanStatusCard: React.FC = () => {
  const mockLoans = [
    {
      type: 'Union Education Loan',
      accountNum: '601004829104',
      outstanding: 425890.00,
      emi: 8450.00,
      dueDate: '2026-06-05',
      rate: 9.15,
      status: 'Active',
    }
  ];

  const formatBalance = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-gray-150 bg-gray-50 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-800 text-sm md:text-base">Loan Account Summary</h3>
          <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">Linked Borrowings</p>
        </div>
        <span className="bg-unionRed/10 text-unionRed text-[10px] font-bold px-2 py-0.5 rounded-full">
          1 Account
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        {mockLoans.map((loan, idx) => (
          <div key={idx} className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold text-unionBlue bg-unionBlue/5 px-2.5 py-0.5 rounded-full inline-block">
                  {loan.type}
                </span>
                <span className="font-mono text-xs text-gray-450 block mt-1.5 font-bold">A/C: {loan.accountNum}</span>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                  {loan.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y py-4 my-2">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Outstanding Principal</span>
                <span className="text-lg font-extrabold text-gray-800">{formatBalance(loan.outstanding)}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Interest Rate</span>
                <span className="text-sm font-bold text-unionRed flex items-center justify-end mt-1">
                  <Percent className="w-3.5 h-3.5 mr-0.5" />
                  <span>{loan.rate.toFixed(2)}% p.a.</span>
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-600 bg-gray-50 p-3 rounded-xl border">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-unionBlue" />
                <span>Next EMI Due: <span className="font-bold text-gray-800">{loan.dueDate}</span></span>
              </div>
              <div className="text-right">
                <span className="text-gray-400 block text-[9px] uppercase font-bold">EMI Amount</span>
                <span className="font-bold text-unionBlue">{formatBalance(loan.emi)}</span>
              </div>
            </div>
          </div>
        ))}

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center">
          <Link to="/loans" className="text-xs font-bold text-unionBlue hover:text-unionRed flex items-center space-x-1">
            <span>Explore other loan solutions</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default LoanStatusCard;

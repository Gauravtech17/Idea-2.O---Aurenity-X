import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';
import { Transaction } from '../../types';

interface MiniStatementProps {
  transactions: Transaction[];
}

export const MiniStatement: React.FC<MiniStatementProps> = ({ transactions }) => {
  const formatAmount = (amount: number, type: 'credit' | 'debit') => {
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
    return type === 'credit' ? `+ ${formatted}` : `- ${formatted}`;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-gray-150 bg-gray-50 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-800 text-sm md:text-base">Mini Statement</h3>
          <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">Recent Ledger Activity</p>
        </div>
        <span className="bg-unionBlue/10 text-unionBlue text-[10px] font-bold px-2 py-0.5 rounded-full">
          Real-time
        </span>
      </div>

      <div className="divide-y divide-gray-100 overflow-y-auto max-h-[360px] flex-1">
        {transactions.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            No transactions found on this account.
          </div>
        ) : (
          transactions.map((txn) => (
            <div key={txn.id} className="p-4 hover:bg-gray-50 transition-colors flex justify-between items-center text-xs md:text-sm">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  txn.type === 'credit' ? 'bg-success/10 text-success' : 'bg-unionRed/5 text-unionRed'
                }`}>
                  {txn.type === 'credit' ? <ArrowDownLeft className="w-4.5 h-4.5" /> : <ArrowUpRight className="w-4.5 h-4.5" />}
                </div>
                <div>
                  <div className="font-bold text-gray-800 line-clamp-1">{txn.description}</div>
                  <div className="text-[10px] text-gray-400 font-medium mt-0.5 flex items-center space-x-2">
                    <span>{txn.date}</span>
                    <span>•</span>
                    <span className="font-mono">{txn.id}</span>
                  </div>
                </div>
              </div>

              <div className="text-right pl-3">
                <div className={`font-bold ${
                  txn.type === 'credit' ? 'text-success' : 'text-gray-900'
                }`}>
                  {formatAmount(txn.amount, txn.type)}
                </div>
                <div className="text-[9px] text-gray-400 uppercase font-bold mt-0.5">
                  {txn.status}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default MiniStatement;

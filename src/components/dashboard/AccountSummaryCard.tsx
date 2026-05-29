import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Landmark, RefreshCw } from 'lucide-react';
import { AccountSummary } from '../../types';

interface AccountSummaryCardProps {
  account: AccountSummary;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const AccountSummaryCard: React.FC<AccountSummaryCardProps> = ({ account, onRefresh, isRefreshing }) => {
  const [showAccountNumber, setShowAccountNumber] = useState(false);

  const formatBalance = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  };

  const maskedAccount = showAccountNumber 
    ? account.accountNumber 
    : `•••• •••• •••• ${account.accountNumber.substring(account.accountNumber.length - 4)}`;

  return (
    <div className="gradient-blue-red rounded-3xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden">
      
      {/* Background Graphic Accents */}
      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-1/4 translate-x-1/4">
        <Landmark className="w-80 h-80" />
      </div>

      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-white/70 block">{account.accountType}</span>
          <h2 className="text-xl font-bold tracking-tight text-white mt-1 uppercase">{account.ownerName}</h2>
        </div>
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className={`p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 ${isRefreshing ? 'animate-spin' : ''}`}
          aria-label="Refresh balance"
        >
          <RefreshCw className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Balance Section */}
      <div className="mb-6">
        <span className="text-xs text-white/80 block font-medium">Available Balance</span>
        <div className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1 flex items-baseline">
          {formatBalance(account.availableBalance)}
        </div>
        <div className="text-[11px] text-white/60 mt-1 flex items-center space-x-1">
          <span>Current Ledger Balance:</span>
          <span className="font-bold">{formatBalance(account.currentBalance)}</span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0 text-xs text-white/70">
        <div>
          <span className="text-[9px] uppercase font-bold text-white/50 block tracking-wider">Account Number</span>
          <div className="flex items-center space-x-2 mt-0.5">
            <span className="font-mono font-bold tracking-wider text-sm">{maskedAccount}</span>
            <button 
              onClick={() => setShowAccountNumber(!showAccountNumber)}
              className="p-1 hover:bg-white/15 rounded text-white"
            >
              {showAccountNumber ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="sm:text-right">
          <span className="text-[9px] uppercase font-bold text-white/50 block tracking-wider">IFSC / Branch</span>
          <div className="font-semibold mt-0.5 font-mono text-sm">
            {account.branchIFSC} <span className="text-[10px] text-white/60 font-sans ml-1">({account.branchName})</span>
          </div>
        </div>
      </div>

      {/* Security Disclaimer Banner */}
      <div className="mt-4 flex items-center space-x-2 bg-white/10 p-2.5 rounded-xl border border-white/5 text-[10px] text-white/80">
        <Shield className="w-4 h-4 text-white flex-shrink-0" />
        <span>End-to-end 256-bit encrypted internet session. Last transaction verified.</span>
      </div>

    </div>
  );
};
export default AccountSummaryCard;

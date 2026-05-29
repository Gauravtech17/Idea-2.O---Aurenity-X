import React, { useEffect, useState } from 'react';
import { 
  ShieldAlert, Landmark, LogOut, CheckCircle2, 
  ArrowUpRight, ArrowDownLeft, RotateCcw 
} from 'lucide-react';
import { bankApi } from '../../api/bankApi';
import { AccountSummary, Transaction } from '../../types';
import { AccountSummaryCard } from '../../components/dashboard/AccountSummaryCard';
import { MiniStatement } from '../../components/dashboard/MiniStatement';
import { FundTransferForm } from '../../components/dashboard/FundTransferForm';
import { LoanStatusCard } from '../../components/dashboard/LoanStatusCard';
import { DashboardNotificationList } from '../../components/dashboard/DashboardNotificationList';
import { AnalyticsCharts } from '../../components/dashboard/AnalyticsCharts';
import { CardSkeleton, TableSkeleton } from '../../components/ui/Skeleton';

export const Dashboard: React.FC = () => {
  const [account, setAccount] = useState<AccountSummary | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async (showSkeleton = true) => {
    if (showSkeleton) setLoading(true);
    else setRefreshing(true);
    
    try {
      const accSum = await bankApi.getAccountSummary();
      const txHistory = await bankApi.getTransactions();
      setAccount(accSum);
      setTransactions(txHistory);
    } catch (err) {
      console.error('Failed to load dashboard', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData(true);
  }, []);

  const handleTransferSuccess = () => {
    // Re-fetch transactions and balances silently
    fetchDashboardData(false);
  };

  const handleResetDemo = async () => {
    if (window.confirm('Are you sure you want to reset the account balance and transaction records to original demo metrics?')) {
      setRefreshing(true);
      await bankApi.resetState();
      await fetchDashboardData(false);
    }
  };

  const formatAmount = (amount: number, type: 'credit' | 'debit') => {
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
    return type === 'credit' ? `+ ${formatted}` : `- ${formatted}`;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse">
        <div className="flex justify-between items-center pb-4 border-b">
          <div className="h-8 w-48 bg-gray-250 rounded" />
          <div className="h-10 w-28 bg-gray-250 rounded-lg" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-64 bg-gray-250 rounded-3xl" />
            <TableSkeleton rows={4} />
          </div>
          <div className="space-y-6">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* 1. DASHBOARD HEADER */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4 space-y-4 sm:space-y-0">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-unionRed bg-unionRed/5 px-2 py-0.5 rounded">
            Secured Session
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 tracking-tight mt-1 flex items-center space-x-2">
            <span>Customer Internet Banking Portal</span>
          </h1>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleResetDemo}
            className="flex items-center space-x-1.5 text-xs text-unionBlue border border-gray-250 hover:bg-gray-50 bg-white px-3.5 py-2.5 rounded-xl font-bold transition-all duration-200"
            title="Reset balance to starting ₹1,45,280.50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo State</span>
          </button>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="flex items-center space-x-1 text-xs text-unionRed hover:bg-red-50 border border-unionRed/20 px-3.5 py-2.5 rounded-xl font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* 2. CORE STATS SECTION (Grid: Account, Transfers, Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Account card & Fund transfer */}
        <div className="lg:col-span-2 space-y-6">
          {account && (
            <AccountSummaryCard 
              account={account} 
              onRefresh={() => fetchDashboardData(false)} 
              isRefreshing={refreshing} 
            />
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FundTransferForm onTransferSuccess={handleTransferSuccess} />
            <MiniStatement transactions={transactions} />
          </div>
        </div>

        {/* Right Column: Loan Widget, Notifications, Cyber alerts */}
        <div className="space-y-6">
          <LoanStatusCard />
          <DashboardNotificationList />
        </div>

      </div>

      {/* 3. CHARTS / ANALYTICS SECTION */}
      <section className="space-y-4 pt-4">
        <div className="border-l-4 border-unionBlue pl-4">
          <h2 className="text-lg md:text-xl font-bold text-gray-800">Financial Insights & Analytics</h2>
          <p className="text-xs text-gray-400">Monthly credit flows, liabilities and deposit allocations.</p>
        </div>
        <AnalyticsCharts />
      </section>

      {/* 4. DETAILED TRANSACTIONS TABLE */}
      <section className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-150 bg-gray-50 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-gray-800 text-sm md:text-base">Transaction Ledger</h3>
            <p className="text-[10px] text-gray-450 uppercase font-bold tracking-wider mt-0.5">Historical account statements</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100/50 border-b border-gray-200 text-[10px] text-gray-450 font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Transaction Date</th>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">remittance Type</th>
                <th className="px-6 py-4">Amount (INR)</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 text-xs md:text-sm text-gray-700">
              {transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-550">{txn.date}</td>
                  <td className="px-6 py-4 font-mono font-bold text-gray-500">{txn.id}</td>
                  <td className="px-6 py-4 font-bold text-gray-800">{txn.description}</td>
                  <td className="px-6 py-4 uppercase">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      txn.type === 'credit' ? 'bg-green-150 text-green-800' : 'bg-red-150 text-unionRed'
                    }`}>
                      {txn.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-bold ${
                    txn.type === 'credit' ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {formatAmount(txn.amount, txn.type)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-[10px] font-extrabold text-green-600 bg-green-100/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};
export default Dashboard;

import React, { useState } from 'react';
import { Calculator, Percent, Coins, Landmark, Calendar } from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend 
} from 'recharts';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const Calculators: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'emi' | 'fd' | 'eligibility'>('emi');

  // --- EMI CALCULATOR STATE ---
  const [loanAmount, setLoanAmount] = useState('1000000');
  const [interestRate, setInterestRate] = useState('8.40');
  const [tenureYears, setTenureYears] = useState('15');

  // --- FD CALCULATOR STATE ---
  const [fdPrincipal, setFdPrincipal] = useState('100000');
  const [fdRate, setFdRate] = useState('7.25');
  const [fdYears, setFdYears] = useState('5');

  // --- ELIGIBILITY CALCULATOR STATE ---
  const [monthlyIncome, setMonthlyIncome] = useState('50000');
  const [existingEmi, setExistingEmi] = useState('5000');
  const [userAge, setUserAge] = useState('35');

  // --- EMI CALCULATIONS ---
  const calculateEMI = () => {
    const P = parseFloat(loanAmount) || 0;
    const R = (parseFloat(interestRate) || 0) / 1200; // Monthly rate
    const N = (parseInt(tenureYears) || 0) * 12; // Monthly tenure

    if (P === 0 || R === 0 || N === 0) return { emi: 0, totalInterest: 0, totalAmount: 0 };

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalAmount = emi * N;
    const totalInterest = totalAmount - P;

    return {
      emi: parseFloat(emi.toFixed(0)),
      totalInterest: parseFloat(totalInterest.toFixed(0)),
      totalAmount: parseFloat(totalAmount.toFixed(0))
    };
  };

  const emiResults = calculateEMI();
  const emiChartData = [
    { name: 'Principal Amount', value: parseFloat(loanAmount) || 0, color: '#0B3D91' },
    { name: 'Interest Payable', value: emiResults.totalInterest, color: '#D71920' },
  ];

  // --- FD CALCULATIONS (Compounded Quarterly in India) ---
  const calculateFD = () => {
    const P = parseFloat(fdPrincipal) || 0;
    const R = parseFloat(fdRate) || 0;
    const T = parseFloat(fdYears) || 0;

    if (P === 0 || R === 0 || T === 0) return { maturity: 0, interest: 0 };

    // Quarterly Compounding: A = P * (1 + r/n)^(n*t) where n = 4
    const maturity = P * Math.pow(1 + R / 400, 4 * T);
    const interest = maturity - P;

    return {
      maturity: parseFloat(maturity.toFixed(0)),
      interest: parseFloat(interest.toFixed(0))
    };
  };

  const fdResults = calculateFD();

  // --- ELIGIBILITY CALCULATIONS ---
  const calculateEligibility = () => {
    const income = parseFloat(monthlyIncome) || 0;
    const curEmi = parseFloat(existingEmi) || 0;
    const age = parseInt(userAge) || 0;

    // FOIR (Fixed Obligation to Income Ratio) - usually 50% for standard incomes
    const foir = 0.50;
    const maxEmiAllowed = income * foir;
    const eligibleEmi = maxEmiAllowed - curEmi;

    if (eligibleEmi <= 0 || age < 18 || age > 60) {
      return { eligibleLoan: 0, emi: 0, tenureMonths: 0 };
    }

    // Assumed average rate of 8.50% p.a.
    const R = 8.50 / 1200;
    // Max retirement age is 60. Max tenure capped at 25 years (300 months)
    const maxTenureMonths = Math.min((60 - age) * 12, 300);

    if (maxTenureMonths <= 0) return { eligibleLoan: 0, emi: 0, tenureMonths: 0 };

    // PV formula: Loan = EMI * [1 - (1+R)^-N] / R
    const eligibleLoan = (eligibleEmi * (1 - Math.pow(1 + R, -maxTenureMonths))) / R;

    return {
      eligibleLoan: parseFloat(eligibleLoan.toFixed(0)),
      emi: parseFloat(eligibleEmi.toFixed(0)),
      tenureMonths: maxTenureMonths
    };
  };

  const eligibilityResults = calculateEligibility();

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionBlue/10 text-unionBlue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Calculators & Estimators
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Evaluate Your Financial Milestones
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          Estimate loan EMIs, interest growth projections, and potential borrowing limits instantly using real bank metrics.
        </p>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-gray-250 max-w-lg mx-auto bg-white p-1.5 rounded-2xl shadow-sm">
        <button
          onClick={() => setActiveTab('emi')}
          className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all ${
            activeTab === 'emi' 
              ? 'bg-unionBlue text-white shadow' 
              : 'text-gray-500 hover:text-unionBlue hover:bg-gray-50'
          }`}
        >
          Loan EMI Calculator
        </button>
        <button
          onClick={() => setActiveTab('fd')}
          className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all ${
            activeTab === 'fd' 
              ? 'bg-unionBlue text-white shadow' 
              : 'text-gray-500 hover:text-unionBlue hover:bg-gray-50'
          }`}
        >
          Fixed Deposit returns
        </button>
        <button
          onClick={() => setActiveTab('eligibility')}
          className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all ${
            activeTab === 'eligibility' 
              ? 'bg-unionBlue text-white shadow' 
              : 'text-gray-500 hover:text-unionBlue hover:bg-gray-50'
          }`}
        >
          Loan Eligibility
        </button>
      </div>

      {/* TAB CONTENTS */}
      <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm max-w-5xl mx-auto">
        
        {/* TAB 1: EMI CALCULATOR */}
        {activeTab === 'emi' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Inputs Panel */}
            <div className="space-y-5">
              <h3 className="font-bold text-gray-800 text-base md:text-lg flex items-center">
                <Calculator className="w-5.5 h-5.5 text-unionRed mr-2" />
                <span>EMI Parameters</span>
              </h3>
              
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  <span>Loan Amount</span>
                  <span className="text-unionBlue font-mono">{formatCurrency(parseFloat(loanAmount) || 0)}</span>
                </div>
                <input 
                  type="range" 
                  min="100000" 
                  max="15000000" 
                  step="50000"
                  value={loanAmount} 
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-unionBlue"
                />
                <Input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="mt-2.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    <span>Rate (% p.a)</span>
                    <span className="text-unionBlue font-mono">{interestRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="20" 
                    step="0.05"
                    value={interestRate} 
                    onChange={(e) => setInterestRate(e.target.value)}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-unionBlue"
                  />
                  <Input
                    type="number"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    className="mt-2.5"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    <span>Tenure (Years)</span>
                    <span className="text-unionBlue font-mono">{tenureYears} Yrs</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="30" 
                    step="1"
                    value={tenureYears} 
                    onChange={(e) => setTenureYears(e.target.value)}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-unionBlue"
                  />
                  <Input
                    type="number"
                    value={tenureYears}
                    onChange={(e) => setTenureYears(e.target.value)}
                    className="mt-2.5"
                  />
                </div>
              </div>
            </div>

            {/* Results Panel */}
            <div className="space-y-6 lg:border-l lg:pl-8">
              <div className="bg-gray-50 border p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="border-r border-gray-200 last:border-0 pr-2">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Monthly EMI</span>
                  <span className="block text-lg font-extrabold text-unionRed mt-1">{formatCurrency(emiResults.emi)}</span>
                </div>
                <div className="border-r border-gray-200 last:border-0 px-2">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Interest Interest</span>
                  <span className="block text-base font-bold text-gray-700 mt-1">{formatCurrency(emiResults.totalInterest)}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Total Payable</span>
                  <span className="block text-base font-bold text-unionBlue mt-1">{formatCurrency(emiResults.totalAmount)}</span>
                </div>
              </div>

              {/* Chart Breakdown */}
              <div className="h-48 w-full relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={emiChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {emiChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val: any) => [formatCurrency(val), '']} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Central Labels */}
                <div className="absolute text-center">
                  <span className="text-[8px] uppercase font-bold text-gray-400">Loan Breakdown</span>
                  <span className="block text-[10px] font-bold text-gray-600">EMI Model</span>
                </div>
              </div>

              {/* Chart Legends */}
              <div className="flex justify-center space-x-6 text-[10px] font-semibold">
                <div className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 bg-unionBlue rounded-full inline-block" />
                  <span className="text-gray-500">Principal ({formatCurrency(parseFloat(loanAmount) || 0)})</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 bg-unionRed rounded-full inline-block" />
                  <span className="text-gray-500">Interest ({formatCurrency(emiResults.totalInterest)})</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FD RETURNS */}
        {activeTab === 'fd' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Inputs Panel */}
            <div className="space-y-5">
              <h3 className="font-bold text-gray-800 text-base md:text-lg flex items-center">
                <Coins className="w-5.5 h-5.5 text-unionRed mr-2" />
                <span>FD Parameters</span>
              </h3>

              <div>
                <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  <span>FD Principal (INR)</span>
                  <span className="text-unionBlue font-mono">{formatCurrency(parseFloat(fdPrincipal) || 0)}</span>
                </div>
                <input 
                  type="range" 
                  min="5000" 
                  max="10000000" 
                  step="5000"
                  value={fdPrincipal} 
                  onChange={(e) => setFdPrincipal(e.target.value)}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-unionBlue"
                />
                <Input
                  type="number"
                  value={fdPrincipal}
                  onChange={(e) => setFdPrincipal(e.target.value)}
                  className="mt-2.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    <span>Interest Rate</span>
                    <span className="text-unionBlue font-mono">{fdRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="10" 
                    step="0.05"
                    value={fdRate} 
                    onChange={(e) => setFdRate(e.target.value)}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-unionBlue"
                  />
                  <Input
                    type="number"
                    value={fdRate}
                    onChange={(e) => setFdRate(e.target.value)}
                    className="mt-2.5"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    <span>Tenure (Years)</span>
                    <span className="text-unionBlue font-mono">{fdYears} Yrs</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    step="1"
                    value={fdYears} 
                    onChange={(e) => setFdYears(e.target.value)}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-unionBlue"
                  />
                  <Input
                    type="number"
                    value={fdYears}
                    onChange={(e) => setFdYears(e.target.value)}
                    className="mt-2.5"
                  />
                </div>
              </div>
            </div>

            {/* Results Panel */}
            <div className="space-y-6 lg:border-l lg:pl-8 text-center sm:text-left">
              <div className="border border-dashed border-gray-300 p-6 rounded-2xl bg-gray-50/50 space-y-4">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Interest Earned</span>
                  <span className="text-2xl font-extrabold text-success mt-1">{formatCurrency(fdResults.interest)}</span>
                </div>
                <div className="border-t pt-4">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Estimated Maturity Amount</span>
                  <span className="text-xl font-extrabold text-unionBlue mt-1">{formatCurrency(fdResults.maturity)}</span>
                </div>
              </div>

              <div className="bg-unionBlue/5 border border-unionBlue/10 p-4 rounded-xl text-xs text-unionBlue leading-relaxed flex items-start space-x-2.5">
                <span className="text-base">💡</span>
                <p>Calculations compounding quarterly as per standard Indian PSU rules. Minimum deposits start from ₹10,000 for public FDs.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ELIGIBILITY CALCULATOR */}
        {activeTab === 'eligibility' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Inputs Panel */}
            <div className="space-y-5">
              <h3 className="font-bold text-gray-800 text-base md:text-lg flex items-center">
                <Landmark className="w-5.5 h-5.5 text-unionRed mr-2" />
                <span>Eligibility Parameters</span>
              </h3>

              <Input
                label="Monthly Take-home Salary (INR)"
                type="number"
                placeholder="e.g. 75000"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Existing Loan EMIs (INR)"
                  type="number"
                  placeholder="e.g. 5000"
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(e.target.value)}
                />
                <Input
                  label="Your Current Age (Years)"
                  type="number"
                  placeholder="e.g. 30"
                  value={userAge}
                  onChange={(e) => setUserAge(e.target.value)}
                />
              </div>
            </div>

            {/* Results Panel */}
            <div className="space-y-6 lg:border-l lg:pl-8 text-center sm:text-left">
              {eligibilityResults.eligibleLoan > 0 ? (
                <div className="border-2 border-unionBlue/20 p-6 rounded-2xl bg-unionBlue/5 space-y-4">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Eligible Loan Amount</span>
                    <span className="text-3xl font-extrabold text-unionBlue mt-1">
                      {formatCurrency(eligibilityResults.eligibleLoan)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-unionBlue/10 pt-4 text-xs font-semibold">
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Estimated EMI</span>
                      <span className="text-gray-700 font-extrabold">{formatCurrency(eligibilityResults.emi)}/mo</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Max Tenure</span>
                      <span className="text-gray-700 font-extrabold">{(eligibilityResults.tenureMonths / 12).toFixed(1)} Years</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border border-red-200 p-6 rounded-2xl bg-red-50 text-danger text-xs font-bold leading-relaxed space-y-2 flex flex-col items-center text-center">
                  <span>⚠️</span>
                  <span>Not Eligible for Loan</span>
                  <p className="font-normal text-[11px] text-red-700">
                    Existing EMIs exceed or equal the 50% limit of your monthly income, or user age is outside standard limits (18 - 60 years).
                  </p>
                </div>
              )}

              <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl text-[10px] text-gray-400 leading-relaxed uppercase font-semibold">
                Note: Eligibility estimations represent guidance policies based on 8.50% interest rates and standard retail debt limits. Final approval depends on credit bureau (CIBIL) evaluation checks.
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
export default Calculators;

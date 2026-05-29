import React, { useState } from 'react';
import { 
  Building2, GraduationCap, Car, ShieldAlert, 
  Coins, UserCheck, Briefcase, Calculator, Percent 
} from 'lucide-react';
import { LoanCard } from '../../components/cards/LoanCard';
import { LoanComparisonTable } from '../../components/tables/LoanComparisonTable';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { mockLoanProducts } from '../../mockData';

export const Loans: React.FC = () => {
  const [applyLoan, setApplyLoan] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', income: '' });

  const handleApplyClick = (loanName: string) => {
    setApplyLoan(loanName);
    setSuccess(false);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    setSuccess(true);
    setFormData({ name: '', phone: '', income: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionBlue/10 text-unionBlue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Credit Services
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Flexible Loan Schemes with Competitive Rates
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          Unlock your next growth stage, secure higher education, or buy your dream residence. Compare loan offerings with transparent processing guidelines.
        </p>
      </div>

      {/* Loans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockLoanProducts.map((loan) => (
          <LoanCard
            key={loan.id}
            name={loan.name}
            interestRate={loan.interestRate}
            processingFee={loan.processingFee}
            minAmount={loan.minAmount}
            maxAmount={loan.maxAmount}
            minTenure={loan.minTenure}
            maxTenure={loan.maxTenure}
            benefits={loan.benefits}
            eligibility={loan.eligibility}
            onApply={() => handleApplyClick(loan.name)}
          />
        ))}
      </div>

      {/* Comparison Table Section */}
      <section className="space-y-6 pt-8">
        <div className="border-l-4 border-unionBlue pl-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Compare Loan Rates</h2>
          <p className="text-xs text-gray-500 mt-1">Review interest percentages, limits, and processing charges side-by-side.</p>
        </div>
        
        <LoanComparisonTable 
          products={mockLoanProducts} 
          onApply={(name) => handleApplyClick(name)} 
        />
      </section>

      {/* Modal Overlay for Loan Application */}
      {applyLoan && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-gray-150 animate-fadeIn">
            <button
              onClick={() => setApplyLoan(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-655 text-xl font-bold"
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
                  Your interest request for <span className="font-bold text-unionBlue">{applyLoan}</span> has been logged. Our loan relationship executive will reach you within 24 hours to schedule verification documents.
                </p>
                <Button variant="primary" size="sm" onClick={() => setApplyLoan(null)}>
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-unionRed bg-unionRed/5 px-2.5 py-0.5 rounded">Credit Application</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-2">{applyLoan}</h3>
                  <p className="text-xs text-gray-450 mt-1">Submit basic income stats to fetch customized quotes.</p>
                </div>

                <Input
                  label="Your Full Name"
                  placeholder="e.g. Rajesh Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                
                <Input
                  label="Mobile Number"
                  placeholder="10-digit mobile"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />

                <Input
                  label="Monthly Income (INR)"
                  placeholder="e.g. ₹50,000"
                  type="number"
                  value={formData.income}
                  onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                  required
                />

                <div className="pt-2">
                  <Button type="submit" isLoading={submitting} fullWidth className="font-bold">
                    Apply Now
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
export default Loans;

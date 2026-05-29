import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Landmark } from 'lucide-react';
import { bankApi } from '../../api/bankApi';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface FundTransferFormProps {
  onTransferSuccess: () => void;
}

export const FundTransferForm: React.FC<FundTransferFormProps> = ({ onTransferSuccess }) => {
  const [formData, setFormData] = useState({
    beneficiaryName: '',
    beneficiaryAccount: '',
    ifsc: '',
    amount: '',
    remarks: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ transactionId: string; amount: number } | null>(null);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    
    if (!formData.beneficiaryName.trim()) {
      tempErrors.beneficiaryName = 'Beneficiary Name is required.';
    }

    if (!formData.beneficiaryAccount.trim()) {
      tempErrors.beneficiaryAccount = 'Account Number is required.';
    } else if (formData.beneficiaryAccount.length < 9 || formData.beneficiaryAccount.length > 18) {
      tempErrors.beneficiaryAccount = 'Account Number must be between 9 and 18 digits.';
    } else if (!/^\d+$/.test(formData.beneficiaryAccount)) {
      tempErrors.beneficiaryAccount = 'Account Number must contain digits only.';
    }

    if (!formData.ifsc.trim()) {
      tempErrors.ifsc = 'IFSC Code is required.';
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifsc.toUpperCase())) {
      tempErrors.ifsc = 'Invalid IFSC format. E.g. UBIN0530107';
    }

    const amt = parseFloat(formData.amount);
    if (!formData.amount.trim()) {
      tempErrors.amount = 'Amount is required.';
    } else if (isNaN(amt) || amt <= 0) {
      tempErrors.amount = 'Amount must be greater than zero.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});
    try {
      const payload = {
        beneficiaryName: formData.beneficiaryName,
        beneficiaryAccount: formData.beneficiaryAccount,
        ifsc: formData.ifsc.toUpperCase(),
        amount: parseFloat(formData.amount),
        remarks: formData.remarks,
      };

      const res = await bankApi.executeTransfer(payload);
      if (res.success && res.transaction) {
        setSuccessData({
          transactionId: res.transaction.id,
          amount: res.transaction.amount,
        });
        setFormData({
          beneficiaryName: '',
          beneficiaryAccount: '',
          ifsc: '',
          amount: '',
          remarks: '',
        });
        onTransferSuccess();
      } else {
        setErrors({ global: res.message || 'Transfer failed. Please try again.' });
      }
    } catch (err) {
      console.error('Transfer API failed', err);
      setErrors({ global: 'Server communication error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-full">
      {successData ? (
        <div className="text-center py-6 space-y-4 animate-fadeIn flex-1 flex flex-col justify-center">
          <div className="bg-success/10 text-success w-14 h-14 rounded-full flex items-center justify-center mx-auto text-2xl">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-800">Transfer Successful!</h3>
          <p className="text-xs text-gray-500 max-w-xs mx-auto">
            An amount of <span className="font-extrabold text-gray-700">₹{successData.amount.toLocaleString('en-IN')}</span> has been debited and processed via IMPS.
          </p>
          <div className="bg-gray-50 border border-gray-150 p-3 rounded-xl inline-block max-w-[200px] mx-auto">
            <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Transaction ID</span>
            <span className="text-xs font-mono font-bold text-unionBlue">{successData.transactionId}</span>
          </div>
          <div className="pt-2">
            <Button variant="outline" size="sm" onClick={() => setSuccessData(null)}>
              New Transfer
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="border-b pb-3 mb-3 flex items-center space-x-2">
              <Landmark className="w-5 h-5 text-unionRed" />
              <div>
                <h3 className="font-bold text-gray-800 text-sm md:text-base">Fund Transfer (IMPS)</h3>
                <p className="text-[9px] text-gray-450 uppercase font-bold tracking-wider">Instant Domestic Payments</p>
              </div>
            </div>

            {errors.global && (
              <div className="bg-red-50 text-danger border border-red-200 p-2.5 rounded-lg text-xs font-medium flex items-center space-x-2 mb-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errors.global}</span>
              </div>
            )}

            <Input
              name="beneficiaryName"
              label="Beneficiary Name"
              placeholder="Enter name"
              value={formData.beneficiaryName}
              onChange={handleChange}
              error={errors.beneficiaryName}
              className="py-1.5"
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                name="beneficiaryAccount"
                label="Account Number"
                placeholder="Account number"
                value={formData.beneficiaryAccount}
                onChange={handleChange}
                error={errors.beneficiaryAccount}
                className="py-1.5"
              />
              <Input
                name="ifsc"
                label="IFSC Code"
                placeholder="e.g. UBIN0530107"
                value={formData.ifsc}
                onChange={handleChange}
                error={errors.ifsc}
                className="py-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                name="amount"
                label="Amount (INR)"
                placeholder="₹ Amount"
                type="number"
                value={formData.amount}
                onChange={handleChange}
                error={errors.amount}
                className="py-1.5"
              />
              <Input
                name="remarks"
                label="Remarks"
                placeholder="e.g. Rent, School fee"
                value={formData.remarks}
                onChange={handleChange}
                error={errors.remarks}
                className="py-1.5"
              />
            </div>
          </div>

          <Button type="submit" isLoading={loading} fullWidth className="font-bold py-2 mt-2">
            <Send className="w-4 h-4 mr-2" />
            <span>Transfer Funds</span>
          </Button>
        </form>
      )}
    </div>
  );
};
export default FundTransferForm;

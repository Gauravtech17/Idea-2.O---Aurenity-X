import React, { useState } from 'react';
import { Mail, Phone, User, Tag, Send, CheckCircle2 } from 'lucide-react';
import { bankApi } from '../../api/bankApi';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [successTicket, setSuccessTicket] = useState<string | null>(null);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required.';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.mobile.trim()) {
      tempErrors.mobile = 'Mobile number is required.';
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      tempErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) tempErrors.message = 'Message cannot be empty.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    try {
      const res = await bankApi.submitServiceRequest(formData);
      if (res.success) {
        setSuccessTicket(res.referenceNumber);
        setFormData({
          name: '',
          email: '',
          mobile: '',
          subject: '',
          message: '',
        });
      }
    } catch (err) {
      console.error('Service request failed', err);
      setErrors({ global: 'Failed to submit request. Please check network and try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
      {successTicket ? (
        <div className="text-center py-8 space-y-4 animate-fadeIn">
          <div className="bg-success/10 text-success w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Request Submitted Successfully!</h3>
          <p className="text-xs md:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            Thank you for contacting Union Bank of India. Your service ticket has been created. A bank representative will get back to you shortly.
          </p>
          <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl inline-block">
            <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Reference Ticket Number</span>
            <span className="text-base font-mono font-bold text-unionBlue">{successTicket}</span>
          </div>
          <div className="pt-4">
            <Button variant="outline" size="sm" onClick={() => setSuccessTicket(null)}>
              Submit Another Query
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border-b pb-4 mb-4">
            <h3 className="font-bold text-gray-800 text-base md:text-lg">Submit a Service Query</h3>
            <p className="text-xs text-gray-400">Our customer desk will process and respond to your request within 24 hours.</p>
          </div>

          {errors.global && (
            <div className="bg-red-50 text-danger border border-red-200 p-3 rounded-lg text-xs font-semibold">
              {errors.global}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="name"
              label="Full Name"
              placeholder="e.g. Rajesh Sharma"
              icon={<User className="w-4 h-4" />}
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
            />

            <Input
              name="email"
              label="Email Address"
              type="email"
              placeholder="e.g. rajesh@gmail.com"
              icon={<Mail className="w-4 h-4" />}
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="mobile"
              label="Mobile Number"
              placeholder="10-digit number"
              icon={<Phone className="w-4 h-4" />}
              value={formData.mobile}
              onChange={handleChange}
              error={errors.mobile}
            />

            <Input
              name="subject"
              label="Subject / Topic"
              placeholder="e.g. Savings Interest Query"
              icon={<Tag className="w-4 h-4" />}
              value={formData.subject}
              onChange={handleChange}
              error={errors.subject}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Describe your issue or feedback in detail..."
              value={formData.message}
              onChange={handleChange}
              className={`block w-full rounded-lg border bg-white py-2 px-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-unionBlue/20 ${
                errors.message
                  ? 'border-danger text-red-900 placeholder-red-300 focus:border-danger'
                  : 'border-gray-300 text-darkText focus:border-unionBlue'
              }`}
            />
            {errors.message && <p className="mt-1 text-xs text-danger font-medium">{errors.message}</p>}
          </div>

          <div className="pt-2">
            <Button type="submit" isLoading={loading} fullWidth className="font-bold py-2.5">
              <Send className="w-4.5 h-4.5 mr-2" />
              <span>Send Message</span>
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
export default ContactForm;

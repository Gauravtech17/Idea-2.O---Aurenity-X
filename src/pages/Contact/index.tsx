import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, MessageSquare, 
  HelpCircle, Search, ChevronDown 
} from 'lucide-react';
import { ContactForm } from '../../components/forms/ContactForm';
import { BranchCard } from '../../components/cards/BranchCard';
import { Accordion } from '../../components/ui/Accordion';
import { mockBranches } from '../../mockData';

export const Contact: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('All');

  // Dynamic branch cities
  const cities = ['All', ...new Set(mockBranches.map(b => b.city))];

  const filteredBranches = selectedCity === 'All' 
    ? mockBranches 
    : mockBranches.filter(b => b.city === selectedCity);

  const faqs = [
    {
      title: 'How do I active Internet Banking for my account?',
      content: 'You can register online using your Active Debit Card and registered mobile number. Visit the Internet Banking login page, click "New User Registration", verify your card details via OTP, and configure your login/transaction passwords.'
    },
    {
      title: 'What should I do if a digital transfer fails but money is debited?',
      content: 'Do not panic. Failed UPI or IMPS transfers that debit funds are usually auto-credited back to your account within 24 to 48 working hours. If the amount is not returned, please raise a ticket under the contact desk using the transaction ID, or contact our customer support.'
    },
    {
      title: 'How can I update my registered mobile number?',
      content: 'For security reasons, changing your registered mobile number requires a physically signed application request submitted at your home bank branch. Please visit the branch with valid identity verification (Aadhaar or PAN).'
    },
    {
      title: 'What are the charges for checking balances at other bank ATMs?',
      content: 'As per RBI guidelines, Union Bank savings account holders receive 5 free ATM transactions monthly (financial or non-financial combined) at other bank ATMs in non-metro locations, and 3 free transactions in metro locations.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionBlue/10 text-unionBlue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Customer Service
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Get in Touch with Union Bank Support
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          Reach our round-the-clock help desks, file support tickets, locate branches, or check FAQs regarding account access.
        </p>
      </div>

      {/* Grid: Help cards and Locator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Help Cards Column */}
        <div className="space-y-6">
          <div className="border border-gray-200 bg-white p-5 rounded-2xl shadow-sm flex items-start space-x-3.5 hover-lift">
            <div className="bg-unionBlue/10 text-unionBlue p-2.5 rounded-xl flex-shrink-0">
              <Phone className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm md:text-base">Customer Support</h3>
              <p className="text-xs text-gray-400 mt-1">Available 24x7 toll-free for all account issues.</p>
              <span className="font-bold text-unionRed text-xs md:text-sm block mt-2">1800 22 22 44 / 1800 208 2244</span>
            </div>
          </div>

          <div className="border border-gray-200 bg-white p-5 rounded-2xl shadow-sm flex items-start space-x-3.5 hover-lift">
            <div className="bg-unionBlue/10 text-unionBlue p-2.5 rounded-xl flex-shrink-0">
              <Mail className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm md:text-base">Email Queries</h3>
              <p className="text-xs text-gray-400 mt-1">Send suggestions, feedback or complaints.</p>
              <span className="font-bold text-unionBlue text-xs md:text-sm block mt-2">customercare@unionbankofindia.bank</span>
            </div>
          </div>

          <div className="border border-gray-200 bg-white p-5 rounded-2xl shadow-sm flex items-start space-x-3.5 hover-lift">
            <div className="bg-unionBlue/10 text-unionBlue p-2.5 rounded-xl flex-shrink-0">
              <MapPin className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm md:text-base">Corporate Office</h3>
              <p className="text-xs text-gray-400 mt-1">Visit or post correspondence.</p>
              <span className="text-xs text-gray-500 leading-relaxed block mt-2">Union Bank Bhavan, 239 Vidhan Bhavan Marg, Nariman Point, Mumbai - 400021.</span>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

      </div>

      {/* Branch Locator Section */}
      <section className="space-y-6 pt-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0 border-b pb-4">
          <div className="border-l-4 border-unionBlue pl-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">Branch & ATM Locator</h2>
            <p className="text-xs text-gray-500 mt-1">Find branch timings, phone coordinates, and IFSC details.</p>
          </div>
          
          {/* City Filter Dropdown */}
          <div className="flex items-center space-x-2 text-xs md:text-sm font-semibold">
            <span className="text-gray-500">Select City:</span>
            <div className="relative">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-xl px-4 py-2 pr-8 text-xs font-bold text-unionBlue focus:outline-none focus:border-unionBlue cursor-pointer shadow-sm"
              >
                {cities.map((city, idx) => (
                  <option key={idx} value={city}>{city}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-unionBlue absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* filtered branches listing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBranches.map((br) => (
            <BranchCard key={br.id} branch={br} />
          ))}
        </div>
      </section>

      {/* Google Maps placeholder visual */}
      <section className="bg-gray-100 rounded-3xl overflow-hidden border p-5 space-y-4 shadow-inner relative h-72 flex flex-col justify-end">
        {/* Mock Map Layout */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#808080_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Draw a mock road grid on the canvas */}
        <div className="absolute inset-0 flex items-center justify-center opacity-40">
          <div className="w-[80%] h-1 bg-gray-400 rotate-12 absolute" />
          <div className="w-[90%] h-1 bg-gray-400 -rotate-45 absolute" />
          <div className="w-1 h-[80%] bg-gray-400 left-1/3 absolute" />
          <div className="w-1 h-[85%] bg-gray-400 right-1/4 absolute" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center space-y-2 z-10">
          <div className="bg-unionRed text-white p-2.5 rounded-full shadow-lg inline-block animate-bounce">
            <MapPin className="w-6 h-6" />
          </div>
          <span className="block font-bold text-xs text-gray-800 bg-white/95 px-3 py-1 rounded-full shadow-sm">
            Union Bank Bhavan, Mumbai Fort
          </span>
        </div>

        <div className="bg-white/90 backdrop-blur-sm border rounded-2xl p-4 max-w-sm relative z-10 shadow-md">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Interactive Navigation</span>
          <span className="block text-xs font-bold text-gray-800 mt-1">Satellite Navigation GPS Grid Active</span>
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section className="space-y-6">
        <div className="border-l-4 border-unionBlue pl-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Frequently Asked Questions</h2>
          <p className="text-xs text-gray-500 mt-1">Quick resolutions for accounts, registration, and payments.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion items={faqs} />
        </div>
      </section>

    </div>
  );
};
export default Contact;

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Landmark, Phone, Mail, MapPin, ShieldCheck, Download
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 border-t-4 border-unionBlue">
      {/* 1. HELPLINE BAR */}
      <div className="bg-gray-800 border-b border-gray-700 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="bg-unionRed text-white p-2 rounded-lg">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase font-semibold text-gray-400 tracking-wider">Toll-Free Customer Care (24x7)</div>
              <div className="text-base sm:text-lg font-bold text-white tracking-wide">
                1800 22 22 44 / 1800 208 2244
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="bg-unionBlue text-white p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase font-semibold text-gray-400 tracking-wider">Report Fraud/Cyber Crimes</div>
              <div className="text-base sm:text-lg font-bold text-unionRed tracking-wide">
                report.phishing@unionbankofindia.bank
              </div>
            </div>
          </div>
          <div className="flex space-x-3">
            <a 
              href="#googleplay" 
              onClick={(e) => e.preventDefault()} 
              className="bg-black hover:bg-gray-950 text-white rounded-lg px-3 py-1.5 flex items-center space-x-2 border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <Download className="w-5 h-5 text-green-400" />
              <div className="text-left">
                <div className="text-[9px] uppercase font-bold text-gray-400">Get it on</div>
                <div className="text-xs font-bold text-white">Google Play</div>
              </div>
            </a>
            <a 
              href="#appstore" 
              onClick={(e) => e.preventDefault()} 
              className="bg-black hover:bg-gray-950 text-white rounded-lg px-3 py-1.5 flex items-center space-x-2 border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <Download className="w-5 h-5 text-sky-400" />
              <div className="text-left">
                <div className="text-[9px] uppercase font-bold text-gray-400">Download on</div>
                <div className="text-xs font-bold text-white">App Store</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* 2. GRID LINKS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-unionBlue p-1.5 rounded-lg text-white">
                <Landmark className="w-6 h-6" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white flex">
                UNION BANK <span className="text-unionRed ml-1 font-extrabold">OF INDIA</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              Union Bank of India is one of the largest government-owned banks of India. With a national network of 8,500+ branches, we are dedicated to offering digital convenience, trust, and secure banking solutions.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#fb" className="bg-gray-800 hover:bg-unionBlue hover:text-white p-2.5 rounded-full transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.2-1.2 1-1.2H15V2h-3c-3 0-4 1.5-4 3.5V8z"/></svg>
              </a>
              <a href="#tw" className="bg-gray-800 hover:bg-sky-500 hover:text-white p-2.5 rounded-full transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.2 2H21.5L14.3 10.3L22.8 22H16.2L11 15L5.1 22H1.8L9.5 13L1.2 2H8L12.7 8.3L18.2 2zm-1.2 18H18.7L6.9 4H5.2L17 20z"/></svg>
              </a>
              <a href="#li" className="bg-gray-800 hover:bg-blue-600 hover:text-white p-2.5 rounded-full transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.27c-.97 0-1.76-.79-1.76-1.76s.79-1.76 1.76-1.76 1.76.79 1.76 1.76-.79 1.76-1.76 1.76zm13.5 12.27h-3v-5.6c0-3.37-4-3.12-4 0v5.6h-3v-11h3v1.76c1.4-2.58 7-2.78 7 2.47v6.77z"/></svg>
              </a>
              <a href="#yt" className="bg-gray-800 hover:bg-unionRed hover:text-white p-2.5 rounded-full transition-colors" aria-label="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.5 6.8c-.3-1.2-1.3-2.2-2.5-2.5C18.8 4 12 4 12 4s-6.8 0-9 .3C1.8 4.6.8 5.6.5 6.8.2 9 .2 12 .2 12s0 3 .3 5.2c.3 1.2 1.3 2.2 2.5 2.5 2.2.3 9 .3 9 .3s6.8 0 9-.3c1.2-.3 2.2-1.3 2.5-2.5.3-2.2.3-5.2.3-5.2s0-3-.3-5.2zm-13.5 8.2V9l6.5 3-6.5 3z"/></svg>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Products</h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><Link to="/personal-banking" className="hover:text-white hover:underline">Savings Accounts</Link></li>
              <li><Link to="/personal-banking" className="hover:text-white hover:underline">Premium Current Accounts</Link></li>
              <li><Link to="/loans" className="hover:text-white hover:underline">Union Home Loans</Link></li>
              <li><Link to="/loans" className="hover:text-white hover:underline">Education Loans</Link></li>
              <li><Link to="/loans" className="hover:text-white hover:underline">Vehicle & Gold Loans</Link></li>
              <li><Link to="/personal-banking" className="hover:text-white hover:underline">Fixed Deposits (FD)</Link></li>
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Services & Tools</h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><Link to="/digital-banking" className="hover:text-white hover:underline">Mobile Banking (Vyom App)</Link></li>
              <li><Link to="/digital-banking" className="hover:text-white hover:underline">Internet Banking Portal</Link></li>
              <li><Link to="/digital-banking" className="hover:text-white hover:underline">UPI & QR Pay Merchant</Link></li>
              <li><Link to="/calculators" className="hover:text-white hover:underline">EMI & FD Calculators</Link></li>
              <li><Link to="/security" className="hover:text-white hover:underline">Security Guidelines</Link></li>
              <li><Link to="/contact" className="hover:text-white hover:underline">Locate Branch / ATMs</Link></li>
            </ul>
          </div>

          {/* Head Office Coordinates */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Corporate Office</h3>
            <ul className="space-y-3.5 text-xs text-gray-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-unionRed mt-0.5 flex-shrink-0" />
                <span>Union Bank Bhavan, 239 Vidhan Bhavan Marg, Nariman Point, Mumbai - 400021, Maharashtra, India.</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-unionBlue flex-shrink-0" />
                <span>customercare@unionbankofindia.bank</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>+91-22-22892000</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. LEGAL BANNER AND RBI DISCLAIMER */}
      <div className="bg-gray-950 text-gray-500 text-[10px] sm:text-xs py-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center md:justify-start font-medium text-gray-400">
            <Link to="/security" className="hover:text-white hover:underline">Privacy Policy</Link>
            <span>|</span>
            <Link to="/security" className="hover:text-white hover:underline">Terms & Conditions</Link>
            <span>|</span>
            <Link to="/security" className="hover:text-white hover:underline">Hyperlink Policy</Link>
            <span>|</span>
            <Link to="/security" className="hover:text-white hover:underline">Disclaimer</Link>
            <span>|</span>
            <Link to="/contact" className="hover:text-white hover:underline">Grievance Redressal</Link>
          </div>
          <p className="leading-relaxed">
            Disclaimer: This website is a production-quality frontend demonstration inspired by Union Bank of India. It is intended purely for portfolio showcase, academic presentations, hackathons, and product evaluations. It does NOT operate as a live bank registry and does not request or store real credit card or account PINs.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-900 pt-4 text-gray-600 text-[11px] font-semibold space-y-2 sm:space-y-0">
            <span>© {currentYear} Union Bank of India. All Rights Reserved. (Demo Portal)</span>
            <span className="flex items-center space-x-1">
              <span>Kept secure with 256-bit SSL encryption</span>
              <ShieldCheck className="w-3.5 h-3.5 text-unionBlue" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

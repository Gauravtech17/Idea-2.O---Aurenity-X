import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  Menu, X, Search, Bell, AlertTriangle, ShieldCheck, 
  HelpCircle, ChevronDown, Landmark, ArrowRight, UserCheck
} from 'lucide-react';
import { bankApi } from '../../api/bankApi';
import { BankingNotification } from '../../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState<BankingNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Close menus on page transition
  useEffect(() => {
    setIsOpen(false);
    setSearchOpen(false);
    setShowNotifications(false);
    setActiveMegaMenu(null);
  }, [location]);

  // Load notifications from local storage / API
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const notifs = await bankApi.getNotifications();
        setNotifications(notifs);
      } catch (err) {
        console.error('Failed to load notifications', err);
      }
    };
    fetchNotifications();

    // Listen to storage events to update notifications dynamically (e.g. after transfers)
    const handleStorageChange = () => {
      fetchNotifications();
    };
    window.addEventListener('storage', handleStorageChange);
    // Interval check as a backup
    const interval = setInterval(fetchNotifications, 5000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Direct searches to pages where relevant
      const q = searchQuery.toLowerCase();
      if (q.includes('loan') || q.includes('home') || q.includes('car') || q.includes('interest')) {
        navigate('/loans');
      } else if (q.includes('dashboard') || q.includes('balance') || q.includes('transfer')) {
        navigate('/dashboard');
      } else if (q.includes('calculator') || q.includes('emi') || q.includes('fd')) {
        navigate('/calculators');
      } else if (q.includes('security') || q.includes('fraud') || q.includes('safe')) {
        navigate('/security');
      } else if (q.includes('digital') || q.includes('mobile') || q.includes('upi') || q.includes('app')) {
        navigate('/digital-banking');
      } else if (q.includes('personal') || q.includes('saving') || q.includes('deposit')) {
        navigate('/personal-banking');
      } else {
        navigate('/about');
      }
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const markAllRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem('union_bank_notifications', JSON.stringify(updated));
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-md bg-white border-b border-gray-100">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="gradient-blue-red text-white py-1.5 px-4 text-xs font-medium flex justify-between items-center text-center">
        <div className="flex items-center space-x-2 mx-auto sm:mx-0">
          <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider animate-pulse">Important</span>
          <span className="truncate">Union Bank never asks for OTP or CVV. Stay secure!</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <Link to="/security" className="hover:underline flex items-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Security Centre</span>
          </Link>
          <span className="opacity-50">|</span>
          <Link to="/contact" className="hover:underline flex items-center space-x-1">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Support</span>
          </Link>
        </div>
      </div>

      {/* 2. MAIN NAVBAR CONTROLLER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-unionBlue p-2 rounded-xl text-white group-hover:bg-unionBlue-light transition-colors">
              <Landmark className="w-8 h-8" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-unionBlue flex items-center">
                UNION BANK <span className="text-unionRed font-extrabold ml-1">OF INDIA</span>
              </span>
              <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">
                Enterprise Banking Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 text-sm font-semibold">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg transition-colors hover:text-unionBlue hover:bg-gray-50 ${isActive ? 'text-unionBlue font-bold' : 'text-gray-600'}`
              }
            >
              Home
            </NavLink>

            {/* Personal Mega Menu Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('personal')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button className={`px-3 py-2 rounded-lg flex items-center space-x-1 hover:text-unionBlue hover:bg-gray-50 ${activeMegaMenu === 'personal' || location.pathname === '/personal-banking' ? 'text-unionBlue' : 'text-gray-600'}`}>
                <span>Personal</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMegaMenu === 'personal' ? 'transform rotate-180' : ''}`} />
              </button>
              
              {activeMegaMenu === 'personal' && (
                <div className="absolute left-1/2 transform -translate-x-1/4 mt-0 w-80 bg-white border border-gray-100 rounded-xl shadow-xl p-5 grid grid-cols-1 gap-4 z-50">
                  <div className="font-bold text-xs uppercase tracking-wider text-gray-400 border-b pb-2">Banking Accounts & Deposits</div>
                  <Link to="/personal-banking" className="group flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                    <div className="mt-1 text-unionBlue">💳</div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm group-hover:text-unionBlue">Savings & Deposits</div>
                      <div className="text-xs text-gray-500">Tailored savings schemes & high return FDs</div>
                    </div>
                  </Link>
                  <Link to="/personal-banking" className="group flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                    <div className="mt-1 text-unionRed">🏦</div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm group-hover:text-unionBlue">Current Accounts</div>
                      <div className="text-xs text-gray-500">Power packed solutions for transactions</div>
                    </div>
                  </Link>
                  <div className="border-t pt-2 flex justify-between items-center text-xs text-unionBlue font-semibold hover:underline">
                    <Link to="/personal-banking">View All Products</Link>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              )}
            </div>

            {/* Loans Mega Menu Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('loans')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button className={`px-3 py-2 rounded-lg flex items-center space-x-1 hover:text-unionBlue hover:bg-gray-50 ${activeMegaMenu === 'loans' || location.pathname === '/loans' ? 'text-unionBlue' : 'text-gray-600'}`}>
                <span>Loans</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMegaMenu === 'loans' ? 'transform rotate-180' : ''}`} />
              </button>

              {activeMegaMenu === 'loans' && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-0 w-[450px] bg-white border border-gray-100 rounded-xl shadow-xl p-5 grid grid-cols-2 gap-4 z-50">
                  <div className="col-span-2 font-bold text-xs uppercase tracking-wider text-gray-400 border-b pb-2">Loan Schemes</div>
                  <div>
                    <Link to="/loans" className="block p-2 rounded-lg hover:bg-gray-50">
                      <div className="font-semibold text-gray-800 text-sm hover:text-unionBlue">Union Home Loan</div>
                      <div className="text-[11px] text-gray-500">Rates from 8.40% p.a.</div>
                    </Link>
                    <Link to="/loans" className="block p-2 rounded-lg hover:bg-gray-50">
                      <div className="font-semibold text-gray-800 text-sm hover:text-unionBlue">Education Loan</div>
                      <div className="text-[11px] text-gray-500">Aspirations funded globally</div>
                    </Link>
                  </div>
                  <div>
                    <Link to="/loans" className="block p-2 rounded-lg hover:bg-gray-50">
                      <div className="font-semibold text-gray-800 text-sm hover:text-unionBlue">Vehicle Loans</div>
                      <div className="text-[11px] text-gray-500">Up to 90% financing</div>
                    </Link>
                    <Link to="/loans" className="block p-2 rounded-lg hover:bg-gray-50">
                      <div className="font-semibold text-gray-800 text-sm hover:text-unionBlue">Business Growth</div>
                      <div className="text-[11px] text-gray-500">Empowering MSMEs</div>
                    </Link>
                  </div>
                  <div className="col-span-2 border-t pt-2 flex justify-between items-center text-xs text-unionBlue font-semibold hover:underline">
                    <Link to="/loans">Compare Loan Rates</Link>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              )}
            </div>

            <NavLink 
              to="/digital-banking" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg transition-colors hover:text-unionBlue hover:bg-gray-50 ${isActive ? 'text-unionBlue font-bold' : 'text-gray-600'}`
              }
            >
              Digital
            </NavLink>

            <NavLink 
              to="/calculators" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg transition-colors hover:text-unionBlue hover:bg-gray-50 ${isActive ? 'text-unionBlue font-bold' : 'text-gray-600'}`
              }
            >
              Calculators
            </NavLink>

            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg transition-colors hover:text-unionBlue hover:bg-gray-50 ${isActive ? 'text-unionBlue font-bold' : 'text-gray-600'}`
              }
            >
              About Us
            </NavLink>

            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg transition-colors hover:text-unionBlue hover:bg-gray-50 ${isActive ? 'text-unionBlue font-bold' : 'text-gray-600'}`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Quick Actions (Search, Notifications, Portal Login) */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Search Trigger */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center absolute right-0 -top-4 bg-white border border-gray-300 rounded-lg p-1 shadow-md z-50 w-64">
                  <input
                    type="text"
                    placeholder="Search e.g. loans, transfer..."
                    className="w-full px-2 py-1 text-sm text-darkText focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                  <button type="submit" className="p-1 hover:text-unionBlue text-gray-500">
                    <Search className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => setSearchOpen(false)} className="p-1 hover:text-unionRed text-gray-500">
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button 
                  onClick={() => setSearchOpen(true)}
                  className="p-2.5 text-gray-500 hover:text-unionBlue hover:bg-gray-50 rounded-full transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5.5 h-5.5" />
                </button>
              )}
            </div>

            {/* Notification Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2.5 text-gray-500 hover:text-unionBlue hover:bg-gray-50 rounded-full transition-colors relative"
                aria-label="Notifications"
              >
                <Bell className="w-5.5 h-5.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-unionRed text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border-2 border-white animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-96 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-150 flex justify-between items-center">
                    <span className="font-bold text-sm text-unionBlue flex items-center space-x-1">
                      <Bell className="w-4 h-4 text-unionRed" />
                      <span>Notifications ({unreadCount})</span>
                    </span>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs text-unionBlue hover:underline font-semibold">
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-gray-100">
                    {notifications.length === 0 ? (
                      <div className="py-6 text-center text-sm text-gray-400">No notifications available.</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className={`p-4 hover:bg-gray-50 transition-colors ${!n.read ? 'bg-unionBlue/5' : ''}`}>
                          <div className="flex items-start space-x-3">
                            <div className="mt-0.5">
                              {n.type === 'security' && <ShieldCheck className="w-4.5 h-4.5 text-unionRed" />}
                              {n.type === 'warning' && <AlertTriangle className="w-4.5 h-4.5 text-warning" />}
                              {n.type === 'info' && <Bell className="w-4.5 h-4.5 text-unionBlue" />}
                            </div>
                            <div className="flex-1">
                              <div className="font-bold text-sm text-gray-800">{n.title}</div>
                              <div className="text-xs text-gray-600 mt-1 leading-relaxed">{n.content}</div>
                              <div className="text-[10px] text-gray-400 mt-2 font-semibold">{n.date}</div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="px-4 py-2 border-t border-gray-100 text-center bg-gray-50">
                    <Link to="/security" className="text-xs font-semibold text-unionBlue hover:underline" onClick={() => setShowNotifications(false)}>
                      Visit Security Centre
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Portal Dashboard Button */}
            <Link to="/dashboard">
              <button className="bg-unionRed text-white px-4 py-2.5 rounded-xl font-bold flex items-center space-x-2 text-sm shadow hover:bg-unionRed-dark active:scale-95 transition-all">
                <UserCheck className="w-4.5 h-4.5" />
                <span>Internet Banking</span>
              </button>
            </Link>

          </div>

          {/* Hamburger Menu (Mobile/Tablet) */}
          <div className="flex items-center lg:hidden space-x-3">
            
            {/* Search Trigger for Mobile */}
            <button 
              onClick={() => {
                setIsOpen(false);
                setSearchOpen(!searchOpen);
              }}
              className="p-2 text-gray-500 hover:text-unionBlue"
            >
              <Search className="w-6 h-6" />
            </button>

            {/* Notification Trigger for Mobile */}
            <button 
              onClick={() => {
                setIsOpen(false);
                setShowNotifications(!showNotifications);
              }}
              className="p-2 text-gray-500 hover:text-unionBlue relative"
            >
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 bg-unionRed text-white text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => {
                setIsOpen(!isOpen);
                setSearchOpen(false);
                setShowNotifications(false);
              }}
              className="p-2 rounded-lg text-gray-600 hover:text-unionBlue hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search Overlay */}
      {searchOpen && (
        <div className="bg-white border-t p-3 shadow-md lg:hidden">
          <form onSubmit={handleSearchSubmit} className="flex space-x-2">
            <input
              type="text"
              placeholder="Search services, products, tools..."
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-unionBlue"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="bg-unionBlue text-white px-4 rounded-lg text-sm font-semibold">
              Find
            </button>
          </form>
        </div>
      )}

      {/* Mobile Notification Drawer Overlay */}
      {showNotifications && (
        <div className="bg-white border-t shadow-lg max-h-80 overflow-y-auto lg:hidden">
          <div className="p-3 border-b bg-gray-50 flex justify-between items-center">
            <span className="font-bold text-xs text-unionBlue">Alerts</span>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs text-unionBlue underline">Mark Read</button>
            )}
          </div>
          <div className="divide-y divide-gray-100">
            {notifications.map(n => (
              <div key={n.id} className="p-3">
                <div className="font-bold text-xs text-gray-800">{n.title}</div>
                <div className="text-xs text-gray-600 mt-1">{n.content}</div>
                <div className="text-[9px] text-gray-400 mt-1 font-semibold">{n.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. MOBILE MENU PANEL DRAWER */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-50 flex flex-col max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="p-5 space-y-4">
            <NavLink to="/" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Home
            </NavLink>
            <NavLink to="/personal-banking" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Personal Banking
            </NavLink>
            <NavLink to="/loans" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Loan Services
            </NavLink>
            <NavLink to="/digital-banking" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Digital Banking
            </NavLink>
            <NavLink to="/calculators" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Calculators
            </NavLink>
            <NavLink to="/about" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              About Us
            </NavLink>
            <NavLink to="/contact" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Contact Us
            </NavLink>
            <NavLink to="/security" className="block py-2 text-base font-bold text-gray-800 hover:text-unionBlue border-b border-gray-50">
              Security Guidelines
            </NavLink>

            <div className="pt-4 space-y-3">
              <Link to="/dashboard" className="block w-full">
                <button className="w-full bg-unionRed text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 text-sm">
                  <UserCheck className="w-5 h-5" />
                  <span>Internet Banking Login</span>
                </button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
export default Navbar;

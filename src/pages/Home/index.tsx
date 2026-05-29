import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, Landmark, CreditCard, Smartphone, 
  Coins, Sparkles, TrendingUp, ShieldCheck, CheckCircle, 
  ArrowRight, Users, Shield, MessageSquare, Award, Clock
} from 'lucide-react';
import { FeatureCard } from '../../components/cards/FeatureCard';
import { Button } from '../../components/ui/Button';
import { mockStats, mockTestimonials, mockLoanProducts } from '../../mockData';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleOpenAccount = () => {
    navigate('/contact');
  };

  const handleExploreServices = () => {
    navigate('/personal-banking');
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-unionBlue-dark to-unionBlue text-white py-20 px-4">
        {/* Subtle background grids */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-center lg:text-left">
            <span className="bg-unionRed/20 border border-unionRed/30 text-unionRed-light px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              <span>A Government of India Undertaking</span>
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Your Trusted Banking Partner for <span className="text-unionRed-light">Every Financial Journey</span>
            </h1>
            
            <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Experience enterprise-grade security, attractive deposit returns, and digital net-banking convenience tailored for personal milestones, businesses, and MSME growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <Button variant="secondary" size="lg" className="font-bold py-3 px-8" onClick={handleOpenAccount}>
                Open Account Online
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 font-bold py-3 px-8" onClick={handleExploreServices}>
                Explore Services
              </Button>
            </div>

            {/* Micro Badges */}
            <div className="pt-6 border-t border-white/10 flex justify-center lg:justify-start gap-6 text-xs text-gray-400">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>RBI Insured Deposits</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>100% Secure NetBanking</span>
              </div>
            </div>
          </div>

          {/* Interactive CSS Graphic (Mock Premium Debit Card and Phone Screen) */}
          <div className="hidden lg:flex justify-center relative items-center h-[400px]">
            {/* Ambient glows */}
            <div className="absolute w-72 h-72 rounded-full bg-unionRed/20 blur-3xl -top-10 -right-10" />
            <div className="absolute w-72 h-72 rounded-full bg-unionBlue-light/20 blur-3xl -bottom-10 -left-10" />

            {/* Mock Premium Credit Card */}
            <div className="w-[340px] h-[210px] rounded-3xl p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-2xl relative border border-white/10 hover:rotate-2 transition-transform duration-500 z-20 transform -translate-x-10 -translate-y-8 select-none">
              <div className="flex justify-between items-start">
                <span className="font-bold text-xs tracking-wider opacity-60">VYOM DEBIT CARD</span>
                <Landmark className="w-6 h-6 text-unionRed-light" />
              </div>
              
              {/* Card chip */}
              <div className="w-10 h-8 rounded-md bg-amber-400/80 mt-6 border border-amber-300" />

              <div className="mt-6">
                <span className="font-mono text-lg tracking-widest block text-gray-200">5021 8930 2045 1092</span>
                <div className="flex justify-between items-center mt-3 text-[10px] text-gray-400 font-semibold uppercase">
                  <span>RAJESH KUMAR SHARMA</span>
                  <span>EXP: 09/31</span>
                </div>
              </div>
            </div>

            {/* Floating App interface widget */}
            <div className="w-[200px] h-[280px] rounded-3xl bg-white border border-gray-150 p-4 shadow-2xl absolute z-30 right-10 bottom-6 transform translate-x-4 translate-y-4 hover:-translate-y-2 transition-transform duration-300 select-none">
              <div className="flex justify-between items-center border-b pb-2 mb-3">
                <span className="text-[10px] font-bold text-unionBlue uppercase tracking-wider">Union Vyom App</span>
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
              </div>
              <div className="space-y-3">
                <div className="bg-gray-50 p-2.5 rounded-xl border text-center">
                  <span className="text-[8px] text-gray-400 font-bold uppercase block">Balance Summary</span>
                  <span className="text-sm font-extrabold text-gray-800">₹1,45,280.50</span>
                </div>
                
                <div className="space-y-2">
                  <span className="text-[8px] font-bold uppercase text-gray-400 block">Quick Transfers</span>
                  <div className="grid grid-cols-3 gap-1">
                    <div className="bg-unionBlue/5 p-1 rounded text-center text-[9px] font-bold text-unionBlue border border-unionBlue/10 hover:bg-unionBlue/10">Self</div>
                    <div className="bg-unionBlue/5 p-1 rounded text-center text-[9px] font-bold text-unionBlue border border-unionBlue/10 hover:bg-unionBlue/10">IMPS</div>
                    <div className="bg-unionBlue/5 p-1 rounded text-center text-[9px] font-bold text-unionBlue border border-unionBlue/10 hover:bg-unionBlue/10">UPI</div>
                  </div>
                </div>

                <div className="border border-green-200 bg-green-50/50 p-2 rounded-xl text-center flex items-center space-x-1.5 justify-center">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                  <span className="text-[8px] text-green-700 font-bold">Encrypted Session</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FEATURED SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Tailored Financial Solutions
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-2">
            Providing full-suite commercial and retail products to secure your wealth and expand operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            title="Savings Accounts"
            description="High yield interest plans and flexible withdrawal frequencies customized for personal targets."
            icon={<Coins className="w-6 h-6" />}
            linkTo="/personal-banking"
            badge="Popular"
            primary={true}
          />
          <FeatureCard
            title="Current Accounts"
            description="No transaction limits, business-centric features, overdraft facilities, and seamless bulk payouts."
            icon={<Landmark className="w-6 h-6" />}
            linkTo="/personal-banking"
          />
          <FeatureCard
            title="Union Loan Products"
            description="Attractive home, car, personal, and business credit schemes with quick verification turnarounds."
            icon={<TrendingUp className="w-6 h-6" />}
            linkTo="/loans"
            badge="Low Rates"
          />
          <FeatureCard
            title="Fixed Deposits (FD)"
            description="Guaranteed secure returns, emergency loan collateral compatibility, and senior citizen bonus rates."
            icon={<Clock className="w-6 h-6" />}
            linkTo="/personal-banking"
          />
          <FeatureCard
            title="Mobile Banking Portal"
            description="Manage your wealth on the move via Vyom App. UPI payments, utility checks, and statements."
            icon={<Smartphone className="w-6 h-6" />}
            linkTo="/digital-banking"
          />
          <FeatureCard
            title="Credit Cards"
            description="Cashback rewards, fuel concessions, airport lounge access, and zero-liability security protection."
            icon={<CreditCard className="w-6 h-6" />}
            linkTo="/personal-banking"
          />
        </div>
      </section>

      {/* 3. PERSONAL BANKING HIGHLIGHT */}
      <section className="bg-white border-y border-gray-150 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 leading-tight">
              Personal Banking Built For Long-Term Stability
            </h2>
            <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
              Our personal financial products help you control savings, build yields, and transact with absolute ease. Whether opening your first savings account or securing a fixed deposit structure, Union Bank of India offers transparent guidelines and secure access.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-xl bg-gray-50">
                <span className="text-sm font-bold text-unionBlue block">Senior Citizen Bonus</span>
                <span className="text-xs text-gray-500 mt-1 block">Additional +0.50% yield on term deposits.</span>
              </div>
              <div className="p-4 border rounded-xl bg-gray-50">
                <span className="text-sm font-bold text-unionBlue block">Women Empowerment</span>
                <span className="text-xs text-gray-500 mt-1 block">Special concessions on loan rates.</span>
              </div>
            </div>
            <Link to="/personal-banking" className="inline-flex items-center space-x-1 text-sm font-bold text-unionBlue hover:text-unionRed">
              <span>Explore personal deposit products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="bg-gradient-to-br from-unionBlue/5 to-unionRed/5 p-8 rounded-3xl border border-gray-150 relative">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm border">
                <div className="bg-green-100 text-green-700 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-xs md:text-sm text-gray-800">Nomination Facility</span>
                  <p className="text-[10px] text-gray-400 font-semibold">Easy beneficiary updates online</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm border">
                <div className="bg-blue-100 text-unionBlue p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-xs md:text-sm text-gray-800">Internet & SMS Banking</span>
                  <p className="text-[10px] text-gray-400 font-semibold">Instant updates for transactions</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm border">
                <div className="bg-red-100 text-unionRed p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-xs md:text-sm text-gray-800">Zero Maintenance Accounts</span>
                  <p className="text-[10px] text-gray-400 font-semibold">Available for government salary programs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOAN SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Aspirations Funded Simply
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-2">
            Low interest rates, clear processing terms, and flexible loan repayment schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockLoanProducts.slice(0, 3).map((loan) => (
            <div key={loan.id} className="border border-gray-200 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-gray-800 text-sm md:text-base">{loan.name}</h3>
                  <span className="bg-unionRed/10 text-unionRed text-xs font-bold px-2 py-0.5 rounded">
                    {loan.interestRate.toFixed(2)}%
                  </span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">{loan.eligibility}</p>
                
                <ul className="space-y-1.5 mb-6 text-xs text-gray-650">
                  {loan.benefits.slice(0, 2).map((b, i) => (
                    <li key={i} className="flex items-center space-x-1.5">
                      <span className="text-green-500 font-bold">✓</span>
                      <span className="truncate">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button variant="primary" fullWidth size="sm" onClick={() => navigate('/loans')}>
                Check Loan Options
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. DIGITAL BANKING */}
      <section className="gradient-blue-red text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">VYOM Fintech Ecosystem</span>
            <h2 className="text-3xl font-extrabold tracking-tight leading-tight">
              Move Beyond Traditional Cash Transactions
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Use our unified payment interface (UPI), netbanking utilities, and Vyom Mobile App to transfer money, clear household bills, and book recurring deposits securely.
            </p>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Zero-latency UPI transfers with customizable merchant limits.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Simulated single-click bill clearing (water, electricity, broadband).</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Instant IMPS, NEFT, and RTGS transfers with custom receipt downloads.</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link to="/digital-banking">
                <Button variant="secondary" className="font-bold py-2.5 px-6">
                  Explore Digital Banking
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            {/* Custom simulated QR payment scanner graphic */}
            <div className="bg-white text-gray-800 rounded-3xl p-6 shadow-2xl border max-w-xs space-y-4 w-full">
              <div className="text-center font-bold text-xs text-unionBlue border-b pb-2 uppercase tracking-wide">UPI Merchant Payment Scanner</div>
              <div className="w-40 h-40 bg-gray-100 rounded-2xl mx-auto border-2 border-dashed border-unionBlue flex items-center justify-center p-3 relative">
                {/* QR Symbol Representation using pure HTML styling */}
                <div className="grid grid-cols-2 gap-1 w-full h-full opacity-70">
                  <div className="bg-gray-900 rounded-sm m-1 border-4 border-white" />
                  <div className="bg-gray-900 rounded-sm m-1 border-4 border-white" />
                  <div className="bg-gray-900 rounded-sm m-1 border-4 border-white" />
                  <div className="bg-gray-900/50 rounded-sm m-1" />
                </div>
                {/* Scanner bar animation simulation */}
                <div className="absolute left-0 right-0 h-1 bg-unionRed shadow-md top-1/2 animate-bounce" />
              </div>
              <div className="text-center text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                Scan QR Code with Vyom App
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECURITY INCENTIVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center border-l-8 border-unionRed">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center space-x-2">
              <ShieldAlert className="w-6 h-6 text-unionRed" />
              <span>We Put Security Above All Else</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Union Bank utilizes advanced multifactor authentication (MFA), fraud warning mechanisms, and standard session locks to protect your bank credentials. Stay ahead of threats by reviewing cyber guidelines.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-300">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-unionRed" />
                <span>Multi-factor authentication (OTP + Password)</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-unionRed" />
                <span>Auto-logout after 5 minutes of inactivity</span>
              </div>
            </div>
          </div>
          <div className="text-center lg:text-right">
            <Link to="/security">
              <Button variant="secondary" size="lg" className="font-bold py-3 px-6 shadow-lg">
                View Safety Tips
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. BANKING STATISTICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="border border-gray-150 p-5 rounded-2xl bg-white shadow-sm hover-lift">
          <Users className="w-8 h-8 text-unionBlue mx-auto mb-2" />
          <span className="text-xl md:text-2xl font-extrabold text-unionBlue block">{mockStats.customers}</span>
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-1 block">Active Customers</span>
        </div>
        <div className="border border-gray-150 p-5 rounded-2xl bg-white shadow-sm hover-lift">
          <Landmark className="w-8 -h-8 text-unionBlue mx-auto mb-2" />
          <span className="text-xl md:text-2xl font-extrabold text-unionBlue block">{mockStats.branches}</span>
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-1 block">Branch & ATM Outlets</span>
        </div>
        <div className="border border-gray-150 p-5 rounded-2xl bg-white shadow-sm hover-lift">
          <Clock className="w-8 h-8 text-unionBlue mx-auto mb-2" />
          <span className="text-xl md:text-2xl font-extrabold text-unionBlue block">{mockStats.dailyTransactions}</span>
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-1 block">Daily Digital Payments</span>
        </div>
        <div className="border border-gray-150 p-5 rounded-2xl bg-white shadow-sm hover-lift">
          <Award className="w-8 h-8 text-unionBlue mx-auto mb-2" />
          <span className="text-xl md:text-2xl font-extrabold text-unionBlue block">{mockStats.loansApproved}</span>
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-1 block">Loans Disbursed</span>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            What Our Customers Say
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-2">
            Trusted by millions of retail and business patrons across the Indian subcontinent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockTestimonials.map((t) => (
            <div key={t.id} className="border border-gray-200 rounded-2xl bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <MessageSquare className="w-6 h-6 text-unionBlue/20 mb-4" />
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed italic mb-6">
                  "{t.content}"
                </p>
              </div>
              <div className="flex items-center justify-between border-t pt-4">
                <div>
                  <span className="font-bold text-xs md:text-sm text-gray-800 block">{t.name}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block mt-0.5">{t.role}</span>
                </div>
                <div className="text-yellow-500 font-bold text-xs flex items-center space-x-0.5">
                  <span>★</span>
                  <span>{t.rating}.0</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. LATEST UPDATES & NEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border rounded-2xl p-6 md:p-8 shadow-sm">
          <h3 className="font-bold text-gray-800 text-base md:text-lg mb-6 border-b pb-3 flex items-center">
            <span className="bg-unionRed/10 p-1.5 rounded-lg text-unionRed mr-2">📢</span>
            <span>Latest Bank Announcements</span>
          </h3>
          <div className="divide-y divide-gray-100">
            <div className="py-4 hover:bg-gray-50 transition-colors px-3 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-unionRed bg-unionRed/5 px-2 py-0.5 rounded">NEW RATE CHART</span>
                <span className="font-bold text-sm text-gray-800 block mt-2 sm:mt-1">
                  Revision of Interest Rates on domestic Term Deposits (FD) below ₹2 Crore. Active starting June 1st.
                </span>
              </div>
              <span className="text-xs text-gray-400 mt-2 sm:mt-0 font-semibold">May 28, 2026</span>
            </div>
            <div className="py-4 hover:bg-gray-50 transition-colors px-3 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-unionBlue bg-unionBlue/5 px-2 py-0.5 rounded">MOBILE BANKING</span>
                <span className="font-bold text-sm text-gray-800 block mt-2 sm:mt-1">
                  Vyom Mobile application release version 4.2 has been deployed in Play Store. Updates security certificates.
                </span>
              </div>
              <span className="text-xs text-gray-400 mt-2 sm:mt-0 font-semibold">May 24, 2026</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
export default Home;

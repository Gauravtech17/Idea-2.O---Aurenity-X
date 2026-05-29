import React from 'react';
import { Award, Target, Landmark, ShieldCheck, History, Heart, Users } from 'lucide-react';
import { mockStats } from '../../mockData';

export const About: React.FC = () => {
  const leadership = [
    { name: 'Ms. A. Manimekhalai', role: 'Managing Director & CEO', desc: 'Over 30 years of retail and corporate banking management experience across public sector banks.' },
    { name: 'Shri Nitesh Ranjan', role: 'Executive Director', desc: 'Leads digital banking frameworks, tech-stack operations, and customer analytics systems.' },
    { name: 'Shri Nidhu Saxena', role: 'Executive Director', desc: 'Oversees MSME growth lending, rural branch operations, and domestic risk frameworks.' },
  ];

  const milestones = [
    { year: '1919', title: 'The Genesis', desc: 'Union Bank of India was inaugurated by the Father of the Nation, Mahatma Gandhi, on November 11, 1919.' },
    { year: '1969', title: 'Nationalisation', desc: 'Nationalised alongside 13 major commercial banks, refocusing operations to expand rural financial inclusions.' },
    { year: '2020', title: 'Mega Merger', desc: 'Amalgamation of Corporation Bank and Andhra Bank into Union Bank, forming one of India\'s largest banking networks.' },
    { year: '2024', title: 'Vyom Digital Launch', desc: 'Rolled out unified fintech services, standardizing retail portfolios and cashless remittance options.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-unionBlue/10 text-unionBlue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Our Heritage
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
          Trusting India Since 1919
        </h1>
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
          From a historic foundation by Mahatma Gandhi to becoming a modern digital powerhouse, Union Bank of India continues to support economic growth.
        </p>
      </div>

      {/* Vision & Mission (Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-unionBlue/5 to-white border border-gray-150 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="bg-unionBlue text-white p-2.5 rounded-2xl w-fit">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Our Strategic Vision</h2>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            To be the most preferred, secure, and digitally advanced public sector bank in India, enabling wealth creation for citizens and businesses through trust and technology.
          </p>
        </div>

        <div className="bg-gradient-to-br from-unionRed/5 to-white border border-gray-150 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="bg-unionRed text-white p-2.5 rounded-2xl w-fit">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Our Core Mission</h2>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            Provide value-packed commercial products with absolute compliance, secure transaction pathways, customer-first service turnarounds, and digital convenience.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <section className="space-y-8">
        <div className="border-l-4 border-unionBlue pl-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Milestone Timeline</h2>
          <p className="text-xs text-gray-500 mt-1">Our chronological growth checkpoints through the past century.</p>
        </div>

        <div className="relative border-l border-gray-200 ml-4 md:ml-32 space-y-8 pt-4">
          {milestones.map((ms, idx) => (
            <div key={idx} className="relative pl-6 md:pl-8">
              {/* Timeline dot */}
              <span className="absolute -left-[9px] top-1.5 bg-unionBlue text-white w-4.5 h-4.5 rounded-full border-4 border-white shadow-sm flex items-center justify-center" />
              
              {/* Year float left on wider screens */}
              <div className="md:absolute md:-left-32 md:top-1 md:w-24 text-right font-extrabold text-unionRed text-sm md:text-base">
                {ms.year}
              </div>

              <div>
                <h3 className="font-bold text-gray-850 text-sm md:text-base">{ms.title}</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-2xl leading-relaxed">{ms.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Board */}
      <section className="space-y-8">
        <div className="border-l-4 border-unionBlue pl-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Leadership Team</h2>
          <p className="text-xs text-gray-500 mt-1">Board of Directors driving governance and strategic implementations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadership.map((dir, idx) => (
            <div key={idx} className="border border-gray-200 bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between hover-lift">
              <div className="space-y-3">
                <div className="bg-unionBlue/5 p-3 rounded-2xl text-unionBlue w-fit">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-850 text-sm md:text-base">{dir.name}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-unionRed block">{dir.role}</span>
                <p className="text-xs text-gray-500 leading-relaxed mt-2">{dir.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards & CSR Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Awards */}
        <div className="border border-gray-200 rounded-3xl p-6 md:p-8 bg-white shadow-sm space-y-4">
          <h3 className="font-bold text-gray-800 text-sm md:text-base flex items-center">
            <Award className="w-5.5 h-5.5 text-unionRed mr-2" />
            <span>Awards & Recognition</span>
          </h3>
          <ul className="space-y-3 text-xs md:text-sm text-gray-500 leading-relaxed">
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">✓</span>
              <span>Winner of "Best Technology Bank" award at the IBA Banking Technology Awards 2023.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">✓</span>
              <span>National Award for Outstanding Performance in MSME lending programs.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">✓</span>
              <span>Best Digital Inclusions framework award for rural Vyom app integrations.</span>
            </li>
          </ul>
        </div>

        {/* CSR */}
        <div className="border border-gray-200 rounded-3xl p-6 md:p-8 bg-white shadow-sm space-y-4">
          <h3 className="font-bold text-gray-800 text-sm md:text-base flex items-center">
            <Heart className="w-5.5 h-5.5 text-unionRed mr-2" />
            <span>Corporate Social Responsibility (CSR)</span>
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Union Bank remains dedicated to sustainable social growth. Through the Union Bank Social Foundation, we fund rural healthcare operations, support drinking water installations, build school libraries, and finance micro-agricultural assistance programs.
          </p>
        </div>

      </div>

    </div>
  );
};
export default About;

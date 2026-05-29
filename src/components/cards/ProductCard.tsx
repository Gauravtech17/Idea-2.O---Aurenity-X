import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/Button';

interface ProductCardProps {
  title: string;
  category: string;
  description: string;
  interestRate?: string;
  benefits: string[];
  features: string[];
  eligibility: string;
  icon: React.ReactNode;
  onApply: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  category,
  description,
  interestRate,
  benefits,
  features,
  eligibility,
  icon,
  onApply,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col justify-between">
      
      {/* Upper Panel */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-unionBlue/5 p-3 rounded-xl text-unionBlue">
            {icon}
          </div>
          {interestRate && (
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Interest Rate</span>
              <span className="text-lg font-extrabold text-unionRed">{interestRate}</span>
            </div>
          )}
        </div>

        <span className="text-[10px] font-extrabold uppercase tracking-wider text-unionBlue bg-unionBlue/10 px-2 py-0.5 rounded-full mb-2 inline-block">
          {category}
        </span>
        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-xs text-gray-600 leading-relaxed mb-4">{description}</p>
        
        {/* Core Benefits */}
        <div className="space-y-2 mb-4">
          {benefits.slice(0, 3).map((benefit, i) => (
            <div key={i} className="flex items-start space-x-2 text-xs text-gray-700">
              <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* Collapsible details section */}
        {expanded && (
          <div className="pt-4 border-t border-gray-150 space-y-4 animate-fadeIn">
            <div>
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-1.5">Key Features</h4>
              <ul className="list-disc pl-4 space-y-1 text-xs text-gray-500">
                {features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-1">Eligibility Criteria</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{eligibility}</p>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between mt-auto">
        <button 
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-semibold text-unionBlue hover:text-unionBlue-dark flex items-center space-x-1"
        >
          <span>{expanded ? 'Hide Details' : 'View Requirements'}</span>
          {expanded ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
        </button>

        <Button size="sm" onClick={onApply}>
          Apply Now
        </Button>
      </div>

    </div>
  );
};
export default ProductCard;

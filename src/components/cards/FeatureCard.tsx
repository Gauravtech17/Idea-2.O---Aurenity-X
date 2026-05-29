import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  linkTo: string;
  badge?: string;
  primary?: boolean;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon,
  linkTo,
  badge,
  primary = false,
}) => {
  return (
    <div className={`group border border-gray-150 rounded-2xl p-6 bg-white transition-all duration-300 hover-lift relative overflow-hidden flex flex-col justify-between ${
      primary ? 'ring-2 ring-unionBlue/10 border-unionBlue/35' : ''
    }`}>
      {badge && (
        <span className="absolute top-3 right-3 bg-unionRed text-white text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
      <div>
        <div className="text-unionBlue bg-unionBlue/5 group-hover:bg-unionBlue group-hover:text-white w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 mb-5">
          {icon}
        </div>
        <h3 className="text-base font-bold text-gray-800 mb-2 group-hover:text-unionBlue transition-colors duration-200">
          {title}
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-6">
          {description}
        </p>
      </div>
      <Link 
        to={linkTo} 
        className="text-xs font-bold text-unionBlue hover:text-unionRed flex items-center space-x-1 transition-colors mt-auto"
      >
        <span>Explore details</span>
        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};
export default FeatureCard;

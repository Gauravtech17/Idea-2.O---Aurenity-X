import React from 'react';
import { MapPin, Phone, Clock, Copy, Check } from 'lucide-react';
import { Branch } from '../../types';

interface BranchCardProps {
  branch: Branch;
}

export const BranchCard: React.FC<BranchCardProps> = ({ branch }) => {
  const [copied, setCopied] = React.useState(false);

  const copyIFSC = () => {
    navigator.clipboard.writeText(branch.ifsc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-gray-150 rounded-2xl bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-bold text-sm md:text-base text-unionBlue flex items-center space-x-2">
        <span className="bg-unionBlue/10 p-1.5 rounded-lg text-unionBlue">🏦</span>
        <span>{branch.name}</span>
      </h3>
      
      <div className="mt-4 space-y-3 text-xs md:text-sm text-gray-600">
        <div className="flex items-start space-x-2.5">
          <MapPin className="w-4.5 h-4.5 text-unionRed mt-0.5 flex-shrink-0" />
          <span className="leading-relaxed text-xs">{branch.address}</span>
        </div>
        
        <div className="flex items-center space-x-2.5">
          <Phone className="w-4.5 h-4.5 text-gray-400 flex-shrink-0" />
          <span className="text-xs">{branch.phone}</span>
        </div>

        <div className="flex items-start space-x-2.5">
          <Clock className="w-4.5 h-4.5 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="text-xs leading-relaxed">{branch.timing}</span>
        </div>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase font-bold block">IFSC Code</span>
            <span className="font-mono text-xs font-bold text-gray-700">{branch.ifsc}</span>
          </div>
          <button
            onClick={copyIFSC}
            className="flex items-center space-x-1 text-xs text-unionBlue hover:text-unionBlue-dark border border-gray-250 hover:bg-gray-50 px-2.5 py-1.5 rounded-lg transition-colors font-medium"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-success" />
                <span className="text-success text-[11px]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="text-[11px]">Copy IFSC</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
export default BranchCard;

import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'rect' }) => {
  const baseStyles = 'animate-pulse bg-gray-200';
  
  const variants = {
    text: 'h-4 rounded w-3/4 mb-2',
    rect: 'rounded-lg h-24 w-full',
    circle: 'rounded-full h-12 w-12',
  };

  return <div className={`${baseStyles} ${variants[variant]} ${className}`} />;
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton variant="circle" />
        <div className="flex-1">
          <Skeleton variant="text" className="w-1/3" />
          <Skeleton variant="text" className="w-1/2 h-3" />
        </div>
      </div>
      <div className="space-y-2 pt-2">
        <Skeleton variant="text" className="w-full" />
        <Skeleton variant="text" className="w-5/6" />
        <Skeleton variant="text" className="w-2/3" />
      </div>
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="w-full space-y-3">
      <Skeleton variant="text" className="w-1/4 h-8" />
      <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
        <div className="bg-gray-50 p-4 border-b border-gray-200">
          <Skeleton variant="text" className="w-11/12 h-6" />
        </div>
        <div className="p-4 space-y-4">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
              <Skeleton variant="text" className="w-1/5 h-4" />
              <Skeleton variant="text" className="w-2/5 h-4" />
              <Skeleton variant="text" className="w-1/6 h-4" />
              <Skeleton variant="text" className="w-12 h-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Skeleton;

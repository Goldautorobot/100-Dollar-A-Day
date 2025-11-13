
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  Icon?: React.ElementType;
}

export const Input: React.FC<InputProps> = ({ Icon, className, ...props }) => {
  return (
    <div className="relative">
      {Icon && <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon className="h-5 w-5 text-gray-400" />
      </div>}
      <input
        className={`w-full bg-brand-gray border border-gray-600 rounded-lg placeholder-gray-500 text-white py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-brand-gold transition duration-200 ${Icon ? 'pl-10' : 'px-4'} ${className}`}
        {...props}
      />
    </div>
  );
};

import React from 'react';
import type { InputHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id: string;
  icon?: LucideIcon;
  rightElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  id,
  icon: Icon,
  rightElement,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full flex flex-col">
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}

      <div className="relative flex items-center w-full">
        {/* Absolute Left Icon */}
        {Icon && (
          <div className="absolute left-3.5 flex items-center justify-center pointer-events-none">
            <Icon className="w-4 h-4 text-slate-400" />
          </div>
        )}

        <input
          id={id}
          className={`input-base ${Icon ? 'pl-10' : ''} ${rightElement ? 'pr-11' : ''} ${className}`}
          {...props}
        />

        {/* Absolute Right Element (e.g. show/hide password trigger) */}
        {rightElement && (
          <div className="absolute right-3.5 flex items-center justify-center">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;

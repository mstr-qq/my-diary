import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input 
      className={`
        w-full px-4 py-3 bg-white/50 dark:bg-gray-900/50 
        backdrop-blur-md border border-white/50 dark:border-gray-700/50 
        rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50
        transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400
        ${className}
      `} 
      {...props} 
    />
  );
}
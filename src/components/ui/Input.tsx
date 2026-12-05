import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input 
      className={`
        w-full px-4 py-3 bg-white dark:bg-gray-900 
        border border-gray-300 dark:border-gray-600 
        rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent 
        transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400
        ${className}
      `} 
      {...props} 
    />
  );
}
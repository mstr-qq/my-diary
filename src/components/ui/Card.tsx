import React from 'react';

export function Card({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={`
        bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl 
        border border-white/50 dark:border-gray-700/50 
        shadow-[0_8px_32px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)]
        rounded-2xl transition-all duration-300
        ${className}
      `} 
      {...props}
    >
      {children}
    </div>
  );
}
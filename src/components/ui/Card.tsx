import React from 'react';

export function Card({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={`
        bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl 
        border border-white/20 dark:border-gray-700/50 
        shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)]
        rounded-2xl transition-all duration-300
        ${className}
      `} 
      {...props}
    >
      {children}
    </div>
  );
}
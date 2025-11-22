import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none shadow-sm active:scale-95';
  
  const variants = {
    primary: 'bg-brand-coral text-white hover:bg-brand-coralHover focus:ring-brand-coral shadow-brand-coral/30',
    secondary: 'bg-brand-indigo text-white hover:bg-brand-dark focus:ring-brand-indigo shadow-brand-indigo/30',
    outline: 'border-2 border-brand-indigo text-brand-indigo bg-transparent hover:bg-brand-indigo hover:text-white',
    ghost: 'hover:bg-brand-light text-slate-600 shadow-none',
    white: 'bg-white text-brand-coral hover:bg-slate-50 focus:ring-white',
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg',
  };

  const classes = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
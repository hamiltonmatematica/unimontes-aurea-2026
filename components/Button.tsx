import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp';
  href?: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  href, 
  children, 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1";
  
  const variants = {
    primary: "bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-green-500/30",
    secondary: "bg-white text-ebony border border-gray-200 hover:border-electric-blue hover:text-electric-blue shadow-sm",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-ebony",
    whatsapp: "bg-green-100 text-green-700 hover:bg-green-200"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} target="_blank" rel="noreferrer">
        {icon && <span>{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
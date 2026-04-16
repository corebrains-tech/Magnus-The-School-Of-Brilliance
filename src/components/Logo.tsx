import React from 'react';

const Logo = ({ className = "w-12 h-12" }: { className?: string }) => {
  return (
    <img 
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrfZD_b13xKqpnQLSH-9GnJbN59dwb2tu5Q&s" 
      alt="Magnus The School of Brilliance Logo" 
      className={className}
      referrerPolicy="no-referrer"
    />
  );
};

export default Logo;

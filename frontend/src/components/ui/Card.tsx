import type { ReactNode } from 'react';

const Card = ({ className = '', children }: { className?: string; children: ReactNode }) => {
  return (
    <div className={`blur-card rounded-[2rem] border border-white/10 p-6 shadow-soft ${className}`}>{children}</div>
  );
};

export default Card;

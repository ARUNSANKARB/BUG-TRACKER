import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input = ({ label, className = '', ...props }: InputProps) => {
  return (
    <label className="grid gap-2 text-sm text-slate-300">
      <span className="font-medium text-slate-100">{label}</span>
      <input
        className={`rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-slate-100 shadow-soft outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 ${className}`}
        {...props}
      />
    </label>
  );
};

export default Input;

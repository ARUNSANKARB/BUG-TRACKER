import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import Toast from './Toast';

interface ToastMessage {
  id: string;
  content: string;
  type: 'success' | 'error' | 'info';
}

interface ToastContextValue {
  showToast: (content: string, type?: ToastMessage['type']) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const showToast = (content: string, type: ToastMessage['type'] = 'info') => {
    const message: ToastMessage = { id: crypto.randomUUID(), content, type };
    setMessages((current) => [...current, message]);
    setTimeout(() => {
      setMessages((current) => current.filter((item) => item.id !== message.id));
    }, 3600);
  };

  const value = useMemo(() => ({ showToast }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-3">
        {messages.map((toast) => (
          <Toast key={toast.id} type={toast.type} content={toast.content} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
};

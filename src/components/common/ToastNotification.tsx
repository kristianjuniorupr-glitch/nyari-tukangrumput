import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { notification } = useApp();

  if (!notification) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-400 shrink-0" />
  };

  const bg = {
    success: 'bg-slate-900 border-emerald-500/50 text-white',
    warning: 'bg-slate-900 border-amber-500/50 text-white',
    info: 'bg-slate-900 border-blue-500/50 text-white'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short max-w-md">
      <div className={`flex items-center gap-3 p-4 rounded-xl shadow-2xl border backdrop-blur-md ${bg[notification.type]}`}>
        {icons[notification.type]}
        <p className="text-sm font-medium leading-relaxed">{notification.message}</p>
      </div>
    </div>
  );
};

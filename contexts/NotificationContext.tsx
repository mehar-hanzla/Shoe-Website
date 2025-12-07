import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { CheckCircle, AlertCircle, X, Mail } from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'email';
  message: string;
  subMessage?: string;
}

interface NotificationContextType {
  showNotification: (type: 'success' | 'error' | 'email', message: string, subMessage?: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const showNotification = useCallback((type: 'success' | 'error' | 'email', message: string, subMessage?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, type, message, subMessage }]);

    // Auto dismiss
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  }, []);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-24 right-6 z-[200] space-y-4 pointer-events-none">
        {notifications.map(notification => (
          <div 
            key={notification.id}
            className="pointer-events-auto bg-white shadow-xl border border-gray-100 p-4 rounded-lg w-80 transform transition-all duration-500 animate-slide-in flex items-start gap-3 relative"
          >
            <div className={`shrink-0 mt-0.5 ${
              notification.type === 'success' ? 'text-green-500' : 
              notification.type === 'email' ? 'text-blue-500' : 'text-red-500'
            }`}>
              {notification.type === 'success' && <CheckCircle size={20} />}
              {notification.type === 'email' && <Mail size={20} />}
              {notification.type === 'error' && <AlertCircle size={20} />}
            </div>
            
            <div className="flex-1">
              <h4 className="font-bold text-sm text-gray-900">{notification.message}</h4>
              {notification.subMessage && (
                <p className="text-xs text-gray-500 mt-1">{notification.subMessage}</p>
              )}
            </div>

            <button 
              onClick={() => removeNotification(notification.id)}
              className="text-gray-300 hover:text-gray-500 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification must be used within a NotificationProvider");
  return context;
};
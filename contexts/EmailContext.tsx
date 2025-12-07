import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Email {
  id: string;
  to: string;
  sender: string;
  subject: string;
  body: string; // HTML content
  date: string;
  read: boolean;
}

interface EmailContextType {
  emails: Email[];
  sendEmail: (to: string, subject: string, body: string) => void;
  markAsRead: (id: string) => void;
  getEmailsForUser: (email: string) => Email[];
  unreadCount: (email: string) => number;
}

const EmailContext = createContext<EmailContextType | undefined>(undefined);

export const EmailProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [emails, setEmails] = useState<Email[]>([]);

  const sendEmail = (to: string, subject: string, body: string) => {
    const newEmail: Email = {
      id: Math.random().toString(36).substr(2, 9),
      to,
      sender: 'LuxeStep Concierge <orders@luxestep.com>',
      subject,
      body,
      date: new Date().toLocaleString(),
      read: false
    };
    setEmails(prev => [newEmail, ...prev]);
  };

  const markAsRead = (id: string) => {
    setEmails(prev => prev.map(e => e.id === id ? { ...e, read: true } : e));
  };

  const getEmailsForUser = (email: string) => {
    return emails.filter(e => e.to === email);
  };

  const unreadCount = (email: string) => {
    return emails.filter(e => e.to === email && !e.read).length;
  };

  return (
    <EmailContext.Provider value={{ emails, sendEmail, markAsRead, getEmailsForUser, unreadCount }}>
      {children}
    </EmailContext.Provider>
  );
};

export const useEmail = () => {
  const context = useContext(EmailContext);
  if (!context) throw new Error("useEmail must be used within a EmailProvider");
  return context;
};
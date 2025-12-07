import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, CartItem } from '../types';

interface OrderContextType {
  orders: Order[];
  addOrder: (items: CartItem[], total: number, address: string) => void;
  getOrdersByEmail: (email: string) => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const addOrder = (items: CartItem[], total: number, address: string) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: [...items],
      total,
      status: 'Processing',
      shippingAddress: address
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  // In a real backend, we would query the DB by user ID
  const getOrdersByEmail = (email: string) => {
    // For this demo, we are just returning all orders since we don't have a persistent backend 
    // binding orders to specific users in this mock context, but normally:
    // return orders.filter(o => o.userEmail === email);
    return orders; 
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, getOrdersByEmail }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within a OrderProvider");
  return context;
};
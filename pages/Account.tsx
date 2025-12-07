import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrderContext';
import { useEmail } from '../contexts/EmailContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, User as UserIcon, MapPin, Mail, ChevronRight } from 'lucide-react';

export const Account: React.FC = () => {
  const { user, logout } = useAuth();
  const { getOrdersByEmail } = useOrders();
  const { getEmailsForUser, markAsRead, unreadCount } = useEmail();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'inbox' | 'details'>('orders');

  if (!user) {
    navigate('/login');
    return null;
  }

  const orders = getOrdersByEmail(user.email);
  const emails = getEmailsForUser(user.email);
  const unread = unreadCount(user.email);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const selectedEmail = emails.find(e => e.id === selectedEmailId);

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif mb-12">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Sidebar */}
            <div className="md:col-span-1">
                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-serif text-xl">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-bold text-sm">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                    </div>
                    
                    <nav className="space-y-1 mb-8">
                        <button 
                            onClick={() => { setActiveTab('orders'); setSelectedEmailId(null); }}
                            className={`w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-3 rounded transition-colors ${activeTab === 'orders' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-200'}`}
                        >
                            <Package size={16} /> Orders
                        </button>
                        <button 
                            onClick={() => { setActiveTab('inbox'); setSelectedEmailId(null); }}
                            className={`w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-3 rounded transition-colors ${activeTab === 'inbox' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-200'}`}
                        >
                            <Mail size={16} /> Messages
                            {unread > 0 && <span className="ml-auto bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">{unread}</span>}
                        </button>
                        <button 
                            onClick={() => { setActiveTab('details'); setSelectedEmailId(null); }}
                            className={`w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-3 rounded transition-colors ${activeTab === 'details' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-200'}`}
                        >
                            <UserIcon size={16} /> Details
                        </button>
                    </nav>

                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors px-3"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3">
                {activeTab === 'orders' && (
                    <section className="animate-fade-up">
                        <h2 className="text-2xl font-serif border-b border-gray-100 pb-4 mb-8">Order History</h2>
                        
                        {orders.length === 0 ? (
                            <div className="text-center py-12 bg-gray-50 rounded-lg">
                                <Package size={48} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-gray-500 mb-6">You haven't placed any orders yet.</p>
                                <button onClick={() => navigate('/')} className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-600 transition-colors">Start Shopping</button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {orders.map((order) => (
                                    <div key={order.id} className="border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                                        <div className="bg-gray-50 px-6 py-4 flex flex-wrap gap-4 justify-between items-center text-sm">
                                            <div>
                                                <span className="block text-xs font-bold uppercase tracking-wider text-gray-500">Order Placed</span>
                                                <span className="font-medium">{order.date}</span>
                                            </div>
                                            <div>
                                                <span className="block text-xs font-bold uppercase tracking-wider text-gray-500">Total</span>
                                                <span className="font-medium">${order.total.toFixed(2)}</span>
                                            </div>
                                            <div>
                                                <span className="block text-xs font-bold uppercase tracking-wider text-gray-500">Order #</span>
                                                <span className="font-medium">{order.id}</span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-bold uppercase rounded-full">{order.status}</span>
                                            </div>
                                            <div className="space-y-4">
                                                {order.items.map((item, idx) => (
                                                    <div key={idx} className="flex gap-4 items-center">
                                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover bg-gray-100 rounded" />
                                                        <div className="flex-1">
                                                            <h4 className="font-serif font-medium">{item.name}</h4>
                                                            <p className="text-xs text-gray-500">{item.brand}</p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-sm font-medium">${item.price.toFixed(2)}</p>
                                                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {activeTab === 'inbox' && (
                    <section className="animate-fade-up">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-8">
                            <h2 className="text-2xl font-serif">Inbox</h2>
                            {selectedEmailId && (
                                <button onClick={() => setSelectedEmailId(null)} className="text-xs font-bold uppercase hover:underline">Back to list</button>
                            )}
                        </div>

                        {selectedEmail ? (
                            <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                                <div className="mb-6 border-b border-gray-200 pb-6">
                                    <h3 className="font-serif text-2xl mb-2">{selectedEmail.subject}</h3>
                                    <div className="text-sm text-gray-500 flex justify-between">
                                        <span>From: {selectedEmail.sender}</span>
                                        <span>{selectedEmail.date}</span>
                                    </div>
                                </div>
                                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: selectedEmail.body }} />
                            </div>
                        ) : (
                            <div className="bg-white border border-gray-100 rounded-lg overflow-hidden">
                                {emails.length === 0 ? (
                                    <div className="text-center py-12">
                                        <Mail size={48} className="mx-auto text-gray-300 mb-4" />
                                        <p className="text-gray-500">No messages yet.</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-gray-100">
                                        {emails.map(email => (
                                            <div 
                                                key={email.id} 
                                                onClick={() => { setSelectedEmailId(email.id); markAsRead(email.id); }}
                                                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors flex items-center gap-4 ${!email.read ? 'bg-blue-50/50' : ''}`}
                                            >
                                                <div className={`w-2 h-2 rounded-full ${!email.read ? 'bg-blue-500' : 'bg-transparent'}`}></div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between mb-1">
                                                        <span className={`text-sm ${!email.read ? 'font-bold text-black' : 'font-medium text-gray-900'}`}>{email.sender.split('<')[0]}</span>
                                                        <span className="text-xs text-gray-400">{email.date.split(',')[0]}</span>
                                                    </div>
                                                    <p className={`text-sm ${!email.read ? 'text-gray-900' : 'text-gray-500'}`}>{email.subject}</p>
                                                </div>
                                                <ChevronRight size={16} className="text-gray-300" />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </section>
                )}

                {activeTab === 'details' && (
                    <section className="animate-fade-up">
                        <h2 className="text-2xl font-serif border-b border-gray-100 pb-4 mb-8">Account Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"><UserIcon size={16}/> Personal Info</h3>
                                <p className="font-medium text-lg mb-1">{user.name}</p>
                                <p className="text-gray-600">{user.email}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"><MapPin size={16}/> Default Address</h3>
                                {orders.length > 0 ? (
                                    <p className="text-gray-600 leading-relaxed">{orders[0].shippingAddress}</p>
                                ) : (
                                    <p className="text-gray-400 italic">No address saved yet.</p>
                                )}
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
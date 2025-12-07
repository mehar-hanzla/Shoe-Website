import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, User as UserIcon, LogOut, ShieldCheck } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export const Navbar: React.FC = () => {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Nav Classes
  const linkClasses = "text-xs font-bold uppercase tracking-[0.2em] transition-all relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-black after:transition-all hover:after:w-full text-gray-900";
  const iconClasses = "transition-transform hover:scale-110 text-gray-900";

  return (
    <header className="fixed top-0 w-full z-[100] shadow-sm">
      {/* Announcement Bar */}
      <div className="bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] py-2.5 text-center px-4 relative z-50">
        <span className="opacity-90 animate-pulse">Complimentary Shipping Worldwide on Orders Over $200</span>
      </div>

      {/* Main Navbar - Solid White */}
      <nav className="bg-white border-b border-gray-100 transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-5">
          <div className="flex justify-between items-center">
            
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(true)} className={iconClasses}>
                <Menu size={24} />
              </button>
            </div>

            {/* Desktop Left Nav */}
            <div className="hidden md:flex space-x-12 items-center w-1/3">
              <Link to="/" className={linkClasses}>Collection</Link>
              <Link to="/about" className={linkClasses}>Story</Link>
            </div>

            {/* Logo */}
            <div className="flex justify-center w-1/3">
              <Link to="/" className="flex items-center group">
                <span className="font-serif text-3xl font-bold tracking-tighter text-black">
                  LUXE<span className="italic font-light group-hover:text-accent transition-colors">STEP</span>
                </span>
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center justify-end space-x-8 w-1/3">
              <div className="hidden md:flex items-center space-x-6">
                {user ? (
                  <div className="flex items-center gap-4">
                     {user.isAdmin && (
                       <Link to="/admin" className="text-[10px] font-bold uppercase tracking-wider text-accent hover:text-yellow-600 flex items-center gap-1 border border-accent/20 px-2 py-1 rounded-sm bg-accent/5">
                         <ShieldCheck size={12} /> Admin
                       </Link>
                     )}
                     <Link to="/account" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500 hover:text-black transition-colors" title="My Account">
                       <UserIcon size={16} />
                       {user.name.split(' ')[0]}
                     </Link>
                     <button 
                        onClick={handleLogout}
                        className="text-[10px] font-bold uppercase tracking-wider text-gray-400 hover:text-red-500 transition-colors"
                        title="Logout"
                     >
                       <LogOut size={16} />
                     </button>
                  </div>
                ) : (
                  <Link to="/login" className={iconClasses} title="Login">
                    <UserIcon size={20} />
                  </Link>
                )}
              </div>
              
              <Link to="/cart" className={`relative ${iconClasses}`} title="Shopping Bag">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-[9px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-sm ring-1 ring-white">
                    {itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[60] transition-transform duration-500 ease-in-out transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <span className="font-serif text-2xl font-bold text-black">LUXE<span className="italic font-light">STEP</span></span>
            <button onClick={() => setIsMenuOpen(false)} className="text-black">
              <X size={28} />
            </button>
          </div>
          
          <div className="flex flex-col space-y-8 flex-grow justify-center items-center text-center">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-3xl font-serif text-black hover:text-accent transition-colors">Collection</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-3xl font-serif text-black hover:text-accent transition-colors">Our Story</Link>
            <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="text-3xl font-serif text-black hover:text-accent transition-colors">Bag ({itemCount})</Link>
            
            {user ? (
              <Link to="/account" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif text-gray-600 hover:text-black transition-colors">My Account</Link>
            ) : null}

            <Link to="/shipping" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif text-gray-600 hover:text-black transition-colors">Shipping</Link>
            
            {user?.isAdmin && (
              <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-xl font-serif text-accent font-bold">Admin Dashboard</Link>
            )}

            <div className="h-px w-20 bg-gray-200 my-8"></div>

            {user ? (
              <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="text-lg font-medium text-gray-500 uppercase tracking-widest hover:text-red-500">
                Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-900 uppercase tracking-widest">Login / Register</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
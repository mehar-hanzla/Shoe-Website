import React from 'react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useProducts } from '../contexts/ProductContext';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { deleteProduct } = useProducts();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      // Redirect to login IMMEDIATELY if user is not authenticated
      navigate('/login');
      return;
    }
    addToCart(product);
  };

  return (
    <div className="group cursor-pointer relative">
      <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        
        {/* Admin Control Overlay */}
        {user?.isAdmin && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              if(window.confirm('Are you sure you want to delete this product?')) {
                deleteProduct(product.id);
              }
            }}
            className="absolute top-2 right-2 z-20 bg-white text-red-500 p-2 rounded-full shadow-md hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
            title="Admin: Delete Product"
          >
            <Trash2 size={16} />
          </button>
        )}
        
        <button 
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-white text-black py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium uppercase tracking-widest text-xs hover:bg-black hover:text-white flex items-center justify-center gap-2"
        >
          <ShoppingBag size={14} /> Add to Bag
        </button>
      </div>
      
      <div className="text-center">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">{product.brand}</p>
        <h3 className="text-lg font-serif text-gray-900 mb-2 group-hover:text-accent transition-colors">{product.name}</h3>
        <p className="text-sm font-medium text-gray-900">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};
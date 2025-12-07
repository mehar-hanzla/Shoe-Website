import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useProducts } from '../contexts/ProductContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, ArrowLeft } from 'lucide-react';
import { Product } from '../types';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { products, addProduct, deleteProduct } = useProducts();
  const navigate = useNavigate();

  // Redirect if not admin
  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-serif mb-4">Access Denied</h1>
          <button onClick={() => navigate('/')} className="text-sm underline">Return Home</button>
        </div>
      </div>
    );
  }

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    brand: '',
    price: 0,
    category: 'running',
    image: '',
    description: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.price) {
        addProduct({
            name: formData.name!,
            brand: formData.brand || 'Luxury Brand',
            price: Number(formData.price),
            category: (formData.category as any) || 'casual',
            image: formData.image || 'https://picsum.photos/seed/new/800/800',
            description: formData.description || 'No description provided.',
        });
        // Reset
        setFormData({ name: '', brand: '', price: 0, category: 'running', image: '', description: '' });
        alert("Product added successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
            <div>
                <button onClick={() => navigate('/')} className="flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black mb-4">
                    <ArrowLeft size={14} className="mr-2" /> Back to Store
                </button>
                <h1 className="text-4xl font-serif font-medium">Admin Dashboard</h1>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-100">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-1">Logged in as</span>
                <span className="font-serif text-lg">{user.name}</span>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Add Product Form */}
            <div className="lg:col-span-1">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 sticky top-32">
                    <h2 className="text-xl font-serif mb-6 flex items-center gap-2">
                        <Plus size={20} /> Add New Product
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Product Name</label>
                            <input name="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-sm focus:outline-none focus:border-black transition-colors" placeholder="e.g. Air Max 90" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Brand</label>
                                <input name="brand" value={formData.brand} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-sm focus:outline-none focus:border-black transition-colors" placeholder="e.g. Nike" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Price ($)</label>
                                <input name="price" type="number" value={formData.price} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-sm focus:outline-none focus:border-black transition-colors" placeholder="0.00" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Category</label>
                            <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-sm focus:outline-none focus:border-black transition-colors">
                                <option value="running">Running</option>
                                <option value="casual">Casual</option>
                                <option value="formal">Formal</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Image URL</label>
                            <input name="image" value={formData.image} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-sm focus:outline-none focus:border-black transition-colors" placeholder="https://..." />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-sm focus:outline-none focus:border-black transition-colors h-24" placeholder="Product details..." />
                        </div>
                        <button type="submit" className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
                            Create Product
                        </button>
                    </form>
                </div>
            </div>

            {/* Product List */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-xl font-serif">Inventory ({products.length})</h2>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {products.map(product => (
                            <div key={product.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                                <div className="flex items-center gap-6">
                                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded bg-gray-100" />
                                    <div>
                                        <h3 className="font-serif font-medium text-lg">{product.name}</h3>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">{product.brand} • {product.category}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <span className="font-medium">${product.price.toFixed(2)}</span>
                                    <button 
                                        onClick={() => deleteProduct(product.id)}
                                        className="text-gray-300 hover:text-red-500 transition-colors p-2"
                                        title="Delete Product"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
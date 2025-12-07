import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

export const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const result = await login(email, password);
        if (result.success) {
          navigate('/');
        } else {
          setError(result.message || 'Login failed');
        }
      } else {
        const result = await register(email, name, password);
        if (result.success) {
          navigate('/');
        } else {
          setError(result.message || 'Registration failed');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
        {/* Visual Side */}
        <div className="hidden md:block w-1/2 bg-black relative overflow-hidden">
            <img 
                src="https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?q=80&w=1000&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                alt="Luxury"
            />
            <div className="absolute inset-0 flex items-center justify-center p-12">
                <h1 className="text-white font-serif text-6xl leading-tight">Join the <br/> <span className="italic text-accent">Movement.</span></h1>
            </div>
        </div>

        {/* Form Side */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24">
            <div className="max-w-md w-full">
                <div className="mb-12">
                    <Link to="/" className="font-serif text-2xl font-bold tracking-tighter text-black block mb-12">
                        LUXE<span className="italic font-light">STEP</span>
                    </Link>
                    <h2 className="text-4xl font-serif mb-4">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p className="text-gray-500">
                        {isLogin ? 'Enter your details to access your account.' : 'Fill in your details to start your journey.'}
                    </p>
                </div>

                {error && (
                  <div className="bg-red-50 text-red-500 p-4 mb-6 rounded text-sm flex items-center gap-2">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <form className="space-y-8" onSubmit={handleSubmit}>
                    <div className="space-y-6">
                        {!isLogin && (
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full border-b border-gray-300 py-3 text-lg font-serif focus:outline-none focus:border-black transition-colors bg-transparent"
                                    placeholder="John Doe"
                                />
                            </div>
                        )}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-b border-gray-300 py-3 text-lg font-serif focus:outline-none focus:border-black transition-colors bg-transparent"
                                placeholder="name@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b border-gray-300 py-3 text-lg font-serif focus:outline-none focus:border-black transition-colors bg-transparent"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors ${loading ? 'opacity-70' : ''}`}
                    >
                        {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Register')}
                    </button>
                </form>

                <div className="mt-8 text-center space-y-4">
                    <button
                        onClick={() => {
                          setIsLogin(!isLogin);
                          setError('');
                        }}
                        className="block w-full text-sm text-gray-500 hover:text-black underline decoration-gray-300 underline-offset-4"
                    >
                        {isLogin ? "Don't have an account? Create one" : 'Already have an account? Sign In'}
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};
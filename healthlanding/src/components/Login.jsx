import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Eye,EyeOff } from 'lucide-react';


const Login = () => {
  const [username, setUsername] = useState('');
  const[identifier, setIdentifier]= useState("");
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/auth/login', { identifier, password });


      localStorage.setItem('role', res.data.role);

      localStorage.setItem("username", res.data.username);
      localStorage.setItem('email', res.data.email);

  
      window.dispatchEvent(new Event('roleUpdated'));
      window.dispatchEvent(new Event('userUpdated'));

      toast.success(res.data.message||'Logged in  successfully!');

      setTimeout(() => navigate('/'), 700);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      toast.error('Login failed. Please check your credentials.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            Sign in to HealthCart
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <input
              type="text"
              required
              placeholder=" Email or Username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full p-3 border rounded-md dark:bg-gray-700 dark:text-white"
              />
            <div className='relative'>
            <input
               type={showPassword ? 'text' : 'password'}
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
            <span>
            <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 cursor-pointer text-gray-600 dark:text-gray-300 text-lg"
                title="Show / Hide Password"
              >
                {showPassword ?  (
                <EyeOff size={20} />
                ):(
                  <Eye size={20} />)}
              </button>
              </span>
              <div className="text-right mt-2">
               <Link to="/forgot-password" 
               className="text-green-600 hover:underline">
                Forgot Password?
               </Link>
            </div>
          </div>
          </div>
        
          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-4 dark:text-white">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="text-green-600 hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

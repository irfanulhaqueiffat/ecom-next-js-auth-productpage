'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const response = await fetch('https://api.freeapi.app/api/v1/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: formData.username, password: formData.password }),
      });

      const data = await response.json();
      document.cookie= `token=${data.data.accessToken}`

      if (!response.ok) {
        // API may return message or error
        throw new Error(data.message || data.error || 'Login failed');
      }
      // Save token if provided and mark as authenticated
      if (data.token) localStorage.setItem('token', data.token);
      if (data.accessToken) localStorage.setItem('token', data.accessToken);
      localStorage.setItem('isAuthenticated', 'true');

      // Optionally save user data
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user));

  // Notify other components in the same tab to update auth state
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('authChanged'));

      // Redirect to home
      router.push('/');
    } catch (error) {
      setApiError(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Sign in to your account</h2>
          <p className="mt-2 text-zinc-600">
            Don't have an account?{' '}
            <Link href="/register" className="text-black hover:underline">
              Sign up
            </Link>
          </p>
        </div>

        {apiError && (
          <div className="mb-4 p-4 bg-red-50 text-red-500 rounded-md">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-sm">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-zinc-700">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              value={formData.username}
              onChange={handleChange}
              className={`mt-1 block w-full px-3 py-2 border ${
                errors.username ? 'border-red-500' : 'border-zinc-300'
              } rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black`}
            />
            {errors.username && (
              <p className="mt-1 text-sm text-red-500">{errors.username}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-zinc-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className={`mt-1 block w-full px-3 py-2 border ${
                errors.password ? 'border-red-500' : 'border-zinc-300'
              } rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black`}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-white bg-black hover:bg-black/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing in...' : 'Sign in'}
          </button>
          {/* <div className="mt-3 text-center text-sm text-zinc-600">
            Don't have an account?{' '}
            <Link href="/register" className="text-black font-medium hover:underline">
              Registration
            </Link>
          </div> */}
        </form>
      </div>
    </div>
  );
}
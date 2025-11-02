import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { createClient } from '@supabase/supabase-js';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { HeartPulse } from 'lucide-react';
import { useNavigate } from 'react-router-dom';



export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // --- Login Handler ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Attempt sign-in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Fetch the user profile from your "users" table
      const { data: userProfile, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user?.id)
        .single();

      if (userError) throw userError;

      // Redirect user based on role
      const role = userProfile?.role;
      if (role === 'admin') navigate('/admin');
      else if (role === 'doctor') navigate('/doctor');
      else if (role === 'nurse') navigate('/nurse');
      else if (role === 'chemist') navigate('/chemist');
      else if (role === 'attendant') navigate('/attendant');
      else if (role === 'patient') navigate('/patient');
      else navigate('/dashboard'); // fallback

    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="bg-blue-600 p-4 rounded-2xl mb-4 shadow-lg">
              <HeartPulse size={48} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">MediCare HMS</h1>
            <p className="text-gray-600 mt-2">Hospital Management System</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <Input
              type="email"
              label="Email Address"
              placeholder="doctor@hospital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Access is restricted to authorized personnel only</p>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Secure • Compliant • HIPAA Protected</p>
        </div>
      </div>
    </div>
  );
};

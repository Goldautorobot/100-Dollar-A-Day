
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { KeyRound } from 'lucide-react';

const AdminLoginPage = () => {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.adminLogin(password);
      if (response.success) {
        // In a real app, you'd save the JWT token to local storage/cookie
        sessionStorage.setItem('admin_token', response.token || '');
        toast.success('Login successful!');
        navigate('/admin');
      } else {
        toast.error('Invalid password.');
      }
    } catch (error) {
      toast.error('An error occurred during login.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-brand-dark border-brand-gold/20">
          <div className="p-8">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-brand-gold">Admin Panel</h1>
              <p className="text-gray-400">Please enter your password to continue</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-6">
              <Input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                Icon={KeyRound}
                disabled={isLoading}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminLoginPage;

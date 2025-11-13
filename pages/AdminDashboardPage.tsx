
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { PaymentRecord } from '../types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CheckCircle, XCircle, RefreshCw, LogOut, Download, Eye, DollarSign, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const token = sessionStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const fetchPayments = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = activeTab === 'pending'
        ? await api.getPendingPayments()
        : await api.getAllPayments();
      setPayments(data);
    } catch (error) {
      toast.error('Failed to fetch payments.');
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const handleAction = async (id: string, action: 'verify' | 'reject') => {
    const originalPayments = [...payments];
    setPayments(payments.filter(p => p.id !== id));
    
    const promise = action === 'verify' ? api.verifyPayment(id) : api.rejectPayment(id);

    toast.promise(promise, {
      loading: `Processing payment...`,
      success: (res) => {
        if (res.success) {
          fetchPayments(); // Refresh the list
          return `Payment successfully ${action === 'verify' ? 'verified' : 'rejected'}!`;
        }
        throw new Error('Action failed');
      },
      error: () => {
        setPayments(originalPayments); // Revert on failure
        return `Failed to ${action} payment.`;
      },
    });
  };
  
  const handleLogout = () => {
    sessionStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  const renderStatusBadge = (status: 'pending' | 'verified' | 'rejected') => {
    const config = {
      pending: { color: 'yellow', text: 'Pending' },
      verified: { color: 'green', text: 'Verified' },
      rejected: { color: 'red', text: 'Rejected' },
    };
    return <Badge color={config[status].color}>{config[status].text}</Badge>;
  };
  
  return (
    <div className="min-h-screen bg-brand-gray p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-brand-gold">Admin Dashboard</h1>
            <p className="text-gray-400">Manage payments and users</p>
          </div>
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <Button onClick={fetchPayments} variant="outline" disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
            </Button>
            <Button onClick={handleLogout} variant="danger">
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </header>

        <Card className="bg-brand-dark border-brand-gold/20">
          <div className="p-4 sm:p-6">
            <div className="border-b border-gray-700 mb-4">
              <nav className="-mb-px flex space-x-4 sm:space-x-8" aria-label="Tabs">
                <button onClick={() => setActiveTab('pending')} className={`${activeTab === 'pending' ? 'border-brand-gold text-brand-gold' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm sm:text-base flex items-center`}>
                  <DollarSign className="w-5 h-5 mr-2" /> Pending Payments
                </button>
                <button onClick={() => setActiveTab('all')} className={`${activeTab === 'all' ? 'border-brand-gold text-brand-gold' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm sm:text-base flex items-center`}>
                  <Users className="w-5 h-5 mr-2" /> All Transactions
                </button>
              </nav>
            </div>

            {isLoading ? (
              <div className="text-center p-8">Loading payments...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead className="bg-brand-gray/50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Buyer</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Plan & Amount</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">TXID</th>
                       <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Screenshot</th>
                      {activeTab === 'all' && <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>}
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
                      <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody className="bg-brand-dark divide-y divide-gray-800">
                    {payments.map(p => (
                      <tr key={p.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-100">{p.name}</div>
                          <div className="text-sm text-gray-400">{p.email}</div>
                          <div className="text-sm text-gray-400">{p.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          <span className="capitalize">{p.planId}</span> Plan - ${p.amount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 font-mono" title={p.transactionId}>{p.transactionId.substring(0, 15)}...</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                           <Button variant="outline" size="sm" onClick={() => setSelectedImage(p.paymentScreenshotUrl)}>
                               <Eye className="w-4 h-4 mr-1"/> View
                           </Button>
                        </td>
                        {activeTab === 'all' && <td className="px-6 py-4 whitespace-nowrap">{renderStatusBadge(p.status)}</td>}
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{new Date(p.createdAt).toLocaleString()}</td>
                        {p.status === 'pending' && (
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                            <Button onClick={() => handleAction(p.id, 'verify')} variant="success" size="sm"><CheckCircle className="w-4 h-4 mr-1"/> Verify</Button>
                            <Button onClick={() => handleAction(p.id, 'reject')} variant="danger" size="sm"><XCircle className="w-4 h-4 mr-1"/> Reject</Button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {payments.length === 0 && !isLoading && <div className="text-center p-8 text-gray-500">No {activeTab === 'pending' ? 'pending' : ''} payments found.</div>}
          </div>
        </Card>
      </div>
       {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Payment Screenshot" className="max-w-full max-h-full object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;

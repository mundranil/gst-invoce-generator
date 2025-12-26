import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import type { User } from '@supabase/supabase-js';
import {
  FileText, Plus, TrendingUp, Edit, Trash2, Eye, Users,
  DollarSign, Activity, ArrowUpRight, Check,
  Clock, Filter, Download, Search, Settings, Calendar,
  MoreVertical, AlertCircle
} from 'lucide-react';

interface Invoice {
  id: string;
  invoice_number: string;
  client_name: string;
  total_amount: number;
  gst_amount: number;
  subtotal: number;
  invoice_date: string;
  payment_status: string;
  gst_rate: number;
  service_description: string;
  created_at: string;
}

export default function ModernDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/login');
        return;
      }
      setUser(session.user);
      await fetchInvoices(session.user.id);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      navigate('/login');
    }
  };

  const fetchInvoices = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('invoices')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      setInvoices(data || []);
    } catch (err) {
      console.error('Error fetching invoices:', err);
    }
  };

  const handleDeleteInvoice = async (invoiceId: string) => {
    if (!confirm('Are you sure you want to delete this invoice?')) return;
    if (!user) return;
    
    try {
      const { error } = await supabase.from('invoices').delete().eq('id', invoiceId);
      if (error) throw error;
      await fetchInvoices(user.id);
    } catch (err) {
      console.error('Error:', err);
      alert('Failed to delete invoice');
    }
  };

  const handleViewInvoice = (invoice: Invoice) => navigate(`/invoice-preview/${invoice.id}`);
  const handleEditInvoice = (invoice: Invoice) => navigate(`/edit-invoice/${invoice.id}`);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#0A2540] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6B7280] font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter(inv => inv.payment_status === 'paid').length;
  const unpaidInvoices = invoices.filter(inv => inv.payment_status === 'unpaid').length;
  const totalRevenue = invoices.reduce((sum, inv) => sum + Number(inv.total_amount), 0);
  const paidRevenue = invoices.filter(inv => inv.payment_status === 'paid').reduce((sum, inv) => sum + Number(inv.total_amount), 0);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonthInvoices = invoices.filter(inv => {
    const invDate = new Date(inv.created_at);
    return invDate.getMonth() === currentMonth && invDate.getFullYear() === currentYear;
  });
  const thisMonthRevenue = thisMonthInvoices.reduce((sum, inv) => sum + Number(inv.total_amount), 0);

  const filteredInvoices = invoices.filter(inv => 
    inv.invoice_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.client_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <div className="max-w-[1400px] mx-auto p-6 space-y-6">
        {/* Header */}
        {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0A2540] mb-1">Dashboard</h1>
            <p className="text-[#6B7280]">Welcome back! Here's your business overview</p>
          </div>
          <button
            onClick={() => navigate('/invoice-generator')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0A2540] hover:bg-[#0A2540]/90 text-white rounded-lg font-semibold transition-colors shadow-sm"
          >
            <Plus size={20} />
            <span>Create Invoice</span>
          </button>
        </div> */}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Revenue */}
          <div className="bg-white rounded-xl p-6 border border-[#6B7280]/10 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg flex items-center justify-center">
                <DollarSign size={24} className="text-white" />
              </div>
              <span className="px-2.5 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-semibold">
                +12.5%
              </span>
            </div>
            <h3 className="text-sm font-medium text-[#6B7280] mb-1">Total Revenue</h3>
            <p className="text-2xl font-bold text-[#111827] mb-2">
              ₹{(totalRevenue / 1000).toFixed(1)}k
            </p>
            <div className="flex items-center gap-1 text-xs text-[#6B7280]">
              <TrendingUp size={12} className="text-green-600" />
              <span>₹{(paidRevenue / 1000).toFixed(1)}k collected</span>
            </div>
          </div>

          {/* Total Invoices */}
          <div className="bg-white rounded-xl p-6 border border-[#6B7280]/10 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#0A2540]/10 rounded-lg flex items-center justify-center">
                <FileText size={24} className="text-[#0A2540]" />
              </div>
              <span className="px-2.5 py-1 bg-[#0A2540]/10 text-[#0A2540] rounded-lg text-xs font-semibold">
                {totalInvoices} total
              </span>
            </div>
            <h3 className="text-sm font-medium text-[#6B7280] mb-1">Invoices</h3>
            <p className="text-2xl font-bold text-[#111827] mb-2">{paidInvoices}</p>
            <div className="flex items-center gap-1 text-xs text-[#6B7280]">
              <Clock size={12} className="text-yellow-600" />
              <span>{unpaidInvoices} pending payment</span>
            </div>
          </div>

          {/* Clients */}
          <div className="bg-white rounded-xl p-6 border border-[#6B7280]/10 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                <Users size={24} className="text-purple-600" />
              </div>
              <span className="px-2.5 py-1 bg-purple-50 text-purple-600 rounded-lg text-xs font-semibold">
                Active
              </span>
            </div>
            <h3 className="text-sm font-medium text-[#6B7280] mb-1">Total Clients</h3>
            <p className="text-2xl font-bold text-[#111827] mb-2">
              {new Set(invoices.map(inv => inv.client_name)).size}
            </p>
            <div className="flex items-center gap-1 text-xs text-[#6B7280]">
              <Activity size={12} />
              <span>Unique clients served</span>
            </div>
          </div>

          {/* This Month */}
          <div className="bg-[#0A2540] rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <TrendingUp size={24} className="text-white" />
              </div>
              <ArrowUpRight size={20} className="text-white/80" />
            </div>
            <h3 className="text-sm font-medium text-white/80 mb-1">This Month</h3>
            <p className="text-2xl font-bold mb-2">
              ₹{(thisMonthRevenue / 1000).toFixed(1)}k
            </p>
            <div className="flex items-center gap-1 text-xs text-white/80">
              <Calendar size={12} />
              <span>{thisMonthInvoices.length} invoices generated</span>
            </div>
          </div>
        </div>

        {/* Recent Invoices */}
        <div className="bg-white rounded-xl border border-[#6B7280]/10 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-[#6B7280]/10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#0A2540] mb-1">Recent Invoices</h2>
                <p className="text-sm text-[#6B7280]">
                  Manage and track all your invoices
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 border border-[#6B7280]/30 rounded-lg hover:bg-[#F3F4F6] transition-colors text-sm font-medium text-[#111827]">
                  <Filter size={16} />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-[#6B7280]/30 rounded-lg hover:bg-[#F3F4F6] transition-colors text-sm font-medium text-[#111827]">
                  <Download size={16} />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-4 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" size={18} />
              <input
                type="text"
                placeholder="Search by invoice number or client name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-[#6B7280]/30 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent bg-white"
              />
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            {filteredInvoices.length === 0 ? (
              <div className="py-20 text-center">
                <div className="w-16 h-16 bg-[#F3F4F6] rounded-full flex items-center justify-center mx-auto mb-4">
                  {searchQuery ? (
                    <AlertCircle size={32} className="text-[#6B7280]" />
                  ) : (
                    <FileText size={32} className="text-[#6B7280]" />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-[#0A2540] mb-2">
                  {searchQuery ? 'No invoices found' : 'No invoices yet'}
                </h3>
                <p className="text-sm text-[#6B7280] mb-6 max-w-md mx-auto">
                  {searchQuery
                    ? 'Try adjusting your search terms'
                    : 'Get started by creating your first invoice and manage all your billing in one place.'}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => navigate('/invoice-generator')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A2540] text-white rounded-lg font-semibold hover:bg-[#0A2540]/90 transition-colors"
                  >
                    <Plus size={20} />
                    Create Your First Invoice
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden lg:block">
                  <table className="w-full">
                    <thead className="bg-[#F3F4F6] border-b border-[#6B7280]/10">
                      <tr>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <FileText size={14} />
                            Invoice
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <Users size={14} />
                            Client
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <Calendar size={14} />
                            Date
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <DollarSign size={14} />
                            Amount
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <Activity size={14} />
                            Status
                          </div>
                        </th>
                        <th className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            Actions
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#6B7280]/10">
                      {filteredInvoices.slice(0, 10).map(inv => {
                        const invoiceDate = new Date(inv.invoice_date || inv.created_at);
                        const formattedDate = invoiceDate.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        });

                        return (
                          <tr 
                            key={inv.id} 
                            className="hover:bg-[#F3F4F6]/50 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#0A2540]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <FileText size={18} className="text-[#0A2540]" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-[#111827]">
                                    {inv.invoice_number}
                                  </p>
                                  <p className="text-xs text-[#6B7280] truncate max-w-[150px]">
                                    {inv.service_description || 'Service'}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-[#0A2540] rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-white text-xs font-bold">
                                    {inv.client_name.substring(0, 2).toUpperCase()}
                                  </span>
                                </div>
                                <span className="text-sm font-medium text-[#111827] truncate max-w-[150px]">
                                  {inv.client_name}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm text-[#6B7280]">{formattedDate}</span>
                            </td>
                            <td className="px-6 py-4">
                              <div>
                                <p className="text-sm font-bold text-[#111827]">
                                  ₹{Number(inv.total_amount).toLocaleString('en-IN')}
                                </p>
                                <p className="text-xs text-[#6B7280]">
                                  GST: ₹{Number(inv.gst_amount).toLocaleString('en-IN')}
                                </p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${
                                  inv.payment_status === 'paid'
                                    ? 'bg-green-50 text-green-600'
                                    : 'bg-yellow-50 text-yellow-600'
                                }`}
                              >
                                {inv.payment_status === 'paid' ? (
                                  <Check size={12} />
                                ) : (
                                  <Clock size={12} />
                                )}
                                {inv.payment_status.charAt(0).toUpperCase() + inv.payment_status.slice(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => handleViewInvoice(inv)}
                                  className="p-2 hover:bg-[#0A2540]/10 rounded-lg text-[#0A2540] transition-colors"
                                  title="View Invoice"
                                >
                                  <Eye size={18} />
                                </button>
                                <button
                                  onClick={() => handleEditInvoice(inv)}
                                  className="p-2 hover:bg-amber-50 rounded-lg text-amber-600 transition-colors"
                                  title="Edit Invoice"
                                >
                                  <Edit size={18} />
                                </button>
                                <button
                                  onClick={() => handleDeleteInvoice(inv.id)}
                                  className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                                  title="Delete Invoice"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Cards */}
                <div className="lg:hidden divide-y divide-[#6B7280]/10">
                  {filteredInvoices.slice(0, 10).map(inv => {
                    const invoiceDate = new Date(inv.invoice_date || inv.created_at);
                    const formattedDate = invoiceDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    });

                    return (
                      <div
                        key={inv.id}
                        className="p-5 hover:bg-[#F3F4F6]/50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-[#0A2540]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <FileText size={20} className="text-[#0A2540]" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#111827]">
                                {inv.invoice_number}
                              </p>
                              <p className="text-xs text-[#6B7280]">{formattedDate}</p>
                            </div>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                              inv.payment_status === 'paid'
                                ? 'bg-green-50 text-green-600'
                                : 'bg-yellow-50 text-yellow-600'
                            }`}
                          >
                            {inv.payment_status === 'paid' ? <Check size={10} /> : <Clock size={10} />}
                            {inv.payment_status.charAt(0).toUpperCase() + inv.payment_status.slice(1)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#6B7280]/10">
                          <div className="w-7 h-7 bg-[#0A2540] rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {inv.client_name.substring(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-[#111827]">{inv.client_name}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-bold text-[#111827]">
                              ₹{Number(inv.total_amount).toLocaleString('en-IN')}
                            </p>
                            <p className="text-xs text-[#6B7280]">
                              +₹{Number(inv.gst_amount).toLocaleString('en-IN')} GST
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewInvoice(inv)}
                              className="p-2 bg-[#0A2540]/10 hover:bg-[#0A2540]/20 rounded-lg transition-colors"
                            >
                              <Eye size={18} className="text-[#0A2540]" />
                            </button>
                            <button
                              onClick={() => handleEditInvoice(inv)}
                              className="p-2 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                            >
                              <Edit size={18} className="text-amber-600" />
                            </button>
                            <button
                              onClick={() => handleDeleteInvoice(inv.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                            >
                              <Trash2 size={18} className="text-red-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Table Footer */}
          {filteredInvoices.length > 0 && (
            <div className="px-6 py-4 border-t border-[#6B7280]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-[#6B7280]">
                Showing <span className="font-semibold text-[#111827]">{Math.min(10, filteredInvoices.length)}</span> of{' '}
                <span className="font-semibold text-[#111827]">{filteredInvoices.length}</span> invoices
              </p>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 border border-[#6B7280]/30 rounded-lg text-sm font-medium hover:bg-[#F3F4F6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-[#111827]">
                  Previous
                </button>
                <button className="px-4 py-2 bg-[#0A2540] text-white rounded-lg text-sm font-medium hover:bg-[#0A2540]/90 transition-colors">
                  1
                </button>
                <button className="px-4 py-2 border border-[#6B7280]/30 rounded-lg text-sm font-medium hover:bg-[#F3F4F6] transition-colors text-[#111827]">
                  2
                </button>
                <button className="px-4 py-2 border border-[#6B7280]/30 rounded-lg text-sm font-medium hover:bg-[#F3F4F6] transition-colors text-[#111827]">
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
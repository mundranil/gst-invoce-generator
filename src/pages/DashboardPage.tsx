
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import {
//   FileText, Plus, TrendingUp, Edit, Trash2, Eye, Users,
//   DollarSign, Activity, ArrowUpRight, Check, Calendar,
//   CreditCard, Clock, Filter, Download, Search, Settings
// } from 'lucide-react';

// interface Invoice {
//   id: string;
//   invoice_number: string;
//   client_name: string;
//   total_amount: number;
//   gst_amount: number;
//   subtotal: number;
//   invoice_date: string;
//   payment_status: string;
//   gst_rate: number;
//   service_description: string;
//   created_at: string;
// }

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);

//   useEffect(() => {
//     checkUser();
//   }, []);

//   const checkUser = async () => {
//     try {
//       const { data: { session } } = await supabase.auth.getSession();
//       if (!session) {
//         navigate('/login');
//         return;
//       }
//       setUser(session.user);
//       await fetchInvoices(session.user.id);
//       setLoading(false);
//     } catch (err) {
//       console.error('Error:', err);
//       navigate('/login');
//     }
//   };

//   const fetchInvoices = async (userId: string) => {
//     try {
//       const { data, error } = await supabase
//         .from('invoices')
//         .select('*')
//         .eq('user_id', userId)
//         .order('created_at', { ascending: false });
//       if (error) throw error;
//       setInvoices(data || []);
//     } catch (err) {
//       console.error('Error fetching invoices:', err);
//     }
//   };

//   const handleDeleteInvoice = async (invoiceId: string) => {
//     if (!confirm('Delete this invoice?')) return;
//     try {
//       const { error } = await supabase.from('invoices').delete().eq('id', invoiceId);
//       if (error) throw error;
//       await fetchInvoices(user.id);
//     } catch (err) {
//       console.error('Error:', err);
//       alert('Failed to delete invoice');
//     }
//   };

//   const handleViewInvoice = (invoice: Invoice) => navigate(`/invoice-preview/${invoice.id}`);
//   const handleEditInvoice = (invoice: Invoice) => navigate(`/edit-invoice/${invoice.id}`);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600 text-sm font-medium">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   const userName = user?.email?.split('@')[0] || 'User';
//   const totalInvoices = invoices.length;
//   const paidInvoices = invoices.filter(inv => inv.payment_status === 'paid').length;
//   const unpaidInvoices = invoices.filter(inv => inv.payment_status === 'unpaid').length;
//   const totalRevenue = invoices.reduce((sum, inv) => sum + Number(inv.total_amount), 0);
//   const paidRevenue = invoices.filter(inv => inv.payment_status === 'paid').reduce((sum, inv) => sum + Number(inv.total_amount), 0);

//   const currentMonth = new Date().getMonth();
//   const currentYear = new Date().getFullYear();
//   const thisMonthInvoices = invoices.filter(inv => {
//     const invDate = new Date(inv.created_at);
//     return invDate.getMonth() === currentMonth && invDate.getFullYear() === currentYear;
//   });
//   const thisMonthRevenue = thisMonthInvoices.reduce((sum, inv) => sum + Number(inv.total_amount), 0);

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col">
//       {/* Welcome Header */}
//       <div className="bg-white border-b border-gray-200 px-6 py-6">
//         <div className="max-w-[1600px] mx-auto flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-[#1a2332] mb-1">
//               Welcome back, {userName}
//             </h1>
//             <p className="text-sm text-gray-600">
//               Here's what's happening with your invoices today.
//             </p>
//           </div>
//           <button
//             onClick={() => navigate('/invoice-generator')}
//             className="flex items-center gap-2 px-5 py-3 bg-[#1a2332] hover:bg-[#2a3342] text-white text-sm font-semibold rounded transition"
//           >
//             <Plus size={18} />
//             Create Invoice
//           </button>
//         </div>
//       </div>

//       <div className="flex-1 p-6 max-w-[1600px] mx-auto w-full">
//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
//           {/* Total Revenue */}
//           <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-[#1a2332] rounded-lg flex items-center justify-center">
//                 <DollarSign size={24} className="text-white" />
//               </div>
//               <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
//                 +12.5%
//               </span>
//             </div>
//             <h3 className="text-sm font-medium text-gray-600 mb-1">Total Revenue</h3>
//             <p className="text-2xl font-bold text-[#1a2332]">
//               ₹{(totalRevenue / 1000).toFixed(1)}k
//             </p>
//             <p className="text-xs text-gray-500 mt-2">
//               ₹{(paidRevenue / 1000).toFixed(1)}k collected
//             </p>
//           </div>

//           {/* Total Invoices */}
//           <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
//                 <FileText size={24} className="text-[#1a2332]" />
//               </div>
//               <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
//                 {totalInvoices} total
//               </span>
//             </div>
//             <h3 className="text-sm font-medium text-gray-600 mb-1">Invoices</h3>
//             <p className="text-2xl font-bold text-[#1a2332]">{paidInvoices}</p>
//             <p className="text-xs text-gray-500 mt-2">{unpaidInvoices} pending</p>
//           </div>

//           {/* Clients */}
//           <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
//                 <Users size={24} className="text-[#1a2332]" />
//               </div>
//               <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
//                 Active
//               </span>
//             </div>
//             <h3 className="text-sm font-medium text-gray-600 mb-1">Total Clients</h3>
//             <p className="text-2xl font-bold text-[#1a2332]">
//               {new Set(invoices.map(inv => inv.client_name)).size}
//             </p>
//             <p className="text-xs text-gray-500 mt-2">Unique clients</p>
//           </div>

//           {/* This Month */}
//           <div className="bg-[#1a2332] rounded-lg p-6 text-white hover:shadow-md transition">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
//                 <TrendingUp size={24} className="text-white" />
//               </div>
//               <ArrowUpRight size={20} className="text-white/80" />
//             </div>
//             <h3 className="text-sm font-medium text-white/80 mb-1">This Month</h3>
//             <p className="text-2xl font-bold">
//               ₹{(thisMonthRevenue / 1000).toFixed(1)}k
//             </p>
//             <p className="text-xs text-white/70 mt-2">
//               {thisMonthInvoices.length} invoices generated
//             </p>
//           </div>
//         </div>

//         {/* Recent Invoices Table */}
//         <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
//           {/* Table Header */}
//           <div className="px-6 py-4 border-b border-gray-200">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//               <div>
//                 <h2 className="text-base font-bold text-[#1a2332]">Recent Invoices</h2>
//                 <p className="text-xs text-gray-600 mt-0.5">
//                   Manage and track all your invoices
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium">
//                   <Filter size={14} />
//                   <span className="hidden sm:inline">Filter</span>
//                 </button>
//                 <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium">
//                   <Download size={14} />
//                   <span className="hidden sm:inline">Export</span>
//                 </button>
//               </div>
//             </div>

//             {/* Search Bar */}
//             <div className="mt-3 relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//               <input
//                 type="text"
//                 placeholder="Search invoices..."
//                 className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent"
//               />
//             </div>
//           </div>

//           {/* Table */}
//           <div className="w-full">
//             {invoices.length === 0 ? (
//               <div className="py-16 text-center">
//                 <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <FileText size={28} className="text-gray-400" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-[#1a2332] mb-2">No invoices yet</h3>
//                 <p className="text-sm text-gray-600 mb-6">
//                   Get started by creating your first invoice.
//                 </p>
//                 <button
//                   onClick={() => navigate('/invoice-generator')}
//                   className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a2332] text-white text-sm font-semibold rounded hover:bg-[#2a3342] transition"
//                 >
//                   <Plus size={18} />
//                   Create Invoice
//                 </button>
//               </div>
//             ) : (
//               <div className="min-w-full">
//                 {/* Desktop Table */}
//                 <div className="hidden lg:block">
//                   <table className="w-full">
//                     <thead className="bg-gray-50 border-b border-gray-200">
//                       <tr>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <FileText size={14} className="text-gray-400" />
//                             Invoice
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <Users size={14} className="text-gray-400" />
//                             Client
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <Calendar size={14} className="text-gray-400" />
//                             Date
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <DollarSign size={14} className="text-gray-400" />
//                             Amount
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <Activity size={14} className="text-gray-400" />
//                             Status
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-right">
//                           <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <Settings size={14} className="text-gray-400" />
//                             Actions
//                           </div>
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-gray-200">
//                       {invoices.slice(0, 10).map(inv => {
//                         const invoiceDate = new Date(inv.invoice_date || inv.created_at);
//                         const formattedDate = invoiceDate.toLocaleDateString('en-US', {
//                           month: 'short',
//                           day: 'numeric',
//                           year: 'numeric'
//                         });

//                         return (
//                           <tr 
//                             key={inv.id} 
//                             className="hover:bg-gray-50 transition"
//                           >
//                             <td className="px-4 py-3">
//                               <div className="flex items-center gap-2.5">
//                                 <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
//                                   <FileText size={14} className="text-[#1a2332]" />
//                                 </div>
//                                 <div className="min-w-0">
//                                   <p className="text-xs font-semibold text-[#1a2332] truncate">
//                                     {inv.invoice_number}
//                                   </p>
//                                   <p className="text-xs text-gray-500 truncate">
//                                     {inv.service_description?.substring(0, 20) || 'Service'}
//                                   </p>
//                                 </div>
//                               </div>
//                             </td>
//                             <td className="px-4 py-3">
//                               <div className="flex items-center gap-2">
//                                 <div className="w-7 h-7 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
//                                   <span className="text-white text-xs font-bold">
//                                     {inv.client_name.substring(0, 2).toUpperCase()}
//                                   </span>
//                                 </div>
//                                 <span className="text-xs font-medium text-gray-900 truncate">
//                                   {inv.client_name}
//                                 </span>
//                               </div>
//                             </td>
//                             <td className="px-4 py-3">
//                               <span className="text-xs text-gray-600 whitespace-nowrap">{formattedDate}</span>
//                             </td>
//                             <td className="px-4 py-3">
//                               <div>
//                                 <p className="text-xs font-bold text-[#1a2332] whitespace-nowrap">
//                                   ₹{Number(inv.total_amount).toLocaleString('en-IN')}
//                                 </p>
//                                 <p className="text-xs text-gray-500 whitespace-nowrap">
//                                   GST: ₹{Number(inv.gst_amount).toLocaleString('en-IN')}
//                                 </p>
//                               </div>
//                             </td>
//                             <td className="px-4 py-3">
//                               <span
//                                 className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
//                                   inv.payment_status === 'paid'
//                                     ? 'bg-green-100 text-green-700'
//                                     : 'bg-yellow-100 text-yellow-700'
//                                 }`}
//                               >
//                                 {inv.payment_status === 'paid' ? (
//                                   <Check size={10} />
//                                 ) : (
//                                   <Clock size={10} />
//                                 )}
//                                 {inv.payment_status.charAt(0).toUpperCase() + inv.payment_status.slice(1)}
//                               </span>
//                             </td>
//                             <td className="px-4 py-3">
//                               <div className="flex items-center justify-end gap-1.5">
//                                 <button
//                                   onClick={() => handleViewInvoice(inv)}
//                                   className="flex items-center gap-1 px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 hover:text-blue-700 rounded text-xs font-medium transition"
//                                   title="View"
//                                 >
//                                   <Eye size={12} />
//                                   <span>View</span>
//                                 </button>
//                                 <button
//                                   onClick={() => handleEditInvoice(inv)}
//                                   className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 rounded text-xs font-medium transition"
//                                   title="Edit"
//                                 >
//                                   <Edit size={12} />
//                                   <span>Edit</span>
//                                 </button>
//                                 <button
//                                   onClick={() => handleDeleteInvoice(inv.id)}
//                                   className="flex items-center gap-1 px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded text-xs font-medium transition"
//                                   title="Delete"
//                                 >
//                                   <Trash2 size={12} />
//                                   <span>Delete</span>
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                 </div>

//                 {/* Mobile/Tablet Cards */}
//                 <div className="lg:hidden divide-y divide-gray-200">
//                   {invoices.slice(0, 10).map(inv => {
//                     const invoiceDate = new Date(inv.invoice_date || inv.created_at);
//                     const formattedDate = invoiceDate.toLocaleDateString('en-US', {
//                       month: 'short',
//                       day: 'numeric',
//                       year: 'numeric'
//                     });

//                     return (
//                       <div
//                         key={inv.id}
//                         className="p-4 hover:bg-gray-50 transition"
//                       >
//                         <div className="flex items-start justify-between mb-2">
//                           <div className="flex items-center gap-2">
//                             <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                               <FileText size={18} className="text-[#1a2332]" />
//                             </div>
//                             <div>
//                               <p className="text-sm font-semibold text-[#1a2332]">
//                                 {inv.invoice_number}
//                               </p>
//                               <p className="text-xs text-gray-500">{formattedDate}</p>
//                             </div>
//                           </div>
//                           <span
//                             className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
//                               inv.payment_status === 'paid'
//                                 ? 'bg-green-100 text-green-700'
//                                 : 'bg-yellow-100 text-yellow-700'
//                             }`}
//                           >
//                             {inv.payment_status === 'paid' ? <Check size={10} /> : <Clock size={10} />}
//                             {inv.payment_status.charAt(0).toUpperCase() + inv.payment_status.slice(1)}
//                           </span>
//                         </div>

//                         <div className="flex items-center gap-2 mb-3">
//                           <div className="w-6 h-6 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center">
//                             <span className="text-white text-xs font-bold">
//                               {inv.client_name.substring(0, 2).toUpperCase()}
//                             </span>
//                           </div>
//                           <span className="text-sm font-medium text-gray-900">{inv.client_name}</span>
//                         </div>

//                         <div className="flex items-center justify-between">
//                           <div>
//                             <p className="text-sm font-bold text-[#1a2332]">
//                               ₹{Number(inv.total_amount).toLocaleString('en-IN')}
//                             </p>
//                             <p className="text-xs text-gray-500">
//                               +₹{Number(inv.gst_amount).toLocaleString('en-IN')} GST
//                             </p>
//                           </div>
//                           <div className="flex items-center gap-1">
//                             <button
//                               onClick={() => handleViewInvoice(inv)}
//                               className="p-2 bg-blue-50 hover:bg-blue-100 rounded transition"
//                             >
//                               <Eye size={16} className="text-blue-600" />
//                             </button>
//                             <button
//                               onClick={() => handleEditInvoice(inv)}
//                               className="p-2 bg-amber-50 hover:bg-amber-100 rounded transition"
//                             >
//                               <Edit size={16} className="text-amber-600" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteInvoice(inv.id)}
//                               className="p-2 bg-red-50 hover:bg-red-100 rounded transition"
//                             >
//                               <Trash2 size={16} className="text-red-600" />
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Table Footer with Pagination */}
//           {invoices.length > 0 && (
//             <div className="px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
//               <p className="text-xs text-gray-600">
//                 Showing <span className="font-semibold">{Math.min(10, invoices.length)}</span> of{' '}
//                 <span className="font-semibold">{invoices.length}</span> invoices
//               </p>
//               <div className="flex items-center gap-1.5">
//                 <button className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
//                   Previous
//                 </button>
//                 <button className="px-3 py-1.5 bg-[#1a2332] text-white rounded text-xs font-medium hover:bg-[#2a3342] transition">
//                   1
//                 </button>
//                 <button className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 transition">
//                   2
//                 </button>
//                 <button className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 transition">
//                   Next
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Compact Footer */}
      
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import {
  FileText, Plus, TrendingUp, Edit, Trash2, Eye, Users,
  DollarSign, Activity, ArrowUpRight, Check,
  Clock, Filter, Download, Search, Settings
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

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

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
    if (!confirm('Delete this invoice?')) return;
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
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  };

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

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 p-6 max-w-[1600px] mx-auto w-full">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* Total Revenue */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#1a2332] rounded-lg flex items-center justify-center">
                <DollarSign size={24} className="text-white" />
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                +12.5%
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Revenue</h3>
            <p className="text-2xl font-bold text-[#1a2332]">
              ₹{(totalRevenue / 1000).toFixed(1)}k
            </p>
            <p className="text-xs text-gray-500 mt-2">
              ₹{(paidRevenue / 1000).toFixed(1)}k collected
            </p>
          </div>

          {/* Total Invoices */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <FileText size={24} className="text-[#1a2332]" />
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                {totalInvoices} total
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Invoices</h3>
            <p className="text-2xl font-bold text-[#1a2332]">{paidInvoices}</p>
            <p className="text-xs text-gray-500 mt-2">{unpaidInvoices} pending</p>
          </div>

          {/* Clients */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Users size={24} className="text-[#1a2332]" />
              </div>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                Active
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Clients</h3>
            <p className="text-2xl font-bold text-[#1a2332]">
              {new Set(invoices.map(inv => inv.client_name)).size}
            </p>
            <p className="text-xs text-gray-500 mt-2">Unique clients</p>
          </div>

          {/* This Month */}
          <div className="bg-[#1a2332] rounded-lg p-6 text-white hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <TrendingUp size={24} className="text-white" />
              </div>
              <ArrowUpRight size={20} className="text-white/80" />
            </div>
            <h3 className="text-sm font-medium text-white/80 mb-1">This Month</h3>
            <p className="text-2xl font-bold">
              ₹{(thisMonthRevenue / 1000).toFixed(1)}k
            </p>
            <p className="text-xs text-white/70 mt-2">
              {thisMonthInvoices.length} invoices generated
            </p>
          </div>
        </div>

        {/* Recent Invoices Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#1a2332]">Recent Invoices</h2>
                <p className="text-xs text-gray-600 mt-0.5">
                  Manage and track all your invoices
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium">
                  <Filter size={14} />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium">
                  <Download size={14} />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <button
                  onClick={() => navigate('/invoice-generator')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded transition text-xs font-medium"
                >
                  <Plus size={14} />
                  <span className="hidden sm:inline">Create Invoice</span>
                  <span className="sm:hidden">Create</span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-3 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search invoices..."
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent"
              />
            </div>
          </div>

          {/* Table */}
          <div className="w-full">
            {invoices.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText size={28} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-[#1a2332] mb-2">No invoices yet</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Get started by creating your first invoice.
                </p>
                <button
                  onClick={() => navigate('/invoice-generator')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a2332] text-white text-sm font-semibold rounded hover:bg-[#2a3342] transition"
                >
                  <Plus size={18} />
                  Create Invoice
                </button>
              </div>
            ) : (
              <div className="min-w-full">
                {/* Desktop Table */}
                <div className="hidden lg:block">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <FileText size={14} className="text-gray-400" />
                            Invoice
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Users size={14} className="text-gray-400" />
                            Client
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Date
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <DollarSign size={14} className="text-gray-400" />
                            Amount
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Activity size={14} className="text-gray-400" />
                            Status
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-right">
                          <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Settings size={14} className="text-gray-400" />
                            Actions
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {invoices.slice(0, 10).map(inv => {
                        const invoiceDate = new Date(inv.invoice_date || inv.created_at);
                        const formattedDate = invoiceDate.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        });

                        return (
                          <tr 
                            key={inv.id} 
                            className="hover:bg-gray-50 transition"
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                                  <FileText size={14} className="text-[#1a2332]" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#1a2332] truncate">
                                    {inv.invoice_number}
                                  </p>
                                  <p className="text-xs text-gray-500 truncate">
                                    {inv.service_description?.substring(0, 20) || 'Service'}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-white text-xs font-bold">
                                    {inv.client_name.substring(0, 2).toUpperCase()}
                                  </span>
                                </div>
                                <span className="text-xs font-medium text-gray-900 truncate">
                                  {inv.client_name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-xs text-gray-600 whitespace-nowrap">{formattedDate}</span>
                            </td>
                            <td className="px-4 py-3">
                              <div>
                                <p className="text-xs font-bold text-[#1a2332] whitespace-nowrap">
                                  ₹{Number(inv.total_amount).toLocaleString('en-IN')}
                                </p>
                                <p className="text-xs text-gray-500 whitespace-nowrap">
                                  GST: ₹{Number(inv.gst_amount).toLocaleString('en-IN')}
                                </p>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                                  inv.payment_status === 'paid'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-yellow-100 text-yellow-700'
                                }`}
                              >
                                {inv.payment_status === 'paid' ? (
                                  <Check size={10} />
                                ) : (
                                  <Clock size={10} />
                                )}
                                {inv.payment_status.charAt(0).toUpperCase() + inv.payment_status.slice(1)}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleViewInvoice(inv)}
                                  className="flex items-center gap-1 px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 hover:text-blue-700 rounded text-xs font-medium transition"
                                  title="View"
                                >
                                  <Eye size={12} />
                                  <span>View</span>
                                </button>
                                <button
                                  onClick={() => handleEditInvoice(inv)}
                                  className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 rounded text-xs font-medium transition"
                                  title="Edit"
                                >
                                  <Edit size={12} />
                                  <span>Edit</span>
                                </button>
                                <button
                                  onClick={() => handleDeleteInvoice(inv.id)}
                                  className="flex items-center gap-1 px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded text-xs font-medium transition"
                                  title="Delete"
                                >
                                  <Trash2 size={12} />
                                  <span>Delete</span>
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
                <div className="lg:hidden divide-y divide-gray-200">
                  {invoices.slice(0, 10).map(inv => {
                    const invoiceDate = new Date(inv.invoice_date || inv.created_at);
                    const formattedDate = invoiceDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    });

                    return (
                      <div
                        key={inv.id}
                        className="p-4 hover:bg-gray-50 transition"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <FileText size={18} className="text-[#1a2332]" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#1a2332]">
                                {inv.invoice_number}
                              </p>
                              <p className="text-xs text-gray-500">{formattedDate}</p>
                            </div>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              inv.payment_status === 'paid'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {inv.payment_status === 'paid' ? <Check size={10} /> : <Clock size={10} />}
                            {inv.payment_status.charAt(0).toUpperCase() + inv.payment_status.slice(1)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {inv.client_name.substring(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{inv.client_name}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-bold text-[#1a2332]">
                              ₹{Number(inv.total_amount).toLocaleString('en-IN')}
                            </p>
                            <p className="text-xs text-gray-500">
                              +₹{Number(inv.gst_amount).toLocaleString('en-IN')} GST
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleViewInvoice(inv)}
                              className="p-2 bg-blue-50 hover:bg-blue-100 rounded transition"
                            >
                              <Eye size={16} className="text-blue-600" />
                            </button>
                            <button
                              onClick={() => handleEditInvoice(inv)}
                              className="p-2 bg-amber-50 hover:bg-amber-100 rounded transition"
                            >
                              <Edit size={16} className="text-amber-600" />
                            </button>
                            <button
                              onClick={() => handleDeleteInvoice(inv.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 rounded transition"
                            >
                              <Trash2 size={16} className="text-red-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Table Footer with Pagination */}
          {invoices.length > 0 && (
            <div className="px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-600">
                Showing <span className="font-semibold">{Math.min(10, invoices.length)}</span> of{' '}
                <span className="font-semibold">{invoices.length}</span> invoices
              </p>
              <div className="flex items-center gap-1.5">
                <button className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-1.5 bg-[#1a2332] text-white rounded text-xs font-medium hover:bg-[#2a3342] transition">
                  1
                </button>
                <button className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 transition">
                  2
                </button>
                <button className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 transition">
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
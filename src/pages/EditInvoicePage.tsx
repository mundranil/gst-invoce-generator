// import React, { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import { ArrowLeft, Save, Plus, Trash2, Calculator, FileText, Building, User, Eye } from 'lucide-react';

// interface InvoiceItem {
//   description: string;
//   quantity: number;
//   rate: number;
//   amount: number;
// }

// export default function EditInvoicePage() {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();

//   // Invoice Data
//   const [invoiceId, setInvoiceId] = useState<string | null>(null);
//   const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Date.now()}`);
//   const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
//   const [dueDate, setDueDate] = useState('');

//   // Business Details
//   const [businessName, setBusinessName] = useState('');
//   const [businessGST, setBusinessGST] = useState('');
//   const [businessAddress, setBusinessAddress] = useState('');
//   const [businessEmail, setBusinessEmail] = useState('');
//   const [businessPhone, setBusinessPhone] = useState('');

//   // Client Details
//   const [clientName, setClientName] = useState('');
//   const [clientEmail, setClientEmail] = useState('');
//   const [clientAddress, setClientAddress] = useState('');
//   const [clientGST, setClientGST] = useState('');

//   // Items
//   const [items, setItems] = useState<InvoiceItem[]>([
//     { description: '', quantity: 1, rate: 0, amount: 0 }
//   ]);

//   // GST & other
//   const [gstRate, setGstRate] = useState(18);
//   const [notes, setNotes] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [loadingInvoice, setLoadingInvoice] = useState(true);

//   // Calculations
//   const subtotal = items.reduce((sum, item) => sum + Number(item.amount || 0), 0);
//   const gstAmount = (subtotal * gstRate) / 100;
//   const total = subtotal + gstAmount;

//   // Helper functions
//   const recalcItemAmount = (it: InvoiceItem) => {
//     const q = Number(it.quantity) || 0;
//     const r = Number(it.rate) || 0;
//     return Number((q * r).toFixed(2));
//   };

//   const addItem = () => {
//     setItems([...items, { description: '', quantity: 1, rate: 0, amount: 0 }]);
//   };

//   const removeItem = (index: number) => {
//     if (items.length > 1) {
//       setItems(items.filter((_, i) => i !== index));
//     }
//   };

//   const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
//     const newItems = [...items];
//     const item = { ...newItems[index] };

//     if (field === 'description') {
//       item.description = String(value);
//     } else if (field === 'quantity') {
//       item.quantity = Number(value) || 0;
//       item.amount = recalcItemAmount(item);
//     } else if (field === 'rate') {
//       item.rate = Number(value) || 0;
//       item.amount = recalcItemAmount(item);
//     } else if (field === 'amount') {
//       item.amount = Number(value) || 0;
//     }

//     newItems[index] = item;
//     setItems(newItems);
//   };

//   // Fetch invoice by id and populate form
//   useEffect(() => {
//     const loadInvoice = async () => {
//       if (!id) {
//         setLoadingInvoice(false);
//         return;
//       }
      
//       setLoadingInvoice(true);
//       try {
//         const { data: { user } } = await supabase.auth.getUser();
        
//         if (!user) {
//           navigate('/login');
//           return;
//         }

//         const { data, error } = await supabase
//           .from('invoices')
//           .select('*')
//           .eq('id', id)
//           .eq('user_id', user.id)
//           .single();

//         if (error) throw error;
        
//         if (!data) {
//           alert('Invoice not found');
//           navigate('/dashboard');
//           return;
//         }

//         // Set core fields
//         setInvoiceId(data.id);
//         setInvoiceNumber(data.invoice_number || `INV-${Date.now()}`);
//         setInvoiceDate(data.invoice_date ? (new Date(data.invoice_date).toISOString().split('T')[0]) : new Date().toISOString().split('T')[0]);
//         setDueDate(data.due_date ? (new Date(data.due_date).toISOString().split('T')[0]) : '');

//         // Business details
//         setBusinessName(data.business_name || '');
//         setBusinessGST(data.business_gst || '');
//         setBusinessAddress(data.business_address || '');
//         setBusinessEmail(data.business_email || '');
//         setBusinessPhone(data.business_phone || '');

//         // Client details
//         setClientName(data.client_name || '');
//         setClientEmail(data.client_email || '');
//         setClientAddress(data.client_address || '');
//         setClientGST(data.client_gst || '');

//         setGstRate(Number(data.gst_rate ?? 18));
//         setNotes(data.notes || '');

//         // Items: prefer JSONB column 'items' (array); fallback to service_description string
//         if (Array.isArray(data.items) && data.items.length > 0) {
//           const normalized: InvoiceItem[] = data.items.map((it: any) => {
//             const q = Number(it.quantity) || 1;
//             const r = Number(it.rate) || 0;
//             const a = Number(it.amount ?? (q * r)) || (q * r);
//             return {
//               description: it.description || '',
//               quantity: q,
//               rate: r,
//               amount: Number(a.toFixed(2))
//             };
//           });
//           setItems(normalized);
//         } else if (data.service_description) {
//           // Fallback: parse service_description as a single item
//           const qty = 1;
//           const rate = Number(data.subtotal) || 0;
//           const fallbackItem = {
//             description: String(data.service_description),
//             quantity: qty,
//             rate: rate,
//             amount: Number((qty * rate).toFixed(2))
//           };
//           setItems([fallbackItem]);
//         }
        
//       } catch (err) {
//         console.error('Error loading invoice:', err);
//         alert('Failed to load invoice. Please try again.');
//         navigate('/dashboard');
//       } finally {
//         setLoadingInvoice(false);
//       }
//     };

//     loadInvoice();
//   }, [id, navigate]);

//   const saveInvoice = async () => {
//     setLoading(true);
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
      
//       if (!user) {
//         alert('Please log in to save invoices');
//         navigate('/login');
//         return;
//       }

//       if (!clientName.trim()) {
//         alert('Please enter client name');
//         setLoading(false);
//         return;
//       }

//       if (!invoiceId) {
//         alert('Invoice ID not found');
//         setLoading(false);
//         return;
//       }

//       const invoiceData = {
//         invoice_number: invoiceNumber,
//         invoice_date: new Date(invoiceDate).toISOString(),
//         due_date: dueDate ? new Date(dueDate).toISOString() : null,
//         business_name: businessName,
//         business_gst: businessGST,
//         business_address: businessAddress,
//         business_email: businessEmail,
//         business_phone: businessPhone,
//         client_name: clientName,
//         client_email: clientEmail,
//         client_address: clientAddress,
//         client_gst: clientGST,
//         items: items,
//         gst_rate: gstRate,
//         subtotal: subtotal,
//         gst_amount: gstAmount,
//         total_amount: total,
//         notes: notes,
//         updated_at: new Date().toISOString()
//       };

//       const { error } = await supabase
//         .from('invoices')
//         .update(invoiceData)
//         .eq('id', invoiceId)
//         .eq('user_id', user.id);

//       if (error) throw error;

//       alert('Invoice updated successfully!');
//       navigate('/dashboard');
      
//     } catch (err) {
//       console.error('Error updating invoice:', err);
//       alert('Failed to update invoice. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loadingInvoice) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-[#0067b8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-lg font-medium text-gray-700">Loading invoice...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
//       {/* Back Button */}
//       <div className="p-6">
//         <button
//           onClick={() => navigate('/dashboard')}
//           className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0067b8] hover:bg-white/70 rounded-lg transition-all duration-300"
//         >
//           <ArrowLeft size={16} />
//           Back to Dashboard
//         </button>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 pb-12 space-y-6">
//         {/* Header, Additional Details & Summary Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 mb-6">
//           {/* Header Left with Additional Details */}
//           <div className="space-y-4">
//             {/* Header */}
//             <div>
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-[#0067b8] to-[#004f8a] bg-clip-text text-transparent mb-2">
//                 Edit Invoice ✏️
//               </h1>
//               <p className="text-gray-600 font-medium">Update your invoice details and save changes.</p>
//             </div>

//             {/* Additional Details */}
//             <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
//               <h2 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
//                 <div className="w-8 h-8 bg-gradient-to-br from-[#0067b8] to-[#004f8a] rounded-lg flex items-center justify-center">
//                   <Calculator size={14} className="text-white" />
//                 </div>
//                 Additional Details
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1">GST Rate (%)</label>
//                   <select
//                     value={gstRate}
//                     onChange={(e) => setGstRate(parseFloat(e.target.value))}
//                     className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                   >
//                     <option value={5}>5%</option>
//                     <option value={12}>12%</option>
//                     <option value={18}>18%</option>
//                     <option value={28}>28%</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1">Notes (Optional)</label>
//                   <textarea
//                     value={notes}
//                     onChange={(e) => setNotes(e.target.value)}
//                     placeholder="Payment terms, thank you note, etc."
//                     rows={3}
//                     className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Invoice Summary - Height Matches Left Column */}
//           <div className="bg-gradient-to-br from-[#0067b8] to-[#004f8a] rounded-lg p-4 text-white shadow-md relative overflow-hidden flex flex-col h-full">
//             <div className="absolute top-2 right-2 flex gap-1">
//               <div className="w-1 h-1 bg-white/30 rounded-full"></div>
//               <div className="w-1 h-1 bg-white/50 rounded-full"></div>
//               <div className="w-1 h-1 bg-white rounded-full"></div>
//             </div>
            
//             <div className="relative z-10 flex-1 flex flex-col">
//               <div className="flex items-center gap-2 mb-4">
//                 <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
//                   <Calculator size={12} className="text-white" />
//                 </div>
//                 <h2 className="text-sm font-bold text-white">Invoice Summary</h2>
//               </div>
              
//               {/* Summary Section - Takes remaining space */}
//               <div className="flex-1 flex flex-col justify-center">
//                 <div className="space-y-2">
//                   <div className="flex justify-between text-sm">
//                     <span className="text-white/80">Subtotal:</span>
//                     <span className="font-bold text-white">₹{subtotal.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between text-sm">
//                     <span className="text-white/80">GST ({gstRate}%):</span>
//                     <span className="font-bold text-white">₹{gstAmount.toFixed(2)}</span>
//                   </div>
//                   <div className="bg-white/10 rounded-lg p-3 mt-3">
//                     <div className="flex justify-between text-lg font-bold">
//                       <span className="text-white">Total:</span>
//                       <span className="text-white">₹{total.toFixed(2)}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="space-y-2 mt-4">
//                 <button
//                   onClick={saveInvoice}
//                   disabled={loading || !clientName}
//                   className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-bold text-[#0067b8] bg-white/90 rounded-lg hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
//                 >
//                   <Save size={12} />
//                   {loading ? 'Updating...' : 'Update Invoice'}
//                 </button>

//                 <button
//                   onClick={() => navigate(`/invoice-preview/${invoiceId}`)}
//                   disabled={!invoiceId}
//                   className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-white/20 rounded-lg hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <Eye size={12} />
//                   Preview
//                 </button>
//               </div>
//             </div>
            
//             {/* Decorative Elements */}
//             <div className="absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-white/10 to-white/5 rounded-full blur-xl"></div>
//           </div>
//         </div>

//         {/* Invoice Info & Business Details Row */}
//         <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 mb-6">
//           {/* Invoice Info */}
//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 h-full">
//             <div className="flex items-center gap-2 mb-3">
//               <div className="w-8 h-8 bg-gradient-to-br from-[#0067b8] to-[#004f8a] rounded-lg flex items-center justify-center">
//                 <FileText size={14} className="text-white" />
//               </div>
//               <h2 className="text-sm font-bold text-gray-900">Invoice Information</h2>
//             </div>
//             <div className="space-y-3">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Invoice Number</label>
//                 <input
//                   type="text"
//                   value={invoiceNumber}
//                   onChange={(e) => setInvoiceNumber(e.target.value)}
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Invoice Date</label>
//                 <input
//                   type="date"
//                   value={invoiceDate}
//                   onChange={(e) => setInvoiceDate(e.target.value)}
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Due Date</label>
//                 <input
//                   type="date"
//                   value={dueDate}
//                   onChange={(e) => setDueDate(e.target.value)}
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Business Details */}
//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 h-full">
//             <div className="flex items-center gap-2 mb-3">
//               <div className="w-8 h-8 bg-gradient-to-br from-[#0067b8] to-[#004f8a] rounded-lg flex items-center justify-center">
//                 <Building size={14} className="text-white" />
//               </div>
//               <h2 className="text-sm font-bold text-gray-900">Your Business Details</h2>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Business Name</label>
//                 <input
//                   type="text"
//                   value={businessName}
//                   onChange={(e) => setBusinessName(e.target.value)}
//                   placeholder="Your Company Name"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">GST Number</label>
//                 <input
//                   type="text"
//                   value={businessGST}
//                   onChange={(e) => setBusinessGST(e.target.value)}
//                   placeholder="29XXXXX0000X1Z5"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Email</label>
//                 <input
//                   type="email"
//                   value={businessEmail}
//                   onChange={(e) => setBusinessEmail(e.target.value)}
//                   placeholder="your@business.com"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Phone</label>
//                 <input
//                   type="tel"
//                   value={businessPhone}
//                   onChange={(e) => setBusinessPhone(e.target.value)}
//                   placeholder="+91 XXXXX XXXXX"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div className="md:col-span-2">
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Address</label>
//                 <textarea
//                   value={businessAddress}
//                   onChange={(e) => setBusinessAddress(e.target.value)}
//                   placeholder="Your business address"
//                   rows={2}
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Client Details & Items Row */}
//         <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
//           {/* Client Details */}
//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 h-full">
//             <div className="flex items-center gap-2 mb-3">
//               <div className="w-8 h-8 bg-gradient-to-br from-[#0067b8] to-[#004f8a] rounded-lg flex items-center justify-center">
//                 <User size={14} className="text-white" />
//               </div>
//               <h2 className="text-sm font-bold text-gray-900">Client Details</h2>
//             </div>
//             <div className="space-y-3">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Client Name *</label>
//                 <input
//                   type="text"
//                   value={clientName}
//                   onChange={(e) => setClientName(e.target.value)}
//                   placeholder="Client Name"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Client Email</label>
//                 <input
//                   type="email"
//                   value={clientEmail}
//                   onChange={(e) => setClientEmail(e.target.value)}
//                   placeholder="client@example.com"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Client GST</label>
//                 <input
//                   type="text"
//                   value={clientGST}
//                   onChange={(e) => setClientGST(e.target.value)}
//                   placeholder="22AAAAA0000A1Z5"
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Client Address</label>
//                 <textarea
//                   value={clientAddress}
//                   onChange={(e) => setClientAddress(e.target.value)}
//                   placeholder="Client address"
//                   rows={2}
//                   className="w-full px-3 py-2 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Items */}
//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 h-full">
//             <div className="flex items-center justify-between mb-3">
//               <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
//                 <div className="w-8 h-8 bg-gradient-to-br from-[#0067b8] to-[#004f8a] rounded-lg flex items-center justify-center">
//                   <FileText size={14} className="text-white" />
//                 </div>
//                 Items / Services
//               </h2>
//               <button
//                 onClick={addItem}
//                 className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#0067b8] to-[#004f8a] rounded-lg hover:shadow-md transition-all duration-300"
//               >
//                 <Plus size={12} />
//                 Add Item
//               </button>
//             </div>

//             <div className="space-y-3">
//               {items.map((item, index) => (
//                 <div key={index} className="grid grid-cols-12 gap-2 items-end p-3 bg-white/50 backdrop-blur-sm rounded-lg border border-white/30">
//                   <div className="col-span-12 md:col-span-5">
//                     <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
//                     <input
//                       type="text"
//                       value={item.description}
//                       onChange={(e) => updateItem(index, 'description', e.target.value)}
//                       placeholder="Service/Product description"
//                       className="w-full px-2 py-1.5 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                     />
//                   </div>
//                   <div className="col-span-4 md:col-span-2">
//                     <label className="block text-xs font-semibold text-gray-700 mb-1">Qty</label>
//                     <input
//                       type="number"
//                       value={item.quantity}
//                       onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
//                       min="1"
//                       className="w-full px-2 py-1.5 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                     />
//                   </div>
//                   <div className="col-span-4 md:col-span-2">
//                     <label className="block text-xs font-semibold text-gray-700 mb-1">Rate (₹)</label>
//                     <input
//                       type="number"
//                       value={item.rate}
//                       onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
//                       min="0"
//                       step="0.01"
//                       className="w-full px-2 py-1.5 text-xs bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                     />
//                   </div>
//                   <div className="col-span-3 md:col-span-2">
//                     <label className="block text-xs font-semibold text-gray-700 mb-1">Amount</label>
//                     <input
//                       type="text"
//                       value={`₹${item.amount.toFixed(2)}`}
//                       disabled
//                       className="w-full px-2 py-1.5 text-xs bg-gray-100/80 border border-gray-200/50 rounded-lg font-semibold"
//                     />
//                   </div>
//                   <div className="col-span-1 md:col-span-1">
//                     <button
//                       onClick={() => removeItem(index)}
//                       className="w-full p-1.5 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all"
//                       disabled={items.length === 1}
//                     >
//                       <Trash2 size={12} />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { Save, Plus, Trash2, User, Building, Search, Package, Calendar, FileText, ChevronDown, ChevronUp, Eye } from 'lucide-react';

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  tax_rate?: number;
}

interface Organization {
  id: string;
  business_name: string;
  business_email: string;
  business_phone: string;
  business_address: string;
  business_gst: string;
  is_default: boolean;
}

interface Client {
  id?: string;
  client_name: string;
  client_email: string;
  client_address: string;
  client_gst: string;
}

interface Item {
  id: string;
  item_name: string;
  item_description: string;
  unit_price: number;
  unit_type: string;
  tax_rate: number;
  is_active: boolean;
}

export default function EditInvoicePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Collapse states
  const [orgExpanded, setOrgExpanded] = useState(false);
  const [clientExpanded, setClientExpanded] = useState(false);
  const [itemsExpanded, setItemsExpanded] = useState(true);

  // Invoice Data
  const [invoiceId, setInvoiceId] = useState<string | null>(null);
  const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Date.now()}`);
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');

  // Organizations
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const orgInputRef = useRef<HTMLInputElement>(null);
  const orgDropdownRef = useRef<HTMLDivElement>(null);
  const [orgSearchQuery, setOrgSearchQuery] = useState('');
  const [filteredOrganizations, setFilteredOrganizations] = useState<Organization[]>([]);

  // Clients
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const clientInputRef = useRef<HTMLInputElement>(null);
  const clientDropdownRef = useRef<HTMLDivElement>(null);
  const [clientSearchQuery, setClientSearchQuery] = useState('');
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);

  // Items/Products
  const [availableItems, setAvailableItems] = useState<Item[]>([]);
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }
  ]);

  // Item dropdown refs for each row
  const [itemDropdowns, setItemDropdowns] = useState<{[key: number]: boolean}>({});
  const [itemSearchQueries, setItemSearchQueries] = useState<{[key: number]: string}>({});

  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingInvoice, setLoadingInvoice] = useState(true);

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const gstAmount = items.reduce((sum, item) => {
    const itemTax = (item.amount * (item.tax_rate || 0)) / 100;
    return sum + itemTax;
  }, 0);
  const total = subtotal + gstAmount;

  useEffect(() => {
    fetchOrganizations();
    fetchClients();
    fetchAvailableItems();
    loadInvoice();
  }, [id]);

  useEffect(() => {
    if (orgSearchQuery.trim() === '') {
      setFilteredOrganizations(organizations);
    } else {
      const filtered = organizations.filter(org =>
        org.business_name.toLowerCase().includes(orgSearchQuery.toLowerCase())
      );
      setFilteredOrganizations(filtered);
    }
  }, [orgSearchQuery, organizations]);

  useEffect(() => {
    if (clientSearchQuery.trim() === '') {
      setFilteredClients(clients);
    } else {
      const filtered = clients.filter(client =>
        client.client_name.toLowerCase().includes(clientSearchQuery.toLowerCase())
      );
      setFilteredClients(filtered);
    }
  }, [clientSearchQuery, clients]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        orgDropdownRef.current &&
        !orgDropdownRef.current.contains(event.target as Node) &&
        orgInputRef.current &&
        !orgInputRef.current.contains(event.target as Node)
      ) {
        setShowOrgDropdown(false);
      }
      if (
        clientDropdownRef.current &&
        !clientDropdownRef.current.contains(event.target as Node) &&
        clientInputRef.current &&
        !clientInputRef.current.contains(event.target as Node)
      ) {
        setShowClientDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchOrganizations = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('organizations')
        .select('*')
        .eq('user_id', user.id)
        .order('is_default', { ascending: false })
        .order('business_name', { ascending: true });

      if (error) throw error;
      setOrganizations(data || []);
    } catch (err) {
      console.error('Error fetching organizations:', err);
    }
  };

  const fetchClients = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('user_id', user.id)
        .order('client_name', { ascending: true});

      if (error) throw error;
      setClients(data || []);
    } catch (err) {
      console.error('Error fetching clients:', err);
    }
  };

  const fetchAvailableItems = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('item_name', { ascending: true });

      if (error) throw error;
      setAvailableItems(data || []);
    } catch (err) {
      console.error('Error fetching items:', err);
    }
  };

  const loadInvoice = async () => {
    if (!id) {
      setLoadingInvoice(false);
      return;
    }
    
    setLoadingInvoice(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }

      const { data, error } = await supabase
        .from('invoices')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      
      if (!data) {
        alert('Invoice not found');
        navigate('/dashboard');
        return;
      }

      // Set invoice basic info
      setInvoiceId(data.id);
      setInvoiceNumber(data.invoice_number || `INV-${Date.now()}`);
      setInvoiceDate(data.invoice_date ? (new Date(data.invoice_date).toISOString().split('T')[0]) : new Date().toISOString().split('T')[0]);
      setDueDate(data.due_date ? (new Date(data.due_date).toISOString().split('T')[0]) : '');
      setNotes(data.notes || '');

      // Set organization from saved data
      const orgData: Organization = {
        id: 'saved',
        business_name: data.business_name || '',
        business_email: data.business_email || '',
        business_phone: data.business_phone || '',
        business_address: data.business_address || '',
        business_gst: data.business_gst || '',
        is_default: false
      };
      setSelectedOrganization(orgData);
      setOrgSearchQuery(orgData.business_name);

      // Set client from saved data
      const clientData: Client = {
        client_name: data.client_name || '',
        client_email: data.client_email || '',
        client_address: data.client_address || '',
        client_gst: data.client_gst || ''
      };
      setSelectedClient(clientData);
      setClientSearchQuery(clientData.client_name);

      // Set items with tax_rate
      if (Array.isArray(data.items) && data.items.length > 0) {
        const normalized: InvoiceItem[] = data.items.map((it: any) => {
          const q = Number(it.quantity) || 1;
          const r = Number(it.rate) || 0;
          const a = Number(it.amount ?? (q * r)) || (q * r);
          return {
            description: it.description || '',
            quantity: q,
            rate: r,
            amount: Number(a.toFixed(2)),
            tax_rate: Number(it.tax_rate ?? 18)
          };
        });
        setItems(normalized);
      } else if (data.service_description) {
        const qty = 1;
        const rate = Number(data.subtotal) || 0;
        const fallbackItem = {
          description: String(data.service_description),
          quantity: qty,
          rate: rate,
          amount: Number((qty * rate).toFixed(2)),
          tax_rate: Number(data.gst_rate ?? 18)
        };
        setItems([fallbackItem]);
      }
      
    } catch (err) {
      console.error('Error loading invoice:', err);
      alert('Failed to load invoice. Please try again.');
      navigate('/dashboard');
    } finally {
      setLoadingInvoice(false);
    }
  };

  const selectOrganization = (org: Organization) => {
    setSelectedOrganization(org);
    setOrgSearchQuery(org.business_name);
    setShowOrgDropdown(false);
  };

  const selectClient = (client: Client) => {
    setSelectedClient(client);
    setClientSearchQuery(client.client_name);
    setShowClientDropdown(false);
  };

  const selectItemForRow = (index: number, item: Item) => {
    const newItems = [...items];
    newItems[index] = {
      description: `${item.item_name}${item.item_description ? ' - ' + item.item_description : ''}`,
      quantity: 1,
      rate: item.unit_price,
      amount: item.unit_price,
      tax_rate: item.tax_rate
    };
    setItems(newItems);
    setItemDropdowns({...itemDropdowns, [index]: false});
    setItemSearchQueries({...itemSearchQueries, [index]: item.item_name});
  };

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    if (field === 'quantity' || field === 'rate') {
      newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    }
    
    setItems(newItems);
  };

  const getFilteredItemsForRow = (index: number) => {
    const query = itemSearchQueries[index] || '';
    if (!query) return availableItems;
    return availableItems.filter(item =>
      item.item_name.toLowerCase().includes(query.toLowerCase()) ||
      item.item_description?.toLowerCase().includes(query.toLowerCase())
    );
  };

  const saveInvoice = async () => {
    if (!selectedOrganization) {
      alert('Please select an organization');
      return;
    }

    if (!selectedClient) {
      alert('Please select a client');
      return;
    }

    if (!invoiceId) {
      alert('Invoice ID not found');
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        alert('Please log in to save invoices');
        navigate('/login');
        return;
      }

      // For database compatibility: use the most common/highest GST rate from all items
      const gstRates = items.map(item => item.tax_rate || 0);
      const mostCommonGstRate = gstRates.length > 0 
        ? gstRates.reduce((a, b, i, arr) =>
            arr.filter(v => v === a).length >= arr.filter(v => v === b).length ? a : b
          )
        : 0;
      
      const finalGstRate = mostCommonGstRate;

      const invoiceData = {
        invoice_number: invoiceNumber,
        invoice_date: invoiceDate,
        due_date: dueDate || null,
        
        business_name: selectedOrganization.business_name,
        business_gst: selectedOrganization.business_gst,
        business_address: selectedOrganization.business_address,
        business_email: selectedOrganization.business_email,
        business_phone: selectedOrganization.business_phone,
        
        client_name: selectedClient.client_name,
        client_email: selectedClient.client_email,
        client_address: selectedClient.client_address,
        client_gst: selectedClient.client_gst,
        
        items: items,
        service_description: items.map(i => i.description).join(', '),
        
        subtotal: parseFloat(subtotal.toFixed(2)),
        gst_rate: finalGstRate,
        gst_amount: parseFloat(gstAmount.toFixed(2)),
        total_amount: parseFloat(total.toFixed(2)),
        
        notes: notes,
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('invoices')
        .update(invoiceData)
        .eq('id', invoiceId)
        .eq('user_id', user.id);

      if (error) throw error;

      alert('Invoice updated successfully!');
      navigate('/dashboard');
    } catch (err) {
      console.error('Error updating invoice:', err);
      alert('Failed to update invoice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loadingInvoice) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Loading invoice...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1400px] mx-auto p-4">
        <div className="space-y-3">
          {/* Compact Invoice Details - Always visible */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Invoice #</label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                />
              </div>
            </div>
          </div>

          {/* Organization & Client in one row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Collapsible Organization Section */}
            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => setOrgExpanded(!orgExpanded)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-2">
                  <Building size={16} className="text-gray-600" />
                  <span className="text-sm font-bold text-[#1a2332]">
                    {selectedOrganization ? selectedOrganization.business_name : 'Select Organization *'}
                  </span>
                  {selectedOrganization && !orgExpanded && (
                    <span className="text-xs text-gray-500">({selectedOrganization.business_gst})</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {orgExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </button>

              {orgExpanded && (
                <div className="p-3 pt-0 border-t border-gray-100">
                  <div className="relative mb-2">
                    <input
                      ref={orgInputRef}
                      type="text"
                      value={orgSearchQuery}
                      onChange={(e) => setOrgSearchQuery(e.target.value)}
                      onFocus={() => setShowOrgDropdown(true)}
                      placeholder="Search..."
                      className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                    />
                    <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>

                  {showOrgDropdown && filteredOrganizations.length > 0 && (
                    <div
                      ref={orgDropdownRef}
                      className="absolute z-50 w-[calc(50%-1rem)] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                    >
                      {filteredOrganizations.map((org) => (
                        <div
                          key={org.id}
                          onClick={() => {
                            selectOrganization(org);
                            setOrgExpanded(false);
                          }}
                          className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        >
                          <div className="text-sm font-semibold text-[#1a2332] flex items-center justify-between">
                            {org.business_name}
                            {org.is_default && (
                              <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">Default</span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">{org.business_email}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedOrganization && (
                    <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs space-y-1">
                      <p className="text-gray-600">📧 {selectedOrganization.business_email}</p>
                      <p className="text-gray-600">📞 {selectedOrganization.business_phone}</p>
                      <p className="text-gray-600 font-mono">GST: {selectedOrganization.business_gst}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Collapsible Client Section */}
            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => setClientExpanded(!clientExpanded)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-2">
                  <User size={16} className="text-gray-600" />
                  <span className="text-sm font-bold text-[#1a2332]">
                    {selectedClient ? selectedClient.client_name : 'Select Client *'}
                  </span>
                  {selectedClient && !clientExpanded && (
                    <span className="text-xs text-gray-500">({selectedClient.client_email})</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {clientExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </button>

              {clientExpanded && (
                <div className="p-3 pt-0 border-t border-gray-100">
                  <div className="relative mb-2">
                    <input
                      ref={clientInputRef}
                      type="text"
                      value={clientSearchQuery}
                      onChange={(e) => setClientSearchQuery(e.target.value)}
                      onFocus={() => setShowClientDropdown(true)}
                      placeholder="Search..."
                      className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                    />
                    <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>

                  {showClientDropdown && filteredClients.length > 0 && (
                    <div
                      ref={clientDropdownRef}
                      className="absolute z-50 w-[calc(50%-1rem)] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                    >
                      {filteredClients.map((client) => (
                        <div
                          key={client.id}
                          onClick={() => {
                            selectClient(client);
                            setClientExpanded(false);
                          }}
                          className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        >
                          <div className="text-sm font-semibold text-[#1a2332]">{client.client_name}</div>
                          <p className="text-xs text-gray-500 mt-0.5">{client.client_email}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedClient && (
                    <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs space-y-1">
                      <p className="text-gray-600">📧 {selectedClient.client_email}</p>
                      <p className="text-gray-600">📍 {selectedClient.client_address}</p>
                      <p className="text-gray-600 font-mono">GST: {selectedClient.client_gst}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Collapsible Items Section */}
          <div className="bg-white border border-gray-200 rounded-lg">
            <button
              onClick={() => setItemsExpanded(!itemsExpanded)}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-2">
                <Package size={16} className="text-gray-600" />
                <span className="text-sm font-bold text-[#1a2332]">
                  Items / Services ({items.length})
                </span>
                {!itemsExpanded && (
                  <span className="text-xs text-gray-500">Subtotal: ₹{subtotal.toLocaleString('en-IN')}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem();
                  }}
                  className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded cursor-pointer"
                >
                  <Plus size={12} />
                  Add
                </span>
                {itemsExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </button>

            {itemsExpanded && (
              <div className="p-3 pt-0 border-t border-gray-100 space-y-2">
                {items.map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
                    {/* Description with dropdown */}
                    <div className="relative mb-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => {
                          updateItem(index, 'description', e.target.value);
                          setItemSearchQueries({...itemSearchQueries, [index]: e.target.value});
                        }}
                        onFocus={() => setItemDropdowns({...itemDropdowns, [index]: true})}
                        placeholder="Item description..."
                        className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                      />
                      <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
                      
                      {itemDropdowns[index] && getFilteredItemsForRow(index).length > 0 && (
                        <div className="absolute z-40 w-full mt-1 bg-white border border-gray-200 rounded shadow-lg max-h-40 overflow-y-auto">
                          {getFilteredItemsForRow(index).map((availableItem) => (
                            <div
                              key={availableItem.id}
                              onClick={() => selectItemForRow(index, availableItem)}
                              className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                            >
                              <div className="text-sm font-semibold text-[#1a2332]">{availableItem.item_name}</div>
                              <div className="text-xs text-gray-500">{availableItem.item_description}</div>
                              <div className="text-xs text-gray-600 mt-0.5">
                                ₹{availableItem.unit_price} • {availableItem.tax_rate}% GST
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Labels for fields */}
                    <div className="grid grid-cols-12 gap-2 mb-1">
                      <div className="col-span-2">
                        <label className="text-xs font-semibold text-gray-600">Qty</label>
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-semibold text-gray-600">Rate (₹)</label>
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-semibold text-gray-600">GST %</label>
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-semibold text-gray-600">Amount</label>
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-semibold text-blue-700">GST Amt</label>
                      </div>
                      <div className="col-span-1">
                        <label className="text-xs font-semibold text-gray-600">Total</label>
                      </div>
                      <div className="col-span-1"></div>
                    </div>

                    {/* Quantity, Rate, GST, Amount, GST Amount, Total in compact row */}
                    <div className="grid grid-cols-12 gap-2">
                      <div className="col-span-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                          placeholder="Qty"
                          min="1"
                          className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          value={item.rate}
                          onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                          placeholder="Rate"
                          min="0"
                          step="0.01"
                          className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                        />
                      </div>
                      <div className="col-span-2">
                        <select
                          value={item.tax_rate || 18}
                          onChange={(e) => updateItem(index, 'tax_rate', parseFloat(e.target.value))}
                          className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
                        >
                          <option value={0}>0%</option>
                          <option value={5}>5%</option>
                          <option value={12}>12%</option>
                          <option value={18}>18%</option>
                          <option value={28}>28%</option>
                        </select>
                      </div>
                      <div className="col-span-2">
                        <input
                          type="text"
                          value={`₹${item.amount.toFixed(2)}`}
                          disabled
                          className="w-full px-2 py-1.5 text-sm bg-gray-100 border border-gray-300 rounded font-semibold text-gray-700"
                          title="Base Amount (Qty × Rate)"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="text"
                          value={`₹${((item.amount * (item.tax_rate || 0)) / 100).toFixed(2)}`}
                          disabled
                          className="w-full px-2 py-1.5 text-sm bg-blue-50 border border-blue-200 rounded font-semibold text-blue-700"
                          title="GST Amount"
                        />
                      </div>
                      <div className="col-span-1">
                        <input
                          type="text"
                          value={`₹${(item.amount + (item.amount * (item.tax_rate || 0)) / 100).toFixed(2)}`}
                          disabled
                          className="w-full px-2 py-1.5 text-sm bg-green-50 border border-green-200 rounded font-bold text-green-700"
                          title="Line Total (Amount + GST)"
                        />
                      </div>
                      <div className="col-span-1">
                        <button
                          onClick={() => removeItem(index)}
                          className="w-full p-1.5 text-red-600 hover:bg-red-50 rounded"
                          disabled={items.length === 1}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Compact Summary and Actions Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {/* Notes - 1/3 width */}
            <div className="bg-white border border-gray-200 rounded-lg p-3">
              <label className="block text-xs font-bold text-[#1a2332] mb-2">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Payment terms, thank you notes..."
                rows={4}
                className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] resize-none"
              />
            </div>

            {/* Summary - 2/3 width */}
            <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Left side - breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Subtotal</span>
                    <span className="text-sm font-bold text-[#1a2332]">₹{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Total GST</span>
                    <span className="text-sm font-bold text-[#1a2332]">₹{gstAmount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-base font-bold text-[#1a2332]">Total</span>
                    <span className="text-2xl font-bold text-[#1a2332]">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Right side - action buttons */}
                <div className="flex flex-col justify-between">
                  <button
                    onClick={saveInvoice}
                    disabled={loading}
                    className="w-full py-3 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded text-sm font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        Update Invoice
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => navigate(`/invoice-preview/${invoiceId}`)}
                    disabled={!invoiceId}
                    className="w-full py-2 mt-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Eye size={16} />
                    Preview Invoice
                  </button>

                  <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
                    <p className="text-xs text-gray-700">
                      💡 Changes will be saved to this invoice.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
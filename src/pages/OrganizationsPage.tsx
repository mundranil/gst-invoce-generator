// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import {
//   Building2, Plus, Search, Edit, Trash2, Mail, Phone,
//   X, Save, AlertCircle, Star, RefreshCw, FileText
// } from 'lucide-react';

// interface Organization {
//   id: string;
//   business_name: string;
//   business_email: string;
//   business_phone: string;
//   business_address: string;
//   business_gst: string;
//   logo_url: string;
//   is_default: boolean;
//   created_at: string;
//   updated_at: string;
//   invoice_count?: number;
// }

// export default function OrganizationsPage() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [organizations, setOrganizations] = useState<Organization[]>([]);
//   const [filteredOrganizations, setFilteredOrganizations] = useState<Organization[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
  
//   // Modal states
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
  
//   // Form states
//   const [formData, setFormData] = useState({
//     business_name: '',
//     business_email: '',
//     business_phone: '',
//     business_address: '',
//     business_gst: '',
//     is_default: false
//   });
  
//   const [formErrors, setFormErrors] = useState<any>({});
//   const [submitLoading, setSubmitLoading] = useState(false);

//   useEffect(() => {
//     checkUser();
//   }, []);

//   useEffect(() => {
//     if (searchQuery.trim() === '') {
//       setFilteredOrganizations(organizations);
//     } else {
//       const query = searchQuery.toLowerCase();
//       const filtered = organizations.filter(org =>
//         org.business_name.toLowerCase().includes(query) ||
//         org.business_email?.toLowerCase().includes(query) ||
//         org.business_gst?.toLowerCase().includes(query)
//       );
//       setFilteredOrganizations(filtered);
//     }
//   }, [searchQuery, organizations]);

//   const checkUser = async () => {
//     try {
//       const { data: { session } } = await supabase.auth.getSession();
//       if (!session) {
//         navigate('/login');
//         return;
//       }
//       setUser(session.user);
//       await fetchOrganizations(session.user.id);
//       setLoading(false);
//     } catch (err) {
//       console.error('Error:', err);
//       navigate('/login');
//     }
//   };

//   const fetchOrganizations = async (userId: string) => {
//     try {
//       // Fetch organizations
//       const { data: orgsData, error: orgsError } = await supabase
//         .from('organizations')
//         .select('*')
//         .eq('user_id', userId)
//         .order('is_default', { ascending: false })
//         .order('business_name', { ascending: true });

//       if (orgsError) throw orgsError;

//       // Fetch invoice counts
//       const { data: invoicesData, error: invoicesError } = await supabase
//         .from('invoices')
//         .select('business_name')
//         .eq('user_id', userId);

//       if (invoicesError) throw invoicesError;

//       // Calculate invoice count per organization
//       const invoiceCounts = (invoicesData || []).reduce((acc: any, invoice: any) => {
//         acc[invoice.business_name] = (acc[invoice.business_name] || 0) + 1;
//         return acc;
//       }, {});

//       // Merge organizations with their invoice counts
//       const enrichedOrgs = (orgsData || []).map(org => ({
//         ...org,
//         invoice_count: invoiceCounts[org.business_name] || 0
//       }));

//       setOrganizations(enrichedOrgs);
//       setFilteredOrganizations(enrichedOrgs);
//     } catch (err) {
//       console.error('Error fetching organizations:', err);
//       alert('Failed to load organizations');
//     }
//   };

//   const validateForm = () => {
//     const errors: any = {};
    
//     if (!formData.business_name.trim()) {
//       errors.business_name = 'Business name is required';
//     }
    
//     if (formData.business_email && !/\S+@\S+\.\S+/.test(formData.business_email)) {
//       errors.business_email = 'Invalid email format';
//     }

//     if (formData.business_gst && formData.business_gst.length > 0 && formData.business_gst.length !== 15) {
//       errors.business_gst = 'GST number should be 15 characters';
//     }

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleSetDefault = async (orgId: string) => {
//     try {
//       // First, unset all defaults
//       await supabase
//         .from('organizations')
//         .update({ is_default: false })
//         .eq('user_id', user.id);

//       // Then set the selected one as default
//       const { error } = await supabase
//         .from('organizations')
//         .update({ is_default: true })
//         .eq('id', orgId);

//       if (error) throw error;

//       await fetchOrganizations(user.id);
//     } catch (err) {
//       console.error('Error setting default:', err);
//       alert('Failed to set default organization');
//     }
//   };

//   const handleAddOrganization = async () => {
//     if (!validateForm()) return;

//     setSubmitLoading(true);
//     try {
//       // If this is the first organization or marked as default, unset other defaults
//       if (formData.is_default || organizations.length === 0) {
//         await supabase
//           .from('organizations')
//           .update({ is_default: false })
//           .eq('user_id', user.id);
//       }

//       const { error } = await supabase
//         .from('organizations')
//         .insert([{
//           user_id: user.id,
//           ...formData,
//           is_default: formData.is_default || organizations.length === 0
//         }]);

//       if (error) throw error;

//       alert('Organization added successfully!');
//       setShowAddModal(false);
//       resetForm();
//       await fetchOrganizations(user.id);
//     } catch (err: any) {
//       console.error('Error adding organization:', err);
//       alert('Failed to add organization. Please try again.');
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   const handleEditOrganization = async () => {
//     if (!validateForm() || !selectedOrganization) return;

//     setSubmitLoading(true);
//     try {
//       // If setting as default, unset other defaults first
//       if (formData.is_default && !selectedOrganization.is_default) {
//         await supabase
//           .from('organizations')
//           .update({ is_default: false })
//           .eq('user_id', user.id);
//       }

//       const { error } = await supabase
//         .from('organizations')
//         .update(formData)
//         .eq('id', selectedOrganization.id);

//       if (error) throw error;

//       alert('Organization updated successfully!');
//       setShowEditModal(false);
//       resetForm();
//       await fetchOrganizations(user.id);
//     } catch (err) {
//       console.error('Error updating organization:', err);
//       alert('Failed to update organization. Please try again.');
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   const handleDeleteOrganization = async (org: Organization) => {
//     if (org.is_default) {
//       alert('Cannot delete the default organization. Please set another organization as default first.');
//       return;
//     }

//     if (!confirm(`Delete organization "${org.business_name}"? This action cannot be undone.`)) return;

//     try {
//       const { error } = await supabase
//         .from('organizations')
//         .delete()
//         .eq('id', org.id);

//       if (error) throw error;

//       alert('Organization deleted successfully!');
//       await fetchOrganizations(user.id);
//     } catch (err) {
//       console.error('Error deleting organization:', err);
//       alert('Failed to delete organization. Please try again.');
//     }
//   };

//   const openAddModal = () => {
//     resetForm();
//     setShowAddModal(true);
//   };

//   const openEditModal = (org: Organization) => {
//     setSelectedOrganization(org);
//     setFormData({
//       business_name: org.business_name,
//       business_email: org.business_email || '',
//       business_phone: org.business_phone || '',
//       business_address: org.business_address || '',
//       business_gst: org.business_gst || '',
//       is_default: org.is_default
//     });
//     setShowEditModal(true);
//   };

//   const resetForm = () => {
//     setFormData({
//       business_name: '',
//       business_email: '',
//       business_phone: '',
//       business_address: '',
//       business_gst: '',
//       is_default: false
//     });
//     setFormErrors({});
//     setSelectedOrganization(null);
//   };

//   const closeModals = () => {
//     setShowAddModal(false);
//     setShowEditModal(false);
//     resetForm();
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600 text-sm font-medium">Loading organizations...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-[1600px] mx-auto p-6">
//         {/* Organizations Table */}
//         <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
//           {/* Table Header */}
//           <div className="px-6 py-4 border-b border-gray-200">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//               <div>
//                 <h2 className="text-base font-bold text-[#1a2332]">Organizations</h2>
//                 <p className="text-xs text-gray-600 mt-0.5">
//                   Manage your business organizations
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <button 
//                   onClick={() => fetchOrganizations(user.id)}
//                   className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium"
//                 >
//                   <RefreshCw size={14} />
//                   <span className="hidden sm:inline">Refresh</span>
//                 </button>
//                 <button
//                   onClick={openAddModal}
//                   className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded transition text-xs font-medium"
//                 >
//                   <Plus size={14} />
//                   <span className="hidden sm:inline">Add Organization</span>
//                   <span className="sm:hidden">Add</span>
//                 </button>
//               </div>
//             </div>

//             {/* Search Bar */}
//             <div className="mt-3 relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//               <input
//                 type="text"
//                 placeholder="Search organizations..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent"
//               />
//             </div>
//           </div>

//           {/* Table */}
//           <div className="w-full">
//             {filteredOrganizations.length === 0 ? (
//               <div className="py-16 text-center">
//                 <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Building2 size={28} className="text-gray-400" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-[#1a2332] mb-2">No organizations yet</h3>
//                 <p className="text-sm text-gray-600 mb-6">
//                   Get started by adding your first organization.
//                 </p>
//                 <button
//                   onClick={openAddModal}
//                   className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a2332] text-white text-sm font-semibold rounded hover:bg-[#2a3342] transition"
//                 >
//                   <Plus size={18} />
//                   Add Organization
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
//                             <Building2 size={14} className="text-gray-400" />
//                             Organization
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <Mail size={14} className="text-gray-400" />
//                             Contact
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <Phone size={14} className="text-gray-400" />
//                             Phone
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             GST Number
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             <FileText size={14} className="text-gray-400" />
//                             Invoices
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-left">
//                           <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             Status
//                           </div>
//                         </th>
//                         <th className="px-4 py-2.5 text-right">
//                           <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                             Actions
//                           </div>
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-gray-200">
//                       {filteredOrganizations.map(org => (
//                         <tr 
//                           key={org.id} 
//                           className="hover:bg-gray-50 transition"
//                         >
//                           <td className="px-4 py-3">
//                             <div className="flex items-center gap-2.5">
//                               <div className="w-8 h-8 bg-gradient-to-br from-[#1a2332] to-[#2a3342] rounded flex items-center justify-center flex-shrink-0">
//                                 <span className="text-white text-xs font-bold">
//                                   {org.business_name.charAt(0).toUpperCase()}
//                                 </span>
//                               </div>
//                               <div className="min-w-0">
//                                 <p className="text-xs font-semibold text-[#1a2332] truncate">
//                                   {org.business_name}
//                                 </p>
//                                 {org.business_address && (
//                                   <p className="text-xs text-gray-500 truncate">
//                                     {org.business_address.substring(0, 30)}...
//                                   </p>
//                                 )}
//                               </div>
//                             </div>
//                           </td>
//                           <td className="px-4 py-3">
//                             <span className="text-xs text-gray-600">
//                               {org.business_email || '-'}
//                             </span>
//                           </td>
//                           <td className="px-4 py-3">
//                             <span className="text-xs text-gray-600">
//                               {org.business_phone || '-'}
//                             </span>
//                           </td>
//                           <td className="px-4 py-3">
//                             {org.business_gst ? (
//                               <span className="text-xs font-mono text-gray-700">{org.business_gst}</span>
//                             ) : (
//                               <span className="text-xs text-gray-400">Not provided</span>
//                             )}
//                           </td>
//                           <td className="px-4 py-3">
//                             <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
//                               {org.invoice_count || 0}
//                             </span>
//                           </td>
//                           <td className="px-4 py-3">
//                             {org.is_default ? (
//                               <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold whitespace-nowrap">
//                                 <Star size={10} className="fill-green-700" />
//                                 Default
//                               </span>
//                             ) : (
//                               <button
//                                 onClick={() => handleSetDefault(org.id)}
//                                 className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-full text-xs font-medium whitespace-nowrap transition"
//                               >
//                                 <Star size={10} />
//                                 Set as Default
//                               </button>
//                             )}
//                           </td>
//                           <td className="px-4 py-3">
//                             <div className="flex items-center justify-end gap-1.5">
//                               <button
//                                 onClick={() => openEditModal(org)}
//                                 className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 rounded text-xs font-medium transition"
//                                 title="Edit"
//                               >
//                                 <Edit size={12} />
//                                 <span>Edit</span>
//                               </button>
//                               <button
//                                 onClick={() => handleDeleteOrganization(org)}
//                                 disabled={org.is_default}
//                                 className="flex items-center gap-1 px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded text-xs font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
//                                 title="Delete"
//                               >
//                                 <Trash2 size={12} />
//                                 <span>Delete</span>
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>

//                 {/* Mobile/Tablet Cards */}
//                 <div className="lg:hidden divide-y divide-gray-200">
//                   {filteredOrganizations.map(org => (
//                     <div
//                       key={org.id}
//                       className="p-4 hover:bg-gray-50 transition"
//                     >
//                       <div className="flex items-start justify-between mb-2">
//                         <div className="flex items-center gap-2">
//                           <div className="w-10 h-10 bg-gradient-to-br from-[#1a2332] to-[#2a3342] rounded-lg flex items-center justify-center flex-shrink-0">
//                             <span className="text-white text-sm font-bold">
//                               {org.business_name.charAt(0).toUpperCase()}
//                             </span>
//                           </div>
//                           <div>
//                             <p className="text-sm font-semibold text-[#1a2332]">
//                               {org.business_name}
//                             </p>
//                             <p className="text-xs text-gray-500">{org.business_email || 'No email'}</p>
//                           </div>
//                         </div>
//                         {org.is_default ? (
//                           <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
//                             <Star size={10} className="fill-green-700" />
//                             Default
//                           </span>
//                         ) : (
//                           <button
//                             onClick={() => handleSetDefault(org.id)}
//                             className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-xs font-medium transition"
//                           >
//                             <Star size={10} />
//                             Set Default
//                           </button>
//                         )}
//                       </div>

//                       <div className="space-y-1 mb-3">
//                         {org.business_phone && (
//                           <p className="text-xs text-gray-600">📞 {org.business_phone}</p>
//                         )}
//                         {org.business_gst && (
//                           <p className="text-xs font-mono text-gray-700">GST: {org.business_gst}</p>
//                         )}
//                       </div>

//                       <div className="flex items-center justify-between">
//                         <div className="px-2 py-0.5 bg-blue-50 rounded-full">
//                           <span className="text-xs font-semibold text-blue-700">{org.invoice_count || 0} invoices</span>
//                         </div>
//                         <div className="flex items-center gap-1">
//                           <button
//                             onClick={() => openEditModal(org)}
//                             className="p-2 bg-amber-50 hover:bg-amber-100 rounded transition"
//                           >
//                             <Edit size={16} className="text-amber-600" />
//                           </button>
//                           <button
//                             onClick={() => handleDeleteOrganization(org)}
//                             disabled={org.is_default}
//                             className="p-2 bg-red-50 hover:bg-red-100 rounded transition disabled:opacity-50"
//                           >
//                             <Trash2 size={16} className="text-red-600" />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Table Footer */}
//           {filteredOrganizations.length > 0 && (
//             <div className="px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
//               <p className="text-xs text-gray-600">
//                 Showing <span className="font-semibold">{filteredOrganizations.length}</span> of{' '}
//                 <span className="font-semibold">{organizations.length}</span> organizations
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Add/Edit Modal */}
//       {(showAddModal || showEditModal) && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             {/* Modal Header */}
//             <div className="sticky top-0 bg-[#1a2332] text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
//               <h2 className="text-lg font-bold flex items-center gap-2">
//                 {showAddModal ? <Plus size={20} /> : <Edit size={20} />}
//                 {showAddModal ? 'Add New Organization' : 'Edit Organization'}
//               </h2>
//               <button
//                 onClick={closeModals}
//                 className="p-1.5 hover:bg-white/20 rounded transition"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {/* Modal Body */}
//             <div className="p-6 space-y-4">
//               {/* Business Name */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Business Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.business_name}
//                   onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
//                   placeholder="Enter business/company name"
//                   className={`w-full px-4 py-2.5 text-sm bg-white border ${
//                     formErrors.business_name ? 'border-red-300' : 'border-gray-300'
//                   } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
//                 />
//                 {formErrors.business_name && (
//                   <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
//                     <AlertCircle size={12} />
//                     {formErrors.business_name}
//                   </p>
//                 )}
//               </div>

//               {/* Email & Phone */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     value={formData.business_email}
//                     onChange={(e) => setFormData({ ...formData, business_email: e.target.value })}
//                     placeholder="business@example.com"
//                     className={`w-full px-4 py-2.5 text-sm bg-white border ${
//                       formErrors.business_email ? 'border-red-300' : 'border-gray-300'
//                     } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
//                   />
//                   {formErrors.business_email && (
//                     <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
//                       <AlertCircle size={12} />
//                       {formErrors.business_email}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     value={formData.business_phone}
//                     onChange={(e) => setFormData({ ...formData, business_phone: e.target.value })}
//                     placeholder="+91 XXXXX XXXXX"
//                     className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
//                   />
//                 </div>
//               </div>

//               {/* GST Number */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   GST Number
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.business_gst}
//                   onChange={(e) => setFormData({ ...formData, business_gst: e.target.value.toUpperCase() })}
//                   placeholder="22AAAAA0000A1Z5"
//                   maxLength={15}
//                   className={`w-full px-4 py-2.5 text-sm font-mono bg-white border ${
//                     formErrors.business_gst ? 'border-red-300' : 'border-gray-300'
//                   } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
//                 />
//                 {formErrors.business_gst && (
//                   <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
//                     <AlertCircle size={12} />
//                     {formErrors.business_gst}
//                   </p>
//                 )}
//               </div>

//               {/* Address */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Business Address
//                 </label>
//                 <textarea
//                   value={formData.business_address}
//                   onChange={(e) => setFormData({ ...formData, business_address: e.target.value })}
//                   placeholder="Enter complete business address"
//                   rows={3}
//                   className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition resize-none"
//                 />
//               </div>

//               {/* Set as Default */}
//               <div className="flex items-center gap-3 p-4 bg-gray-50 rounded border border-gray-200">
//                 <input
//                   type="checkbox"
//                   id="is_default"
//                   checked={formData.is_default}
//                   onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
//                   className="w-4 h-4 text-[#1a2332] border-gray-300 rounded focus:ring-[#1a2332]"
//                 />
//                 <label htmlFor="is_default" className="text-sm font-medium text-gray-700 flex items-center gap-2">
//                   <Star size={16} className="text-[#c9a961]" />
//                   Set as default organization
//                 </label>
//               </div>
//             </div>

//             {/* Modal Footer */}
//             <div className="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-lg flex items-center justify-end gap-3 border-t border-gray-200">
//               <button
//                 onClick={closeModals}
//                 className="px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={showAddModal ? handleAddOrganization : handleEditOrganization}
//                 disabled={submitLoading}
//                 className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded transition flex items-center gap-2 disabled:opacity-50"
//               >
//                 {submitLoading ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <Save size={16} />
//                     {showAddModal ? 'Add Organization' : 'Update Organization'}
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import {
  Building2, Plus, Search, Edit, Trash2, Mail, Phone,
  X, Save, AlertCircle, Star, RefreshCw, FileText
} from 'lucide-react';

interface Organization {
  id: string;
  business_name: string;
  business_email: string;
  business_phone: string;
  business_address: string;
  business_gst: string;
  logo_url: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
  invoice_count?: number;
}

export default function ModernOrganizationsPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [filteredOrganizations, setFilteredOrganizations] = useState<Organization[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
  
  // Form states
  const [formData, setFormData] = useState({
    business_name: '',
    business_email: '',
    business_phone: '',
    business_address: '',
    business_gst: '',
    is_default: false
  });
  
  const [formErrors, setFormErrors] = useState<any>({});
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredOrganizations(organizations);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = organizations.filter(org =>
        org.business_name.toLowerCase().includes(query) ||
        org.business_email?.toLowerCase().includes(query) ||
        org.business_gst?.toLowerCase().includes(query)
      );
      setFilteredOrganizations(filtered);
    }
  }, [searchQuery, organizations]);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/login');
        return;
      }
      setUser(session.user);
      await fetchOrganizations(session.user.id);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      navigate('/login');
    }
  };

  const fetchOrganizations = async (userId: string) => {
    try {
      // Fetch organizations
      const { data: orgsData, error: orgsError } = await supabase
        .from('organizations')
        .select('*')
        .eq('user_id', userId)
        .order('is_default', { ascending: false })
        .order('business_name', { ascending: true });

      if (orgsError) throw orgsError;

      // Fetch invoice counts
      const { data: invoicesData, error: invoicesError } = await supabase
        .from('invoices')
        .select('business_name')
        .eq('user_id', userId);

      if (invoicesError) throw invoicesError;

      // Calculate invoice count per organization
      const invoiceCounts = (invoicesData || []).reduce((acc: any, invoice: any) => {
        acc[invoice.business_name] = (acc[invoice.business_name] || 0) + 1;
        return acc;
      }, {});

      // Merge organizations with their invoice counts
      const enrichedOrgs = (orgsData || []).map(org => ({
        ...org,
        invoice_count: invoiceCounts[org.business_name] || 0
      }));

      setOrganizations(enrichedOrgs);
      setFilteredOrganizations(enrichedOrgs);
    } catch (err) {
      console.error('Error fetching organizations:', err);
      alert('Failed to load organizations');
    }
  };

  const validateForm = () => {
    const errors: any = {};
    
    if (!formData.business_name.trim()) {
      errors.business_name = 'Business name is required';
    }
    
    if (formData.business_email && !/\S+@\S+\.\S+/.test(formData.business_email)) {
      errors.business_email = 'Invalid email format';
    }

    if (formData.business_gst && formData.business_gst.length > 0 && formData.business_gst.length !== 15) {
      errors.business_gst = 'GST number should be 15 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSetDefault = async (orgId: string) => {
    try {
      // First, unset all defaults
      await supabase
        .from('organizations')
        .update({ is_default: false })
        .eq('user_id', user.id);

      // Then set the selected one as default
      const { error } = await supabase
        .from('organizations')
        .update({ is_default: true })
        .eq('id', orgId);

      if (error) throw error;

      await fetchOrganizations(user.id);
    } catch (err) {
      console.error('Error setting default:', err);
      alert('Failed to set default organization');
    }
  };

  const handleAddOrganization = async () => {
    if (!validateForm()) return;

    setSubmitLoading(true);
    try {
      // If this is the first organization or marked as default, unset other defaults
      if (formData.is_default || organizations.length === 0) {
        await supabase
          .from('organizations')
          .update({ is_default: false })
          .eq('user_id', user.id);
      }

      const { error } = await supabase
        .from('organizations')
        .insert([{
          user_id: user.id,
          ...formData,
          is_default: formData.is_default || organizations.length === 0
        }]);

      if (error) throw error;

      alert('Organization added successfully!');
      setShowAddModal(false);
      resetForm();
      await fetchOrganizations(user.id);
    } catch (err: any) {
      console.error('Error adding organization:', err);
      alert('Failed to add organization. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEditOrganization = async () => {
    if (!validateForm() || !selectedOrganization) return;

    setSubmitLoading(true);
    try {
      // If setting as default, unset other defaults first
      if (formData.is_default && !selectedOrganization.is_default) {
        await supabase
          .from('organizations')
          .update({ is_default: false })
          .eq('user_id', user.id);
      }

      const { error } = await supabase
        .from('organizations')
        .update(formData)
        .eq('id', selectedOrganization.id);

      if (error) throw error;

      alert('Organization updated successfully!');
      setShowEditModal(false);
      resetForm();
      await fetchOrganizations(user.id);
    } catch (err) {
      console.error('Error updating organization:', err);
      alert('Failed to update organization. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteOrganization = async (org: Organization) => {
    if (org.is_default) {
      alert('Cannot delete the default organization. Please set another organization as default first.');
      return;
    }

    if (!confirm(`Delete organization "${org.business_name}"? This action cannot be undone.`)) return;

    try {
      const { error } = await supabase
        .from('organizations')
        .delete()
        .eq('id', org.id);

      if (error) throw error;

      alert('Organization deleted successfully!');
      await fetchOrganizations(user.id);
    } catch (err) {
      console.error('Error deleting organization:', err);
      alert('Failed to delete organization. Please try again.');
    }
  };

  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  const openEditModal = (org: Organization) => {
    setSelectedOrganization(org);
    setFormData({
      business_name: org.business_name,
      business_email: org.business_email || '',
      business_phone: org.business_phone || '',
      business_address: org.business_address || '',
      business_gst: org.business_gst || '',
      is_default: org.is_default
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({
      business_name: '',
      business_email: '',
      business_phone: '',
      business_address: '',
      business_gst: '',
      is_default: false
    });
    setFormErrors({});
    setSelectedOrganization(null);
  };

  const closeModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    resetForm();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#0A2540] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6B7280] font-medium">Loading organizations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <div className="max-w-[1400px] mx-auto p-6">
        {/* Organizations Table */}
        <div className="bg-white border border-[#6B7280]/10 rounded-xl overflow-hidden shadow-sm">
          {/* Table Header */}
          <div className="px-6 py-5 border-b border-[#6B7280]/10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#0A2540]">Organizations</h2>
                <p className="text-sm text-[#6B7280] mt-1">
                  Manage your business organizations
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => fetchOrganizations(user.id)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#6B7280]/20 rounded-lg hover:bg-[#F3F4F6] transition-all text-sm font-medium text-[#111827] cursor-pointer"
                >
                  <RefreshCw size={16} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  onClick={openAddModal}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#0A2540] text-white rounded-lg hover:bg-[#0A2540]/90 transition-all text-sm font-semibold cursor-pointer shadow-sm"
                >
                  <Plus size={16} />
                  <span className="hidden sm:inline">Add Organization</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-4 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" size={18} />
              <input
                type="text"
                placeholder="Search organizations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-[#6B7280]/30 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent bg-white"
              />
            </div>
          </div>

          {/* Table */}
          <div className="w-full">
            {filteredOrganizations.length === 0 ? (
              <div className="py-20 text-center">
                <div className="w-16 h-16 bg-[#F3F4F6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 size={32} className="text-[#6B7280]" />
                </div>
                <h3 className="text-lg font-semibold text-[#0A2540] mb-2">No organizations yet</h3>
                <p className="text-sm text-[#6B7280] mb-6">
                  Get started by adding your first organization.
                </p>
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A2540] text-white rounded-lg font-semibold hover:bg-[#0A2540]/90 transition-all cursor-pointer shadow-sm"
                >
                  <Plus size={20} />
                  Add Organization
                </button>
              </div>
            ) : (
              <div className="min-w-full">
                {/* Desktop Table */}
                <div className="hidden lg:block">
                  <table className="w-full">
                    <thead className="bg-[#F3F4F6] border-b border-[#6B7280]/10">
                      <tr>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <Building2 size={14} />
                            Organization
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <Mail size={14} />
                            Contact
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <Phone size={14} />
                            Phone
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            GST Number
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            <FileText size={14} />
                            Invoices
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            Status
                          </div>
                        </th>
                        <th className="px-6 py-4 text-right">
                          <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                            Actions
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#6B7280]/10">
                      {filteredOrganizations.map(org => (
                        <tr 
                          key={org.id} 
                          className="hover:bg-[#F3F4F6]/50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-[#0A2540] rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-sm font-bold">
                                  {org.business_name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#111827]">
                                  {org.business_name}
                                </p>
                                {org.business_address && (
                                  <p className="text-xs text-[#6B7280] truncate max-w-[200px]">
                                    {org.business_address}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-[#6B7280]">
                              {org.business_email || '-'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-[#6B7280]">
                              {org.business_phone || '-'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {org.business_gst ? (
                              <span className="text-sm font-mono text-[#111827]">{org.business_gst}</span>
                            ) : (
                              <span className="text-sm text-[#6B7280]">Not provided</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 bg-[#0A2540]/10 text-[#0A2540] rounded-lg text-sm font-semibold">
                              {org.invoice_count || 0}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {org.is_default ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-lg text-sm font-semibold">
                                <Star size={12} className="fill-green-600" />
                                Default
                              </span>
                            ) : (
                              <button
                                onClick={() => handleSetDefault(org.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#6B7280]/20 hover:bg-[#F3F4F6] hover:border-[#0A2540]/30 text-[#6B7280] hover:text-[#0A2540] rounded-lg text-sm font-medium transition-all cursor-pointer"
                              >
                                <Star size={12} />
                                Set Default
                              </button>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEditModal(org)}
                                className="p-2.5 bg-white border border-amber-200 hover:bg-amber-50 rounded-lg text-amber-600 transition-all cursor-pointer"
                                title="Edit"
                              >
                                <Edit size={18} />
                              </button>
                              <button
                                onClick={() => handleDeleteOrganization(org)}
                                disabled={org.is_default}
                                className="p-2.5 bg-white border border-red-200 hover:bg-red-50 rounded-lg text-red-600 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Delete"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Cards */}
                <div className="lg:hidden divide-y divide-[#6B7280]/10">
                  {filteredOrganizations.map(org => (
                    <div
                      key={org.id}
                      className="p-5 hover:bg-[#F3F4F6]/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#0A2540] rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">
                              {org.business_name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#111827]">
                              {org.business_name}
                            </p>
                            <p className="text-xs text-[#6B7280]">{org.business_email || 'No email'}</p>
                          </div>
                        </div>
                        {org.is_default ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-semibold">
                            <Star size={10} className="fill-green-600" />
                            Default
                          </span>
                        ) : (
                          <button
                            onClick={() => handleSetDefault(org.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-[#6B7280]/20 hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#0A2540] rounded-lg text-xs font-medium transition-all cursor-pointer"
                          >
                            <Star size={10} />
                            Set
                          </button>
                        )}
                      </div>

                      <div className="space-y-1 mb-3 pb-3 border-b border-[#6B7280]/10">
                        {org.business_phone && (
                          <p className="text-xs text-[#6B7280]">📞 {org.business_phone}</p>
                        )}
                        {org.business_gst && (
                          <p className="text-xs font-mono text-[#111827]">GST: {org.business_gst}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="px-3 py-1 bg-[#0A2540]/10 rounded-lg">
                          <span className="text-xs font-semibold text-[#0A2540]">{org.invoice_count || 0} invoices</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(org)}
                            className="p-2.5 bg-white border border-amber-200 hover:bg-amber-50 rounded-lg transition-all cursor-pointer"
                          >
                            <Edit size={18} className="text-amber-600" />
                          </button>
                          <button
                            onClick={() => handleDeleteOrganization(org)}
                            disabled={org.is_default}
                            className="p-2.5 bg-white border border-red-200 hover:bg-red-50 rounded-lg transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Trash2 size={18} className="text-red-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Table Footer */}
          {filteredOrganizations.length > 0 && (
            <div className="px-6 py-4 border-t border-[#6B7280]/10">
              <p className="text-sm text-[#6B7280]">
                Showing <span className="font-semibold text-[#111827]">{filteredOrganizations.length}</span> of{' '}
                <span className="font-semibold text-[#111827]">{organizations.length}</span> organizations
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-[#0A2540] text-white px-6 py-5 rounded-t-xl flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                {showAddModal ? <Plus size={20} /> : <Edit size={20} />}
                {showAddModal ? 'Add New Organization' : 'Edit Organization'}
              </h2>
              <button
                onClick={closeModals}
                className="p-2 hover:bg-white/20 rounded-lg transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              {/* Business Name */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
                  Business Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.business_name}
                  onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                  placeholder="Enter business/company name"
                  className={`w-full px-4 py-3 text-sm bg-white border ${
                    formErrors.business_name ? 'border-red-300' : 'border-[#6B7280]/30'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent transition`}
                />
                {formErrors.business_name && (
                  <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {formErrors.business_name}
                  </p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.business_email}
                    onChange={(e) => setFormData({ ...formData, business_email: e.target.value })}
                    placeholder="business@example.com"
                    className={`w-full px-4 py-3 text-sm bg-white border ${
                      formErrors.business_email ? 'border-red-300' : 'border-[#6B7280]/30'
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent transition`}
                  />
                  {formErrors.business_email && (
                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {formErrors.business_email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.business_phone}
                    onChange={(e) => setFormData({ ...formData, business_phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 text-sm bg-white border border-[#6B7280]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* GST Number */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
                  GST Number
                </label>
                <input
                  type="text"
                  value={formData.business_gst}
                  onChange={(e) => setFormData({ ...formData, business_gst: e.target.value.toUpperCase() })}
                  placeholder="22AAAAA0000A1Z5"
                  maxLength={15}
                  className={`w-full px-4 py-3 text-sm font-mono bg-white border ${
                    formErrors.business_gst ? 'border-red-300' : 'border-[#6B7280]/30'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent transition`}
                />
                {formErrors.business_gst && (
                  <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {formErrors.business_gst}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
                  Business Address
                </label>
                <textarea
                  value={formData.business_address}
                  onChange={(e) => setFormData({ ...formData, business_address: e.target.value })}
                  placeholder="Enter complete business address"
                  rows={3}
                  className="w-full px-4 py-3 text-sm bg-white border border-[#6B7280]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent transition resize-none"
                />
              </div>

              {/* Set as Default */}
              <div className="flex items-center gap-3 p-4 bg-[#F3F4F6] rounded-lg border border-[#6B7280]/20">
                <input
                  type="checkbox"
                  id="is_default"
                  checked={formData.is_default}
                  onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
                  className="w-4 h-4 text-[#0A2540] border-[#6B7280]/30 rounded focus:ring-[#0A2540]"
                />
                <label htmlFor="is_default" className="text-sm font-medium text-[#111827] flex items-center gap-2">
                  <Star size={16} className="text-[#0A2540]" />
                  Set as default organization
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-[#F3F4F6] px-6 py-4 rounded-b-xl flex items-center justify-end gap-3 border-t border-[#6B7280]/10">
              <button
                onClick={closeModals}
                className="px-6 py-2.5 text-sm font-semibold text-[#6B7280] bg-white border border-[#6B7280]/20 rounded-lg hover:bg-[#F3F4F6] hover:border-[#6B7280]/30 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={showAddModal ? handleAddOrganization : handleEditOrganization}
                disabled={submitLoading}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0A2540] hover:bg-[#0A2540]/90 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
              >
                {submitLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    {showAddModal ? 'Add Organization' : 'Update Organization'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import {
//   Package, Plus, Search, Edit, Trash2, DollarSign, Tag, FileText,
//   X, Save, AlertCircle, TrendingUp, ShoppingCart, Layers
// } from 'lucide-react';

// interface Item {
//   id: string;
//   item_name: string;
//   item_description: string;
//   item_category: string;
//   unit_price: number;
//   unit_type: string;
//   hsn_code: string;
//   tax_rate: number;
//   is_active: boolean;
//   created_at: string;
//   updated_at: string;
//   usage_count?: number;
// }

// export default function ItemsPage() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [items, setItems] = useState<Item[]>([]);
//   const [filteredItems, setFilteredItems] = useState<Item[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('all');
  
//   // Modal states
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  
//   // Form states
//   const [formData, setFormData] = useState({
//     item_name: '',
//     item_description: '',
//     item_category: '',
//     unit_price: 0,
//     unit_type: 'Unit',
//     hsn_code: '',
//     tax_rate: 18,
//     is_active: true
//   });
  
//   const [formErrors, setFormErrors] = useState<any>({});
//   const [submitLoading, setSubmitLoading] = useState(false);

//   // Predefined categories
//   const categories = [
//     'Products',
//     'Services',
//     'Consulting',
//     'Software',
//     'Hardware',
//     'Maintenance',
//     'Training',
//     'Other'
//   ];

//   // Unit types
//   const unitTypes = [
//     'Unit',
//     'Hour',
//     'Day',
//     'Month',
//     'Piece',
//     'Box',
//     'Kg',
//     'Meter',
//     'Square Meter',
//     'Liter'
//   ];

//   useEffect(() => {
//     checkUser();
//   }, []);

//   useEffect(() => {
//     if (searchQuery.trim() === '' && categoryFilter === 'all') {
//       setFilteredItems(items);
//     } else {
//       const query = searchQuery.toLowerCase();
//       let filtered = items;

//       // Filter by search query
//       if (query) {
//         filtered = filtered.filter(item =>
//           item.item_name.toLowerCase().includes(query) ||
//           item.item_description?.toLowerCase().includes(query) ||
//           item.item_category?.toLowerCase().includes(query) ||
//           item.hsn_code?.toLowerCase().includes(query)
//         );
//       }

//       // Filter by category
//       if (categoryFilter !== 'all') {
//         filtered = filtered.filter(item => item.item_category === categoryFilter);
//       }

//       setFilteredItems(filtered);
//     }
//   }, [searchQuery, categoryFilter, items]);

//   const checkUser = async () => {
//     try {
//       const { data: { session } } = await supabase.auth.getSession();
//       if (!session) {
//         navigate('/login');
//         return;
//       }
//       setUser(session.user);
//       await fetchItems(session.user.id);
//       setLoading(false);
//     } catch (err) {
//       console.error('Error:', err);
//       navigate('/login');
//     }
//   };

//   const fetchItems = async (userId: string) => {
//     try {
//       const { data: itemsData, error: itemsError } = await supabase
//         .from('items')
//         .select('*')
//         .eq('user_id', userId)
//         .order('item_name', { ascending: true });

//       if (itemsError) throw itemsError;

//       // Note: Usage count would require invoice_items table, placeholder for now
//       const enrichedItems = (itemsData || []).map(item => ({
//         ...item,
//         usage_count: 0 // Placeholder - implement with invoice_items junction table
//       }));

//       setItems(enrichedItems);
//       setFilteredItems(enrichedItems);
//     } catch (err) {
//       console.error('Error fetching items:', err);
//       alert('Failed to load items');
//     }
//   };

//   const validateForm = () => {
//     const errors: any = {};
    
//     if (!formData.item_name.trim()) {
//       errors.item_name = 'Item name is required';
//     }

//     if (formData.unit_price < 0) {
//       errors.unit_price = 'Price cannot be negative';
//     }

//     if (formData.tax_rate < 0 || formData.tax_rate > 100) {
//       errors.tax_rate = 'Tax rate must be between 0 and 100';
//     }

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleAddItem = async () => {
//     if (!validateForm()) return;

//     setSubmitLoading(true);
//     try {
//       const { error } = await supabase
//         .from('items')
//         .insert([{
//           user_id: user.id,
//           ...formData
//         }]);

//       if (error) throw error;

//       alert('Item added successfully!');
//       setShowAddModal(false);
//       resetForm();
//       await fetchItems(user.id);
//     } catch (err: any) {
//       console.error('Error adding item:', err);
//       if (err.code === '23505') {
//         alert('An item with this name already exists');
//       } else {
//         alert('Failed to add item. Please try again.');
//       }
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   const handleEditItem = async () => {
//     if (!validateForm() || !selectedItem) return;

//     setSubmitLoading(true);
//     try {
//       const { error } = await supabase
//         .from('items')
//         .update(formData)
//         .eq('id', selectedItem.id);

//       if (error) throw error;

//       alert('Item updated successfully!');
//       setShowEditModal(false);
//       resetForm();
//       await fetchItems(user.id);
//     } catch (err) {
//       console.error('Error updating item:', err);
//       alert('Failed to update item. Please try again.');
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   const handleDeleteItem = async (item: Item) => {
//     if (!confirm(`Delete item "${item.item_name}"? This action cannot be undone.`)) return;

//     try {
//       const { error } = await supabase
//         .from('items')
//         .delete()
//         .eq('id', item.id);

//       if (error) throw error;

//       alert('Item deleted successfully!');
//       await fetchItems(user.id);
//     } catch (err) {
//       console.error('Error deleting item:', err);
//       alert('Failed to delete item. Please try again.');
//     }
//   };

//   const toggleItemStatus = async (item: Item) => {
//     try {
//       const { error } = await supabase
//         .from('items')
//         .update({ is_active: !item.is_active })
//         .eq('id', item.id);

//       if (error) throw error;

//       await fetchItems(user.id);
//     } catch (err) {
//       console.error('Error toggling item status:', err);
//       alert('Failed to update item status');
//     }
//   };

//   const openAddModal = () => {
//     resetForm();
//     setShowAddModal(true);
//   };

//   const openEditModal = (item: Item) => {
//     setSelectedItem(item);
//     setFormData({
//       item_name: item.item_name,
//       item_description: item.item_description || '',
//       item_category: item.item_category || '',
//       unit_price: item.unit_price,
//       unit_type: item.unit_type || 'Unit',
//       hsn_code: item.hsn_code || '',
//       tax_rate: item.tax_rate,
//       is_active: item.is_active
//     });
//     setShowEditModal(true);
//   };

//   const resetForm = () => {
//     setFormData({
//       item_name: '',
//       item_description: '',
//       item_category: '',
//       unit_price: 0,
//       unit_type: 'Unit',
//       hsn_code: '',
//       tax_rate: 18,
//       is_active: true
//     });
//     setFormErrors({});
//     setSelectedItem(null);
//   };

//   const closeModals = () => {
//     setShowAddModal(false);
//     setShowEditModal(false);
//     resetForm();
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-[#0067b8]/5 via-white to-[#0067b8]/10 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[#0067b8] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
//           <p className="text-gray-600 text-[13px] font-medium">Loading items...</p>
//         </div>
//       </div>
//     );
//   }

//   const totalItems = items.length;
//   const activeItems = items.filter(item => item.is_active).length;
//   const totalValue = items.reduce((sum, item) => sum + item.unit_price, 0);
//   const uniqueCategories = new Set(items.map(item => item.item_category).filter(Boolean)).size;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0067b8]/5 via-white to-[#0067b8]/10 flex flex-col text-[13px]">
//       {/* Main Content */}
//       <div className="flex-1 p-4">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold bg-gradient-to-r from-[#0067b8] to-[#004f8a] bg-clip-text text-transparent mb-1">
//             Items & Products Management 📦
//           </h1>
//           <p className="text-gray-600 text-[12px]">Manage your products and services catalog.</p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-sm">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
//                 <Package size={18} className="text-[#0067b8]" />
//               </div>
//               <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
//                 Total
//               </span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900 mb-1">{totalItems}</p>
//             <p className="text-[11px] text-gray-600">Total Items</p>
//           </div>

//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-sm">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
//                 <ShoppingCart size={18} className="text-green-600" />
//               </div>
//               <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
//                 Active
//               </span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900 mb-1">{activeItems}</p>
//             <p className="text-[11px] text-gray-600">Active Items</p>
//           </div>

//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-sm">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
//                 <DollarSign size={18} className="text-purple-600" />
//               </div>
//               <span className="text-[10px] font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
//                 Value
//               </span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900 mb-1">
//               ₹{(totalValue / 1000).toFixed(1)}k
//             </p>
//             <p className="text-[11px] text-gray-600">Catalog Value</p>
//           </div>

//           <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-sm">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
//                 <Layers size={18} className="text-amber-600" />
//               </div>
//               <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
//                 Types
//               </span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900 mb-1">{uniqueCategories}</p>
//             <p className="text-[11px] text-gray-600">Categories</p>
//           </div>
//         </div>

//         {/* Actions Bar */}
//         <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-sm mb-4">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//             {/* Search & Filter */}
//             <div className="flex flex-1 gap-3">
//               <div className="relative flex-1 max-w-md">
//                 <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search items by name, description, category..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 text-[12px] bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>

//               <select
//                 value={categoryFilter}
//                 onChange={(e) => setCategoryFilter(e.target.value)}
//                 className="px-3 py-2 text-[12px] bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//               >
//                 <option value="all">All Categories</option>
//                 {categories.map(cat => (
//                   <option key={cat} value={cat}>{cat}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Add Item Button */}
//             <button
//               onClick={openAddModal}
//               className="flex items-center justify-center gap-2 px-4 py-2 bg-[#0067b8] hover:bg-[#004f8a] text-white text-[12px] font-semibold rounded-lg hover:shadow-md transition-all"
//             >
//               <Plus size={16} />
//               Add Item
//             </button>
//           </div>
//         </div>

//         {/* Items Table */}
//         <div className="bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full text-[12px]">
//               <thead className="bg-gray-50/50">
//                 <tr>
//                   <th className="py-3 px-4 text-left text-gray-700 font-semibold">Item Name</th>
//                   <th className="py-3 px-4 text-left text-gray-700 font-semibold">Category</th>
//                   <th className="py-3 px-4 text-left text-gray-700 font-semibold">Unit Price</th>
//                   <th className="py-3 px-4 text-left text-gray-700 font-semibold">Tax Rate</th>
//                   <th className="py-3 px-4 text-left text-gray-700 font-semibold">HSN Code</th>
//                   <th className="py-3 px-4 text-left text-gray-700 font-semibold">Status</th>
//                   <th className="py-3 px-4 text-right text-gray-700 font-semibold">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredItems.map(item => (
//                   <tr key={item.id} className={`hover:bg-[#0067b8]/5 border-b border-gray-100/50 ${!item.is_active ? 'opacity-50' : ''}`}>
//                     <td className="py-3 px-4">
//                       <div className="flex items-center gap-2">
//                         <div className={`w-8 h-8 ${item.is_active ? 'bg-gradient-to-br from-[#0067b8] to-[#004f8a]' : 'bg-gray-400'} rounded-lg flex items-center justify-center text-white text-[11px] font-bold`}>
//                           {item.item_name.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                           <p className="font-semibold text-gray-900">{item.item_name}</p>
//                           {item.item_description && (
//                             <p className="text-[10px] text-gray-500">
//                               {item.item_description.substring(0, 40)}...
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     </td>
//                     <td className="py-3 px-4">
//                       {item.item_category ? (
//                         <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-[11px] font-semibold">
//                           {item.item_category}
//                         </span>
//                       ) : (
//                         <span className="text-gray-400 text-[11px]">Uncategorized</span>
//                       )}
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="flex flex-col">
//                         <span className="font-bold text-gray-900">₹{item.unit_price.toLocaleString('en-IN')}</span>
//                         <span className="text-[10px] text-gray-500">per {item.unit_type}</span>
//                       </div>
//                     </td>
//                     <td className="py-3 px-4">
//                       <span className="font-semibold text-gray-700">{item.tax_rate}%</span>
//                     </td>
//                     <td className="py-3 px-4">
//                       {item.hsn_code ? (
//                         <span className="font-mono text-[11px] text-gray-700">{item.hsn_code}</span>
//                       ) : (
//                         <span className="text-gray-400 text-[11px]">N/A</span>
//                       )}
//                     </td>
//                     <td className="py-3 px-4">
//                       <button
//                         onClick={() => toggleItemStatus(item)}
//                         className={`px-2 py-1 rounded-full text-[11px] font-semibold transition ${
//                           item.is_active
//                             ? 'bg-green-50 text-green-700 hover:bg-green-100'
//                             : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
//                         }`}
//                       >
//                         {item.is_active ? 'Active' : 'Inactive'}
//                       </button>
//                     </td>
//                     <td className="py-3 px-4 text-right">
//                       <div className="flex justify-end gap-2">
//                         <button
//                           onClick={() => openEditModal(item)}
//                           className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 rounded-lg text-[11px] font-medium transition-colors"
//                         >
//                           <Edit size={13} />
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => handleDeleteItem(item)}
//                           className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded-lg text-[11px] font-medium transition-colors"
//                         >
//                           <Trash2 size={13} />
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {filteredItems.length === 0 && (
//               <div className="py-12 text-center">
//                 <div className="w-16 h-16 bg-[#0067b8]/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
//                   <Package size={28} className="text-[#0067b8]/50" />
//                 </div>
//                 <h3 className="text-[14px] font-semibold text-gray-900 mb-1">
//                   {searchQuery || categoryFilter !== 'all' ? 'No items found' : 'No items yet'}
//                 </h3>
//                 <p className="text-gray-500 mb-4 text-[12px]">
//                   {searchQuery || categoryFilter !== 'all'
//                     ? 'Try adjusting your search or filter' 
//                     : 'Get started by adding your first item or product'}
//                 </p>
//                 {!searchQuery && categoryFilter === 'all' && (
//                   <button
//                     onClick={openAddModal}
//                     className="px-5 py-2 bg-[#0067b8] hover:bg-[#004f8a] text-white text-[12px] font-semibold rounded-lg hover:shadow-md transition inline-flex items-center gap-2"
//                   >
//                     <Plus size={14} />
//                     Add Your First Item
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Add/Edit Modal */}
//       {(showAddModal || showEditModal) && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             {/* Modal Header */}
//             <div className="sticky top-0 bg-gradient-to-r from-[#0067b8] to-[#004f8a] text-white p-5 rounded-t-2xl flex items-center justify-between">
//               <h2 className="text-lg font-bold flex items-center gap-2">
//                 {showAddModal ? <Plus size={20} /> : <Edit size={20} />}
//                 {showAddModal ? 'Add New Item' : 'Edit Item'}
//               </h2>
//               <button
//                 onClick={closeModals}
//                 className="p-1 hover:bg-white/20 rounded-lg transition"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {/* Modal Body */}
//             <div className="p-6 space-y-4">
//               {/* Item Name */}
//               <div>
//                 <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                   Item Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.item_name}
//                   onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
//                   placeholder="Enter item/product name"
//                   className={`w-full px-3 py-2 text-[13px] bg-white border ${
//                     formErrors.item_name ? 'border-red-300' : 'border-gray-200'
//                   } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all`}
//                 />
//                 {formErrors.item_name && (
//                   <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
//                     <AlertCircle size={12} />
//                     {formErrors.item_name}
//                   </p>
//                 )}
//               </div>

//               {/* Description */}
//               <div>
//                 <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                   Description
//                 </label>
//                 <textarea
//                   value={formData.item_description}
//                   onChange={(e) => setFormData({ ...formData, item_description: e.target.value })}
//                   placeholder="Enter item description"
//                   rows={2}
//                   className="w-full px-3 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all resize-none"
//                 />
//               </div>

//               {/* Category & Unit Type */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                     Category
//                   </label>
//                   <select
//                     value={formData.item_category}
//                     onChange={(e) => setFormData({ ...formData, item_category: e.target.value })}
//                     className="w-full px-3 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                   >
//                     <option value="">Select category</option>
//                     {categories.map(cat => (
//                       <option key={cat} value={cat}>{cat}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                     Unit Type
//                   </label>
//                   <select
//                     value={formData.unit_type}
//                     onChange={(e) => setFormData({ ...formData, unit_type: e.target.value })}
//                     className="w-full px-3 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                   >
//                     {unitTypes.map(unit => (
//                       <option key={unit} value={unit}>{unit}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               {/* Unit Price & Tax Rate */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                     Unit Price (₹) <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="number"
//                     value={formData.unit_price}
//                     onChange={(e) => setFormData({ ...formData, unit_price: parseFloat(e.target.value) || 0 })}
//                     min="0"
//                     step="0.01"
//                     className={`w-full px-3 py-2 text-[13px] bg-white border ${
//                       formErrors.unit_price ? 'border-red-300' : 'border-gray-200'
//                     } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all`}
//                   />
//                   {formErrors.unit_price && (
//                     <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
//                       <AlertCircle size={12} />
//                       {formErrors.unit_price}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                     Tax Rate (%)
//                   </label>
//                   <select
//                     value={formData.tax_rate}
//                     onChange={(e) => setFormData({ ...formData, tax_rate: parseFloat(e.target.value) })}
//                     className="w-full px-3 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                   >
//                     <option value={0}>0%</option>
//                     <option value={5}>5%</option>
//                     <option value={12}>12%</option>
//                     <option value={18}>18%</option>
//                     <option value={28}>28%</option>
//                   </select>
//                 </div>
//               </div>

//               {/* HSN Code */}
//               <div>
//                 <label className="block text-[12px] font-semibold text-gray-700 mb-1">
//                   HSN/SAC Code
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.hsn_code}
//                   onChange={(e) => setFormData({ ...formData, hsn_code: e.target.value })}
//                   placeholder="e.g., 9983 or 998314"
//                   className="w-full px-3 py-2 text-[13px] font-mono bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0067b8]/50 focus:border-[#0067b8] transition-all"
//                 />
//               </div>

//               {/* Active Status */}
//               <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
//                 <input
//                   type="checkbox"
//                   id="is_active"
//                   checked={formData.is_active}
//                   onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
//                   className="w-4 h-4 text-[#0067b8] border-gray-300 rounded focus:ring-[#0067b8]"
//                 />
//                 <label htmlFor="is_active" className="text-[12px] font-medium text-gray-700 flex items-center gap-1">
//                   <ShoppingCart size={14} className="text-blue-600" />
//                   Item is active and available for invoicing
//                 </label>
//               </div>
//             </div>

//             {/* Modal Footer */}
//             <div className="sticky bottom-0 bg-gray-50 p-5 rounded-b-2xl flex items-center justify-end gap-3">
//               <button
//                 onClick={closeModals}
//                 className="px-4 py-2 text-[12px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={showAddModal ? handleAddItem : handleEditItem}
//                 disabled={submitLoading}
//                 className="px-4 py-2 text-[12px] font-semibold text-white bg-[#0067b8] hover:bg-[#004f8a] rounded-lg hover:shadow-md transition flex items-center gap-2 disabled:opacity-50"
//               >
//                 {submitLoading ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <Save size={14} />
//                     {showAddModal ? 'Add Item' : 'Update Item'}
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       <footer className="bg-white/50 backdrop-blur-xl border-t border-gray-200/50 mt-8">
//         <div className="max-w-7xl mx-auto px-4 py-6">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//             <div className="flex items-center gap-2">
//               <FileText size={18} className="text-[#0067b8]" />
//               <span className="text-[13px] font-semibold text-gray-900">Invoice Generator</span>
//             </div>
            
//             <div className="flex items-center gap-6 text-[12px] text-gray-600">
//               <a href="#" className="hover:text-[#0067b8] transition-colors">Privacy Policy</a>
//               <a href="#" className="hover:text-[#0067b8] transition-colors">Terms of Service</a>
//               <a href="#" className="hover:text-[#0067b8] transition-colors">Support</a>
//             </div>
            
//             <p className="text-[12px] text-gray-500">
//               © {new Date().getFullYear()} Invoice Generator. All rights reserved.
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import {
  Package, Plus, Search, Edit, Trash2, DollarSign, Tag,
  X, Save, AlertCircle, RefreshCw, ShoppingCart
} from 'lucide-react';

interface Item {
  id: string;
  item_name: string;
  item_description: string;
  item_category: string;
  unit_price: number;
  unit_type: string;
  hsn_code: string;
  tax_rate: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  usage_count?: number;
}

export default function ItemsPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  
  // Form states
  const [formData, setFormData] = useState({
    item_name: '',
    item_description: '',
    item_category: '',
    unit_price: 0,
    unit_type: 'Unit',
    hsn_code: '',
    tax_rate: 18,
    is_active: true
  });
  
  const [formErrors, setFormErrors] = useState<any>({});
  const [submitLoading, setSubmitLoading] = useState(false);

  // Predefined categories
  const categories = [
    'Products',
    'Services',
    'Consulting',
    'Software',
    'Hardware',
    'Maintenance',
    'Training',
    'Other'
  ];

  // Unit types
  const unitTypes = [
    'Unit',
    'Hour',
    'Day',
    'Month',
    'Piece',
    'Box',
    'Kg',
    'Meter',
    'Square Meter',
    'Liter'
  ];

  useEffect(() => {
    checkUser();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '' && categoryFilter === 'all') {
      setFilteredItems(items);
    } else {
      const query = searchQuery.toLowerCase();
      let filtered = items;

      // Filter by search query
      if (query) {
        filtered = filtered.filter(item =>
          item.item_name.toLowerCase().includes(query) ||
          item.item_description?.toLowerCase().includes(query) ||
          item.item_category?.toLowerCase().includes(query) ||
          item.hsn_code?.toLowerCase().includes(query)
        );
      }

      // Filter by category
      if (categoryFilter !== 'all') {
        filtered = filtered.filter(item => item.item_category === categoryFilter);
      }

      setFilteredItems(filtered);
    }
  }, [searchQuery, categoryFilter, items]);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/login');
        return;
      }
      setUser(session.user);
      await fetchItems(session.user.id);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      navigate('/login');
    }
  };

  const fetchItems = async (userId: string) => {
    try {
      const { data: itemsData, error: itemsError } = await supabase
        .from('items')
        .select('*')
        .eq('user_id', userId)
        .order('item_name', { ascending: true });

      if (itemsError) throw itemsError;

      const enrichedItems = (itemsData || []).map(item => ({
        ...item,
        usage_count: 0 // Placeholder
      }));

      setItems(enrichedItems);
      setFilteredItems(enrichedItems);
    } catch (err) {
      console.error('Error fetching items:', err);
      alert('Failed to load items');
    }
  };

  const validateForm = () => {
    const errors: any = {};
    
    if (!formData.item_name.trim()) {
      errors.item_name = 'Item name is required';
    }

    if (formData.unit_price < 0) {
      errors.unit_price = 'Price cannot be negative';
    }

    if (formData.tax_rate < 0 || formData.tax_rate > 100) {
      errors.tax_rate = 'Tax rate must be between 0 and 100';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddItem = async () => {
    if (!validateForm()) return;

    setSubmitLoading(true);
    try {
      const { error } = await supabase
        .from('items')
        .insert([{
          user_id: user.id,
          ...formData
        }]);

      if (error) throw error;

      alert('Item added successfully!');
      setShowAddModal(false);
      resetForm();
      await fetchItems(user.id);
    } catch (err: any) {
      console.error('Error adding item:', err);
      if (err.code === '23505') {
        alert('An item with this name already exists');
      } else {
        alert('Failed to add item. Please try again.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEditItem = async () => {
    if (!validateForm() || !selectedItem) return;

    setSubmitLoading(true);
    try {
      const { error } = await supabase
        .from('items')
        .update(formData)
        .eq('id', selectedItem.id);

      if (error) throw error;

      alert('Item updated successfully!');
      setShowEditModal(false);
      resetForm();
      await fetchItems(user.id);
    } catch (err) {
      console.error('Error updating item:', err);
      alert('Failed to update item. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteItem = async (item: Item) => {
    if (!confirm(`Delete item "${item.item_name}"? This action cannot be undone.`)) return;

    try {
      const { error } = await supabase
        .from('items')
        .delete()
        .eq('id', item.id);

      if (error) throw error;

      alert('Item deleted successfully!');
      await fetchItems(user.id);
    } catch (err) {
      console.error('Error deleting item:', err);
      alert('Failed to delete item. Please try again.');
    }
  };

  const toggleItemStatus = async (item: Item) => {
    try {
      const { error } = await supabase
        .from('items')
        .update({ is_active: !item.is_active })
        .eq('id', item.id);

      if (error) throw error;

      await fetchItems(user.id);
    } catch (err) {
      console.error('Error toggling item status:', err);
      alert('Failed to update item status');
    }
  };

  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  const openEditModal = (item: Item) => {
    setSelectedItem(item);
    setFormData({
      item_name: item.item_name,
      item_description: item.item_description || '',
      item_category: item.item_category || '',
      unit_price: item.unit_price,
      unit_type: item.unit_type || 'Unit',
      hsn_code: item.hsn_code || '',
      tax_rate: item.tax_rate,
      is_active: item.is_active
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({
      item_name: '',
      item_description: '',
      item_category: '',
      unit_price: 0,
      unit_type: 'Unit',
      hsn_code: '',
      tax_rate: 18,
      is_active: true
    });
    setFormErrors({});
    setSelectedItem(null);
  };

  const closeModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    resetForm();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm font-medium">Loading items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-6">
        {/* Items Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#1a2332]">Items & Products</h2>
                <p className="text-xs text-gray-600 mt-0.5">
                  Manage your products and services catalog
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => fetchItems(user.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium"
                >
                  <RefreshCw size={14} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  onClick={openAddModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded transition text-xs font-medium"
                >
                  <Plus size={14} />
                  <span className="hidden sm:inline">Add Item</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-3 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 text-xs bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="w-full">
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package size={28} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-[#1a2332] mb-2">No items yet</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Get started by adding your first item or product.
                </p>
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a2332] text-white text-sm font-semibold rounded hover:bg-[#2a3342] transition"
                >
                  <Plus size={18} />
                  Add Item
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
                            <Package size={14} className="text-gray-400" />
                            Item Name
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Tag size={14} className="text-gray-400" />
                            Category
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <DollarSign size={14} className="text-gray-400" />
                            Price
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Tax Rate
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            HSN Code
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Status
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-right">
                          <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Actions
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredItems.map(item => (
                        <tr 
                          key={item.id} 
                          className={`hover:bg-gray-50 transition ${!item.is_active ? 'opacity-50' : ''}`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-8 h-8 ${item.is_active ? 'bg-gradient-to-br from-[#1a2332] to-[#2a3342]' : 'bg-gray-400'} rounded flex items-center justify-center flex-shrink-0`}>
                                <span className="text-white text-xs font-bold">
                                  {item.item_name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#1a2332] truncate">
                                  {item.item_name}
                                </p>
                                {item.item_description && (
                                  <p className="text-xs text-gray-500 truncate">
                                    {item.item_description.substring(0, 40)}...
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            {item.item_category ? (
                              <span className="inline-flex items-center px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold">
                                {item.item_category}
                              </span>
                            ) : (
                              <span className="text-xs text-gray-400">Uncategorized</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-xs font-bold text-[#1a2332] whitespace-nowrap">
                                ₹{item.unit_price.toLocaleString('en-IN')}
                              </p>
                              <p className="text-xs text-gray-500">per {item.unit_type}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs font-semibold text-gray-700">{item.tax_rate}%</span>
                          </td>
                          <td className="px-4 py-3">
                            {item.hsn_code ? (
                              <span className="text-xs font-mono text-gray-700">{item.hsn_code}</span>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => toggleItemStatus(item)}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                                item.is_active
                                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {item.is_active ? 'Active' : 'Inactive'}
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => openEditModal(item)}
                                className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 rounded text-xs font-medium transition"
                                title="Edit"
                              >
                                <Edit size={12} />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteItem(item)}
                                className="flex items-center gap-1 px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded text-xs font-medium transition"
                                title="Delete"
                              >
                                <Trash2 size={12} />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Cards */}
                <div className="lg:hidden divide-y divide-gray-200">
                  {filteredItems.map(item => (
                    <div
                      key={item.id}
                      className={`p-4 hover:bg-gray-50 transition ${!item.is_active ? 'opacity-50' : ''}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-10 h-10 ${item.is_active ? 'bg-gradient-to-br from-[#1a2332] to-[#2a3342]' : 'bg-gray-400'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white text-sm font-bold">
                              {item.item_name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#1a2332]">
                              {item.item_name}
                            </p>
                            <p className="text-xs text-gray-500">{item.item_category || 'Uncategorized'}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleItemStatus(item)}
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                            item.is_active
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {item.is_active ? 'Active' : 'Inactive'}
                        </button>
                      </div>

                      <div className="space-y-1 mb-3">
                        <p className="text-xs font-bold text-[#1a2332]">
                          ₹{item.unit_price.toLocaleString('en-IN')} per {item.unit_type}
                        </p>
                        <p className="text-xs text-gray-600">Tax: {item.tax_rate}%</p>
                        {item.hsn_code && (
                          <p className="text-xs font-mono text-gray-700">HSN: {item.hsn_code}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-2 bg-amber-50 hover:bg-amber-100 rounded transition"
                        >
                          <Edit size={16} className="text-amber-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item)}
                          className="p-2 bg-red-50 hover:bg-red-100 rounded transition"
                        >
                          <Trash2 size={16} className="text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Table Footer */}
          {filteredItems.length > 0 && (
            <div className="px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-600">
                Showing <span className="font-semibold">{filteredItems.length}</span> of{' '}
                <span className="font-semibold">{items.length}</span> items
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-[#1a2332] text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                {showAddModal ? <Plus size={20} /> : <Edit size={20} />}
                {showAddModal ? 'Add New Item' : 'Edit Item'}
              </h2>
              <button
                onClick={closeModals}
                className="p-1.5 hover:bg-white/20 rounded transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Item Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Item Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.item_name}
                  onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
                  placeholder="Enter item/product name"
                  className={`w-full px-4 py-2.5 text-sm bg-white border ${
                    formErrors.item_name ? 'border-red-300' : 'border-gray-300'
                  } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
                />
                {formErrors.item_name && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {formErrors.item_name}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.item_description}
                  onChange={(e) => setFormData({ ...formData, item_description: e.target.value })}
                  placeholder="Enter item description"
                  rows={2}
                  className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition resize-none"
                />
              </div>

              {/* Category & Unit Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.item_category}
                    onChange={(e) => setFormData({ ...formData, item_category: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Unit Type
                  </label>
                  <select
                    value={formData.unit_type}
                    onChange={(e) => setFormData({ ...formData, unit_type: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
                  >
                    {unitTypes.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Unit Price & Tax Rate */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Unit Price (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.unit_price}
                    onChange={(e) => setFormData({ ...formData, unit_price: parseFloat(e.target.value) || 0 })}
                    min="0"
                    step="0.01"
                    className={`w-full px-4 py-2.5 text-sm bg-white border ${
                      formErrors.unit_price ? 'border-red-300' : 'border-gray-300'
                    } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
                  />
                  {formErrors.unit_price && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {formErrors.unit_price}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tax Rate (%)
                  </label>
                  <select
                    value={formData.tax_rate}
                    onChange={(e) => setFormData({ ...formData, tax_rate: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
                  >
                    <option value={0}>0%</option>
                    <option value={5}>5%</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </div>
              </div>

              {/* HSN Code */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  HSN/SAC Code
                </label>
                <input
                  type="text"
                  value={formData.hsn_code}
                  onChange={(e) => setFormData({ ...formData, hsn_code: e.target.value })}
                  placeholder="e.g., 9983 or 998314"
                  className="w-full px-4 py-2.5 text-sm font-mono bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
                />
              </div>

              {/* Active Status */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded border border-gray-200">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 text-[#1a2332] border-gray-300 rounded focus:ring-[#1a2332]"
                />
                <label htmlFor="is_active" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <ShoppingCart size={16} className="text-gray-600" />
                  Item is active and available for invoicing
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-lg flex items-center justify-end gap-3 border-t border-gray-200">
              <button
                onClick={closeModals}
                className="px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={showAddModal ? handleAddItem : handleEditItem}
                disabled={submitLoading}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded transition flex items-center gap-2 disabled:opacity-50"
              >
                {submitLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    {showAddModal ? 'Add Item' : 'Update Item'}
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
// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { useNavigate, useLocation } from 'react-router-dom';
// // // import { supabase } from '../services/supabaseClient';
// // // import { ArrowLeft, Save, Plus, Trash2, User, Building, Search, ExternalLink, Package, Calendar, FileText } from 'lucide-react';

// // // interface InvoiceItem {
// // //   description: string;
// // //   quantity: number;
// // //   rate: number;
// // //   amount: number;
// // //   tax_rate?: number;
// // // }

// // // interface Client {
// // //   id?: string;
// // //   client_name: string;
// // //   client_email: string;
// // //   client_address: string;
// // //   client_gst: string;
// // // }

// // // interface Organization {
// // //   id: string;
// // //   business_name: string;
// // //   business_email: string;
// // //   business_phone: string;
// // //   business_address: string;
// // //   business_gst: string;
// // //   is_default: boolean;
// // // }

// // // interface Item {
// // //   id: string;
// // //   item_name: string;
// // //   item_description: string;
// // //   unit_price: number;
// // //   unit_type: string;
// // //   tax_rate: number;
// // //   is_active: boolean;
// // // }

// // // export default function InvoiceGeneratorPage() {
// // //   const navigate = useNavigate();
// // //   const location = useLocation();
  
// // //   const preselectedClient = location.state?.client;
// // //   const preselectedOrganization = location.state?.organization;

// // //   // Invoice Data
// // //   const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Date.now()}`);
// // //   const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
// // //   const [dueDate, setDueDate] = useState('');

// // //   // Organizations
// // //   const [organizations, setOrganizations] = useState<Organization[]>([]);
// // //   const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
// // //   const [showOrgDropdown, setShowOrgDropdown] = useState(false);
// // //   const orgInputRef = useRef<HTMLInputElement>(null);
// // //   const orgDropdownRef = useRef<HTMLDivElement>(null);
// // //   const [orgSearchQuery, setOrgSearchQuery] = useState('');
// // //   const [filteredOrganizations, setFilteredOrganizations] = useState<Organization[]>([]);

// // //   // Clients
// // //   const [clients, setClients] = useState<Client[]>([]);
// // //   const [selectedClient, setSelectedClient] = useState<Client | null>(null);
// // //   const [showClientDropdown, setShowClientDropdown] = useState(false);
// // //   const clientInputRef = useRef<HTMLInputElement>(null);
// // //   const clientDropdownRef = useRef<HTMLDivElement>(null);
// // //   const [clientSearchQuery, setClientSearchQuery] = useState('');
// // //   const [filteredClients, setFilteredClients] = useState<Client[]>([]);

// // //   // Items/Products
// // //   const [availableItems, setAvailableItems] = useState<Item[]>([]);
// // //   const [items, setItems] = useState<InvoiceItem[]>([
// // //     { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }
// // //   ]);

// // //   // Item dropdown refs for each row
// // //   const [itemDropdowns, setItemDropdowns] = useState<{[key: number]: boolean}>({});
// // //   const [itemSearchQueries, setItemSearchQueries] = useState<{[key: number]: string}>({});

// // //   // GST Settings
// // //   const [gstRate, setGstRate] = useState(18);
// // //   const [notes, setNotes] = useState('');
// // //   const [loading, setLoading] = useState(false);

// // //   // Calculations
// // //   const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
// // //   const gstAmount = (subtotal * gstRate) / 100;
// // //   const total = subtotal + gstAmount;

// // //   useEffect(() => {
// // //     fetchOrganizations();
// // //     fetchClients();
// // //     fetchAvailableItems();
// // //   }, []);

// // //   useEffect(() => {
// // //     if (preselectedOrganization) {
// // //       setSelectedOrganization(preselectedOrganization);
// // //       setOrgSearchQuery(preselectedOrganization.business_name);
// // //     }
// // //   }, [preselectedOrganization]);

// // //   useEffect(() => {
// // //     if (preselectedClient) {
// // //       setSelectedClient(preselectedClient);
// // //       setClientSearchQuery(preselectedClient.client_name);
// // //     }
// // //   }, [preselectedClient]);

// // //   useEffect(() => {
// // //     if (orgSearchQuery.trim() === '') {
// // //       setFilteredOrganizations(organizations);
// // //     } else {
// // //       const filtered = organizations.filter(org =>
// // //         org.business_name.toLowerCase().includes(orgSearchQuery.toLowerCase())
// // //       );
// // //       setFilteredOrganizations(filtered);
// // //     }
// // //   }, [orgSearchQuery, organizations]);

// // //   useEffect(() => {
// // //     if (clientSearchQuery.trim() === '') {
// // //       setFilteredClients(clients);
// // //     } else {
// // //       const filtered = clients.filter(client =>
// // //         client.client_name.toLowerCase().includes(clientSearchQuery.toLowerCase())
// // //       );
// // //       setFilteredClients(filtered);
// // //     }
// // //   }, [clientSearchQuery, clients]);

// // //   useEffect(() => {
// // //     const handleClickOutside = (event: MouseEvent) => {
// // //       if (
// // //         orgDropdownRef.current &&
// // //         !orgDropdownRef.current.contains(event.target as Node) &&
// // //         orgInputRef.current &&
// // //         !orgInputRef.current.contains(event.target as Node)
// // //       ) {
// // //         setShowOrgDropdown(false);
// // //       }
// // //       if (
// // //         clientDropdownRef.current &&
// // //         !clientDropdownRef.current.contains(event.target as Node) &&
// // //         clientInputRef.current &&
// // //         !clientInputRef.current.contains(event.target as Node)
// // //       ) {
// // //         setShowClientDropdown(false);
// // //       }
// // //     };

// // //     document.addEventListener('mousedown', handleClickOutside);
// // //     return () => document.removeEventListener('mousedown', handleClickOutside);
// // //   }, []);

// // //   const fetchOrganizations = async () => {
// // //     try {
// // //       const { data: { user } } = await supabase.auth.getUser();
// // //       if (!user) return;

// // //       const { data, error } = await supabase
// // //         .from('organizations')
// // //         .select('*')
// // //         .eq('user_id', user.id)
// // //         .order('is_default', { ascending: false })
// // //         .order('business_name', { ascending: true });

// // //       if (error) throw error;
// // //       setOrganizations(data || []);
      
// // //       const defaultOrg = (data || []).find((org: Organization) => org.is_default);
// // //       if (defaultOrg && !preselectedOrganization) {
// // //         setSelectedOrganization(defaultOrg);
// // //         setOrgSearchQuery(defaultOrg.business_name);
// // //       }
// // //     } catch (err) {
// // //       console.error('Error fetching organizations:', err);
// // //     }
// // //   };

// // //   const fetchClients = async () => {
// // //     try {
// // //       const { data: { user } } = await supabase.auth.getUser();
// // //       if (!user) return;

// // //       const { data, error } = await supabase
// // //         .from('clients')
// // //         .select('*')
// // //         .eq('user_id', user.id)
// // //         .order('client_name', { ascending: true});

// // //       if (error) throw error;
// // //       setClients(data || []);
// // //     } catch (err) {
// // //       console.error('Error fetching clients:', err);
// // //     }
// // //   };

// // //   const fetchAvailableItems = async () => {
// // //     try {
// // //       const { data: { user } } = await supabase.auth.getUser();
// // //       if (!user) return;

// // //       const { data, error } = await supabase
// // //         .from('items')
// // //         .select('*')
// // //         .eq('user_id', user.id)
// // //         .eq('is_active', true)
// // //         .order('item_name', { ascending: true });

// // //       if (error) throw error;
// // //       setAvailableItems(data || []);
// // //     } catch (err) {
// // //       console.error('Error fetching items:', err);
// // //     }
// // //   };

// // //   const selectOrganization = (org: Organization) => {
// // //     setSelectedOrganization(org);
// // //     setOrgSearchQuery(org.business_name);
// // //     setShowOrgDropdown(false);
// // //   };

// // //   const selectClient = (client: Client) => {
// // //     setSelectedClient(client);
// // //     setClientSearchQuery(client.client_name);
// // //     setShowClientDropdown(false);
// // //   };

// // //   const selectItemForRow = (index: number, item: Item) => {
// // //     const newItems = [...items];
// // //     newItems[index] = {
// // //       description: `${item.item_name}${item.item_description ? ' - ' + item.item_description : ''}`,
// // //       quantity: 1,
// // //       rate: item.unit_price,
// // //       amount: item.unit_price,
// // //       tax_rate: item.tax_rate
// // //     };
// // //     setItems(newItems);
// // //     setItemDropdowns({...itemDropdowns, [index]: false});
// // //     setItemSearchQueries({...itemSearchQueries, [index]: item.item_name});
// // //   };

// // //   const addItem = () => {
// // //     setItems([...items, { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }]);
// // //   };

// // //   const removeItem = (index: number) => {
// // //     if (items.length > 1) {
// // //       setItems(items.filter((_, i) => i !== index));
// // //     }
// // //   };

// // //   const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
// // //     const newItems = [...items];
// // //     newItems[index] = { ...newItems[index], [field]: value };
    
// // //     if (field === 'quantity' || field === 'rate') {
// // //       newItems[index].amount = newItems[index].quantity * newItems[index].rate;
// // //     }
    
// // //     setItems(newItems);
// // //   };

// // //   const getFilteredItemsForRow = (index: number) => {
// // //     const query = itemSearchQueries[index] || '';
// // //     if (!query) return availableItems;
// // //     return availableItems.filter(item =>
// // //       item.item_name.toLowerCase().includes(query.toLowerCase()) ||
// // //       item.item_description?.toLowerCase().includes(query.toLowerCase())
// // //     );
// // //   };

// // //   const saveInvoice = async () => {
// // //     if (!selectedOrganization) {
// // //       alert('Please select an organization');
// // //       return;
// // //     }

// // //     if (!selectedClient) {
// // //       alert('Please select a client');
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     try {
// // //       const { data: { user } } = await supabase.auth.getUser();
      
// // //       if (!user) {
// // //         alert('Please log in to save invoices');
// // //         navigate('/login');
// // //         return;
// // //       }

// // //       const invoiceData = {
// // //         user_id: user.id,
// // //         invoice_number: invoiceNumber,
// // //         invoice_date: invoiceDate,
// // //         due_date: dueDate || null,
        
// // //         business_name: selectedOrganization.business_name,
// // //         business_gst: selectedOrganization.business_gst,
// // //         business_address: selectedOrganization.business_address,
// // //         business_email: selectedOrganization.business_email,
// // //         business_phone: selectedOrganization.business_phone,
        
// // //         client_name: selectedClient.client_name,
// // //         client_email: selectedClient.client_email,
// // //         client_address: selectedClient.client_address,
// // //         client_gst: selectedClient.client_gst,
        
// // //         items: items,
// // //         service_description: items.map(i => i.description).join(', '),
        
// // //         subtotal: subtotal,
// // //         gst_rate: gstRate,
// // //         gst_amount: gstAmount,
// // //         total_amount: total,
        
// // //         notes: notes,
// // //         status: 'draft',
// // //         payment_status: 'unpaid'
// // //       };

// // //       const { data, error } = await supabase
// // //         .from('invoices')
// // //         .insert([invoiceData])
// // //         .select();

// // //       if (error) throw error;

// // //       alert('Invoice saved successfully!');
// // //       navigate('/dashboard');
// // //     } catch (err) {
// // //       console.error('Error saving invoice:', err);
// // //       alert('Failed to save invoice. Please try again.');
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gray-50">
// // //       <div className="max-w-[1400px] mx-auto p-6">
// // //         {/* Header */}
// // //         <div className="flex items-center justify-between mb-6">
// // //           <div>
// // //             <h1 className="text-2xl font-bold text-[#1a2332] mb-1">Create New Invoice</h1>
// // //             <p className="text-sm text-gray-600">Fill in the details below to create your invoice</p>
// // //           </div>
// // //           <button
// // //             onClick={() => navigate('/dashboard')}
// // //             className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition"
// // //           >
// // //             <ArrowLeft size={16} />
// // //             Back to Dashboard
// // //           </button>
// // //         </div>

// // //         <div className="space-y-6">
// // //           {/* Organization and Client Selection Row */}
// // //           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// // //             {/* Business Selection */}
// // //             <div className="bg-white border border-gray-200 rounded-lg p-6">
// // //               <div className="flex items-center justify-between mb-4">
// // //                 <h2 className="text-base font-bold text-[#1a2332] flex items-center gap-2">
// // //                   <Building size={18} className="text-gray-600" />
// // //                   Your Business
// // //                 </h2>
// // //                 <button
// // //                   onClick={() => navigate('/organizations')}
// // //                   className="flex items-center gap-1 text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
// // //                 >
// // //                   <ExternalLink size={12} />
// // //                   Manage
// // //                 </button>
// // //               </div>

// // //               <div className="relative">
// // //                 <label className="block text-sm font-semibold text-gray-700 mb-2">
// // //                   Select Organization <span className="text-red-500">*</span>
// // //                 </label>
// // //                 <div className="relative">
// // //                   <input
// // //                     ref={orgInputRef}
// // //                     type="text"
// // //                     value={orgSearchQuery}
// // //                     onChange={(e) => setOrgSearchQuery(e.target.value)}
// // //                     onFocus={() => setShowOrgDropdown(true)}
// // //                     placeholder="Search your business..."
// // //                     className="w-full px-4 py-2.5 pr-10 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                   />
// // //                   <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
// // //                 </div>

// // //                 {showOrgDropdown && filteredOrganizations.length > 0 && (
// // //                   <div
// // //                     ref={orgDropdownRef}
// // //                     className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
// // //                   >
// // //                     {filteredOrganizations.map((org) => (
// // //                       <div
// // //                         key={org.id}
// // //                         onClick={() => selectOrganization(org)}
// // //                         className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
// // //                       >
// // //                         <div className="text-sm font-semibold text-[#1a2332] flex items-center justify-between">
// // //                           {org.business_name}
// // //                           {org.is_default && (
// // //                             <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Default</span>
// // //                           )}
// // //                         </div>
// // //                         {org.business_email && (
// // //                           <p className="text-xs text-gray-500 mt-1">{org.business_email}</p>
// // //                         )}
// // //                       </div>
// // //                     ))}
// // //                   </div>
// // //                 )}

// // //                 {selectedOrganization && (
// // //                   <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
// // //                     <p className="text-sm font-bold text-[#1a2332] mb-2">{selectedOrganization.business_name}</p>
// // //                     {selectedOrganization.business_email && (
// // //                       <p className="text-xs text-gray-600 mb-1">📧 {selectedOrganization.business_email}</p>
// // //                     )}
// // //                     {selectedOrganization.business_phone && (
// // //                       <p className="text-xs text-gray-600 mb-1">📞 {selectedOrganization.business_phone}</p>
// // //                     )}
// // //                     {selectedOrganization.business_gst && (
// // //                       <p className="text-xs text-gray-600 font-mono">GST: {selectedOrganization.business_gst}</p>
// // //                     )}
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             </div>

// // //             {/* Client Selection */}
// // //             <div className="bg-white border border-gray-200 rounded-lg p-6">
// // //               <div className="flex items-center justify-between mb-4">
// // //                 <h2 className="text-base font-bold text-[#1a2332] flex items-center gap-2">
// // //                   <User size={18} className="text-gray-600" />
// // //                   Client Details
// // //                 </h2>
// // //                 <button
// // //                   onClick={() => navigate('/clients')}
// // //                   className="flex items-center gap-1 text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
// // //                 >
// // //                   <ExternalLink size={12} />
// // //                   Manage
// // //                 </button>
// // //               </div>

// // //               <div className="relative">
// // //                 <label className="block text-sm font-semibold text-gray-700 mb-2">
// // //                   Select Client <span className="text-red-500">*</span>
// // //                 </label>
// // //                 <div className="relative">
// // //                   <input
// // //                     ref={clientInputRef}
// // //                     type="text"
// // //                     value={clientSearchQuery}
// // //                     onChange={(e) => setClientSearchQuery(e.target.value)}
// // //                     onFocus={() => setShowClientDropdown(true)}
// // //                     placeholder="Search client..."
// // //                     className="w-full px-4 py-2.5 pr-10 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                   />
// // //                   <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
// // //                 </div>

// // //                 {showClientDropdown && filteredClients.length > 0 && (
// // //                   <div
// // //                     ref={clientDropdownRef}
// // //                     className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
// // //                   >
// // //                     {filteredClients.map((client) => (
// // //                       <div
// // //                         key={client.id}
// // //                         onClick={() => selectClient(client)}
// // //                         className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
// // //                       >
// // //                         <div className="text-sm font-semibold text-[#1a2332]">{client.client_name}</div>
// // //                         {client.client_email && (
// // //                           <div className="text-xs text-gray-500 mt-1">{client.client_email}</div>
// // //                         )}
// // //                       </div>
// // //                     ))}
// // //                   </div>
// // //                 )}

// // //                 {selectedClient && (
// // //                   <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
// // //                     <p className="text-sm font-bold text-[#1a2332] mb-2">{selectedClient.client_name}</p>
// // //                     {selectedClient.client_email && (
// // //                       <p className="text-xs text-gray-600 mb-1">📧 {selectedClient.client_email}</p>
// // //                     )}
// // //                     {selectedClient.client_address && (
// // //                       <p className="text-xs text-gray-600 mb-1">📍 {selectedClient.client_address}</p>
// // //                     )}
// // //                     {selectedClient.client_gst && (
// // //                       <p className="text-xs text-gray-600 font-mono">GST: {selectedClient.client_gst}</p>
// // //                     )}
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Invoice Details */}
// // //           <div className="bg-white border border-gray-200 rounded-lg p-6">
// // //             <h2 className="text-base font-bold text-[#1a2332] mb-4 flex items-center gap-2">
// // //               <Calendar size={18} className="text-gray-600" />
// // //               Invoice Information
// // //             </h2>
// // //             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// // //               <div>
// // //                 <label className="block text-sm font-semibold text-gray-700 mb-2">Invoice Number</label>
// // //                 <input
// // //                   type="text"
// // //                   value={invoiceNumber}
// // //                   onChange={(e) => setInvoiceNumber(e.target.value)}
// // //                   className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label className="block text-sm font-semibold text-gray-700 mb-2">Invoice Date</label>
// // //                 <input
// // //                   type="date"
// // //                   value={invoiceDate}
// // //                   onChange={(e) => setInvoiceDate(e.target.value)}
// // //                   className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label className="block text-sm font-semibold text-gray-700 mb-2">Due Date (Optional)</label>
// // //                 <input
// // //                   type="date"
// // //                   value={dueDate}
// // //                   onChange={(e) => setDueDate(e.target.value)}
// // //                   className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                 />
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Items Section */}
// // //           <div className="bg-white border border-gray-200 rounded-lg p-6">
// // //             <div className="flex items-center justify-between mb-5">
// // //               <h2 className="text-base font-bold text-[#1a2332] flex items-center gap-2">
// // //                 <Package size={18} className="text-gray-600" />
// // //                 Items / Services
// // //               </h2>
// // //               <div className="flex items-center gap-3">
// // //                 <button
// // //                   onClick={() => navigate('/items')}
// // //                   className="flex items-center gap-1 text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
// // //                 >
// // //                   <ExternalLink size={12} />
// // //                   Manage Items
// // //                 </button>
// // //                 <button
// // //                   onClick={addItem}
// // //                   className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded transition"
// // //                 >
// // //                   <Plus size={16} />
// // //                   Add Item
// // //                 </button>
// // //               </div>
// // //             </div>

// // //             <div className="space-y-4">
// // //               {items.map((item, index) => (
// // //                 <div key={index} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
// // //                   <div className="grid grid-cols-1 gap-4">
// // //                     {/* Description Row */}
// // //                     <div className="relative">
// // //                       <label className="block text-sm font-semibold text-gray-700 mb-2">
// // //                         Item Description
// // //                       </label>
// // //                       <div className="relative">
// // //                         <input
// // //                           type="text"
// // //                           value={item.description}
// // //                           onChange={(e) => {
// // //                             updateItem(index, 'description', e.target.value);
// // //                             setItemSearchQueries({...itemSearchQueries, [index]: e.target.value});
// // //                           }}
// // //                           onFocus={() => setItemDropdowns({...itemDropdowns, [index]: true})}
// // //                           placeholder="Type to search items or enter custom description..."
// // //                           className="w-full px-4 py-2.5 pr-10 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                         />
// // //                         <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
// // //                       </div>
                      
// // //                       {itemDropdowns[index] && getFilteredItemsForRow(index).length > 0 && (
// // //                         <div className="absolute z-40 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
// // //                           {getFilteredItemsForRow(index).map((availableItem) => (
// // //                             <div
// // //                               key={availableItem.id}
// // //                               onClick={() => selectItemForRow(index, availableItem)}
// // //                               className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
// // //                             >
// // //                               <div className="text-sm font-semibold text-[#1a2332]">{availableItem.item_name}</div>
// // //                               {availableItem.item_description && (
// // //                                 <div className="text-xs text-gray-500 mt-0.5">{availableItem.item_description}</div>
// // //                               )}
// // //                               <div className="text-xs text-gray-600 flex items-center gap-3 mt-1">
// // //                                 <span className="font-medium">₹{availableItem.unit_price.toLocaleString('en-IN')} / {availableItem.unit_type}</span>
// // //                                 <span className="bg-blue-50 px-2 py-0.5 rounded text-blue-700 font-medium">{availableItem.tax_rate}% GST</span>
// // //                               </div>
// // //                             </div>
// // //                           ))}
// // //                         </div>
// // //                       )}
// // //                     </div>

// // //                     {/* Quantity, Rate, Amount Row */}
// // //                     <div className="grid grid-cols-12 gap-3 items-end">
// // //                       <div className="col-span-3">
// // //                         <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
// // //                         <input
// // //                           type="number"
// // //                           value={item.quantity}
// // //                           onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
// // //                           min="1"
// // //                           className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                         />
// // //                       </div>
// // //                       <div className="col-span-4">
// // //                         <label className="block text-sm font-semibold text-gray-700 mb-2">Rate (₹)</label>
// // //                         <input
// // //                           type="number"
// // //                           value={item.rate}
// // //                           onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
// // //                           min="0"
// // //                           step="0.01"
// // //                           className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition"
// // //                         />
// // //                       </div>
// // //                       <div className="col-span-4">
// // //                         <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
// // //                         <input
// // //                           type="text"
// // //                           value={`₹${item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
// // //                           disabled
// // //                           className="w-full px-4 py-2.5 text-sm bg-gray-100 border border-gray-300 rounded font-bold text-[#1a2332]"
// // //                         />
// // //                       </div>
// // //                       <div className="col-span-1">
// // //                         <button
// // //                           onClick={() => removeItem(index)}
// // //                           className="w-full p-2.5 text-red-600 hover:bg-red-50 rounded transition"
// // //                           disabled={items.length === 1}
// // //                           title="Remove item"
// // //                         >
// // //                           <Trash2 size={18} />
// // //                         </button>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </div>

// // //           {/* Summary and Actions */}
// // //           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// // //             {/* Notes */}
// // //             <div className="bg-white border border-gray-200 rounded-lg p-6">
// // //               <label className="block text-base font-bold text-[#1a2332] mb-3">Additional Notes (Optional)</label>
// // //               <textarea
// // //                 value={notes}
// // //                 onChange={(e) => setNotes(e.target.value)}
// // //                 placeholder="Add any payment terms, thank you notes, or other information..."
// // //                 rows={6}
// // //                 className="w-full px-4 py-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition resize-none"
// // //               />
// // //             </div>

// // //             {/* Summary */}
// // //             <div className="bg-white border border-gray-200 rounded-lg p-6">
// // //               <h2 className="text-base font-bold text-[#1a2332] mb-4 flex items-center gap-2">
// // //                 <FileText size={18} className="text-gray-600" />
// // //                 Invoice Summary
// // //               </h2>
              
// // //               <div className="space-y-4 mb-6">
// // //                 <div className="flex justify-between items-center py-3 border-b border-gray-200">
// // //                   <span className="text-sm font-medium text-gray-600">Subtotal</span>
// // //                   <span className="text-base font-bold text-[#1a2332]">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
// // //                 </div>
                
// // //                 <div className="flex justify-between items-center py-3 border-b border-gray-200">
// // //                   <div className="flex items-center gap-2">
// // //                     <span className="text-sm font-medium text-gray-600">GST</span>
// // //                     <select
// // //                       value={gstRate}
// // //                       onChange={(e) => setGstRate(parseFloat(e.target.value))}
// // //                       className="text-sm bg-gray-100 border border-gray-300 rounded px-2 py-1 font-medium"
// // //                     >
// // //                       <option value={0}>0%</option>
// // //                       <option value={5}>5%</option>
// // //                       <option value={12}>12%</option>
// // //                       <option value={18}>18%</option>
// // //                       <option value={28}>28%</option>
// // //                     </select>
// // //                   </div>
// // //                   <span className="text-base font-bold text-[#1a2332]">₹{gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
// // //                 </div>
                
// // //                 <div className="flex justify-between items-center pt-4">
// // //                   <span className="text-lg font-bold text-[#1a2332]">Total Amount</span>
// // //                   <span className="text-3xl font-bold text-[#1a2332]">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
// // //                 </div>
// // //               </div>

// // //               <button
// // //                 onClick={saveInvoice}
// // //                 disabled={loading}
// // //                 className="w-full py-3.5 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded text-base font-bold transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
// // //               >
// // //                 {loading ? (
// // //                   <>
// // //                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
// // //                     Saving Invoice...
// // //                   </>
// // //                 ) : (
// // //                   <>
// // //                     <Save size={18} />
// // //                     Save Invoice
// // //                   </>
// // //                 )}
// // //               </button>

// // //               <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
// // //                 <p className="text-xs text-gray-700">
// // //                   <span className="font-semibold">💡 Tip:</span> Invoice will be saved as draft. You can edit or finalize it later from the dashboard.
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import React, { useState, useEffect, useRef } from 'react';
// // import { useNavigate, useLocation } from 'react-router-dom';
// // import { supabase } from '../services/supabaseClient';
// // import { ArrowLeft, Save, Plus, Trash2, User, Building, Search, ExternalLink, Package, Calendar, FileText, ChevronDown, ChevronUp } from 'lucide-react';

// // interface InvoiceItem {
// //   description: string;
// //   quantity: number;
// //   rate: number;
// //   amount: number;
// //   tax_rate?: number;
// // }

// // interface Client {
// //   id?: string;
// //   client_name: string;
// //   client_email: string;
// //   client_address: string;
// //   client_gst: string;
// // }

// // interface Organization {
// //   id: string;
// //   business_name: string;
// //   business_email: string;
// //   business_phone: string;
// //   business_address: string;
// //   business_gst: string;
// //   is_default: boolean;
// // }

// // interface Item {
// //   id: string;
// //   item_name: string;
// //   item_description: string;
// //   unit_price: number;
// //   unit_type: string;
// //   tax_rate: number;
// //   is_active: boolean;
// // }

// // export default function InvoiceGeneratorPage() {
// //   const navigate = useNavigate();
// //   const location = useLocation();
  
// //   const preselectedClient = location.state?.client;
// //   const preselectedOrganization = location.state?.organization;

// //   // Collapse states
// //   const [orgExpanded, setOrgExpanded] = useState(false);
// //   const [clientExpanded, setClientExpanded] = useState(false);
// //   const [itemsExpanded, setItemsExpanded] = useState(true);

// //   // Invoice Data
// //   const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Date.now()}`);
// //   const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
// //   const [dueDate, setDueDate] = useState('');

// //   // Organizations
// //   const [organizations, setOrganizations] = useState<Organization[]>([]);
// //   const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
// //   const [showOrgDropdown, setShowOrgDropdown] = useState(false);
// //   const orgInputRef = useRef<HTMLInputElement>(null);
// //   const orgDropdownRef = useRef<HTMLDivElement>(null);
// //   const [orgSearchQuery, setOrgSearchQuery] = useState('');
// //   const [filteredOrganizations, setFilteredOrganizations] = useState<Organization[]>([]);

// //   // Clients
// //   const [clients, setClients] = useState<Client[]>([]);
// //   const [selectedClient, setSelectedClient] = useState<Client | null>(null);
// //   const [showClientDropdown, setShowClientDropdown] = useState(false);
// //   const clientInputRef = useRef<HTMLInputElement>(null);
// //   const clientDropdownRef = useRef<HTMLDivElement>(null);
// //   const [clientSearchQuery, setClientSearchQuery] = useState('');
// //   const [filteredClients, setFilteredClients] = useState<Client[]>([]);

// //   // Items/Products
// //   const [availableItems, setAvailableItems] = useState<Item[]>([]);
// //   const [items, setItems] = useState<InvoiceItem[]>([
// //     { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }
// //   ]);

// //   // Item dropdown refs for each row
// //   const [itemDropdowns, setItemDropdowns] = useState<{[key: number]: boolean}>({});
// //   const [itemSearchQueries, setItemSearchQueries] = useState<{[key: number]: string}>({});

// //   // GST Settings
// //   const [gstRate, setGstRate] = useState(18);
// //   const [notes, setNotes] = useState('');
// //   const [loading, setLoading] = useState(false);

// //   // Calculations
// //   const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
// //   const gstAmount = (subtotal * gstRate) / 100;
// //   const total = subtotal + gstAmount;

// //   useEffect(() => {
// //     fetchOrganizations();
// //     fetchClients();
// //     fetchAvailableItems();
// //   }, []);

// //   useEffect(() => {
// //     if (preselectedOrganization) {
// //       setSelectedOrganization(preselectedOrganization);
// //       setOrgSearchQuery(preselectedOrganization.business_name);
// //     }
// //   }, [preselectedOrganization]);

// //   useEffect(() => {
// //     if (preselectedClient) {
// //       setSelectedClient(preselectedClient);
// //       setClientSearchQuery(preselectedClient.client_name);
// //     }
// //   }, [preselectedClient]);

// //   useEffect(() => {
// //     if (orgSearchQuery.trim() === '') {
// //       setFilteredOrganizations(organizations);
// //     } else {
// //       const filtered = organizations.filter(org =>
// //         org.business_name.toLowerCase().includes(orgSearchQuery.toLowerCase())
// //       );
// //       setFilteredOrganizations(filtered);
// //     }
// //   }, [orgSearchQuery, organizations]);

// //   useEffect(() => {
// //     if (clientSearchQuery.trim() === '') {
// //       setFilteredClients(clients);
// //     } else {
// //       const filtered = clients.filter(client =>
// //         client.client_name.toLowerCase().includes(clientSearchQuery.toLowerCase())
// //       );
// //       setFilteredClients(filtered);
// //     }
// //   }, [clientSearchQuery, clients]);

// //   useEffect(() => {
// //     const handleClickOutside = (event: MouseEvent) => {
// //       if (
// //         orgDropdownRef.current &&
// //         !orgDropdownRef.current.contains(event.target as Node) &&
// //         orgInputRef.current &&
// //         !orgInputRef.current.contains(event.target as Node)
// //       ) {
// //         setShowOrgDropdown(false);
// //       }
// //       if (
// //         clientDropdownRef.current &&
// //         !clientDropdownRef.current.contains(event.target as Node) &&
// //         clientInputRef.current &&
// //         !clientInputRef.current.contains(event.target as Node)
// //       ) {
// //         setShowClientDropdown(false);
// //       }
// //     };

// //     document.addEventListener('mousedown', handleClickOutside);
// //     return () => document.removeEventListener('mousedown', handleClickOutside);
// //   }, []);

// //   const fetchOrganizations = async () => {
// //     try {
// //       const { data: { user } } = await supabase.auth.getUser();
// //       if (!user) return;

// //       const { data, error } = await supabase
// //         .from('organizations')
// //         .select('*')
// //         .eq('user_id', user.id)
// //         .order('is_default', { ascending: false })
// //         .order('business_name', { ascending: true });

// //       if (error) throw error;
// //       setOrganizations(data || []);
      
// //       const defaultOrg = (data || []).find((org: Organization) => org.is_default);
// //       if (defaultOrg && !preselectedOrganization) {
// //         setSelectedOrganization(defaultOrg);
// //         setOrgSearchQuery(defaultOrg.business_name);
// //       }
// //     } catch (err) {
// //       console.error('Error fetching organizations:', err);
// //     }
// //   };

// //   const fetchClients = async () => {
// //     try {
// //       const { data: { user } } = await supabase.auth.getUser();
// //       if (!user) return;

// //       const { data, error } = await supabase
// //         .from('clients')
// //         .select('*')
// //         .eq('user_id', user.id)
// //         .order('client_name', { ascending: true});

// //       if (error) throw error;
// //       setClients(data || []);
// //     } catch (err) {
// //       console.error('Error fetching clients:', err);
// //     }
// //   };

// //   const fetchAvailableItems = async () => {
// //     try {
// //       const { data: { user } } = await supabase.auth.getUser();
// //       if (!user) return;

// //       const { data, error } = await supabase
// //         .from('items')
// //         .select('*')
// //         .eq('user_id', user.id)
// //         .eq('is_active', true)
// //         .order('item_name', { ascending: true });

// //       if (error) throw error;
// //       setAvailableItems(data || []);
// //     } catch (err) {
// //       console.error('Error fetching items:', err);
// //     }
// //   };

// //   const selectOrganization = (org: Organization) => {
// //     setSelectedOrganization(org);
// //     setOrgSearchQuery(org.business_name);
// //     setShowOrgDropdown(false);
// //   };

// //   const selectClient = (client: Client) => {
// //     setSelectedClient(client);
// //     setClientSearchQuery(client.client_name);
// //     setShowClientDropdown(false);
// //   };

// //   const selectItemForRow = (index: number, item: Item) => {
// //     const newItems = [...items];
// //     newItems[index] = {
// //       description: `${item.item_name}${item.item_description ? ' - ' + item.item_description : ''}`,
// //       quantity: 1,
// //       rate: item.unit_price,
// //       amount: item.unit_price,
// //       tax_rate: item.tax_rate
// //     };
// //     setItems(newItems);
// //     setItemDropdowns({...itemDropdowns, [index]: false});
// //     setItemSearchQueries({...itemSearchQueries, [index]: item.item_name});
// //   };

// //   const addItem = () => {
// //     setItems([...items, { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }]);
// //   };

// //   const removeItem = (index: number) => {
// //     if (items.length > 1) {
// //       setItems(items.filter((_, i) => i !== index));
// //     }
// //   };

// //   const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
// //     const newItems = [...items];
// //     newItems[index] = { ...newItems[index], [field]: value };
    
// //     if (field === 'quantity' || field === 'rate') {
// //       newItems[index].amount = newItems[index].quantity * newItems[index].rate;
// //     }
    
// //     setItems(newItems);
// //   };

// //   const getFilteredItemsForRow = (index: number) => {
// //     const query = itemSearchQueries[index] || '';
// //     if (!query) return availableItems;
// //     return availableItems.filter(item =>
// //       item.item_name.toLowerCase().includes(query.toLowerCase()) ||
// //       item.item_description?.toLowerCase().includes(query.toLowerCase())
// //     );
// //   };

// //   const saveInvoice = async () => {
// //     if (!selectedOrganization) {
// //       alert('Please select an organization');
// //       return;
// //     }

// //     if (!selectedClient) {
// //       alert('Please select a client');
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const { data: { user } } = await supabase.auth.getUser();
      
// //       if (!user) {
// //         alert('Please log in to save invoices');
// //         navigate('/login');
// //         return;
// //       }

// //       const invoiceData = {
// //         user_id: user.id,
// //         invoice_number: invoiceNumber,
// //         invoice_date: invoiceDate,
// //         due_date: dueDate || null,
        
// //         business_name: selectedOrganization.business_name,
// //         business_gst: selectedOrganization.business_gst,
// //         business_address: selectedOrganization.business_address,
// //         business_email: selectedOrganization.business_email,
// //         business_phone: selectedOrganization.business_phone,
        
// //         client_name: selectedClient.client_name,
// //         client_email: selectedClient.client_email,
// //         client_address: selectedClient.client_address,
// //         client_gst: selectedClient.client_gst,
        
// //         items: items,
// //         service_description: items.map(i => i.description).join(', '),
        
// //         subtotal: subtotal,
// //         gst_rate: gstRate,
// //         gst_amount: gstAmount,
// //         total_amount: total,
        
// //         notes: notes,
// //         status: 'draft',
// //         payment_status: 'unpaid'
// //       };

// //       const { data, error } = await supabase
// //         .from('invoices')
// //         .insert([invoiceData])
// //         .select();

// //       if (error) throw error;

// //       alert('Invoice saved successfully!');
// //       navigate('/dashboard');
// //     } catch (err) {
// //       console.error('Error saving invoice:', err);
// //       alert('Failed to save invoice. Please try again.');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <div className="max-w-[1400px] mx-auto p-4">
// //         {/* Compact Header */}
// //         <div className="flex items-center justify-between mb-4">
// //           <h1 className="text-xl font-bold text-[#1a2332]">Create Invoice</h1>
// //           <button
// //             onClick={() => navigate('/dashboard')}
// //             className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition"
// //           >
// //             <ArrowLeft size={14} />
// //             Back
// //           </button>
// //         </div>

// //         <div className="space-y-3">
// //           {/* Compact Invoice Details - Always visible */}
// //           <div className="bg-white border border-gray-200 rounded-lg p-4">
// //             <div className="grid grid-cols-3 gap-3">
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-700 mb-1">Invoice #</label>
// //                 <input
// //                   type="text"
// //                   value={invoiceNumber}
// //                   onChange={(e) => setInvoiceNumber(e.target.value)}
// //                   className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-700 mb-1">Date</label>
// //                 <input
// //                   type="date"
// //                   value={invoiceDate}
// //                   onChange={(e) => setInvoiceDate(e.target.value)}
// //                   className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-700 mb-1">Due Date</label>
// //                 <input
// //                   type="date"
// //                   value={dueDate}
// //                   onChange={(e) => setDueDate(e.target.value)}
// //                   className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                 />
// //               </div>
// //             </div>
// //           </div>

// //           {/* Organization & Client in one row */}
// //           <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
// //             {/* Collapsible Organization Section */}
// //             <div className="bg-white border border-gray-200 rounded-lg">
// //               <button
// //                 onClick={() => setOrgExpanded(!orgExpanded)}
// //                 className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
// //               >
// //                 <div className="flex items-center gap-2">
// //                   <Building size={16} className="text-gray-600" />
// //                   <span className="text-sm font-bold text-[#1a2332]">
// //                     {selectedOrganization ? selectedOrganization.business_name : 'Select Organization *'}
// //                   </span>
// //                   {selectedOrganization && !orgExpanded && (
// //                     <span className="text-xs text-gray-500">({selectedOrganization.business_gst})</span>
// //                   )}
// //                 </div>
// //                 <div className="flex items-center gap-2">
// //                   <button
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       navigate('/organizations');
// //                     }}
// //                     className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
// //                   >
// //                     <ExternalLink size={12} />
// //                   </button>
// //                   {orgExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// //                 </div>
// //               </button>

// //               {orgExpanded && (
// //                 <div className="p-3 pt-0 border-t border-gray-100">
// //                   <div className="relative mb-2">
// //                     <input
// //                       ref={orgInputRef}
// //                       type="text"
// //                       value={orgSearchQuery}
// //                       onChange={(e) => setOrgSearchQuery(e.target.value)}
// //                       onFocus={() => setShowOrgDropdown(true)}
// //                       placeholder="Search..."
// //                       className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                     />
// //                     <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   </div>

// //                   {showOrgDropdown && filteredOrganizations.length > 0 && (
// //                     <div
// //                       ref={orgDropdownRef}
// //                       className="absolute z-50 w-[calc(50%-1rem)] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
// //                     >
// //                       {filteredOrganizations.map((org) => (
// //                         <div
// //                           key={org.id}
// //                           onClick={() => {
// //                             selectOrganization(org);
// //                             setOrgExpanded(false);
// //                           }}
// //                           className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
// //                         >
// //                           <div className="text-sm font-semibold text-[#1a2332] flex items-center justify-between">
// //                             {org.business_name}
// //                             {org.is_default && (
// //                               <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">Default</span>
// //                             )}
// //                           </div>
// //                           <p className="text-xs text-gray-500 mt-0.5">{org.business_email}</p>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   )}

// //                   {selectedOrganization && (
// //                     <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs space-y-1">
// //                       <p className="text-gray-600">📧 {selectedOrganization.business_email}</p>
// //                       <p className="text-gray-600">📞 {selectedOrganization.business_phone}</p>
// //                       <p className="text-gray-600 font-mono">GST: {selectedOrganization.business_gst}</p>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}
// //             </div>

// //             {/* Collapsible Client Section */}
// //             <div className="bg-white border border-gray-200 rounded-lg">
// //               <button
// //                 onClick={() => setClientExpanded(!clientExpanded)}
// //                 className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
// //               >
// //                 <div className="flex items-center gap-2">
// //                   <User size={16} className="text-gray-600" />
// //                   <span className="text-sm font-bold text-[#1a2332]">
// //                     {selectedClient ? selectedClient.client_name : 'Select Client *'}
// //                   </span>
// //                   {selectedClient && !clientExpanded && (
// //                     <span className="text-xs text-gray-500">({selectedClient.client_email})</span>
// //                   )}
// //                 </div>
// //                 <div className="flex items-center gap-2">
// //                   <button
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       navigate('/clients');
// //                     }}
// //                     className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
// //                   >
// //                     <ExternalLink size={12} />
// //                   </button>
// //                   {clientExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// //                 </div>
// //               </button>

// //               {clientExpanded && (
// //                 <div className="p-3 pt-0 border-t border-gray-100">
// //                   <div className="relative mb-2">
// //                     <input
// //                       ref={clientInputRef}
// //                       type="text"
// //                       value={clientSearchQuery}
// //                       onChange={(e) => setClientSearchQuery(e.target.value)}
// //                       onFocus={() => setShowClientDropdown(true)}
// //                       placeholder="Search..."
// //                       className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                     />
// //                     <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   </div>

// //                   {showClientDropdown && filteredClients.length > 0 && (
// //                     <div
// //                       ref={clientDropdownRef}
// //                       className="absolute z-50 w-[calc(50%-1rem)] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
// //                     >
// //                       {filteredClients.map((client) => (
// //                         <div
// //                           key={client.id}
// //                           onClick={() => {
// //                             selectClient(client);
// //                             setClientExpanded(false);
// //                           }}
// //                           className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
// //                         >
// //                           <div className="text-sm font-semibold text-[#1a2332]">{client.client_name}</div>
// //                           <p className="text-xs text-gray-500 mt-0.5">{client.client_email}</p>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   )}

// //                   {selectedClient && (
// //                     <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs space-y-1">
// //                       <p className="text-gray-600">📧 {selectedClient.client_email}</p>
// //                       <p className="text-gray-600">📍 {selectedClient.client_address}</p>
// //                       <p className="text-gray-600 font-mono">GST: {selectedClient.client_gst}</p>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* Collapsible Items Section */}
// //           <div className="bg-white border border-gray-200 rounded-lg">
// //             <button
// //               onClick={() => setItemsExpanded(!itemsExpanded)}
// //               className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
// //             >
// //               <div className="flex items-center gap-2">
// //                 <Package size={16} className="text-gray-600" />
// //                 <span className="text-sm font-bold text-[#1a2332]">
// //                   Items / Services ({items.length})
// //                 </span>
// //                 {!itemsExpanded && (
// //                   <span className="text-xs text-gray-500">Subtotal: ₹{subtotal.toLocaleString('en-IN')}</span>
// //                 )}
// //               </div>
// //               <div className="flex items-center gap-2">
// //                 <button
// //                   onClick={(e) => {
// //                     e.stopPropagation();
// //                     navigate('/items');
// //                   }}
// //                   className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
// //                 >
// //                   <ExternalLink size={12} />
// //                 </button>
// //                 <button
// //                   onClick={(e) => {
// //                     e.stopPropagation();
// //                     addItem();
// //                   }}
// //                   className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded"
// //                 >
// //                   <Plus size={12} />
// //                   Add
// //                 </button>
// //                 {itemsExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// //               </div>
// //             </button>

// //             {itemsExpanded && (
// //               <div className="p-3 pt-0 border-t border-gray-100 space-y-2">
// //                 {items.map((item, index) => (
// //                   <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
// //                     {/* Description with dropdown */}
// //                     <div className="relative mb-2">
// //                       <input
// //                         type="text"
// //                         value={item.description}
// //                         onChange={(e) => {
// //                           updateItem(index, 'description', e.target.value);
// //                           setItemSearchQueries({...itemSearchQueries, [index]: e.target.value});
// //                         }}
// //                         onFocus={() => setItemDropdowns({...itemDropdowns, [index]: true})}
// //                         placeholder="Item description..."
// //                         className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                       />
// //                       <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
                      
// //                       {itemDropdowns[index] && getFilteredItemsForRow(index).length > 0 && (
// //                         <div className="absolute z-40 w-full mt-1 bg-white border border-gray-200 rounded shadow-lg max-h-40 overflow-y-auto">
// //                           {getFilteredItemsForRow(index).map((availableItem) => (
// //                             <div
// //                               key={availableItem.id}
// //                               onClick={() => selectItemForRow(index, availableItem)}
// //                               className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
// //                             >
// //                               <div className="text-sm font-semibold text-[#1a2332]">{availableItem.item_name}</div>
// //                               <div className="text-xs text-gray-500">{availableItem.item_description}</div>
// //                               <div className="text-xs text-gray-600 mt-0.5">
// //                                 ₹{availableItem.unit_price} • {availableItem.tax_rate}% GST
// //                               </div>
// //                             </div>
// //                           ))}
// //                         </div>
// //                       )}
// //                     </div>

// //                     {/* Quantity, Rate, Amount in compact row */}
// //                     <div className="grid grid-cols-12 gap-2">
// //                       <div className="col-span-3">
// //                         <input
// //                           type="number"
// //                           value={item.quantity}
// //                           onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
// //                           placeholder="Qty"
// //                           min="1"
// //                           className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                         />
// //                       </div>
// //                       <div className="col-span-4">
// //                         <input
// //                           type="number"
// //                           value={item.rate}
// //                           onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
// //                           placeholder="Rate"
// //                           min="0"
// //                           step="0.01"
// //                           className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
// //                         />
// //                       </div>
// //                       <div className="col-span-4">
// //                         <input
// //                           type="text"
// //                           value={`₹${item.amount.toFixed(2)}`}
// //                           disabled
// //                           className="w-full px-2 py-1.5 text-sm bg-gray-100 border border-gray-300 rounded font-bold text-[#1a2332]"
// //                         />
// //                       </div>
// //                       <div className="col-span-1">
// //                         <button
// //                           onClick={() => removeItem(index)}
// //                           className="w-full p-1.5 text-red-600 hover:bg-red-50 rounded"
// //                           disabled={items.length === 1}
// //                         >
// //                           <Trash2 size={16} />
// //                         </button>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           {/* Compact Summary and Actions Row */}
// //           <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
// //             {/* Notes - 1/3 width */}
// //             <div className="bg-white border border-gray-200 rounded-lg p-3">
// //               <label className="block text-xs font-bold text-[#1a2332] mb-2">Notes</label>
// //               <textarea
// //                 value={notes}
// //                 onChange={(e) => setNotes(e.target.value)}
// //                 placeholder="Payment terms, thank you notes..."
// //                 rows={4}
// //                 className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] resize-none"
// //               />
// //             </div>

// //             {/* Summary - 2/3 width */}
// //             <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-4">
// //               <div className="grid grid-cols-2 gap-4">
// //                 {/* Left side - breakdown */}
// //                 <div className="space-y-2">
// //                   <div className="flex justify-between items-center py-2 border-b border-gray-200">
// //                     <span className="text-sm font-medium text-gray-600">Subtotal</span>
// //                     <span className="text-sm font-bold text-[#1a2332]">₹{subtotal.toFixed(2)}</span>
// //                   </div>
                  
// //                   <div className="flex justify-between items-center py-2 border-b border-gray-200">
// //                     <div className="flex items-center gap-2">
// //                       <span className="text-sm font-medium text-gray-600">GST</span>
// //                       <select
// //                         value={gstRate}
// //                         onChange={(e) => setGstRate(parseFloat(e.target.value))}
// //                         className="text-xs bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 font-medium"
// //                       >
// //                         <option value={0}>0%</option>
// //                         <option value={5}>5%</option>
// //                         <option value={12}>12%</option>
// //                         <option value={18}>18%</option>
// //                         <option value={28}>28%</option>
// //                       </select>
// //                     </div>
// //                     <span className="text-sm font-bold text-[#1a2332]">₹{gstAmount.toFixed(2)}</span>
// //                   </div>
                  
// //                   <div className="flex justify-between items-center pt-2">
// //                     <span className="text-base font-bold text-[#1a2332]">Total</span>
// //                     <span className="text-2xl font-bold text-[#1a2332]">₹{total.toFixed(2)}</span>
// //                   </div>
// //                 </div>

// //                 {/* Right side - action button */}
// //                 <div className="flex flex-col justify-between">
// //                   <button
// //                     onClick={saveInvoice}
// //                     disabled={loading}
// //                     className="w-full py-3 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded text-sm font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
// //                   >
// //                     {loading ? (
// //                       <>
// //                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
// //                         Saving...
// //                       </>
// //                     ) : (
// //                       <>
// //                         <Save size={16} />
// //                         Save Invoice
// //                       </>
// //                     )}
// //                   </button>

// //                   <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
// //                     <p className="text-xs text-gray-700">
// //                       💡 Saved as draft. Edit later from dashboard.
// //                     </p>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import { ArrowLeft, Save, Plus, Trash2, User, Building, Search, ExternalLink, Package, Calendar, FileText, ChevronDown, ChevronUp } from 'lucide-react';

// interface InvoiceItem {
//   description: string;
//   quantity: number;
//   rate: number;
//   amount: number;
//   tax_rate?: number;
// }

// interface Client {
//   id?: string;
//   client_name: string;
//   client_email: string;
//   client_address: string;
//   client_gst: string;
// }

// interface Organization {
//   id: string;
//   business_name: string;
//   business_email: string;
//   business_phone: string;
//   business_address: string;
//   business_gst: string;
//   is_default: boolean;
// }

// interface Item {
//   id: string;
//   item_name: string;
//   item_description: string;
//   unit_price: number;
//   unit_type: string;
//   tax_rate: number;
//   is_active: boolean;
// }

// export default function InvoiceGeneratorPage() {
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   const preselectedClient = location.state?.client;
//   const preselectedOrganization = location.state?.organization;

//   // Collapse states
//   const [orgExpanded, setOrgExpanded] = useState(false);
//   const [clientExpanded, setClientExpanded] = useState(false);
//   const [itemsExpanded, setItemsExpanded] = useState(true);

//   // Invoice Data
//   const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Date.now()}`);
//   const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
//   const [dueDate, setDueDate] = useState('');

//   // Organizations
//   const [organizations, setOrganizations] = useState<Organization[]>([]);
//   const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
//   const [showOrgDropdown, setShowOrgDropdown] = useState(false);
//   const orgInputRef = useRef<HTMLInputElement>(null);
//   const orgDropdownRef = useRef<HTMLDivElement>(null);
//   const [orgSearchQuery, setOrgSearchQuery] = useState('');
//   const [filteredOrganizations, setFilteredOrganizations] = useState<Organization[]>([]);

//   // Clients
//   const [clients, setClients] = useState<Client[]>([]);
//   const [selectedClient, setSelectedClient] = useState<Client | null>(null);
//   const [showClientDropdown, setShowClientDropdown] = useState(false);
//   const clientInputRef = useRef<HTMLInputElement>(null);
//   const clientDropdownRef = useRef<HTMLDivElement>(null);
//   const [clientSearchQuery, setClientSearchQuery] = useState('');
//   const [filteredClients, setFilteredClients] = useState<Client[]>([]);

//   // Items/Products
//   const [availableItems, setAvailableItems] = useState<Item[]>([]);
//   const [items, setItems] = useState<InvoiceItem[]>([
//     { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }
//   ]);

//   // Item dropdown refs for each row
//   const [itemDropdowns, setItemDropdowns] = useState<{[key: number]: boolean}>({});
//   const [itemSearchQueries, setItemSearchQueries] = useState<{[key: number]: string}>({});

//   // GST Settings
//   const [notes, setNotes] = useState('');
//   const [loading, setLoading] = useState(false);

//   // Calculations
//   const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
//   const gstAmount = items.reduce((sum, item) => {
//     const itemTax = (item.amount * (item.tax_rate || 0)) / 100;
//     return sum + itemTax;
//   }, 0);
//   const total = subtotal + gstAmount;

//   useEffect(() => {
//     fetchOrganizations();
//     fetchClients();
//     fetchAvailableItems();
//   }, []);

//   useEffect(() => {
//     if (preselectedOrganization) {
//       setSelectedOrganization(preselectedOrganization);
//       setOrgSearchQuery(preselectedOrganization.business_name);
//     }
//   }, [preselectedOrganization]);

//   useEffect(() => {
//     if (preselectedClient) {
//       setSelectedClient(preselectedClient);
//       setClientSearchQuery(preselectedClient.client_name);
//     }
//   }, [preselectedClient]);

//   useEffect(() => {
//     if (orgSearchQuery.trim() === '') {
//       setFilteredOrganizations(organizations);
//     } else {
//       const filtered = organizations.filter(org =>
//         org.business_name.toLowerCase().includes(orgSearchQuery.toLowerCase())
//       );
//       setFilteredOrganizations(filtered);
//     }
//   }, [orgSearchQuery, organizations]);

//   useEffect(() => {
//     if (clientSearchQuery.trim() === '') {
//       setFilteredClients(clients);
//     } else {
//       const filtered = clients.filter(client =>
//         client.client_name.toLowerCase().includes(clientSearchQuery.toLowerCase())
//       );
//       setFilteredClients(filtered);
//     }
//   }, [clientSearchQuery, clients]);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         orgDropdownRef.current &&
//         !orgDropdownRef.current.contains(event.target as Node) &&
//         orgInputRef.current &&
//         !orgInputRef.current.contains(event.target as Node)
//       ) {
//         setShowOrgDropdown(false);
//       }
//       if (
//         clientDropdownRef.current &&
//         !clientDropdownRef.current.contains(event.target as Node) &&
//         clientInputRef.current &&
//         !clientInputRef.current.contains(event.target as Node)
//       ) {
//         setShowClientDropdown(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const fetchOrganizations = async () => {
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (!user) return;

//       const { data, error } = await supabase
//         .from('organizations')
//         .select('*')
//         .eq('user_id', user.id)
//         .order('is_default', { ascending: false })
//         .order('business_name', { ascending: true });

//       if (error) throw error;
//       setOrganizations(data || []);
      
//       const defaultOrg = (data || []).find((org: Organization) => org.is_default);
//       if (defaultOrg && !preselectedOrganization) {
//         setSelectedOrganization(defaultOrg);
//         setOrgSearchQuery(defaultOrg.business_name);
//       }
//     } catch (err) {
//       console.error('Error fetching organizations:', err);
//     }
//   };

//   const fetchClients = async () => {
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (!user) return;

//       const { data, error } = await supabase
//         .from('clients')
//         .select('*')
//         .eq('user_id', user.id)
//         .order('client_name', { ascending: true});

//       if (error) throw error;
//       setClients(data || []);
//     } catch (err) {
//       console.error('Error fetching clients:', err);
//     }
//   };

//   const fetchAvailableItems = async () => {
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (!user) return;

//       const { data, error } = await supabase
//         .from('items')
//         .select('*')
//         .eq('user_id', user.id)
//         .eq('is_active', true)
//         .order('item_name', { ascending: true });

//       if (error) throw error;
//       setAvailableItems(data || []);
//     } catch (err) {
//       console.error('Error fetching items:', err);
//     }
//   };

//   const selectOrganization = (org: Organization) => {
//     setSelectedOrganization(org);
//     setOrgSearchQuery(org.business_name);
//     setShowOrgDropdown(false);
//   };

//   const selectClient = (client: Client) => {
//     setSelectedClient(client);
//     setClientSearchQuery(client.client_name);
//     setShowClientDropdown(false);
//   };

//   const selectItemForRow = (index: number, item: Item) => {
//     const newItems = [...items];
//     newItems[index] = {
//       description: `${item.item_name}${item.item_description ? ' - ' + item.item_description : ''}`,
//       quantity: 1,
//       rate: item.unit_price,
//       amount: item.unit_price,
//       tax_rate: item.tax_rate
//     };
//     setItems(newItems);
//     setItemDropdowns({...itemDropdowns, [index]: false});
//     setItemSearchQueries({...itemSearchQueries, [index]: item.item_name});
//   };

//   const addItem = () => {
//     setItems([...items, { description: '', quantity: 1, rate: 0, amount: 0, tax_rate: 18 }]);
//   };

//   const removeItem = (index: number) => {
//     if (items.length > 1) {
//       setItems(items.filter((_, i) => i !== index));
//     }
//   };

//   const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
//     const newItems = [...items];
//     newItems[index] = { ...newItems[index], [field]: value };
    
//     if (field === 'quantity' || field === 'rate') {
//       newItems[index].amount = newItems[index].quantity * newItems[index].rate;
//     }
    
//     setItems(newItems);
//   };

//   const getFilteredItemsForRow = (index: number) => {
//     const query = itemSearchQueries[index] || '';
//     if (!query) return availableItems;
//     return availableItems.filter(item =>
//       item.item_name.toLowerCase().includes(query.toLowerCase()) ||
//       item.item_description?.toLowerCase().includes(query.toLowerCase())
//     );
//   };

//   const saveInvoice = async () => {
//     if (!selectedOrganization) {
//       alert('Please select an organization');
//       return;
//     }

//     if (!selectedClient) {
//       alert('Please select a client');
//       return;
//     }

//     setLoading(true);
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
      
//       if (!user) {
//         alert('Please log in to save invoices');
//         navigate('/login');
//         return;
//       }

//       const invoiceData = {
//         user_id: user.id,
//         invoice_number: invoiceNumber,
//         invoice_date: invoiceDate,
//         due_date: dueDate || null,
        
//         business_name: selectedOrganization.business_name,
//         business_gst: selectedOrganization.business_gst,
//         business_address: selectedOrganization.business_address,
//         business_email: selectedOrganization.business_email,
//         business_phone: selectedOrganization.business_phone,
        
//         client_name: selectedClient.client_name,
//         client_email: selectedClient.client_email,
//         client_address: selectedClient.client_address,
//         client_gst: selectedClient.client_gst,
        
//         items: items,
//         service_description: items.map(i => i.description).join(', '),
        
//         subtotal: subtotal,
//         gst_rate: null, // No longer using global GST rate
//         gst_amount: gstAmount,
//         total_amount: total,
        
//         notes: notes,
//         status: 'draft',
//         payment_status: 'unpaid'
//       };

//       const { data, error } = await supabase
//         .from('invoices')
//         .insert([invoiceData])
//         .select();

//       if (error) throw error;

//       alert('Invoice saved successfully!');
//       navigate('/dashboard');
//     } catch (err) {
//       console.error('Error saving invoice:', err);
//       alert('Failed to save invoice. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-[1400px] mx-auto p-4">
//         <div className="space-y-3">
//           {/* Compact Invoice Details - Always visible */}
//           <div className="bg-white border border-gray-200 rounded-lg p-4">
//             <div className="grid grid-cols-3 gap-3">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Invoice #</label>
//                 <input
//                   type="text"
//                   value={invoiceNumber}
//                   onChange={(e) => setInvoiceNumber(e.target.value)}
//                   className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Date</label>
//                 <input
//                   type="date"
//                   value={invoiceDate}
//                   onChange={(e) => setInvoiceDate(e.target.value)}
//                   className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1">Due Date</label>
//                 <input
//                   type="date"
//                   value={dueDate}
//                   onChange={(e) => setDueDate(e.target.value)}
//                   className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Organization & Client in one row */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
//             {/* Collapsible Organization Section */}
//             <div className="bg-white border border-gray-200 rounded-lg">
//               <button
//                 onClick={() => setOrgExpanded(!orgExpanded)}
//                 className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
//               >
//                 <div className="flex items-center gap-2">
//                   <Building size={16} className="text-gray-600" />
//                   <span className="text-sm font-bold text-[#1a2332]">
//                     {selectedOrganization ? selectedOrganization.business_name : 'Select Organization *'}
//                   </span>
//                   {selectedOrganization && !orgExpanded && (
//                     <span className="text-xs text-gray-500">({selectedOrganization.business_gst})</span>
//                   )}
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       navigate('/organizations');
//                     }}
//                     className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
//                   >
//                     <ExternalLink size={12} />
//                   </button>
//                   {orgExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//                 </div>
//               </button>

//               {orgExpanded && (
//                 <div className="p-3 pt-0 border-t border-gray-100">
//                   <div className="relative mb-2">
//                     <input
//                       ref={orgInputRef}
//                       type="text"
//                       value={orgSearchQuery}
//                       onChange={(e) => setOrgSearchQuery(e.target.value)}
//                       onFocus={() => setShowOrgDropdown(true)}
//                       placeholder="Search..."
//                       className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                     />
//                     <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
//                   </div>

//                   {showOrgDropdown && filteredOrganizations.length > 0 && (
//                     <div
//                       ref={orgDropdownRef}
//                       className="absolute z-50 w-[calc(50%-1rem)] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
//                     >
//                       {filteredOrganizations.map((org) => (
//                         <div
//                           key={org.id}
//                           onClick={() => {
//                             selectOrganization(org);
//                             setOrgExpanded(false);
//                           }}
//                           className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
//                         >
//                           <div className="text-sm font-semibold text-[#1a2332] flex items-center justify-between">
//                             {org.business_name}
//                             {org.is_default && (
//                               <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">Default</span>
//                             )}
//                           </div>
//                           <p className="text-xs text-gray-500 mt-0.5">{org.business_email}</p>
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {selectedOrganization && (
//                     <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs space-y-1">
//                       <p className="text-gray-600">📧 {selectedOrganization.business_email}</p>
//                       <p className="text-gray-600">📞 {selectedOrganization.business_phone}</p>
//                       <p className="text-gray-600 font-mono">GST: {selectedOrganization.business_gst}</p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>

//             {/* Collapsible Client Section */}
//             <div className="bg-white border border-gray-200 rounded-lg">
//               <button
//                 onClick={() => setClientExpanded(!clientExpanded)}
//                 className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
//               >
//                 <div className="flex items-center gap-2">
//                   <User size={16} className="text-gray-600" />
//                   <span className="text-sm font-bold text-[#1a2332]">
//                     {selectedClient ? selectedClient.client_name : 'Select Client *'}
//                   </span>
//                   {selectedClient && !clientExpanded && (
//                     <span className="text-xs text-gray-500">({selectedClient.client_email})</span>
//                   )}
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       navigate('/clients');
//                     }}
//                     className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
//                   >
//                     <ExternalLink size={12} />
//                   </button>
//                   {clientExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//                 </div>
//               </button>

//               {clientExpanded && (
//                 <div className="p-3 pt-0 border-t border-gray-100">
//                   <div className="relative mb-2">
//                     <input
//                       ref={clientInputRef}
//                       type="text"
//                       value={clientSearchQuery}
//                       onChange={(e) => setClientSearchQuery(e.target.value)}
//                       onFocus={() => setShowClientDropdown(true)}
//                       placeholder="Search..."
//                       className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                     />
//                     <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
//                   </div>

//                   {showClientDropdown && filteredClients.length > 0 && (
//                     <div
//                       ref={clientDropdownRef}
//                       className="absolute z-50 w-[calc(50%-1rem)] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
//                     >
//                       {filteredClients.map((client) => (
//                         <div
//                           key={client.id}
//                           onClick={() => {
//                             selectClient(client);
//                             setClientExpanded(false);
//                           }}
//                           className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
//                         >
//                           <div className="text-sm font-semibold text-[#1a2332]">{client.client_name}</div>
//                           <p className="text-xs text-gray-500 mt-0.5">{client.client_email}</p>
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {selectedClient && (
//                     <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs space-y-1">
//                       <p className="text-gray-600">📧 {selectedClient.client_email}</p>
//                       <p className="text-gray-600">📍 {selectedClient.client_address}</p>
//                       <p className="text-gray-600 font-mono">GST: {selectedClient.client_gst}</p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Collapsible Items Section */}
//           <div className="bg-white border border-gray-200 rounded-lg">
//             <button
//               onClick={() => setItemsExpanded(!itemsExpanded)}
//               className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition"
//             >
//               <div className="flex items-center gap-2">
//                 <Package size={16} className="text-gray-600" />
//                 <span className="text-sm font-bold text-[#1a2332]">
//                   Items / Services ({items.length})
//                 </span>
//                 {!itemsExpanded && (
//                   <span className="text-xs text-gray-500">Subtotal: ₹{subtotal.toLocaleString('en-IN')}</span>
//                 )}
//               </div>
//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     navigate('/items');
//                   }}
//                   className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium"
//                 >
//                   <ExternalLink size={12} />
//                 </button>
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     addItem();
//                   }}
//                   className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded"
//                 >
//                   <Plus size={12} />
//                   Add
//                 </button>
//                 {itemsExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//               </div>
//             </button>

//             {itemsExpanded && (
//               <div className="p-3 pt-0 border-t border-gray-100 space-y-2">
//                 {items.map((item, index) => (
//                   <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
//                     {/* Description with dropdown */}
//                     <div className="relative mb-2">
//                       <input
//                         type="text"
//                         value={item.description}
//                         onChange={(e) => {
//                           updateItem(index, 'description', e.target.value);
//                           setItemSearchQueries({...itemSearchQueries, [index]: e.target.value});
//                         }}
//                         onFocus={() => setItemDropdowns({...itemDropdowns, [index]: true})}
//                         placeholder="Item description..."
//                         className="w-full px-3 py-1.5 pr-8 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                       />
//                       <Search size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
                      
//                       {itemDropdowns[index] && getFilteredItemsForRow(index).length > 0 && (
//                         <div className="absolute z-40 w-full mt-1 bg-white border border-gray-200 rounded shadow-lg max-h-40 overflow-y-auto">
//                           {getFilteredItemsForRow(index).map((availableItem) => (
//                             <div
//                               key={availableItem.id}
//                               onClick={() => selectItemForRow(index, availableItem)}
//                               className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
//                             >
//                               <div className="text-sm font-semibold text-[#1a2332]">{availableItem.item_name}</div>
//                               <div className="text-xs text-gray-500">{availableItem.item_description}</div>
//                               <div className="text-xs text-gray-600 mt-0.5">
//                                 ₹{availableItem.unit_price} • {availableItem.tax_rate}% GST
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>

//                     {/* Quantity, Rate, GST, Amount in compact row */}
//                     <div className="grid grid-cols-12 gap-2">
//                       <div className="col-span-2">
//                         <input
//                           type="number"
//                           value={item.quantity}
//                           onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
//                           placeholder="Qty"
//                           min="1"
//                           className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                         />
//                       </div>
//                       <div className="col-span-3">
//                         <input
//                           type="number"
//                           value={item.rate}
//                           onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
//                           placeholder="Rate"
//                           min="0"
//                           step="0.01"
//                           className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                         />
//                       </div>
//                       <div className="col-span-2">
//                         <select
//                           value={item.tax_rate || 18}
//                           onChange={(e) => updateItem(index, 'tax_rate', parseFloat(e.target.value))}
//                           className="w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332]"
//                         >
//                           <option value={0}>0%</option>
//                           <option value={5}>5%</option>
//                           <option value={12}>12%</option>
//                           <option value={18}>18%</option>
//                           <option value={28}>28%</option>
//                         </select>
//                       </div>
//                       <div className="col-span-4">
//                         <input
//                           type="text"
//                           value={`₹${item.amount.toFixed(2)}`}
//                           disabled
//                           className="w-full px-2 py-1.5 text-sm bg-gray-100 border border-gray-300 rounded font-bold text-[#1a2332]"
//                         />
//                       </div>
//                       <div className="col-span-1">
//                         <button
//                           onClick={() => removeItem(index)}
//                           className="w-full p-1.5 text-red-600 hover:bg-red-50 rounded"
//                           disabled={items.length === 1}
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Compact Summary and Actions Row */}
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
//             {/* Notes - 1/3 width */}
//             <div className="bg-white border border-gray-200 rounded-lg p-3">
//               <label className="block text-xs font-bold text-[#1a2332] mb-2">Notes</label>
//               <textarea
//                 value={notes}
//                 onChange={(e) => setNotes(e.target.value)}
//                 placeholder="Payment terms, thank you notes..."
//                 rows={4}
//                 className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] resize-none"
//               />
//             </div>

//             {/* Summary - 2/3 width */}
//             <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-4">
//               <div className="grid grid-cols-2 gap-4">
//                 {/* Left side - breakdown */}
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center py-2 border-b border-gray-200">
//                     <span className="text-sm font-medium text-gray-600">Subtotal</span>
//                     <span className="text-sm font-bold text-[#1a2332]">₹{subtotal.toFixed(2)}</span>
//                   </div>
                  
//                   <div className="flex justify-between items-center py-2 border-b border-gray-200">
//                     <span className="text-sm font-medium text-gray-600">Total GST</span>
//                     <span className="text-sm font-bold text-[#1a2332]">₹{gstAmount.toFixed(2)}</span>
//                   </div>
                  
//                   <div className="flex justify-between items-center pt-2">
//                     <span className="text-base font-bold text-[#1a2332]">Total</span>
//                     <span className="text-2xl font-bold text-[#1a2332]">₹{total.toFixed(2)}</span>
//                   </div>
//                 </div>

//                 {/* Right side - action button */}
//                 <div className="flex flex-col justify-between">
//                   <button
//                     onClick={saveInvoice}
//                     disabled={loading}
//                     className="w-full py-3 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded text-sm font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
//                   >
//                     {loading ? (
//                       <>
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                         Saving...
//                       </>
//                     ) : (
//                       <>
//                         <Save size={16} />
//                         Save Invoice
//                       </>
//                     )}
//                   </button>

//                   <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
//                     <p className="text-xs text-gray-700">
//                       💡 Saved as draft. Edit later from dashboard.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { ArrowLeft, Save, Plus, Trash2, User, Building, Search, ExternalLink, Package, Calendar, FileText, ChevronDown, ChevronUp } from 'lucide-react';

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  tax_rate?: number;
}

interface Client {
  id?: string;
  client_name: string;
  client_email: string;
  client_address: string;
  client_gst: string;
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

interface Item {
  id: string;
  item_name: string;
  item_description: string;
  unit_price: number;
  unit_type: string;
  tax_rate: number;
  is_active: boolean;
}

export default function InvoiceGeneratorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const preselectedClient = location.state?.client;
  const preselectedOrganization = location.state?.organization;

  // Collapse states
  const [orgExpanded, setOrgExpanded] = useState(false);
  const [clientExpanded, setClientExpanded] = useState(false);
  const [itemsExpanded, setItemsExpanded] = useState(true);

  // Invoice Data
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

  // GST Settings
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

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
  }, []);

  useEffect(() => {
    if (preselectedOrganization) {
      setSelectedOrganization(preselectedOrganization);
      setOrgSearchQuery(preselectedOrganization.business_name);
    }
  }, [preselectedOrganization]);

  useEffect(() => {
    if (preselectedClient) {
      setSelectedClient(preselectedClient);
      setClientSearchQuery(preselectedClient.client_name);
    }
  }, [preselectedClient]);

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
      
      const defaultOrg = (data || []).find((org: Organization) => org.is_default);
      if (defaultOrg && !preselectedOrganization) {
        setSelectedOrganization(defaultOrg);
        setOrgSearchQuery(defaultOrg.business_name);
      }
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

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        alert('Please log in to save invoices');
        navigate('/login');
        return;
      }

      // For database compatibility: use the highest GST rate from all items
      // Or the most common one (this satisfies check constraints that only allow specific values)
      const gstRates = items.map(item => item.tax_rate || 0);
      const mostCommonGstRate = gstRates.length > 0 
        ? gstRates.reduce((a, b, i, arr) =>
            arr.filter(v => v === a).length >= arr.filter(v => v === b).length ? a : b
          )
        : 0;
      
      const finalGstRate = mostCommonGstRate;

      const invoiceData = {
        user_id: user.id,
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
        status: 'draft',
        payment_status: 'unpaid'
      };

      console.log('Saving invoice with data:', invoiceData);
      console.log('GST Rate being sent:', finalGstRate, typeof finalGstRate);

      const { data, error } = await supabase
        .from('invoices')
        .insert([invoiceData])
        .select();

      if (error) throw error;

      alert('Invoice saved successfully!');
      navigate('/dashboard');
    } catch (err) {
      console.error('Error saving invoice:', err);
      alert('Failed to save invoice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/organizations');
                    }}
                    className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium cursor-pointer"
                  >
                    <ExternalLink size={12} />
                  </span>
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
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/clients');
                    }}
                    className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium cursor-pointer"
                  >
                    <ExternalLink size={12} />
                  </span>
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
                    navigate('/items');
                  }}
                  className="text-xs text-[#1a2332] hover:text-[#2a3342] font-medium cursor-pointer"
                >
                  <ExternalLink size={12} />
                </span>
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

                {/* Right side - action button */}
                <div className="flex flex-col justify-between">
                  <button
                    onClick={saveInvoice}
                    disabled={loading}
                    className="w-full py-3 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded text-sm font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        Save Invoice
                      </>
                    )}
                  </button>

                  <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
                    <p className="text-xs text-gray-700">
                      💡 Saved as draft. Edit later from dashboard.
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
// // import React, { useState, useEffect } from 'react';
// // import { useNavigate, useLocation } from 'react-router-dom';
// // import { supabase } from '../services/supabaseClient';
// // import { FileText, Plus, Settings, Menu, X, Search, Bell, User, LogOut, Users, Building2, Package, LayoutDashboard, ChevronDown } from 'lucide-react';

// // interface LayoutProps {
// //   children: React.ReactNode;
// // }

// // interface UserProfile {
// //   id: string;
// //   email: string;
// //   full_name?: string;
// //   company_name?: string;
// //   gst_number?: string;
// // }

// // export default function Layout({ children }: LayoutProps) {
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const [sidebarOpen, setSidebarOpen] = useState(false);
// //   const [settingsOpen, setSettingsOpen] = useState(false);
// //   const [userMenuOpen, setUserMenuOpen] = useState(false);
// //   const [user, setUser] = useState<UserProfile | null>(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     checkUser();
// //   }, []);

// //   const checkUser = async () => {
// //     try {
// //       const { data: { session } } = await supabase.auth.getSession();
// //       if (!session) {
// //         navigate('/login');
// //         return;
// //       }

// //       const { data: profile, error } = await supabase
// //         .from('user_profiles')
// //         .select('*')
// //         .eq('id', session.user.id)
// //         .single();

// //       if (error && error.code !== 'PGRST116') console.error('Profile fetch error:', error);

// //       setUser({
// //         id: session.user.id,
// //         email: session.user.email || '',
// //         full_name: profile?.full_name || '',
// //         company_name: profile?.company_name || '',
// //         gst_number: profile?.gst_number || ''
// //       });

// //       setLoading(false);
// //     } catch (err) {
// //       console.error('Error:', err);
// //       navigate('/login');
// //     }
// //   };

// //   const handleLogout = async () => {
// //     try {
// //       await supabase.auth.signOut();
// //       navigate('/');
// //     } catch (err) {
// //       console.error('Error:', err);
// //     }
// //   };

// //   const isActive = (path: string) => location.pathname === path;
// //   const userName = user?.full_name || user?.email?.split('@')[0] || 'User';
// //   const userInitials = userName.substring(0, 2).toUpperCase();

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-white">
// //         <div className="text-center">
// //           <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
// //           <p className="text-gray-600 text-sm font-medium">Loading...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex">
// //       {/* Sidebar */}
// //       <aside
// //         className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1a2332] transform transition-transform duration-200 
// //         ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
// //       >
// //         <div className="h-full flex flex-col">
// //           {/* Logo Section */}
// //           <div className="px-5 py-4 border-b border-gray-700">
// //             <div className="flex items-center justify-between">
// //               <div className="flex items-center gap-3">
// //                 <div className="w-9 h-9 bg-white rounded flex items-center justify-center">
// //                   <FileText className="text-[#1a2332]" size={18} />
// //                 </div>
// //                 <span className="font-bold text-lg text-white tracking-tight">
// //                   GST Invoice
// //                 </span>
// //               </div>
// //               <button 
// //                 onClick={() => setSidebarOpen(false)} 
// //                 className="lg:hidden p-1.5 hover:bg-gray-700 rounded transition text-gray-300"
// //               >
// //                 <X size={20} />
// //               </button>
// //             </div>
// //           </div>

// //           {/* Navigation */}
// //           <nav className="flex-1 overflow-y-auto p-3">
// //             <div className="space-y-1">
// //               <button
// //                 onClick={() => navigate('/dashboard')}
// //                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
// //                   isActive('/dashboard')
// //                     ? 'text-[#1a2332] bg-white'
// //                     : 'text-gray-300 hover:text-white hover:bg-gray-700'
// //                 }`}
// //               >
// //                 <LayoutDashboard size={18} />
// //                 Dashboard
// //               </button>

// //               <button
// //                 onClick={() => navigate('/organizations')}
// //                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
// //                   isActive('/organizations')
// //                     ? 'text-[#1a2332] bg-white'
// //                     : 'text-gray-300 hover:text-white hover:bg-gray-700'
// //                 }`}
// //               >
// //                 <Building2 size={18} />
// //                 Organizations
// //               </button>

// //               <button
// //                 onClick={() => navigate('/clients')}
// //                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
// //                   isActive('/clients')
// //                     ? 'text-[#1a2332] bg-white'
// //                     : 'text-gray-300 hover:text-white hover:bg-gray-700'
// //                 }`}
// //               >
// //                 <Users size={18} />
// //                 Clients
// //               </button>

// //               <button
// //                 onClick={() => navigate('/items')}
// //                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
// //                   isActive('/items')
// //                     ? 'text-[#1a2332] bg-white'
// //                     : 'text-gray-300 hover:text-white hover:bg-gray-700'
// //                 }`}
// //               >
// //                 <Package size={18} />
// //                 Items
// //               </button>

// //               <div className="pt-2 mt-2 border-t border-gray-700">
// //                 <button
// //                   onClick={() => navigate('/invoice-generator')}
// //                   className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold transition-all rounded ${
// //                     isActive('/invoice-generator')
// //                       ? 'text-[#1a2332] bg-white'
// //                       : 'text-white bg-gray-700 hover:bg-gray-600'
// //                   }`}
// //                 >
// //                   <Plus size={18} />
// //                   Create Invoice
// //                 </button>
// //               </div>
// //             </div>
// //           </nav>

// //           {/* User Profile Footer */}
// //           <div className="border-t border-gray-700 p-3">
// //             <button
// //               onClick={() => setUserMenuOpen(!userMenuOpen)}
// //               className="w-full flex items-center gap-3 p-2.5 hover:bg-gray-700 rounded transition relative"
// //             >
// //               <div className="w-9 h-9 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-gray-600">
// //                 <span className="text-white text-xs font-bold">{userInitials}</span>
// //               </div>
// //               <div className="flex-1 min-w-0 text-left">
// //                 <p className="text-sm font-semibold text-white truncate">{userName}</p>
// //                 <p className="text-xs text-gray-400 truncate">{user?.email}</p>
// //               </div>
// //               <ChevronDown size={16} className="text-gray-400" />
// //             </button>

// //             {/* User Dropdown Menu */}
// //             {userMenuOpen && (
// //               <div className="absolute bottom-16 left-3 right-3 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
// //                 <button
// //                   onClick={() => {
// //                     setSettingsOpen(true);
// //                     setUserMenuOpen(false);
// //                   }}
// //                   className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
// //                 >
// //                   <Settings size={16} />
// //                   Profile Settings
// //                 </button>
// //                 <div className="border-t border-gray-100 my-1"></div>
// //                 <button
// //                   onClick={handleLogout}
// //                   className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
// //                 >
// //                   <LogOut size={16} />
// //                   Logout
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </aside>

// //       {/* Main Content */}
// //       <div className="flex-1 flex flex-col min-w-0">
// //         {/* Top Navbar */}
// //         <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
// //           <div className="flex items-center justify-between px-6 py-4">
// //             <div className="flex items-center gap-4">
// //               <button 
// //                 onClick={() => setSidebarOpen(true)} 
// //                 className="lg:hidden p-2 hover:bg-gray-100 rounded transition"
// //               >
// //                 <Menu size={22} />
// //               </button>
// //               <div>
// //                 <h2 className="text-lg font-bold text-[#1a2332]">
// //                   {isActive('/dashboard') && 'Dashboard'}
// //                   {isActive('/organizations') && 'Organizations'}
// //                   {isActive('/clients') && 'Clients'}
// //                   {isActive('/items') && 'Items'}
// //                   {isActive('/invoice-generator') && 'Create Invoice'}
// //                   {location.pathname.includes('/edit-invoice') && 'Edit Invoice'}
// //                   {location.pathname.includes('/invoice-preview') && 'Invoice Preview'}
// //                 </h2>
// //                 <p className="text-xs text-gray-500 mt-0.5">
// //                   {isActive('/dashboard') && 'Overview of your invoicing activity'}
// //                   {isActive('/organizations') && 'Manage your organization details'}
// //                   {isActive('/clients') && 'Manage your client relationships'}
// //                   {isActive('/items') && 'Manage products and services'}
// //                   {isActive('/invoice-generator') && 'Generate professional invoices'}
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="flex items-center gap-3">
// //               {/* Search */}
// //               <div className="relative hidden md:block">
// //                 <Search
// //                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
// //                   size={16}
// //                 />
// //                 <input
// //                   type="text"
// //                   placeholder="Search..."
// //                   className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:bg-white transition"
// //                 />
// //               </div>

// //               {/* Notifications */}
// //               <button className="p-2.5 hover:bg-gray-100 rounded-full relative transition">
// //                 <Bell size={20} className="text-gray-600" />
// //                 <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
// //               </button>

// //               {/* Desktop User Menu */}
// //               <div className="hidden lg:block relative">
// //                 <button
// //                   onClick={() => setUserMenuOpen(!userMenuOpen)}
// //                   className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded transition"
// //                 >
// //                   <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center border-2 border-gray-200">
// //                     <span className="text-white text-xs font-bold">{userInitials}</span>
// //                   </div>
// //                   <ChevronDown size={16} className="text-gray-600" />
// //                 </button>

// //                 {userMenuOpen && (
// //                   <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
// //                     <div className="px-4 py-3 border-b border-gray-100">
// //                       <p className="text-sm font-semibold text-gray-900">{userName}</p>
// //                       <p className="text-xs text-gray-500 truncate">{user?.email}</p>
// //                     </div>
// //                     <button
// //                       onClick={() => {
// //                         setSettingsOpen(true);
// //                         setUserMenuOpen(false);
// //                       }}
// //                       className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
// //                     >
// //                       <Settings size={16} />
// //                       Profile Settings
// //                     </button>
// //                     <div className="border-t border-gray-100 my-1"></div>
// //                     <button
// //                       onClick={handleLogout}
// //                       className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
// //                     >
// //                       <LogOut size={16} />
// //                       Logout
// //                     </button>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         </header>

// //         {/* Page Content */}
// //         <main className="flex-1 overflow-auto p-6">{children}</main>
// //       </div>

// //       {/* Overlay */}
// //       {sidebarOpen && (
// //         <div
// //           className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
// //           onClick={() => setSidebarOpen(false)}
// //         ></div>
// //       )}

// //       {/* Close user menu when clicking outside */}
// //       {userMenuOpen && (
// //         <div
// //           className="fixed inset-0 z-20"
// //           onClick={() => setUserMenuOpen(false)}
// //         ></div>
// //       )}

// //       {/* Settings Modal */}
// //       {settingsOpen && (
// //         <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
// //           <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
// //             <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
// //               <h3 className="text-xl font-bold text-[#1a2332]">Profile Settings</h3>
// //               <button
// //                 onClick={() => setSettingsOpen(false)}
// //                 className="p-1.5 hover:bg-gray-100 rounded transition"
// //               >
// //                 <X size={20} />
// //               </button>
// //             </div>

// //             <div className="px-6 py-6 space-y-6">
// //               <div className="text-center">
// //                 <div className="w-20 h-20 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-gray-100">
// //                   <span className="text-white text-2xl font-bold">{userInitials}</span>
// //                 </div>
// //                 <h4 className="text-lg font-bold text-[#1a2332]">{userName}</h4>
// //                 <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
// //               </div>

// //               <div className="space-y-4">
// //                 <div>
// //                   <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
// //                     Full Name
// //                   </label>
// //                   <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
// //                     {user?.full_name || 'Not set'}
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
// //                     Company Name
// //                   </label>
// //                   <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
// //                     {user?.company_name || 'Not set'}
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
// //                     GST Number
// //                   </label>
// //                   <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
// //                     {user?.gst_number || 'Not set'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="space-y-3 pt-4 border-t border-gray-200">
// //                 <button className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#1a2332] rounded hover:bg-[#2a3342] transition">
// //                   Edit Profile
// //                 </button>
// //                 <button
// //                   onClick={handleLogout}
// //                   className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#1a2332] bg-white border-2 border-[#1a2332] rounded hover:bg-gray-50 transition"
// //                 >
// //                   <LogOut size={16} />
// //                   Logout
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }



// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import { FileText, Plus, Settings, Menu, X, Search, Bell, User, LogOut, Users, Building2, Package, LayoutDashboard, ChevronDown } from 'lucide-react';

// interface LayoutProps {
//   children: React.ReactNode;
// }

// interface UserProfile {
//   id: string;
//   email: string;
//   full_name?: string;
//   company_name?: string;
//   gst_number?: string;
// }

// export default function Layout({ children }: LayoutProps) {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [settingsOpen, setSettingsOpen] = useState(false);
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const [user, setUser] = useState<UserProfile | null>(null);
//   const [loading, setLoading] = useState(true);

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

//       const { data: profile, error } = await supabase
//         .from('user_profiles')
//         .select('*')
//         .eq('id', session.user.id)
//         .single();

//       if (error && error.code !== 'PGRST116') console.error('Profile fetch error:', error);

//       setUser({
//         id: session.user.id,
//         email: session.user.email || '',
//         full_name: profile?.full_name || '',
//         company_name: profile?.company_name || '',
//         gst_number: profile?.gst_number || ''
//       });

//       setLoading(false);
//     } catch (err) {
//       console.error('Error:', err);
//       navigate('/login');
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await supabase.auth.signOut();
//       navigate('/');
//     } catch (err) {
//       console.error('Error:', err);
//     }
//   };

//   const isActive = (path: string) => location.pathname === path;
//   const userName = user?.full_name || user?.email?.split('@')[0] || 'User';
//   const userInitials = userName.substring(0, 2).toUpperCase();

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-white">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600 text-sm font-medium">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar */}
//       <aside
//         className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1a2332] transform transition-transform duration-200 flex flex-col
//         ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
//       >
//         {/* Logo Section - Fixed height to match main header */}
//         <div className="px-5 py-[18px] border-b border-gray-700">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-9 h-9 bg-[#c9a961] rounded flex items-center justify-center">
//                 <FileText className="text-[#1a2332]" size={18} />
//               </div>
//               <span className="font-bold text-lg text-white tracking-tight">
//                 GST Invoice
//               </span>
//             </div>
//             <button 
//               onClick={() => setSidebarOpen(false)} 
//               className="lg:hidden p-1.5 hover:bg-gray-700 rounded transition text-gray-300"
//             >
//               <X size={20} />
//             </button>
//           </div>
//         </div>

//         {/* Navigation - Scrollable middle section */}
//         <nav className="flex-1 overflow-y-auto p-3">
//           <div className="space-y-1">
//             <button
//               onClick={() => navigate('/dashboard')}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
//                 isActive('/dashboard')
//                   ? 'text-[#1a2332] bg-white'
//                   : 'text-gray-300 hover:text-white hover:bg-gray-700'
//               }`}
//             >
//               <LayoutDashboard size={18} />
//               Dashboard
//             </button>

//             <button
//               onClick={() => navigate('/organizations')}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
//                 isActive('/organizations')
//                   ? 'text-[#1a2332] bg-white'
//                   : 'text-gray-300 hover:text-white hover:bg-gray-700'
//               }`}
//             >
//               <Building2 size={18} />
//               Organizations
//             </button>

//             <button
//               onClick={() => navigate('/clients')}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
//                 isActive('/clients')
//                   ? 'text-[#1a2332] bg-white'
//                   : 'text-gray-300 hover:text-white hover:bg-gray-700'
//               }`}
//             >
//               <Users size={18} />
//               Clients
//             </button>

//             <button
//               onClick={() => navigate('/items')}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
//                 isActive('/items')
//                   ? 'text-[#1a2332] bg-white'
//                   : 'text-gray-300 hover:text-white hover:bg-gray-700'
//               }`}
//             >
//               <Package size={18} />
//               Items
//             </button>

//             <div className="pt-2 mt-2 border-t border-gray-700">
//               <button
//                 onClick={() => navigate('/invoice-generator')}
//                 className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold transition-all rounded ${
//                   isActive('/invoice-generator')
//                     ? 'text-[#1a2332] bg-white'
//                     : 'text-white bg-gray-700 hover:bg-gray-600'
//                 }`}
//               >
//                 <Plus size={18} />
//                 Create Invoice
//               </button>
//             </div>
//           </div>
//         </nav>

//         {/* User Profile Footer - Fixed at bottom */}
//         <div className="border-t border-gray-700 p-3 bg-[#1a2332]">
//           <button
//             onClick={() => setUserMenuOpen(!userMenuOpen)}
//             className="w-full flex items-center gap-3 p-2.5 hover:bg-gray-700 rounded transition relative"
//           >
//             <div className="w-9 h-9 bg-gradient-to-br from-[#c9a961] to-[#b8944d] rounded-full flex items-center justify-center flex-shrink-0 border-2 border-[#c9a961]">
//               <span className="text-[#1a2332] text-xs font-bold">{userInitials}</span>
//             </div>
//             <div className="flex-1 min-w-0 text-left">
//               <p className="text-sm font-semibold text-white truncate">{userName}</p>
//               <p className="text-xs text-gray-400 truncate">{user?.email}</p>
//             </div>
//             <ChevronDown size={16} className="text-gray-400" />
//           </button>

//           {/* User Dropdown Menu */}
//           {userMenuOpen && (
//             <div className="absolute bottom-20 left-3 right-3 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
//               <button
//                 onClick={() => {
//                   setSettingsOpen(true);
//                   setUserMenuOpen(false);
//                 }}
//                 className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
//               >
//                 <Settings size={16} />
//                 Profile Settings
//               </button>
//               <div className="border-t border-gray-100 my-1"></div>
//               <button
//                 onClick={handleLogout}
//                 className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
//               >
//                 <LogOut size={16} />
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col min-w-0 min-h-screen">
//         {/* Top Navbar - Same height as sidebar header */}
//         <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
//           <div className="flex items-center justify-between px-6 py-[18px]">
//             <div className="flex items-center gap-4">
//               <button 
//                 onClick={() => setSidebarOpen(true)} 
//                 className="lg:hidden p-2 hover:bg-gray-100 rounded transition"
//               >
//                 <Menu size={22} />
//               </button>
//               <div>
//                 <h2 className="text-lg font-bold text-[#1a2332]">
//                   {isActive('/dashboard') && 'Dashboard'}
//                   {isActive('/organizations') && 'Organizations'}
//                   {isActive('/clients') && 'Clients'}
//                   {isActive('/items') && 'Items'}
//                   {isActive('/invoice-generator') && 'Create Invoice'}
//                   {location.pathname.includes('/edit-invoice') && 'Edit Invoice'}
//                   {location.pathname.includes('/invoice-preview') && 'Invoice Preview'}
//                 </h2>
//                 <p className="text-xs text-gray-500 mt-0.5">
//                   {isActive('/dashboard') && 'Overview of your invoicing activity'}
//                   {isActive('/organizations') && 'Manage your organization details'}
//                   {isActive('/clients') && 'Manage your client relationships'}
//                   {isActive('/items') && 'Manage products and services'}
//                   {isActive('/invoice-generator') && 'Generate professional invoices'}
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               {/* Search */}
//               <div className="relative hidden md:block">
//                 <Search
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:bg-white transition"
//                 />
//               </div>

//               {/* Notifications */}
//               <button className="p-2.5 hover:bg-gray-100 rounded-full relative transition">
//                 <Bell size={20} className="text-gray-600" />
//                 <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
//               </button>

//               {/* Desktop User Menu */}
//               <div className="hidden lg:block relative">
//                 <button
//                   onClick={() => setUserMenuOpen(!userMenuOpen)}
//                   className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded transition"
//                 >
//                   <div className="w-8 h-8 bg-gradient-to-br from-[#c9a961] to-[#b8944d] rounded-full flex items-center justify-center border-2 border-[#c9a961]/30">
//                     <span className="text-[#1a2332] text-xs font-bold">{userInitials}</span>
//                   </div>
//                   <ChevronDown size={16} className="text-gray-600" />
//                 </button>

//                 {userMenuOpen && (
//                   <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
//                     <div className="px-4 py-3 border-b border-gray-100">
//                       <p className="text-sm font-semibold text-gray-900">{userName}</p>
//                       <p className="text-xs text-gray-500 truncate">{user?.email}</p>
//                     </div>
//                     <button
//                       onClick={() => {
//                         setSettingsOpen(true);
//                         setUserMenuOpen(false);
//                       }}
//                       className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
//                     >
//                       <Settings size={16} />
//                       Profile Settings
//                     </button>
//                     <div className="border-t border-gray-100 my-1"></div>
//                     <button
//                       onClick={handleLogout}
//                       className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
//                     >
//                       <LogOut size={16} />
//                       Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page Content - Scrollable */}
//         <main className="flex-1 overflow-auto">
//           <div className="min-h-full flex flex-col">
//             <div className="flex-1 p-6">
//               {children}
//             </div>
            
//             {/* Main Content Footer - Visible after scrolling */}
//             <footer className="bg-[#1a2332] text-white mt-auto">
//               <div className="max-w-[1600px] mx-auto px-6 py-6">
//                 <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//                   {/* Brand */}
//                   <div className="flex items-center gap-2.5">
//                     <div className="w-8 h-8 bg-[#c9a961] rounded flex items-center justify-center">
//                       <FileText className="text-[#1a2332]" size={16} />
//                     </div>
//                     <span className="text-base font-bold tracking-tight">GST Invoice</span>
//                   </div>

//                   {/* Links */}
//                   <div className="flex items-center gap-6 text-sm text-gray-400">
//                     <a href="#" className="hover:text-white transition">Privacy</a>
//                     <a href="#" className="hover:text-white transition">Terms</a>
//                     <a href="#" className="hover:text-white transition">Support</a>
//                   </div>

//                   {/* Copyright */}
//                   <p className="text-sm text-gray-400">
//                     © 2025 GST Invoice. All rights reserved.
//                   </p>
//                 </div>
//               </div>
//             </footer>
//           </div>
//         </main>
//       </div>

//       {/* Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
//           onClick={() => setSidebarOpen(false)}
//         ></div>
//       )}

//       {/* Close user menu when clicking outside */}
//       {userMenuOpen && (
//         <div
//           className="fixed inset-0 z-20"
//           onClick={() => setUserMenuOpen(false)}
//         ></div>
//       )}

//       {/* Settings Modal */}
//       {settingsOpen && (
//         <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
//             <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
//               <h3 className="text-xl font-bold text-[#1a2332]">Profile Settings</h3>
//               <button
//                 onClick={() => setSettingsOpen(false)}
//                 className="p-1.5 hover:bg-gray-100 rounded transition"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="px-6 py-6 space-y-6">
//               <div className="text-center">
//                 <div className="w-20 h-20 bg-gradient-to-br from-[#c9a961] to-[#b8944d] rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-[#c9a961]/20">
//                   <span className="text-[#1a2332] text-2xl font-bold">{userInitials}</span>
//                 </div>
//                 <h4 className="text-lg font-bold text-[#1a2332]">{userName}</h4>
//                 <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
//               </div>

//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
//                     Full Name
//                   </label>
//                   <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
//                     {user?.full_name || 'Not set'}
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
//                     Company Name
//                   </label>
//                   <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
//                     {user?.company_name || 'Not set'}
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
//                     GST Number
//                   </label>
//                   <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
//                     {user?.gst_number || 'Not set'}
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3 pt-4 border-t border-gray-200">
//                 <button className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#1a2332] rounded hover:bg-[#2a3342] transition">
//                   Edit Profile
//                 </button>
//                 <button
//                   onClick={handleLogout}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#1a2332] bg-white border-2 border-[#1a2332] rounded hover:bg-gray-50 transition"
//                 >
//                   <LogOut size={16} />
//                   Logout
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { FileText, Plus, Settings, Menu, X, Search, Bell, User, LogOut, Users, Building2, Package, LayoutDashboard, ChevronDown } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  company_name?: string;
  gst_number?: string;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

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

      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error && error.code !== 'PGRST116') console.error('Profile fetch error:', error);

      setUser({
        id: session.user.id,
        email: session.user.email || '',
        full_name: profile?.full_name || '',
        company_name: profile?.company_name || '',
        gst_number: profile?.gst_number || ''
      });

      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      navigate('/login');
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate('/');
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const isActive = (path: string) => location.pathname === path;
  const userName = user?.full_name || user?.email?.split('@')[0] || 'User';
  const userInitials = userName.substring(0, 2).toUpperCase();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1a2332] transform transition-transform duration-200 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="h-full flex flex-col">
          {/* Logo Section */}
          <div className="px-5 py-[18px] border-b border-gray-700 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#c9a961] rounded flex items-center justify-center">
                  <FileText className="text-[#1a2332]" size={18} />
                </div>
                <span className="font-bold text-lg text-white tracking-tight">
                  GST Invoice
                </span>
              </div>
              <button 
                onClick={() => setSidebarOpen(false)} 
                className="lg:hidden p-1.5 hover:bg-gray-700 rounded transition text-gray-300"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Navigation - Scrollable */}
          <nav className="flex-1 overflow-y-auto p-3">
            <div className="space-y-1">
              <button
                onClick={() => navigate('/dashboard')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
                  isActive('/dashboard')
                    ? 'text-[#1a2332] bg-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <LayoutDashboard size={18} />
                Dashboard
              </button>

              <button
                onClick={() => navigate('/organizations')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
                  isActive('/organizations')
                    ? 'text-[#1a2332] bg-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Building2 size={18} />
                Organizations
              </button>

              <button
                onClick={() => navigate('/clients')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
                  isActive('/clients')
                    ? 'text-[#1a2332] bg-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Users size={18} />
                Clients
              </button>

              <button
                onClick={() => navigate('/items')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded ${
                  isActive('/items')
                    ? 'text-[#1a2332] bg-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Package size={18} />
                Items
              </button>

              <div className="pt-2 mt-2 border-t border-gray-700">
                <button
                  onClick={() => navigate('/invoice-generator')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold transition-all rounded ${
                    isActive('/invoice-generator')
                      ? 'text-[#1a2332] bg-white'
                      : 'text-white bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <Plus size={18} />
                  Create Invoice
                </button>
              </div>
            </div>
          </nav>

          {/* User Profile Footer - Always visible at bottom */}
          <div className="border-t border-gray-700 p-3 bg-[#1a2332] flex-shrink-0">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-full flex items-center gap-3 p-2.5 hover:bg-gray-700 rounded transition relative"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#c9a961] to-[#b8944d] rounded-full flex items-center justify-center flex-shrink-0 border-2 border-[#c9a961]">
                <span className="text-[#1a2332] text-xs font-bold">{userInitials}</span>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold text-white truncate">{userName}</p>
                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </button>

            {/* User Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute bottom-20 left-3 w-[232px] bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                <button
                  onClick={() => {
                    setSettingsOpen(true);
                    setUserMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <Settings size={16} />
                  Profile Settings
                </button>
                <div className="border-t border-gray-100 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-[18px]">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(true)} 
                className="lg:hidden p-2 hover:bg-gray-100 rounded transition"
              >
                <Menu size={22} />
              </button>
              <div>
                <h2 className="text-lg font-bold text-[#1a2332]">
                  {isActive('/dashboard') && 'Dashboard'}
                  {isActive('/organizations') && 'Organizations'}
                  {isActive('/clients') && 'Clients'}
                  {isActive('/items') && 'Items'}
                  {isActive('/invoice-generator') && 'Create Invoice'}
                  {location.pathname.includes('/edit-invoice') && 'Edit Invoice'}
                  {location.pathname.includes('/invoice-preview') && 'Invoice Preview'}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {isActive('/dashboard') && 'Overview of your invoicing activity'}
                  {isActive('/organizations') && 'Manage your organization details'}
                  {isActive('/clients') && 'Manage your client relationships'}
                  {isActive('/items') && 'Manage products and services'}
                  {isActive('/invoice-generator') && 'Generate professional invoices'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:bg-white transition"
                />
              </div>

              {/* Notifications */}
              <button className="p-2.5 hover:bg-gray-100 rounded-full relative transition">
                <Bell size={20} className="text-gray-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* Desktop User Menu */}
              <div className="hidden lg:block relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded transition"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#c9a961] to-[#b8944d] rounded-full flex items-center justify-center border-2 border-[#c9a961]/30">
                    <span className="text-[#1a2332] text-xs font-bold">{userInitials}</span>
                  </div>
                  <ChevronDown size={16} className="text-gray-600" />
                </button>

                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">{userName}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setSettingsOpen(true);
                        setUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                    >
                      <Settings size={16} />
                      Profile Settings
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
          
          {/* Simple White Footer */}
          <footer className="bg-white border-t border-gray-200 mt-8">
            <div className="max-w-[1600px] mx-auto px-6 py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-600">
                <p>© 2025 GST Invoice. All rights reserved.</p>
                <div className="flex items-center gap-6">
                  <a href="#" className="hover:text-[#1a2332] transition">Privacy</a>
                  <a href="#" className="hover:text-[#1a2332] transition">Terms</a>
                  <a href="#" className="hover:text-[#1a2332] transition">Support</a>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Close user menu when clicking outside */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setUserMenuOpen(false)}
        ></div>
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#1a2332]">Profile Settings</h3>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 hover:bg-gray-100 rounded transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-6 py-6 space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#c9a961] to-[#b8944d] rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-[#c9a961]/20">
                  <span className="text-[#1a2332] text-2xl font-bold">{userInitials}</span>
                </div>
                <h4 className="text-lg font-bold text-[#1a2332]">{userName}</h4>
                <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
                    Full Name
                  </label>
                  <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                    {user?.full_name || 'Not set'}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
                    Company Name
                  </label>
                  <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                    {user?.company_name || 'Not set'}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
                    GST Number
                  </label>
                  <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-900">
                    {user?.gst_number || 'Not set'}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <button className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#1a2332] rounded hover:bg-[#2a3342] transition">
                  Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#1a2332] bg-white border-2 border-[#1a2332] rounded hover:bg-gray-50 transition"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
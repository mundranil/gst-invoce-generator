// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import { FileText, Plus, Settings, Menu, X, Search, Bell, User, LogOut, Users, Building2, Package, LayoutDashboard, ChevronDown, Home } from 'lucide-react';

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

// export default function ModernLayout({ children }: LayoutProps) {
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
//       <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-[#0A2540] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-[#6B7280] font-medium">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F3F4F6] flex">
//       {/* Sidebar */}
//       <aside
//         className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#6B7280]/10 transform transition-transform duration-200 
//         ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
//       >
//         <div className="h-full flex flex-col">
//           {/* Logo Section */}
//           <div className="px-6 py-5 border-b border-[#6B7280]/10 flex-shrink-0">
//             <div className="flex items-center justify-between">
//               <button onClick={() => navigate('/dashboard')} className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
//                 <div className="w-10 h-10 bg-[#0A2540] rounded-lg flex items-center justify-center shadow-sm">
//                   <FileText className="text-white" size={20} />
//                 </div>
//                 <span className="font-bold text-lg text-[#0A2540]">
//                   GST Invoice
//                 </span>
//               </button>
//               <button 
//                 onClick={() => setSidebarOpen(false)} 
//                 className="lg:hidden p-2 hover:bg-[#F3F4F6] rounded-lg transition-all text-[#6B7280] hover:text-[#111827] cursor-pointer"
//               >
//                 <X size={20} />
//               </button>
//             </div>
//           </div>

//           {/* Navigation - Scrollable */}
//           <nav className="flex-1 overflow-y-auto p-4">
//             <div className="space-y-2">
//               <button
//                 onClick={() => navigate('/dashboard')}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
//                   isActive('/dashboard')
//                     ? 'text-white bg-[#0A2540] shadow-sm'
//                     : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
//                 }`}
//               >
//                 <LayoutDashboard size={20} />
//                 <span>Dashboard</span>
//               </button>

//               <button
//                 onClick={() => navigate('/organizations')}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
//                   isActive('/organizations')
//                     ? 'text-white bg-[#0A2540] shadow-sm'
//                     : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
//                 }`}
//               >
//                 <Building2 size={20} />
//                 <span>Organizations</span>
//               </button>

//               <button
//                 onClick={() => navigate('/clients')}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
//                   isActive('/clients')
//                     ? 'text-white bg-[#0A2540] shadow-sm'
//                     : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
//                 }`}
//               >
//                 <Users size={20} />
//                 <span>Clients</span>
//               </button>

//               <button
//                 onClick={() => navigate('/items')}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
//                   isActive('/items')
//                     ? 'text-white bg-[#0A2540] shadow-sm'
//                     : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
//                 }`}
//               >
//                 <Package size={20} />
//                 <span>Items</span>
//               </button>

//               <div className="pt-3 mt-3 border-t border-[#6B7280]/10">
//                 <button
//                   onClick={() => navigate('/invoice-generator')}
//                   className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all rounded-lg cursor-pointer shadow-sm ${
//                     isActive('/invoice-generator')
//                       ? 'text-white bg-[#0A2540]'
//                       : 'text-white bg-[#0A2540] hover:bg-[#0A2540]/90'
//                   }`}
//                 >
//                   <Plus size={20} />
//                   <span>Create Invoice</span>
//                 </button>
//               </div>
//             </div>
//           </nav>

//           {/* User Profile Footer - Always visible at bottom */}
//           <div className="border-t border-[#6B7280]/10 p-4 bg-white flex-shrink-0">
//             <button
//               onClick={() => setUserMenuOpen(!userMenuOpen)}
//               className="w-full flex items-center gap-3 p-3 hover:bg-[#0A2540]/5 rounded-lg transition-all relative cursor-pointer"
//             >
//               <div className="w-10 h-10 bg-[#0A2540] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
//                 <span className="text-white text-sm font-bold">{userInitials}</span>
//               </div>
//               <div className="flex-1 min-w-0 text-left">
//                 <p className="text-sm font-semibold text-[#111827] truncate">{userName}</p>
//                 <p className="text-xs text-[#6B7280] truncate">{user?.email}</p>
//               </div>
//               <ChevronDown size={16} className="text-[#6B7280]" />
//             </button>

//             {/* User Dropdown Menu */}
//             {userMenuOpen && (
//               <div className="absolute bottom-20 left-4 w-[232px] bg-white rounded-xl shadow-xl border border-[#6B7280]/10 py-2 z-50">
//                 <button
//                   onClick={() => {
//                     setSettingsOpen(true);
//                     setUserMenuOpen(false);
//                   }}
//                   className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F3F4F6] transition-all font-medium cursor-pointer"
//                 >
//                   <Settings size={18} />
//                   Profile Settings
//                 </button>
//                 <div className="border-t border-[#6B7280]/10 my-1"></div>
//                 <button
//                   onClick={handleLogout}
//                   className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all font-medium cursor-pointer"
//                 >
//                   <LogOut size={18} />
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col min-w-0">
//         {/* Top Navbar */}
//         <header className="bg-white border-b border-[#6B7280]/10 sticky top-0 z-30 shadow-sm">
//           <div className="flex items-center justify-between px-6 py-4">
//             <div className="flex items-center gap-4">
//               <button 
//                 onClick={() => setSidebarOpen(true)} 
//                 className="lg:hidden p-2.5 hover:bg-[#F3F4F6] rounded-lg transition-all cursor-pointer"
//               >
//                 <Menu size={22} />
//               </button>
//               <div>
//                 <h2 className="text-xl font-bold text-[#0A2540]">
//                   {isActive('/dashboard') && 'Dashboard'}
//                   {isActive('/organizations') && 'Organizations'}
//                   {isActive('/clients') && 'Clients'}
//                   {isActive('/items') && 'Items'}
//                   {isActive('/invoice-generator') && 'Create Invoice'}
//                   {location.pathname.includes('/edit-invoice') && 'Edit Invoice'}
//                   {location.pathname.includes('/invoice-preview') && 'Invoice Preview'}
//                 </h2>
//                 <p className="text-sm text-[#6B7280] mt-0.5">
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
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
//                   size={18}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   className="pl-10 pr-4 py-2.5 w-64 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:bg-white transition"
//                 />
//               </div>

//               {/* Notifications */}
//               <button className="p-2.5 hover:bg-[#F3F4F6] rounded-lg relative transition-all cursor-pointer">
//                 <Bell size={20} className="text-[#6B7280]" />
//                 <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
//               </button>

//               {/* Desktop User Menu */}
//               <div className="hidden lg:block relative">
//                 <button
//                   onClick={() => setUserMenuOpen(!userMenuOpen)}
//                   className="flex items-center gap-2 px-3 py-2 hover:bg-[#F3F4F6] rounded-lg transition-all cursor-pointer"
//                 >
//                   <div className="w-9 h-9 bg-[#0A2540] rounded-full flex items-center justify-center shadow-sm">
//                     <span className="text-white text-sm font-bold">{userInitials}</span>
//                   </div>
//                   <ChevronDown size={16} className="text-[#6B7280]" />
//                 </button>

//                 {userMenuOpen && (
//                   <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#6B7280]/10 py-2">
//                     <div className="px-4 py-3 border-b border-[#6B7280]/10">
//                       <p className="text-sm font-semibold text-[#111827]">{userName}</p>
//                       <p className="text-xs text-[#6B7280] truncate">{user?.email}</p>
//                     </div>
//                     <button
//                       onClick={() => {
//                         setSettingsOpen(true);
//                         setUserMenuOpen(false);
//                       }}
//                       className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F3F4F6] transition-all font-medium cursor-pointer"
//                     >
//                       <Settings size={18} />
//                       Profile Settings
//                     </button>
//                     <div className="border-t border-[#6B7280]/10 my-1"></div>
//                     <button
//                       onClick={handleLogout}
//                       className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all font-medium cursor-pointer"
//                     >
//                       <LogOut size={18} />
//                       Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 overflow-auto">
//           {children}
          
//           {/* Footer */}
//           <footer className="bg-white border-t border-[#6B7280]/10 mt-8">
//             <div className="max-w-[1400px] mx-auto px-6 py-6">
//               <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-[#0A2540] rounded-lg flex items-center justify-center">
//                     <FileText className="text-white" size={16} />
//                   </div>
//                   <span className="text-sm font-semibold text-[#0A2540]">
//                     GST Invoice
//                   </span>
//                 </div>
//                 <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-[#6B7280]">
//                   <span>© 2025 GST Invoice. All rights reserved.</span>
//                   <div className="flex items-center gap-4">
//                     <a href="#" className="hover:text-[#0A2540] transition">Privacy</a>
//                     <a href="#" className="hover:text-[#0A2540] transition">Terms</a>
//                     <a href="#" className="hover:text-[#0A2540] transition">Support</a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </footer>
//         </main>
//       </div>

//       {/* Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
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
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-[#6B7280]/20">
//             <div className="px-6 py-5 border-b border-[#6B7280]/10 flex items-center justify-between">
//               <h3 className="text-xl font-bold text-[#0A2540]">Profile Settings</h3>
//               <button
//                 onClick={() => setSettingsOpen(false)}
//                 className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-all cursor-pointer"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="px-6 py-6 space-y-6">
//               <div className="text-center">
//                 <div className="w-20 h-20 bg-[#0A2540] rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
//                   <span className="text-white text-2xl font-bold">{userInitials}</span>
//                 </div>
//                 <h4 className="text-lg font-bold text-[#0A2540]">{userName}</h4>
//                 <p className="text-sm text-[#6B7280] mt-1">{user?.email}</p>
//               </div>

//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">
//                     Full Name
//                   </label>
//                   <div className="px-4 py-3 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm text-[#111827]">
//                     {user?.full_name || 'Not set'}
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">
//                     Company Name
//                   </label>
//                   <div className="px-4 py-3 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm text-[#111827]">
//                     {user?.company_name || 'Not set'}
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">
//                     GST Number
//                   </label>
//                   <div className="px-4 py-3 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm text-[#111827]">
//                     {user?.gst_number || 'Not set'}
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3 pt-4 border-t border-[#6B7280]/10">
//                 <button className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0A2540] rounded-lg hover:bg-[#0A2540]/90 transition-all cursor-pointer shadow-sm">
//                   Edit Profile
//                 </button>
//                 <button
//                   onClick={handleLogout}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0A2540] bg-white border-2 border-[#6B7280]/20 rounded-lg hover:bg-[#F3F4F6] hover:border-[#6B7280]/30 transition-all cursor-pointer"
//                 >
//                   <LogOut size={18} />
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
import { FileText, Plus, Settings, Menu, X, Search, Bell, User, LogOut, Users, Building2, Package, LayoutDashboard, ChevronDown, Home } from 'lucide-react';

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

export default function ModernLayout({ children }: LayoutProps) {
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
      <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#0A2540] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6B7280] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#6B7280]/10 shadow-sm transform transition-transform duration-200 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="h-full flex flex-col">
          {/* Logo Section */}
          <div className="px-6 h-[73px] border-b border-[#6B7280]/10 flex items-center flex-shrink-0">
            <div className="flex items-center justify-between w-full">
              <button onClick={() => navigate('/dashboard')} className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                <div className="w-10 h-10 bg-[#0A2540] rounded-lg flex items-center justify-center shadow-sm">
                  <FileText className="text-white" size={20} />
                </div>
                <span className="font-bold text-lg text-[#0A2540]">
                  GST Invoice
                </span>
              </button>
              <button 
                onClick={() => setSidebarOpen(false)} 
                className="lg:hidden p-2 hover:bg-[#F3F4F6] rounded-lg transition-all text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Navigation - Scrollable */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              <button
                onClick={() => navigate('/dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
                  isActive('/dashboard')
                    ? 'text-white bg-[#0A2540] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
                }`}
              >
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => navigate('/organizations')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
                  isActive('/organizations')
                    ? 'text-white bg-[#0A2540] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
                }`}
              >
                <Building2 size={20} />
                <span>Organizations</span>
              </button>

              <button
                onClick={() => navigate('/clients')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
                  isActive('/clients')
                    ? 'text-white bg-[#0A2540] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
                }`}
              >
                <Users size={20} />
                <span>Clients</span>
              </button>

              <button
                onClick={() => navigate('/items')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
                  isActive('/items')
                    ? 'text-white bg-[#0A2540] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#0A2540] hover:bg-[#0A2540]/5'
                }`}
              >
                <Package size={20} />
                <span>Items</span>
              </button>

              <div className="pt-3 mt-3 border-t border-[#6B7280]/10">
                <button
                  onClick={() => navigate('/invoice-generator')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all rounded-lg cursor-pointer border-2 ${
                    isActive('/invoice-generator')
                      ? 'text-white bg-[#0A2540] border-[#0A2540] shadow-sm'
                      : 'text-[#0A2540] bg-white border-[#0A2540] hover:bg-[#0A2540] hover:text-white'
                  }`}
                >
                  <FileText size={20} />
                  <span>Create Invoice</span>
                </button>
              </div>
            </div>
          </nav>

          {/* User Profile Footer - Always visible at bottom */}
          <div className="border-t border-[#6B7280]/10 p-4 bg-white flex-shrink-0">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-full flex items-center gap-3 p-3 hover:bg-[#0A2540]/5 rounded-lg transition-all relative cursor-pointer"
            >
              <div className="w-10 h-10 bg-[#0A2540] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-white text-sm font-bold">{userInitials}</span>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold text-[#111827] truncate">{userName}</p>
                <p className="text-xs text-[#6B7280] truncate">{user?.email}</p>
              </div>
              <ChevronDown size={16} className="text-[#6B7280]" />
            </button>

            {/* User Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute bottom-20 left-4 w-[232px] bg-white rounded-xl shadow-xl border border-[#6B7280]/10 py-2 z-50">
                <button
                  onClick={() => {
                    setSettingsOpen(true);
                    setUserMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F3F4F6] transition-all font-medium cursor-pointer"
                >
                  <Settings size={18} />
                  Profile Settings
                </button>
                <div className="border-t border-[#6B7280]/10 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all font-medium cursor-pointer"
                >
                  <LogOut size={18} />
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
        <header className="bg-white border-b border-[#6B7280]/10 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 h-[73px]">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(true)} 
                className="lg:hidden p-2.5 hover:bg-[#F3F4F6] rounded-lg transition-all cursor-pointer"
              >
                <Menu size={22} />
              </button>
              <div>
                <h2 className="text-lg font-bold text-[#0A2540] leading-tight">
                  {isActive('/dashboard') && 'Dashboard'}
                  {isActive('/organizations') && 'Organizations'}
                  {isActive('/clients') && 'Clients'}
                  {isActive('/items') && 'Items'}
                  {isActive('/invoice-generator') && 'Create Invoice'}
                  {location.pathname.includes('/edit-invoice') && 'Edit Invoice'}
                  {location.pathname.includes('/invoice-preview') && 'Invoice Preview'}
                </h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {isActive('/dashboard') && 'Overview of your invoicing activity'}
                  {isActive('/organizations') && 'Manage your organization details'}
                  {isActive('/clients') && 'Manage your client relationships'}
                  {isActive('/items') && 'Manage products and services'}
                  {isActive('/invoice-generator') && 'Generate professional invoices'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-9 pr-4 py-2 w-56 bg-white border border-[#6B7280]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent transition-all placeholder:text-[#6B7280]/60"
                />
              </div>

              {/* Notifications */}
              <button className="p-2 hover:bg-[#F3F4F6] rounded-lg relative transition-all cursor-pointer">
                <Bell size={20} className="text-[#6B7280]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* Desktop User Menu */}
              <div className="hidden lg:block relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2.5 py-2 hover:bg-[#F3F4F6] rounded-lg transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 bg-[#0A2540] rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs font-bold">{userInitials}</span>
                  </div>
                  <ChevronDown size={14} className="text-[#6B7280]" />
                </button>

                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#6B7280]/10 py-2">
                    <div className="px-4 py-3 border-b border-[#6B7280]/10">
                      <p className="text-sm font-semibold text-[#111827]">{userName}</p>
                      <p className="text-xs text-[#6B7280] truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setSettingsOpen(true);
                        setUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F3F4F6] transition-all font-medium cursor-pointer"
                    >
                      <Settings size={18} />
                      Profile Settings
                    </button>
                    <div className="border-t border-[#6B7280]/10 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all font-medium cursor-pointer"
                    >
                      <LogOut size={18} />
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
          
          {/* Footer */}
          <footer className="bg-white border-t border-[#6B7280]/10 mt-8">
            <div className="max-w-[1400px] mx-auto px-6 py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#0A2540] rounded-lg flex items-center justify-center">
                    <FileText className="text-white" size={16} />
                  </div>
                  <span className="text-sm font-semibold text-[#0A2540]">
                    GST Invoice
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-[#6B7280]">
                  <span>© 2025 GST Invoice. All rights reserved.</span>
                  <div className="flex items-center gap-4">
                    <a href="#" className="hover:text-[#0A2540] transition">Privacy</a>
                    <a href="#" className="hover:text-[#0A2540] transition">Terms</a>
                    <a href="#" className="hover:text-[#0A2540] transition">Support</a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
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
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-[#6B7280]/20">
            <div className="px-6 py-5 border-b border-[#6B7280]/10 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0A2540]">Profile Settings</h3>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-6 py-6 space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-[#0A2540] rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <span className="text-white text-2xl font-bold">{userInitials}</span>
                </div>
                <h4 className="text-lg font-bold text-[#0A2540]">{userName}</h4>
                <p className="text-sm text-[#6B7280] mt-1">{user?.email}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">
                    Full Name
                  </label>
                  <div className="px-4 py-3 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm text-[#111827]">
                    {user?.full_name || 'Not set'}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">
                    Company Name
                  </label>
                  <div className="px-4 py-3 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm text-[#111827]">
                    {user?.company_name || 'Not set'}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">
                    GST Number
                  </label>
                  <div className="px-4 py-3 bg-[#F3F4F6] border border-[#6B7280]/20 rounded-lg text-sm text-[#111827]">
                    {user?.gst_number || 'Not set'}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#6B7280]/10">
                <button className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0A2540] rounded-lg hover:bg-[#0A2540]/90 transition-all cursor-pointer shadow-sm">
                  Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0A2540] bg-white border-2 border-[#6B7280]/20 rounded-lg hover:bg-[#F3F4F6] hover:border-[#6B7280]/30 transition-all cursor-pointer"
                >
                  <LogOut size={18} />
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


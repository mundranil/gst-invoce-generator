// // import React, { useState } from 'react';
// // import {
// //   ArrowRight,
// //   Eye,
// //   EyeOff,
// //   FileText,
// //   Mail,
// //   Lock,
// //   User,
// //   AlertCircle,
// //   CheckCircle,
// // } from 'lucide-react';
// // import { supabase } from '../services/supabaseClient';

// // export default function RegisterPage() {
// //   const [fullName, setFullName] = useState('');
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [confirmPassword, setConfirmPassword] = useState('');
// //   const [agreeTerms, setAgreeTerms] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState('');
// //   const [success, setSuccess] = useState(false);

// //   const validateForm = () => {
// //     if (!fullName.trim()) return 'Please enter your full name';
// //     if (!email.includes('@')) return 'Please enter a valid email';
// //     if (password.length < 8) return 'Password must be at least 8 characters';
// //     if (password !== confirmPassword) return 'Passwords do not match';
// //     if (!agreeTerms) return 'Please agree to the terms and conditions';
// //     return '';
// //   };

// //   const handleRegister = async (e) => {
// //     e.preventDefault();
// //     setError('');

// //     const validationError = validateForm();
// //     if (validationError) {
// //       setError(validationError);
// //       return;
// //     }

// //     setLoading(true);

// //     try {
// //       const { data, error: signUpError } = await supabase.auth.signUp({
// //         email,
// //         password,
// //         options: {
// //           data: { full_name: fullName },
// //         },
// //       });

// //       if (signUpError) {
// //         setError(signUpError.message || 'Registration failed. Please try again.');
// //         setLoading(false);
// //         return;
// //       }

// //       if (data?.user) {
// //         await supabase.from('user_profiles').insert([
// //           {
// //             id: data.user.id,
// //             email,
// //             full_name: fullName,
// //             subscription_status: 'free',
// //           },
// //         ]);

// //         setSuccess(true);
// //         setLoading(false);
// //         setTimeout(() => (window.location.href = '/login'), 2000);
// //       }
// //     } catch (err) {
// //       setError('An unexpected error occurred. Please try again.');
// //       console.error('Registration error:', err);
// //       setLoading(false);
// //     }
// //   };

// //   const handleLogin = () => {
// //     window.location.href = '/login';
// //   };

// //   // ✅ SUCCESS SCREEN
// //   if (success) {
// //     return (
// //       <div className="min-h-screen h-screen bg-white flex flex-col overflow-hidden">
// //         <nav className="border-b border-gray-200 px-6 py-3 bg-white shadow-sm flex-shrink-0">
// //           <div className="max-w-7xl mx-auto flex justify-between items-center">
// //             <div className="flex items-center gap-2">
// //               <div className="p-2 bg-[#0067b8] rounded-lg">
// //                 <FileText className="text-white" size={20} />
// //               </div>
// //               <span className="text-xl font-bold text-[#0067b8]">GST Invoice</span>
// //             </div>
// //             <button
// //               onClick={handleLogin}
// //               className="text-sm font-semibold text-[#0067b8] hover:text-[#004f8a] transition"
// //             >
// //               Login here
// //             </button>
// //           </div>
// //         </nav>

// //         <div className="flex-1 flex items-center justify-center px-6 py-8">
// //           <div className="text-center max-w-md mx-auto">
// //             <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-green-50 border-2 border-green-200">
// //               <CheckCircle size={32} className="text-green-600" />
// //             </div>
// //             <h2 className="text-2xl font-bold text-gray-900 mb-2">
// //               Registration Successful!
// //             </h2>
// //             <p className="text-gray-600 mb-1">A verification link has been sent to</p>
// //             <p className="text-[#0067b8] font-semibold mb-6">{email}</p>
// //             <p className="text-sm text-gray-500">Redirecting to login...</p>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // ✅ MAIN REGISTER FORM
// //   return (
// //     <div className="min-h-screen h-screen flex flex-col overflow-hidden">
// //       {/* Top Navigation */}
// //       <nav className="border-b border-gray-200 px-6 py-3 bg-white shadow-sm flex-shrink-0">
// //         <div className="max-w-7xl mx-auto flex justify-between items-center">
// //           <div className="flex items-center gap-2">
// //             <div className="p-2 bg-[#0067b8] rounded-lg">
// //               <FileText className="text-white" size={20} />
// //             </div>
// //             <span className="text-xl font-bold text-[#0067b8]">GST Invoice</span>
// //           </div>
// //           <button
// //             onClick={handleLogin}
// //             className="text-sm font-semibold text-gray-700 hover:text-[#0067b8] transition"
// //           >
// //             Already Registered? <span className="text-[#0067b8]">Login here</span>
// //           </button>
// //         </div>
// //       </nav>

// //       {/* Main Content */}
// //       <div className="flex flex-1 overflow-hidden">
// //         {/* Left Side */}
// //         <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#e3f2fd] via-white to-[#bbdefb] flex-col justify-between px-10 py-8 relative overflow-hidden">
// //           <div className="absolute top-10 -right-20 w-64 h-64 bg-[#0067b8]/30 rounded-full blur-3xl opacity-10"></div>
// //           <div className="absolute bottom-0 -left-20 w-64 h-64 bg-[#0067b8]/20 rounded-full blur-3xl opacity-10"></div>

// //           <div className="relative z-10">
// //             <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
// //               Join thousands of professionals
// //             </h2>
// //             <p className="text-sm text-gray-600 mb-6">
// //               Start creating beautiful, GST-compliant invoices in seconds and grow your business.
// //             </p>

// //             <div className="space-y-3">
// //               {[
// //                 { icon: '✓', title: 'Free to start', desc: 'No credit card required' },
// //                 { icon: '✓', title: 'Professional invoices', desc: 'Ready to send templates' },
// //                 { icon: '✓', title: 'GST compliant', desc: 'Aligned with tax rules' },
// //                 { icon: '✓', title: 'Instant downloads', desc: 'Beautiful PDFs anytime' },
// //               ].map((b, i) => (
// //                 <div key={i} className="flex gap-2">
// //                   <div className="w-6 h-6 rounded-full bg-[#0067b8] text-white flex items-center justify-center text-xs font-bold">
// //                     {b.icon}
// //                   </div>
// //                   <div>
// //                     <h3 className="font-semibold text-gray-900 text-sm">{b.title}</h3>
// //                     <p className="text-xs text-gray-600">{b.desc}</p>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           <div className="relative z-10 pt-4 border-t border-gray-300">
// //             <p className="text-xs text-gray-600 mb-2">Trusted by 10,000+ users</p>
// //             <div className="flex items-center gap-2">
// //               <div className="flex -space-x-2">
// //                 {[...Array(3)].map((_, i) => (
// //                   <div
// //                     key={i}
// //                     className="w-6 h-6 rounded-full bg-gradient-to-br from-[#64b5f6] to-[#0067b8] border-2 border-white"
// //                   ></div>
// //                 ))}
// //               </div>
// //               <span className="text-xs font-semibold text-gray-900">Active users</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Right Side - Form */}
// //         <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-8 bg-white">
// //           <div className="max-w-md w-full">
// //             <div className="mb-6 text-center lg:text-left">
// //               <h1 className="text-2xl font-bold text-gray-900 mb-1">Create account</h1>
// //               <p className="text-sm text-gray-600">Start creating invoices for free today</p>
// //             </div>

// //             {error && (
// //               <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
// //                 <AlertCircle size={16} className="text-red-600 mt-0.5" />
// //                 <p className="text-red-700 text-xs font-medium">{error}</p>
// //               </div>
// //             )}

// //             <form onSubmit={handleRegister} className="space-y-4">
// //               {/* Full Name */}
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Full Name</label>
// //                 <div className="relative">
// //                   <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     type="text"
// //                     value={fullName}
// //                     onChange={(e) => setFullName(e.target.value)}
// //                     placeholder="John Doe"
// //                     className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
// //                     disabled={loading}
// //                   />
// //                 </div>
// //               </div>

// //               {/* Email */}
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Email</label>
// //                 <div className="relative">
// //                   <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     type="email"
// //                     value={email}
// //                     onChange={(e) => setEmail(e.target.value)}
// //                     placeholder="you@example.com"
// //                     className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
// //                     disabled={loading}
// //                   />
// //                 </div>
// //               </div>

// //               {/* Password */}
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Password</label>
// //                 <div className="relative">
// //                   <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     type={showPassword ? 'text' : 'password'}
// //                     value={password}
// //                     onChange={(e) => setPassword(e.target.value)}
// //                     placeholder="At least 8 characters"
// //                     className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
// //                     disabled={loading}
// //                   />
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowPassword(!showPassword)}
// //                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
// //                   >
// //                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Confirm Password */}
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Confirm Password</label>
// //                 <div className="relative">
// //                   <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     type={showConfirmPassword ? 'text' : 'password'}
// //                     value={confirmPassword}
// //                     onChange={(e) => setConfirmPassword(e.target.value)}
// //                     placeholder="Re-enter password"
// //                     className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
// //                     disabled={loading}
// //                   />
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// //                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
// //                   >
// //                     {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Terms */}
// //               <label className="flex items-start gap-2 cursor-pointer">
// //                 <input
// //                   type="checkbox"
// //                   checked={agreeTerms}
// //                   onChange={(e) => setAgreeTerms(e.target.checked)}
// //                   className="w-3.5 h-3.5 mt-0.5 text-[#0067b8] border-gray-300 focus:ring-[#0067b8]"
// //                 />
// //                 <span className="text-xs text-gray-600">
// //                   I agree to the{' '}
// //                   <a href="#" className="text-[#0067b8] font-semibold hover:text-[#004f8a]">
// //                     Terms of Service
// //                   </a>{' '}
// //                   and{' '}
// //                   <a href="#" className="text-[#0067b8] font-semibold hover:text-[#004f8a]">
// //                     Privacy Policy
// //                   </a>
// //                 </span>
// //               </label>

// //               {/* Register Button */}
// //               <button
// //                 type="submit"
// //                 disabled={loading}
// //                 className="w-full py-2.5 rounded-lg font-semibold text-sm text-white bg-[#0067b8] hover:bg-[#004f8a] shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-5 transition"
// //               >
// //                 {loading ? (
// //                   <>
// //                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
// //                     <span>Creating Account...</span>
// //                   </>
// //                 ) : (
// //                   <>
// //                     <span>Create Account</span>
// //                     <ArrowRight size={16} />
// //                   </>
// //                 )}
// //               </button>
// //             </form>

// //             {/* Divider */}
// //             <div className="relative my-4">
// //               <div className="absolute inset-0 flex items-center">
// //                 <div className="w-full border-t border-gray-200"></div>
// //               </div>
// //               <div className="relative flex justify-center">
// //                 <span className="px-2 bg-white text-xs text-gray-500 font-medium">
// //                   Already registered?
// //                 </span>
// //               </div>
// //             </div>

// //             {/* Login Link */}
// //             <p className="text-center text-gray-600 text-xs">
// //               <button
// //                 onClick={handleLogin}
// //                 className="font-semibold text-[#0067b8] hover:text-[#004f8a]"
// //               >
// //                 Sign in to your account
// //               </button>
// //             </p>

// //             {/* Footer */}
// //             <div className="mt-6 pt-4 border-t border-gray-200 text-center text-xs text-gray-500 space-y-1">
// //               <div className="flex items-center justify-center gap-2 flex-wrap">
// //                 <a href="#" className="hover:text-gray-700">Privacy</a>
// //                 <span>•</span>
// //                 <a href="#" className="hover:text-gray-700">Terms</a>
// //                 <span>•</span>
// //                 <a href="#" className="hover:text-gray-700">Support</a>
// //               </div>
// //               <p>© 2025 GST Invoice Generator</p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }



// import React, { useState } from 'react';
// import {
//   ArrowRight,
//   Eye,
//   EyeOff,
//   FileText,
//   Mail,
//   Lock,
//   User,
//   AlertCircle,
//   CheckCircle,
//   Sparkles,
//   Shield,
//   Zap,
//   TrendingUp,
//   Award,
//   Clock,
// } from 'lucide-react';
// import { supabase } from '../services/supabaseClient';

// export default function ModernRegisterPage() {
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [agreeTerms, setAgreeTerms] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState(false);

//   const validateForm = () => {
//     if (!fullName.trim()) return 'Please enter your full name';
//     if (!email.includes('@')) return 'Please enter a valid email';
//     if (password.length < 8) return 'Password must be at least 8 characters';
//     if (password !== confirmPassword) return 'Passwords do not match';
//     if (!agreeTerms) return 'Please agree to the terms and conditions';
//     return '';
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setError('');

//     const validationError = validateForm();
//     if (validationError) {
//       setError(validationError);
//       return;
//     }

//     setLoading(true);

//     try {
//       const { data, error: signUpError } = await supabase.auth.signUp({
//         email,
//         password,
//         options: {
//           data: { full_name: fullName },
//         },
//       });

//       if (signUpError) {
//         setError(signUpError.message || 'Registration failed. Please try again.');
//         setLoading(false);
//         return;
//       }

//       if (data?.user) {
//         await supabase.from('user_profiles').insert([
//           {
//             id: data.user.id,
//             email,
//             full_name: fullName,
//             subscription_status: 'free',
//           },
//         ]);

//         setSuccess(true);
//         setLoading(false);
//         setTimeout(() => (window.location.href = '/login'), 3000);
//       }
//     } catch (err) {
//       setError('An unexpected error occurred. Please try again.');
//       console.error('Registration error:', err);
//       setLoading(false);
//     }
//   };

//   const handleLogin = () => {
//     window.location.href = '/login';
//   };

//   const handleBackToHome = () => {
//     window.location.href = '/';
//   };

//   // ✅ SUCCESS SCREEN
//   if (success) {
//     return (
//       <div className="min-h-screen bg-[#F3F4F6] flex flex-col">
//         <nav className="border-b border-[#6B7280]/10 px-6 py-4 bg-white/80 backdrop-blur-lg shadow-sm flex-shrink-0">
//           <div className="max-w-7xl mx-auto flex justify-between items-center">
//             <button onClick={handleBackToHome} className="flex items-center gap-3 group">
//               <div className="w-11 h-11 bg-gradient-to-br from-[#0A2540] to-[#2563EB] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
//                 <FileText className="text-white" size={22} />
//               </div>
//               <span className="text-xl font-bold text-[#0A2540] tracking-tight">
//                 GST<span className="text-[#2563EB]">Invoice</span>
//               </span>
//             </button>
//             <button
//               onClick={handleLogin}
//               className="px-6 py-2.5 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm"
//             >
//               Sign In
//             </button>
//           </div>
//         </nav>

//         <div className="flex-1 flex items-center justify-center px-6 py-12">
//           <div className="text-center max-w-lg mx-auto">
//             <div className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-8 bg-gradient-to-br from-green-50 to-green-100 border-4 border-green-200 shadow-lg">
//               <CheckCircle size={48} className="text-green-600" />
//             </div>
//             <h2 className="text-4xl font-bold text-[#0A2540] mb-4">
//               Welcome aboard! 🎉
//             </h2>
//             <p className="text-lg text-[#6B7280] mb-2">
//               Your account has been created successfully
//             </p>
//             <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/10 rounded-full mb-8">
//               <Mail size={16} className="text-[#2563EB]" />
//               <p className="text-[#0A2540] font-semibold text-sm">{email}</p>
//             </div>
//             <div className="p-6 bg-white rounded-2xl border border-[#6B7280]/10 shadow-lg max-w-md mx-auto mb-8">
//               <div className="flex items-start gap-3 mb-4">
//                 <div className="w-10 h-10 bg-[#2563EB]/10 rounded-lg flex items-center justify-center flex-shrink-0">
//                   <Mail size={20} className="text-[#2563EB]" />
//                 </div>
//                 <div className="text-left">
//                   <h3 className="font-bold text-[#0A2540] mb-1">Verify Your Email</h3>
//                   <p className="text-sm text-[#6B7280]">
//                     We've sent a verification link to your email. Please check your inbox and verify your account.
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex items-center justify-center gap-2 text-[#6B7280]">
//               <div className="w-5 h-5 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin"></div>
//               <p className="text-sm font-medium">Redirecting to login...</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ✅ MAIN REGISTER FORM
//   return (
//     <div className="min-h-screen flex flex-col bg-[#F3F4F6]">
//       {/* Top Navigation */}
//       <nav className="border-b border-[#6B7280]/10 px-6 py-4 bg-white/80 backdrop-blur-lg flex-shrink-0 sticky top-0 z-50 shadow-sm">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <button onClick={handleBackToHome} className="flex items-center gap-3 group">
//             <div className="w-11 h-11 bg-gradient-to-br from-[#0A2540] to-[#2563EB] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
//               <FileText className="text-white" size={22} />
//             </div>
//             <span className="text-xl font-bold text-[#0A2540] tracking-tight">
//               GST<span className="text-[#2563EB]">Invoice</span>
//             </span>
//           </button>
//           <button
//             onClick={handleLogin}
//             className="text-[#6B7280] hover:text-[#0A2540] transition-colors font-semibold text-sm"
//           >
//             Already registered?{' '}
//             <span className="text-[#2563EB] hover:text-[#0A2540]">Sign In</span>
//           </button>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="flex flex-1 overflow-hidden">
//         {/* Left Section - Hero */}
//         <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0A2540] via-[#0A2540] to-[#1a3a5f] text-white px-12 xl:px-16 py-10 flex-col justify-between relative overflow-hidden">
//           {/* Animated Background Elements */}
//           <div className="absolute top-20 right-0 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl animate-pulse" />
//           <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl animate-pulse" />

//           <div className="relative z-10 flex-1 flex flex-col justify-center">
//             {/* Trust Badge */}
//             <div className="mb-10">
//               <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
//                 <Sparkles size={16} className="text-[#2563EB]" />
//                 <span className="text-sm font-semibold">
//                   Join 10,000+ Happy Users
//                 </span>
//               </div>

//               <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-6">
//                 Start your journey to
//                 <br />
//                 <span className="bg-gradient-to-r from-white to-[#2563EB] bg-clip-text text-transparent">
//                   effortless invoicing
//                 </span>
//               </h1>
//               <p className="text-lg text-gray-200 leading-relaxed max-w-md">
//                 Create professional, GST-compliant invoices in seconds and focus on what matters—growing your business.
//               </p>
//             </div>

//             {/* Feature Highlights */}
//             <div className="space-y-5">
//               {[
//                 {
//                   icon: Zap,
//                   title: 'Free to Start',
//                   desc: 'No credit card required. Start creating invoices immediately',
//                   gradient: 'from-[#2563EB] to-[#0A2540]',
//                 },
//                 {
//                   icon: Shield,
//                   title: '100% GST Compliant',
//                   desc: 'Automatic tax calculations following all regulations',
//                   gradient: 'from-[#0A2540] to-[#2563EB]',
//                 },
//                 {
//                   icon: TrendingUp,
//                   title: 'Professional Templates',
//                   desc: 'Beautiful, ready-to-send invoice designs',
//                   gradient: 'from-[#2563EB] to-[#0A2540]',
//                 },
//                 {
//                   icon: Clock,
//                   title: 'Instant Downloads',
//                   desc: 'Generate and download PDFs in seconds',
//                   gradient: 'from-[#0A2540] to-[#2563EB]',
//                 },
//               ].map((feature, i) => (
//                 <div
//                   key={i}
//                   className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
//                 >
//                   <div
//                     className={`w-11 h-11 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg`}
//                   >
//                     <feature.icon size={20} className="text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-bold text-base mb-1">
//                       {feature.title}
//                     </h3>
//                     <p className="text-gray-300 text-sm leading-relaxed">
//                       {feature.desc}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Social Proof */}
//           <div className="relative z-10 border-t border-white/10 pt-6 mt-8">
//             <p className="text-sm text-gray-300 mb-3">
//               Trusted by professionals worldwide
//             </p>
//             <div className="flex items-center gap-4">
//               <div className="flex -space-x-3">
//                 {[...Array(5)].map((_, i) => (
//                   <div
//                     key={i}
//                     className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0A2540] border-2 border-[#0A2540] flex items-center justify-center text-white text-sm font-bold shadow-lg"
//                   >
//                     {String.fromCharCode(65 + i)}
//                   </div>
//                 ))}
//               </div>
//               <div>
//                 <div className="font-bold text-white text-sm">10,000+</div>
//                 <div className="text-xs text-gray-300">Active Users</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Section - Register Form */}
//         <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-10 bg-[#F3F4F6] overflow-y-auto">
//           <div className="max-w-md w-full">
//             {/* Register Card */}
//             <div className="bg-white rounded-2xl shadow-xl border border-[#6B7280]/10 p-8 sm:p-10">
//               {/* Header */}
//               <div className="mb-8">
//                 <h1 className="text-3xl font-bold text-[#0A2540] mb-2 tracking-tight">
//                   Create your account
//                 </h1>
//                 <p className="text-[#6B7280]">
//                   Start creating professional invoices today
//                 </p>
//               </div>

//               {/* Error Message */}
//               {error && (
//                 <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 animate-fade-in">
//                   <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
//                     <AlertCircle size={14} className="text-white" />
//                   </div>
//                   <p className="text-red-700 font-medium text-sm flex-1">
//                     {error}
//                   </p>
//                 </div>
//               )}

//               {/* Register Form */}
//               <form onSubmit={handleRegister} className="space-y-5">
//                 {/* Full Name */}
//                 <div>
//                   <label className="block text-sm font-bold text-[#0A2540] mb-2">
//                     Full Name
//                   </label>
//                   <div className="relative">
//                     <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
//                       <User size={20} className="text-[#6B7280]" />
//                     </div>
//                     <input
//                       type="text"
//                       value={fullName}
//                       onChange={(e) => setFullName(e.target.value)}
//                       placeholder="John Doe"
//                       className="w-full pl-12 pr-4 py-3.5 border-2 border-[#6B7280]/20 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all bg-white hover:border-[#6B7280]/40 disabled:opacity-60 disabled:cursor-not-allowed"
//                       disabled={loading}
//                     />
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="block text-sm font-bold text-[#0A2540] mb-2">
//                     Email Address
//                   </label>
//                   <div className="relative">
//                     <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
//                       <Mail size={20} className="text-[#6B7280]" />
//                     </div>
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="your@email.com"
//                       className="w-full pl-12 pr-4 py-3.5 border-2 border-[#6B7280]/20 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all bg-white hover:border-[#6B7280]/40 disabled:opacity-60 disabled:cursor-not-allowed"
//                       disabled={loading}
//                     />
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="block text-sm font-bold text-[#0A2540] mb-2">
//                     Password
//                   </label>
//                   <div className="relative">
//                     <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
//                       <Lock size={20} className="text-[#6B7280]" />
//                     </div>
//                     <input
//                       type={showPassword ? 'text' : 'password'}
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       placeholder="At least 8 characters"
//                       className="w-full pl-12 pr-12 py-3.5 border-2 border-[#6B7280]/20 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all bg-white hover:border-[#6B7280]/40 disabled:opacity-60 disabled:cursor-not-allowed"
//                       disabled={loading}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#6B7280] hover:text-[#0A2540] transition-colors disabled:opacity-60"
//                       disabled={loading}
//                     >
//                       {showPassword ? (
//                         <EyeOff size={20} />
//                       ) : (
//                         <Eye size={20} />
//                       )}
//                     </button>
//                   </div>
//                   <p className="mt-2 text-xs text-[#6B7280]">
//                     Must be at least 8 characters long
//                   </p>
//                 </div>

//                 {/* Confirm Password */}
//                 <div>
//                   <label className="block text-sm font-bold text-[#0A2540] mb-2">
//                     Confirm Password
//                   </label>
//                   <div className="relative">
//                     <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
//                       <Lock size={20} className="text-[#6B7280]" />
//                     </div>
//                     <input
//                       type={showConfirmPassword ? 'text' : 'password'}
//                       value={confirmPassword}
//                       onChange={(e) => setConfirmPassword(e.target.value)}
//                       placeholder="Re-enter your password"
//                       className="w-full pl-12 pr-12 py-3.5 border-2 border-[#6B7280]/20 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all bg-white hover:border-[#6B7280]/40 disabled:opacity-60 disabled:cursor-not-allowed"
//                       disabled={loading}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                       className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#6B7280] hover:text-[#0A2540] transition-colors disabled:opacity-60"
//                       disabled={loading}
//                     >
//                       {showConfirmPassword ? (
//                         <EyeOff size={20} />
//                       ) : (
//                         <Eye size={20} />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Terms Checkbox */}
//                 <label className="flex items-start gap-3 cursor-pointer group">
//                   <input
//                     type="checkbox"
//                     checked={agreeTerms}
//                     onChange={(e) => setAgreeTerms(e.target.checked)}
//                     className="w-5 h-5 mt-0.5 rounded-md border-2 border-[#6B7280]/30 text-[#2563EB] focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 cursor-pointer transition-all"
//                   />
//                   <span className="text-sm text-[#111827]">
//                     I agree to the{' '}
//                     <a
//                       href="#"
//                       className="text-[#2563EB] font-semibold hover:text-[#0A2540] transition-colors"
//                     >
//                       Terms of Service
//                     </a>{' '}
//                     and{' '}
//                     <a
//                       href="#"
//                       className="text-[#2563EB] font-semibold hover:text-[#0A2540] transition-colors"
//                     >
//                       Privacy Policy
//                     </a>
//                   </span>
//                 </label>

//                 {/* Register Button */}
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-[#0A2540] to-[#2563EB] hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 mt-6"
//                 >
//                   {loading ? (
//                     <>
//                       <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                       <span>Creating Account...</span>
//                     </>
//                   ) : (
//                     <>
//                       <span>Create Account</span>
//                       <ArrowRight size={20} />
//                     </>
//                   )}
//                 </button>
//               </form>

//               {/* Divider */}
//               <div className="relative my-8">
//                 <div className="absolute inset-0 flex items-center">
//                   <div className="w-full border-t-2 border-[#6B7280]/10"></div>
//                 </div>
//                 <div className="relative flex justify-center">
//                   <span className="px-4 bg-white text-sm text-[#6B7280] font-semibold">
//                     Already have an account?
//                   </span>
//                 </div>
//               </div>

//               {/* Login Link */}
//               <button
//                 onClick={handleLogin}
//                 className="w-full py-3.5 rounded-xl font-bold text-base text-[#0A2540] bg-[#F3F4F6] hover:bg-[#6B7280]/10 border-2 border-[#6B7280]/20 hover:border-[#2563EB]/40 transition-all duration-300"
//               >
//                 Sign In
//               </button>
//             </div>

//             {/* Footer Links */}
//             <div className="mt-8 text-center">
//               <div className="flex items-center justify-center gap-4 text-sm text-[#6B7280] mb-3">
//                 <a
//                   href="#"
//                   className="hover:text-[#0A2540] transition-colors font-medium"
//                 >
//                   Privacy Policy
//                 </a>
//                 <span>•</span>
//                 <a
//                   href="#"
//                   className="hover:text-[#0A2540] transition-colors font-medium"
//                 >
//                   Terms of Service
//                 </a>
//                 <span>•</span>
//                 <a
//                   href="#"
//                   className="hover:text-[#0A2540] transition-colors font-medium"
//                 >
//                   Support
//                 </a>
//               </div>
//               <p className="text-sm text-[#6B7280]">
//                 © 2025 GST Invoice. All rights reserved.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  Mail,
  Lock,
  User,
  AlertCircle,
  CheckCircle,
  Sparkles,
  Shield,
  Zap,
  TrendingUp,
  Award,
  Clock,
} from 'lucide-react';
import { supabase } from '../services/supabaseClient';

export default function ModernRegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    if (!fullName.trim()) return 'Please enter your full name';
    if (!email.includes('@')) return 'Please enter a valid email';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (password !== confirmPassword) return 'Passwords do not match';
    if (!agreeTerms) return 'Please agree to the terms and conditions';
    return '';
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });

      if (signUpError) {
        setError(signUpError.message || 'Registration failed. Please try again.');
        setLoading(false);
        return;
      }

      if (data?.user) {
        await supabase.from('user_profiles').insert([
          {
            id: data.user.id,
            email,
            full_name: fullName,
            subscription_status: 'free',
          },
        ]);

        setSuccess(true);
        setLoading(false);
        setTimeout(() => (window.location.href = '/login'), 3000);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Registration error:', err);
      setLoading(false);
    }
  };

  const handleLogin = () => {
    window.location.href = '/login';
  };

  const handleBackToHome = () => {
    window.location.href = '/';
  };

  // ✅ SUCCESS SCREEN
  if (success) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex flex-col">
        <nav className="border-b border-[#6B7280]/10 px-6 py-4 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <button onClick={handleBackToHome} className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#0A2540] rounded-lg flex items-center justify-center">
                <FileText className="text-white" size={20} />
              </div>
              <span className="text-lg font-bold text-[#0A2540]">
                GST<span className="text-[#2563EB]">Invoice</span>
              </span>
            </button>
            <button
              onClick={handleLogin}
              className="px-5 py-2 bg-[#2563EB] text-white rounded-lg font-semibold hover:bg-[#0A2540] transition-colors text-sm"
            >
              Sign In
            </button>
          </div>
        </nav>

        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="text-center max-w-md mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-green-100 border-2 border-green-300">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-[#0A2540] mb-3">
              Account Created! 🎉
            </h2>
            <p className="text-[#6B7280] mb-2">
              Your account has been created successfully
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#2563EB]/10 rounded-lg mb-6">
              <Mail size={16} className="text-[#2563EB]" />
              <p className="text-[#0A2540] font-semibold text-sm">{email}</p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-[#6B7280]/10 mb-6">
              <p className="text-sm text-[#6B7280]">
                A verification link has been sent to your email. Please verify your account to continue.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#6B7280]">
              <div className="w-4 h-4 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm">Redirecting to login...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ✅ MAIN REGISTER FORM
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6]">
      {/* Top Navigation */}
      <nav className="border-b border-[#6B7280]/10 px-6 py-4 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={handleBackToHome} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#0A2540] rounded-lg flex items-center justify-center">
              <FileText className="text-white" size={20} />
            </div>
            <span className="text-lg font-bold text-[#0A2540]">
              GST<span className="text-[#2563EB]">Invoice</span>
            </span>
          </button>
          <button
            onClick={handleLogin}
            className="text-[#6B7280] hover:text-[#0A2540] transition-colors font-semibold text-sm"
          >
            Already registered?{' '}
            <span className="text-[#2563EB]">Sign In</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Section - Hero */}
        <div className="hidden lg:flex lg:w-1/2 bg-[#0A2540] text-white px-12 xl:px-16 py-10 flex-col justify-between">
          <div className="flex-1 flex flex-col justify-center">
            {/* Header */}
            <div className="mb-10">
              <div className="inline-block px-3 py-1 bg-white/10 rounded-lg text-sm font-medium mb-6">
                Trusted by 10,000+ businesses
              </div>

              <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-6">
                Create professional invoices in seconds
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                Join thousands of businesses using GST Invoice for hassle-free billing and compliance.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-4">
              {[
                {
                  icon: Zap,
                  title: 'Free to Start',
                  desc: 'No credit card required',
                },
                {
                  icon: Shield,
                  title: 'GST Compliant',
                  desc: 'Automatic tax calculations',
                },
                {
                  icon: FileText,
                  title: 'Professional Templates',
                  desc: 'Ready-to-send invoices',
                },
                {
                  icon: Clock,
                  title: 'Instant Downloads',
                  desc: 'PDF generation in seconds',
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-white/20 pt-6 mt-8">
            <p className="text-sm text-gray-300 mb-3">
              Join our community of professionals
            </p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-[#2563EB] border-2 border-[#0A2540] flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium text-white">10,000+ active users</span>
            </div>
          </div>
        </div>

        {/* Right Section - Register Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-10 bg-[#F3F4F6] overflow-y-auto">
          <div className="max-w-md w-full">
            {/* Register Card */}
            <div className="bg-white rounded-xl shadow-lg border border-[#6B7280]/10 p-8">
              {/* Header */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-[#0A2540] mb-2">
                  Create your account
                </h1>
                <p className="text-[#6B7280]">
                  Start creating professional invoices today
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
                  <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 font-medium text-sm">
                    {error}
                  </p>
                </div>
              )}

              {/* Register Form */}
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-2.5 border border-[#6B7280]/30 rounded-lg text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition bg-white disabled:opacity-60 disabled:cursor-not-allowed"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-2.5 border border-[#6B7280]/30 rounded-lg text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition bg-white disabled:opacity-60 disabled:cursor-not-allowed"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      className="w-full pl-10 pr-10 py-2.5 border border-[#6B7280]/30 rounded-lg text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition bg-white disabled:opacity-60 disabled:cursor-not-allowed"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#6B7280] hover:text-[#0A2540] transition-colors disabled:opacity-60"
                      disabled={loading}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-[#6B7280]">
                    Must be at least 8 characters
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="w-full pl-10 pr-10 py-2.5 border border-[#6B7280]/30 rounded-lg text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition bg-white disabled:opacity-60 disabled:cursor-not-allowed"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#6B7280] hover:text-[#0A2540] transition-colors disabled:opacity-60"
                      disabled={loading}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Terms Checkbox */}
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-[#6B7280]/30 text-[#2563EB] focus:ring-2 focus:ring-[#2563EB] cursor-pointer"
                  />
                  <span className="text-sm text-[#111827]">
                    I agree to the{' '}
                    <a href="#" className="text-[#2563EB] font-semibold hover:underline">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-[#2563EB] font-semibold hover:underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>

                {/* Register Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg font-semibold text-white bg-[#2563EB] hover:bg-[#0A2540] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-5"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#6B7280]/20"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-white text-sm text-[#6B7280]">
                    Already have an account?
                  </span>
                </div>
              </div>

              {/* Login Link */}
              <button
                onClick={handleLogin}
                className="w-full py-2.5 rounded-lg font-semibold text-[#0A2540] bg-white border border-[#6B7280]/30 hover:bg-[#F3F4F6] transition-colors"
              >
                Sign In
              </button>
            </div>

            {/* Footer Links */}
            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-3 text-sm text-[#6B7280] mb-2">
                <a href="#" className="hover:text-[#0A2540] transition-colors">
                  Privacy
                </a>
                <span>•</span>
                <a href="#" className="hover:text-[#0A2540] transition-colors">
                  Terms
                </a>
                <span>•</span>
                <a href="#" className="hover:text-[#0A2540] transition-colors">
                  Support
                </a>
              </div>
              <p className="text-sm text-[#6B7280]">
                © 2025 GST Invoice
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
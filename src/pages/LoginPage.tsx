// // import React, { useState } from "react";
// // import {
// //   ArrowRight,
// //   Eye,
// //   EyeOff,
// //   FileText,
// //   Mail,
// //   Lock,
// //   AlertCircle,
// //   CheckCircle,
// // } from "lucide-react";
// // import { supabase } from "../services/supabaseClient";

// // export default function LoginPage() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setSuccess("");
// //     setLoading(true);

// //     try {
// //       if (!email || !password) {
// //         setError("Please fill in all fields");
// //         setLoading(false);
// //         return;
// //       }

// //       if (!email.includes("@")) {
// //         setError("Please enter a valid email");
// //         setLoading(false);
// //         return;
// //       }

// //       const { data, error: loginError } =
// //         await supabase.auth.signInWithPassword({
// //           email,
// //           password,
// //         });

// //       if (loginError) {
// //         setError(
// //           loginError.message || "Login failed. Please check your credentials."
// //         );
// //         setLoading(false);
// //         return;
// //       }

// //       if (data?.user) {
// //         setSuccess("Login successful! Redirecting...");
// //         setTimeout(() => {
// //           window.location.href = "/dashboard";
// //         }, 1000);
// //       }
// //     } catch (err) {
// //       setError("An unexpected error occurred. Please try again.");
// //       console.error("Login error:", err);
// //       setLoading(false);
// //     }
// //   };

// //   const handleSignUp = () => {
// //     window.location.href = "/register";
// //   };

// //   return (
// //     <div className="min-h-screen h-screen flex flex-col overflow-hidden">
// //       {/* Top Navigation */}
// //       <nav className="border-b border-gray-200 px-6 py-3 bg-white shadow-sm flex-shrink-0">
// //         <div className="max-w-7xl mx-auto flex justify-between items-center">
// //           <div className="flex items-center gap-2">
// //             <div className="p-2 bg-[#0067b8] rounded-lg">
// //               <FileText className="text-white" size={20} />
// //             </div>
// //             <span className="text-xl font-bold text-[#0067b8]">
// //               GST Invoice
// //             </span>
// //           </div>
// //           <button
// //             onClick={handleSignUp}
// //             className="px-5 py-2 bg-[#0067b8] text-white rounded-lg font-semibold hover:bg-[#004f8a] transition shadow-md hover:shadow-lg text-sm"
// //           >
// //             Register
// //           </button>
// //         </div>
// //       </nav>

// //       {/* Main Content */}
// //       <div className="flex flex-1 overflow-hidden">
// //         {/* Left Section */}
// //         <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#e3f2fd] via-white to-[#bbdefb] flex-col justify-between px-10 py-8 relative overflow-hidden">
// //           {/* Decorative blobs */}
// //           <div className="absolute top-10 -right-20 w-64 h-64 bg-[#0067b8]/30 rounded-full blur-3xl opacity-10"></div>
// //           <div className="absolute bottom-0 -left-20 w-64 h-64 bg-[#0067b8]/20 rounded-full blur-3xl opacity-10"></div>

// //           <div className="relative z-10">
// //             <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
// //               Professional invoicing, simplified
// //             </h2>
// //             <p className="text-sm text-gray-600 mb-6">
// //               Create GST-compliant invoices in seconds. Join thousands saving
// //               hours monthly.
// //             </p>

// //             {/* Benefits */}
// //             <div className="space-y-3">
// //               {[
// //                 {
// //                   icon: "✓",
// //                   title: "Create invoices instantly",
// //                   desc: "Professional templates",
// //                 },
// //                 { icon: "✓", title: "GST compliant", desc: "Aligned with tax rules" },
// //                 { icon: "✓", title: "Track everything", desc: "Monitor payments" },
// //                 { icon: "✓", title: "Download anytime", desc: "Beautiful PDFs ready" },
// //               ].map((benefit, i) => (
// //                 <div key={i} className="flex gap-2">
// //                   <div className="w-6 h-6 rounded-full bg-[#0067b8] text-white flex items-center justify-center flex-shrink-0 font-bold text-xs mt-0.5">
// //                     {benefit.icon}
// //                   </div>
// //                   <div>
// //                     <h3 className="font-semibold text-gray-900 text-sm">
// //                       {benefit.title}
// //                     </h3>
// //                     <p className="text-xs text-gray-600">{benefit.desc}</p>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Trust Indicator */}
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
// //               <span className="text-xs font-semibold text-gray-900">
// //                 Active users
// //               </span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Right Section - Login */}
// //         <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-8 bg-white">
// //           <div className="max-w-md w-full">
// //             {/* Header */}
// //             <div className="mb-6 text-center lg:text-left">
// //               <h1 className="text-2xl font-bold text-gray-900 mb-1">
// //                 Welcome back
// //               </h1>
// //               <p className="text-sm text-gray-600">
// //                 Sign in to your account
// //               </p>
// //             </div>

// //             {/* Success Message */}
// //             {success && (
// //               <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 flex items-start gap-2">
// //                 <CheckCircle
// //                   size={16}
// //                   className="text-green-600 flex-shrink-0 mt-0.5"
// //                 />
// //                 <p className="text-green-700 font-medium text-xs">{success}</p>
// //               </div>
// //             )}

// //             {/* Error Message */}
// //             {error && (
// //               <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
// //                 <AlertCircle
// //                   size={16}
// //                   className="text-red-600 flex-shrink-0 mt-0.5"
// //                 />
// //                 <p className="text-red-700 font-medium text-xs">{error}</p>
// //               </div>
// //             )}

// //             {/* Login Form */}
// //             <form onSubmit={handleLogin} className="space-y-4">
// //               {/* Email */}
// //               <div>
// //                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">
// //                   Email
// //                 </label>
// //                 <div className="relative">
// //                   <Mail
// //                     size={16}
// //                     className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
// //                   />
// //                   <input
// //                     type="email"
// //                     value={email}
// //                     onChange={(e) => setEmail(e.target.value)}
// //                     placeholder="Enter your email"
// //                     className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0067b8] focus:border-transparent transition"
// //                     disabled={loading}
// //                   />
// //                 </div>
// //               </div>

// //               {/* Password */}
// //               <div>
// //                 <div className="flex items-center justify-between mb-1.5">
// //                   <label className="block text-xs font-semibold text-gray-900">
// //                     Password
// //                   </label>
// //                   <a
// //                     href="#"
// //                     className="text-xs text-[#0067b8] hover:text-[#004f8a] font-semibold"
// //                   >
// //                     Forgot?
// //                   </a>
// //                 </div>
// //                 <div className="relative">
// //                   <Lock
// //                     size={16}
// //                     className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
// //                   />
// //                   <input
// //                     type={showPassword ? "text" : "password"}
// //                     value={password}
// //                     onChange={(e) => setPassword(e.target.value)}
// //                     placeholder="Enter your password"
// //                     className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0067b8] focus:border-transparent transition"
// //                     disabled={loading}
// //                   />
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowPassword(!showPassword)}
// //                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
// //                     disabled={loading}
// //                   >
// //                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Remember Me */}
// //               <label className="flex items-center gap-2 cursor-pointer">
// //                 <input
// //                   type="checkbox"
// //                   className="w-3.5 h-3.5 rounded border-gray-300 text-[#0067b8] focus:ring-[#0067b8]"
// //                   disabled={loading}
// //                 />
// //                 <span className="text-xs text-gray-600 font-medium">
// //                   Keep me signed in
// //                 </span>
// //               </label>

// //               {/* Login Button */}
// //               <button
// //                 type="submit"
// //                 disabled={loading}
// //                 className="w-full py-2.5 rounded-lg font-semibold text-sm text-white bg-[#0067b8] hover:bg-[#004f8a] shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-5"
// //               >
// //                 {loading ? (
// //                   <>
// //                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
// //                     <span>Signing in...</span>
// //                   </>
// //                 ) : (
// //                   <>
// //                     <span>Sign In</span>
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
// //                   New here?
// //                 </span>
// //               </div>
// //             </div>

// //             {/* Register Link */}
// //             <p className="text-center text-gray-600 text-xs">
// //               Don't have an account?{" "}
// //               <button
// //                 onClick={handleSignUp}
// //                 className="font-semibold text-[#0067b8] hover:text-[#004f8a] transition"
// //               >
// //                 Create one free
// //               </button>
// //             </p>

// //             {/* Footer */}
// //             <div className="mt-6 pt-4 border-t border-gray-200 text-center text-xs text-gray-500 space-y-1">
// //               <div className="flex items-center justify-center gap-2 flex-wrap">
// //                 <a href="#" className="hover:text-gray-700 transition">
// //                   Privacy
// //                 </a>
// //                 <span>•</span>
// //                 <a href="#" className="hover:text-gray-700 transition">
// //                   Terms
// //                 </a>
// //                 <span>•</span>
// //                 <a href="#" className="hover:text-gray-700 transition">
// //                   Support
// //                 </a>
// //               </div>
// //               <p>© 2025 GST Invoice Generator</p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// import {
//   ArrowRight,
//   Eye,
//   EyeOff,
//   FileText,
//   Mail,
//   Lock,
//   AlertCircle,
//   CheckCircle,
// } from "lucide-react";
// import { supabase } from "../services/supabaseClient";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");
//     setLoading(true);

//     try {
//       if (!email || !password) {
//         setError("Please fill in all fields");
//         setLoading(false);
//         return;
//       }

//       if (!email.includes("@")) {
//         setError("Please enter a valid email");
//         setLoading(false);
//         return;
//       }

//       const { data, error: loginError } =
//         await supabase.auth.signInWithPassword({
//           email,
//           password,
//         });

//       if (loginError) {
//         setError(
//           loginError.message || "Login failed. Please check your credentials."
//         );
//         setLoading(false);
//         return;
//       }

//       if (data?.user) {
//         setSuccess("Login successful! Redirecting...");
//         setTimeout(() => {
//           window.location.href = "/dashboard";
//         }, 1000);
//       }
//     } catch (err) {
//       setError("An unexpected error occurred. Please try again.");
//       console.error("Login error:", err);
//       setLoading(false);
//     }
//   };

//   const handleSignUp = () => {
//     window.location.href = "/register";
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Top Navigation */}
//       <nav className="border-b border-gray-200 px-6 py-4 bg-white">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-[#1a2332] rounded flex items-center justify-center">
//               <FileText className="text-white" size={20} />
//             </div>
//             <span className="text-xl font-bold text-[#1a2332] tracking-tight">
//               GST Invoice
//             </span>
//           </div>
//           <button
//             onClick={handleSignUp}
//             className="px-6 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors text-sm"
//           >
//             Register
//           </button>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="flex flex-col lg:flex-row min-h-[calc(100vh-73px)]">
//         {/* Left Section */}
//         <div className="hidden lg:flex lg:w-1/2 bg-[#1a2332] text-white px-16 py-20 flex-col justify-between">
//           <div>
//             {/* Tagline */}
//             <div className="mb-12">
//               <p className="text-sm font-medium tracking-wider text-gray-300 mb-4 uppercase">
//                 Community · Mentorship · Support
//               </p>
//               <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
//                 Scale your business
//                 <br />
//                 without selling out or
//                 <br />
//                 standing still.
//               </h1>
//               <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
//                 At GST Invoice, independent businesses get the tools, community, 
//                 and support they need to grow efficiently and professionally.
//               </p>
//             </div>

//             {/* Benefits */}
//             <div className="space-y-6 mb-12">
//               {[
//                 {
//                   title: "→ Professional Templates",
//                   desc: "Skip the formatting. Create beautiful, GST-compliant invoices instantly with our expertly designed templates.",
//                 },
//                 {
//                   title: "→ Financial Control",
//                   desc: "Track payments and manage cash flow effortlessly. Know exactly where your business stands at all times.",
//                 },
//                 {
//                   title: "→ Time Savings",
//                   desc: "Stop wasting hours on paperwork. Generate professional invoices in seconds and get back to growing your business.",
//                 },
//               ].map((benefit, i) => (
//                 <div key={i} className="border-l-2 border-gray-600 pl-6">
//                   <h3 className="font-semibold text-lg mb-2">
//                     {benefit.title}
//                   </h3>
//                   <p className="text-gray-300 text-sm leading-relaxed">
//                     {benefit.desc}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Trust Badge */}
//           <div className="border-t border-gray-700 pt-8">
//             <p className="text-sm text-gray-400 mb-3">
//               Trusted by 10,000+ businesses worldwide
//             </p>
//             <div className="flex items-center gap-3">
//               <div className="flex -space-x-3">
//                 {[...Array(4)].map((_, i) => (
//                   <div
//                     key={i}
//                     className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 border-2 border-[#1a2332] flex items-center justify-center text-white text-xs font-bold"
//                   >
//                     {String.fromCharCode(65 + i)}
//                   </div>
//                 ))}
//               </div>
//               <span className="text-sm font-medium text-white">
//                 Join our growing community
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Right Section - Login */}
//         <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-12 py-16 bg-white">
//           <div className="max-w-md w-full">
//             {/* Header */}
//             <div className="mb-10">
//               <h1 className="text-3xl font-bold text-[#1a2332] mb-3 tracking-tight">
//                 Welcome back
//               </h1>
//               <p className="text-base text-gray-600">
//                 Sign in to continue managing your invoices
//               </p>
//             </div>

//             {/* Success Message */}
//             {success && (
//               <div className="mb-6 p-4 rounded bg-green-50 border border-green-200 flex items-start gap-3">
//                 <CheckCircle
//                   size={20}
//                   className="text-green-600 flex-shrink-0 mt-0.5"
//                 />
//                 <p className="text-green-700 font-medium text-sm">{success}</p>
//               </div>
//             )}

//             {/* Error Message */}
//             {error && (
//               <div className="mb-6 p-4 rounded bg-red-50 border border-red-200 flex items-start gap-3">
//                 <AlertCircle
//                   size={20}
//                   className="text-red-600 flex-shrink-0 mt-0.5"
//                 />
//                 <p className="text-red-700 font-medium text-sm">{error}</p>
//               </div>
//             )}

//             {/* Login Form */}
//             <form onSubmit={handleLogin} className="space-y-5">
//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-semibold text-[#1a2332] mb-2">
//                   Email address
//                 </label>
//                 <div className="relative">
//                   <Mail
//                     size={18}
//                     className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   />
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="your@email.com"
//                     className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition bg-white"
//                     disabled={loading}
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <label className="block text-sm font-semibold text-[#1a2332]">
//                     Password
//                   </label>
//                   <a
//                     href="#"
//                     className="text-sm text-[#1a2332] hover:text-gray-700 font-medium"
//                   >
//                     Forgot password?
//                   </a>
//                 </div>
//                 <div className="relative">
//                   <Lock
//                     size={18}
//                     className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   />
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="Enter your password"
//                     className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition bg-white"
//                     disabled={loading}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
//                     disabled={loading}
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//               </div>

//               {/* Remember Me */}
//               <label className="flex items-center gap-3 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   className="w-4 h-4 rounded border-gray-300 text-[#1a2332] focus:ring-[#1a2332]"
//                   disabled={loading}
//                 />
//                 <span className="text-sm text-gray-700 font-medium">
//                   Keep me signed in
//                 </span>
//               </label>

//               {/* Login Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-3.5 rounded font-semibold text-base text-white bg-[#1a2332] hover:bg-[#2a3342] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-8"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                     <span>Signing in...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Sign In</span>
//                     <ArrowRight size={18} />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="relative my-8">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-200"></div>
//               </div>
//               <div className="relative flex justify-center">
//                 <span className="px-3 bg-white text-sm text-gray-500 font-medium">
//                   New to GST Invoice?
//                 </span>
//               </div>
//             </div>

//             {/* Register Link */}
//             <div className="text-center">
//               <p className="text-gray-600 text-base mb-4">
//                 Don't have an account yet?
//               </p>
//               <button
//                 onClick={handleSignUp}
//                 className="font-semibold text-[#1a2332] hover:text-gray-700 transition text-base underline"
//               >
//                 Create a free account
//               </button>
//             </div>

//             {/* Footer */}
//             <div className="mt-12 pt-8 border-t border-gray-200 text-center">
//               <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-3">
//                 <a href="#" className="hover:text-gray-700 transition">
//                   Privacy Policy
//                 </a>
//                 <span>·</span>
//                 <a href="#" className="hover:text-gray-700 transition">
//                   Terms of Service
//                 </a>
//                 <span>·</span>
//                 <a href="#" className="hover:text-gray-700 transition">
//                   Support
//                 </a>
//               </div>
//               <p className="text-sm text-gray-500">© 2025 GST Invoice Generator. All rights reserved.</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { supabase } from "../services/supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (!email || !password) {
        setError("Please fill in all fields");
        setLoading(false);
        return;
      }

      if (!email.includes("@")) {
        setError("Please enter a valid email");
        setLoading(false);
        return;
      }

      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) {
        setError(
          loginError.message || "Login failed. Please check your credentials."
        );
        setLoading(false);
        return;
      }

      if (data?.user) {
        setSuccess("Login successful! Redirecting...");
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 1000);
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Login error:", err);
      setLoading(false);
    }
  };

  const handleSignUp = () => {
    window.location.href = "/register";
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Top Navigation */}
      <nav className="border-b border-gray-200 px-6 py-3 bg-white flex-shrink-0">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#1a2332] rounded flex items-center justify-center">
              <FileText className="text-white" size={18} />
            </div>
            <span className="text-lg font-bold text-[#1a2332] tracking-tight">
              GST Invoice
            </span>
          </div>
          <button
            onClick={handleSignUp}
            className="px-5 py-2 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors text-sm"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 min-h-0">
        {/* Left Section */}
        <div className="hidden lg:flex lg:w-1/2 bg-[#1a2332] text-white px-10 xl:px-12 py-6 flex-col justify-between">
          <div className="flex-1 flex flex-col justify-center">
            {/* Tagline */}
            <div className="mb-8">
              <p className="text-xs font-medium tracking-wider text-gray-300 mb-3 uppercase">
                Community · Mentorship · Support
              </p>
              <h1 className="text-3xl xl:text-4xl font-bold leading-tight mb-4">
                Scale your business
                <br />
                without selling out or
                <br />
                standing still.
              </h1>
              <p className="text-sm text-gray-300 leading-relaxed">
                At GST Invoice, independent businesses get the tools, community, 
                and support they need to grow efficiently and professionally.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                {
                  title: "→ Professional Templates",
                  desc: "Skip the formatting. Create beautiful, GST-compliant invoices instantly.",
                },
                {
                  title: "→ Financial Control",
                  desc: "Track payments and manage cash flow effortlessly.",
                },
                {
                  title: "→ Time Savings",
                  desc: "Generate professional invoices in seconds.",
                },
              ].map((benefit, i) => (
                <div key={i} className="border-l-2 border-gray-600 pl-4">
                  <h3 className="font-semibold text-sm mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Badge */}
          <div className="border-t border-gray-700 pt-4 flex-shrink-0">
            <p className="text-xs text-gray-400 mb-2">
              Trusted by 10,000+ businesses worldwide
            </p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 border-2 border-[#1a2332] flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-xs font-medium text-white">
                Join our growing community
              </span>
            </div>
          </div>
        </div>

        {/* Right Section - Login */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-6 bg-white">
          <div className="max-w-md w-full">
            {/* Header */}
            <div className="mb-5">
              <h1 className="text-2xl font-bold text-[#1a2332] mb-2 tracking-tight">
                Welcome back
              </h1>
              <p className="text-sm text-gray-600">
                Sign in to continue managing your invoices
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="mb-4 p-3 rounded bg-green-50 border border-green-200 flex items-start gap-2">
                <CheckCircle
                  size={16}
                  className="text-green-600 flex-shrink-0 mt-0.5"
                />
                <p className="text-green-700 font-medium text-xs">{success}</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 flex items-start gap-2">
                <AlertCircle
                  size={16}
                  className="text-red-600 flex-shrink-0 mt-0.5"
                />
                <p className="text-red-700 font-medium text-xs">{error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-3">
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-[#1a2332] mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition bg-white"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-[#1a2332]">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs text-[#1a2332] hover:text-gray-700 font-medium"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition bg-white"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                    disabled={loading}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex items-center gap-2 cursor-pointer pt-0.5">
                <input
                  type="checkbox"
                  className="w-3.5 h-3.5 rounded border-gray-300 text-[#1a2332] focus:ring-[#1a2332]"
                  disabled={loading}
                />
                <span className="text-xs text-gray-700 font-medium">
                  Keep me signed in
                </span>
              </label>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded font-semibold text-sm text-white bg-[#1a2332] hover:bg-[#2a3342] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-4"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-white text-xs text-gray-500 font-medium">
                  New to GST Invoice?
                </span>
              </div>
            </div>

            {/* Register Link */}
            <div className="text-center mb-4">
              <p className="text-gray-600 text-xs mb-1.5">
                Don't have an account yet?
              </p>
              <button
                onClick={handleSignUp}
                className="font-semibold text-[#1a2332] hover:text-gray-700 transition text-xs underline"
              >
                Create a free account
              </button>
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-gray-200 text-center">
              <div className="flex items-center justify-center gap-2.5 text-xs text-gray-500 mb-1">
                <a href="#" className="hover:text-gray-700 transition">Privacy</a>
                <span>·</span>
                <a href="#" className="hover:text-gray-700 transition">Terms</a>
                <span>·</span>
                <a href="#" className="hover:text-gray-700 transition">Support</a>
              </div>
              <p className="text-xs text-gray-500">© 2025 GST Invoice</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
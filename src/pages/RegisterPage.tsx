// import React, { useState } from 'react';
// import { ArrowRight, Eye, EyeOff, FileText, Mail, Lock, User, AlertCircle, CheckCircle, Check } from 'lucide-react';
// import { supabase } from '../services/supabaseClient';

// export default function RegisterPage() {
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
//           data: {
//             full_name: fullName,
//           },
//         },
//       });

//       if (signUpError) {
//         setError(signUpError.message || 'Registration failed. Please try again.');
//         setLoading(false);
//         return;
//       }

//       if (data?.user) {
//         const { error: profileError } = await supabase
//           .from('user_profiles')
//           .insert([
//             {
//               id: data.user.id,
//               email: email,
//               full_name: fullName,
//               subscription_status: 'free'
//             }
//           ]);

//         if (profileError) {
//           console.error('Error creating profile:', profileError);
//         }

//         setSuccess(true);
//         setLoading(false);
        
//         setTimeout(() => {
//           window.location.href = '/login';
//         }, 2000);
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

//   if (success) {
//     return (
//       <div className="min-h-screen bg-white flex flex-col">
//         <nav className="border-b border-gray-200 px-6 py-3">
//           <div className="max-w-7xl mx-auto flex justify-between items-center">
//             <div className="flex items-center gap-2">
//               <div className="p-2 bg-indigo-600 rounded-lg">
//                 <FileText className="text-white" size={20} />
//               </div>
//               <span className="text-xl font-bold text-gray-900">GST Invoice</span>
//             </div>
//             <button
//               onClick={handleLogin}
//               className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold"
//             >
//               Login here
//             </button>
//           </div>
//         </nav>

//         <div className="flex-1 flex items-center justify-center px-6 py-8">
//           <div className="text-center max-w-md mx-auto">
//             <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-green-50 border-2 border-green-200">
//               <CheckCircle size={32} className="text-green-600" />
//             </div>
//             <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
//             <p className="text-gray-600 mb-1">
//               A verification link has been sent to
//             </p>
//             <p className="text-indigo-600 font-semibold mb-6">{email}</p>
//             <p className="text-sm text-gray-500">Redirecting to login...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-white flex flex-col">
//       {/* Top Navigation */}
//       <nav className="border-b border-gray-200 px-6 py-3">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center gap-2">
//             <div className="p-2 bg-indigo-600 rounded-lg">
//               <FileText className="text-white" size={20} />
//             </div>
//             <span className="text-xl font-bold text-gray-900">GST Invoice</span>
//           </div>
//           <button
//             onClick={handleLogin}
//             className="text-sm font-semibold text-gray-700 hover:text-indigo-600 transition"
//           >
//             Already Registered? <span className="text-indigo-600">Login here</span>
//           </button>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="flex-1 flex overflow-hidden">
//         {/* Left Side - Benefits */}
//         <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 flex-col justify-between px-10 py-8 relative overflow-hidden">
//           {/* Decorative Elements */}
//           <div className="absolute top-10 -right-20 w-64 h-64 bg-indigo-200 rounded-full blur-3xl opacity-15"></div>
//           <div className="absolute bottom-0 -left-20 w-64 h-64 bg-purple-200 rounded-full blur-3xl opacity-15"></div>

//           <div className="relative z-10">
//             <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
//               Join thousands of professionals
//             </h2>

//             <p className="text-sm text-gray-600 mb-6">
//               Start creating beautiful, GST-compliant invoices in seconds and grow your business.
//             </p>

//             {/* Benefits List */}
//             <div className="space-y-3">
//               {[
//                 { icon: '✓', title: 'Free to start', desc: 'No credit card required' },
//                 { icon: '✓', title: 'Professional invoices', desc: 'Ready to send templates' },
//                 { icon: '✓', title: 'GST compliant', desc: 'Aligned with tax rules' },
//                 { icon: '✓', title: 'Instant downloads', desc: 'Beautiful PDFs anytime' }
//               ].map((benefit, i) => (
//                 <div key={i} className="flex gap-2">
//                   <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs mt-0.5">
//                     {benefit.icon}
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-900 text-sm">{benefit.title}</h3>
//                     <p className="text-xs text-gray-600">{benefit.desc}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Trust Indicator */}
//           <div className="relative z-10 pt-4 border-t border-gray-300">
//             <p className="text-xs text-gray-600 mb-2">Trusted by 10,000+ users</p>
//             <div className="flex items-center gap-2">
//               <div className="flex -space-x-2">
//                 {[...Array(3)].map((_, i) => (
//                   <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 border-2 border-white"></div>
//                 ))}
//               </div>
//               <span className="text-xs font-semibold text-gray-900">Active users</span>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Register Form */}
//         <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 py-6 overflow-y-auto">
//           <div className="max-w-md w-full mx-auto">
//             {/* Header */}
//             <div className="mb-6">
//               <h1 className="text-2xl font-bold text-gray-900 mb-1">Create account</h1>
//               <p className="text-sm text-gray-600">Start creating invoices for free today</p>
//             </div>

//             {/* Error Message */}
//             {error && (
//               <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
//                 <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
//                 <p className="text-red-700 font-medium text-xs">{error}</p>
//               </div>
//             )}

//             {/* Form */}
//             <div className="space-y-4">
//               {/* Full Name */}
//               <div>
//                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Full Name</label>
//                 <div className="relative">
//                   <User size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     value={fullName}
//                     onChange={(e) => setFullName(e.target.value)}
//                     placeholder="John Doe"
//                     className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition disabled:bg-gray-50 disabled:text-gray-500"
//                     disabled={loading}
//                   />
//                 </div>
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Email</label>
//                 <div className="relative">
//                   <Mail size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="you@example.com"
//                     className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition disabled:bg-gray-50 disabled:text-gray-500"
//                     disabled={loading}
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div>
//                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Password</label>
//                 <div className="relative">
//                   <Lock size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type={showPassword ? 'text' : 'password'}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="At least 8 characters"
//                     className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition disabled:bg-gray-50 disabled:text-gray-500"
//                     disabled={loading}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition disabled:opacity-50"
//                     disabled={loading}
//                   >
//                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                   </button>
//                 </div>
//               </div>

//               {/* Confirm Password */}
//               <div>
//                 <label className="block text-xs font-semibold text-gray-900 mb-1.5">Confirm Password</label>
//                 <div className="relative">
//                   <Lock size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type={showConfirmPassword ? 'text' : 'password'}
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     placeholder="Re-enter password"
//                     className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition disabled:bg-gray-50 disabled:text-gray-500"
//                     disabled={loading}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition disabled:opacity-50"
//                     disabled={loading}
//                   >
//                     {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                   </button>
//                 </div>
//               </div>

//               {/* Terms */}
//               <label className="flex items-start gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={agreeTerms}
//                   onChange={(e) => setAgreeTerms(e.target.checked)}
//                   className="w-3.5 h-3.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600 transition mt-0.5"
//                   disabled={loading}
//                 />
//                 <span className="text-xs text-gray-600">
//                   I agree to the{' '}
//                   <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold">
//                     Terms of Service
//                   </a>
//                   {' '}and{' '}
//                   <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold">
//                     Privacy Policy
//                   </a>
//                 </span>
//               </label>

//               {/* Register Button */}
//               <button
//                 onClick={handleRegister}
//                 disabled={loading}
//                 className="w-full py-2.5 px-3 rounded-lg font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-5"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                     <span>Creating Account...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Create Account</span>
//                     <ArrowRight size={16} />
//                   </>
//                 )}
//               </button>
//             </div>

//             {/* Divider */}
//             <div className="relative my-4">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-200"></div>
//               </div>
//               <div className="relative flex justify-center">
//                 <span className="px-2 bg-white text-xs text-gray-500 font-medium">Already registered?</span>
//               </div>
//             </div>

//             {/* Login Link */}
//             <p className="text-center text-gray-600 text-xs">
//               <button
//                 onClick={handleLogin}
//                 className="font-semibold text-indigo-600 hover:text-indigo-700 transition"
//               >
//                 Sign in to your account
//               </button>
//             </p>

//             {/* Footer Links */}
//             <div className="mt-6 pt-4 border-t border-gray-200 text-center text-xs text-gray-500 space-y-1">
//               <div className="flex items-center justify-center gap-2 flex-wrap">
//                 <a href="#" className="hover:text-gray-700 transition">Privacy</a>
//                 <span>•</span>
//                 <a href="#" className="hover:text-gray-700 transition">Terms</a>
//                 <span>•</span>
//                 <a href="#" className="hover:text-gray-700 transition">Support</a>
//               </div>
//               <p>© 2025 GST Invoice Generator</p>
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
} from 'lucide-react';
import { supabase } from '../services/supabaseClient';

export default function RegisterPage() {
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
        setTimeout(() => (window.location.href = '/login'), 2000);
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

  // ✅ SUCCESS SCREEN
  if (success) {
    return (
      <div className="min-h-screen h-screen bg-white flex flex-col overflow-hidden">
        <nav className="border-b border-gray-200 px-6 py-3 bg-white shadow-sm flex-shrink-0">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#0067b8] rounded-lg">
                <FileText className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold text-[#0067b8]">GST Invoice</span>
            </div>
            <button
              onClick={handleLogin}
              className="text-sm font-semibold text-[#0067b8] hover:text-[#004f8a] transition"
            >
              Login here
            </button>
          </div>
        </nav>

        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="text-center max-w-md mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-green-50 border-2 border-green-200">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Registration Successful!
            </h2>
            <p className="text-gray-600 mb-1">A verification link has been sent to</p>
            <p className="text-[#0067b8] font-semibold mb-6">{email}</p>
            <p className="text-sm text-gray-500">Redirecting to login...</p>
          </div>
        </div>
      </div>
    );
  }

  // ✅ MAIN REGISTER FORM
  return (
    <div className="min-h-screen h-screen flex flex-col overflow-hidden">
      {/* Top Navigation */}
      <nav className="border-b border-gray-200 px-6 py-3 bg-white shadow-sm flex-shrink-0">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#0067b8] rounded-lg">
              <FileText className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-[#0067b8]">GST Invoice</span>
          </div>
          <button
            onClick={handleLogin}
            className="text-sm font-semibold text-gray-700 hover:text-[#0067b8] transition"
          >
            Already Registered? <span className="text-[#0067b8]">Login here</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#e3f2fd] via-white to-[#bbdefb] flex-col justify-between px-10 py-8 relative overflow-hidden">
          <div className="absolute top-10 -right-20 w-64 h-64 bg-[#0067b8]/30 rounded-full blur-3xl opacity-10"></div>
          <div className="absolute bottom-0 -left-20 w-64 h-64 bg-[#0067b8]/20 rounded-full blur-3xl opacity-10"></div>

          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
              Join thousands of professionals
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Start creating beautiful, GST-compliant invoices in seconds and grow your business.
            </p>

            <div className="space-y-3">
              {[
                { icon: '✓', title: 'Free to start', desc: 'No credit card required' },
                { icon: '✓', title: 'Professional invoices', desc: 'Ready to send templates' },
                { icon: '✓', title: 'GST compliant', desc: 'Aligned with tax rules' },
                { icon: '✓', title: 'Instant downloads', desc: 'Beautiful PDFs anytime' },
              ].map((b, i) => (
                <div key={i} className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#0067b8] text-white flex items-center justify-center text-xs font-bold">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{b.title}</h3>
                    <p className="text-xs text-gray-600">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 pt-4 border-t border-gray-300">
            <p className="text-xs text-gray-600 mb-2">Trusted by 10,000+ users</p>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-[#64b5f6] to-[#0067b8] border-2 border-white"
                  ></div>
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-900">Active users</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-8 bg-white">
          <div className="max-w-md w-full">
            <div className="mb-6 text-center lg:text-left">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Create account</h1>
              <p className="text-sm text-gray-600">Start creating invoices for free today</p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
                <AlertCircle size={16} className="text-red-600 mt-0.5" />
                <p className="text-red-700 text-xs font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-900 mb-1.5">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-900 mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-gray-900 mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-semibold text-gray-900 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0067b8] focus:border-transparent"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-3.5 h-3.5 mt-0.5 text-[#0067b8] border-gray-300 focus:ring-[#0067b8]"
                />
                <span className="text-xs text-gray-600">
                  I agree to the{' '}
                  <a href="#" className="text-[#0067b8] font-semibold hover:text-[#004f8a]">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-[#0067b8] font-semibold hover:text-[#004f8a]">
                    Privacy Policy
                  </a>
                </span>
              </label>

              {/* Register Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg font-semibold text-sm text-white bg-[#0067b8] hover:bg-[#004f8a] shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-5 transition"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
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
                <span className="px-2 bg-white text-xs text-gray-500 font-medium">
                  Already registered?
                </span>
              </div>
            </div>

            {/* Login Link */}
            <p className="text-center text-gray-600 text-xs">
              <button
                onClick={handleLogin}
                className="font-semibold text-[#0067b8] hover:text-[#004f8a]"
              >
                Sign in to your account
              </button>
            </p>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-gray-200 text-center text-xs text-gray-500 space-y-1">
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <a href="#" className="hover:text-gray-700">Privacy</a>
                <span>•</span>
                <a href="#" className="hover:text-gray-700">Terms</a>
                <span>•</span>
                <a href="#" className="hover:text-gray-700">Support</a>
              </div>
              <p>© 2025 GST Invoice Generator</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

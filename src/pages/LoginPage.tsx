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
//     <div className="h-screen flex flex-col bg-white">
//       {/* Top Navigation */}
//       <nav className="border-b border-gray-200 px-6 py-3 bg-white flex-shrink-0">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 bg-[#1a2332] rounded flex items-center justify-center">
//               <FileText className="text-white" size={18} />
//             </div>
//             <span className="text-lg font-bold text-[#1a2332] tracking-tight">
//               GST Invoice
//             </span>
//           </div>
//           <button
//             onClick={handleSignUp}
//             className="px-5 py-2 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors text-sm"
//           >
//             Register
//           </button>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="flex flex-1 min-h-0">
//         {/* Left Section */}
//         <div className="hidden lg:flex lg:w-1/2 bg-[#1a2332] text-white px-10 xl:px-12 py-6 flex-col justify-between">
//           <div className="flex-1 flex flex-col justify-center">
//             {/* Tagline */}
//             <div className="mb-8">
//               <p className="text-xs font-medium tracking-wider text-gray-300 mb-3 uppercase">
//                 Community · Mentorship · Support
//               </p>
//               <h1 className="text-3xl xl:text-4xl font-bold leading-tight mb-4">
//                 Scale your business
//                 <br />
//                 without selling out or
//                 <br />
//                 standing still.
//               </h1>
//               <p className="text-sm text-gray-300 leading-relaxed">
//                 At GST Invoice, independent businesses get the tools, community, 
//                 and support they need to grow efficiently and professionally.
//               </p>
//             </div>

//             {/* Benefits */}
//             <div className="space-y-4">
//               {[
//                 {
//                   title: "→ Professional Templates",
//                   desc: "Skip the formatting. Create beautiful, GST-compliant invoices instantly.",
//                 },
//                 {
//                   title: "→ Financial Control",
//                   desc: "Track payments and manage cash flow effortlessly.",
//                 },
//                 {
//                   title: "→ Time Savings",
//                   desc: "Generate professional invoices in seconds.",
//                 },
//               ].map((benefit, i) => (
//                 <div key={i} className="border-l-2 border-gray-600 pl-4">
//                   <h3 className="font-semibold text-sm mb-1">
//                     {benefit.title}
//                   </h3>
//                   <p className="text-gray-300 text-xs leading-relaxed">
//                     {benefit.desc}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Trust Badge */}
//           <div className="border-t border-gray-700 pt-4 flex-shrink-0">
//             <p className="text-xs text-gray-400 mb-2">
//               Trusted by 10,000+ businesses worldwide
//             </p>
//             <div className="flex items-center gap-3">
//               <div className="flex -space-x-2">
//                 {[...Array(4)].map((_, i) => (
//                   <div
//                     key={i}
//                     className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 border-2 border-[#1a2332] flex items-center justify-center text-white text-xs font-bold"
//                   >
//                     {String.fromCharCode(65 + i)}
//                   </div>
//                 ))}
//               </div>
//               <span className="text-xs font-medium text-white">
//                 Join our growing community
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Right Section - Login */}
//         <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-6 bg-white">
//           <div className="max-w-md w-full">
//             {/* Header */}
//             <div className="mb-5">
//               <h1 className="text-2xl font-bold text-[#1a2332] mb-2 tracking-tight">
//                 Welcome back
//               </h1>
//               <p className="text-sm text-gray-600">
//                 Sign in to continue managing your invoices
//               </p>
//             </div>

//             {/* Success Message */}
//             {success && (
//               <div className="mb-4 p-3 rounded bg-green-50 border border-green-200 flex items-start gap-2">
//                 <CheckCircle
//                   size={16}
//                   className="text-green-600 flex-shrink-0 mt-0.5"
//                 />
//                 <p className="text-green-700 font-medium text-xs">{success}</p>
//               </div>
//             )}

//             {/* Error Message */}
//             {error && (
//               <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 flex items-start gap-2">
//                 <AlertCircle
//                   size={16}
//                   className="text-red-600 flex-shrink-0 mt-0.5"
//                 />
//                 <p className="text-red-700 font-medium text-xs">{error}</p>
//               </div>
//             )}

//             {/* Login Form */}
//             <form onSubmit={handleLogin} className="space-y-3">
//               {/* Email */}
//               <div>
//                 <label className="block text-xs font-semibold text-[#1a2332] mb-1.5">
//                   Email address
//                 </label>
//                 <div className="relative">
//                   <Mail
//                     size={16}
//                     className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   />
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="your@email.com"
//                     className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition bg-white"
//                     disabled={loading}
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div>
//                 <div className="flex items-center justify-between mb-1.5">
//                   <label className="block text-xs font-semibold text-[#1a2332]">
//                     Password
//                   </label>
//                   <a
//                     href="#"
//                     className="text-xs text-[#1a2332] hover:text-gray-700 font-medium"
//                   >
//                     Forgot password?
//                   </a>
//                 </div>
//                 <div className="relative">
//                   <Lock
//                     size={16}
//                     className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   />
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="Enter your password"
//                     className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition bg-white"
//                     disabled={loading}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
//                     disabled={loading}
//                   >
//                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                   </button>
//                 </div>
//               </div>

//               {/* Remember Me */}
//               <label className="flex items-center gap-2 cursor-pointer pt-0.5">
//                 <input
//                   type="checkbox"
//                   className="w-3.5 h-3.5 rounded border-gray-300 text-[#1a2332] focus:ring-[#1a2332]"
//                   disabled={loading}
//                 />
//                 <span className="text-xs text-gray-700 font-medium">
//                   Keep me signed in
//                 </span>
//               </label>

//               {/* Login Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-2.5 rounded font-semibold text-sm text-white bg-[#1a2332] hover:bg-[#2a3342] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-4"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                     <span>Signing in...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Sign In</span>
//                     <ArrowRight size={16} />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="relative my-4">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-200"></div>
//               </div>
//               <div className="relative flex justify-center">
//                 <span className="px-3 bg-white text-xs text-gray-500 font-medium">
//                   New to GST Invoice?
//                 </span>
//               </div>
//             </div>

//             {/* Register Link */}
//             <div className="text-center mb-4">
//               <p className="text-gray-600 text-xs mb-1.5">
//                 Don't have an account yet?
//               </p>
//               <button
//                 onClick={handleSignUp}
//                 className="font-semibold text-[#1a2332] hover:text-gray-700 transition text-xs underline"
//               >
//                 Create a free account
//               </button>
//             </div>

//             {/* Footer */}
//             <div className="pt-3 border-t border-gray-200 text-center">
//               <div className="flex items-center justify-center gap-2.5 text-xs text-gray-500 mb-1">
//                 <a href="#" className="hover:text-gray-700 transition">Privacy</a>
//                 <span>·</span>
//                 <a href="#" className="hover:text-gray-700 transition">Terms</a>
//                 <span>·</span>
//                 <a href="#" className="hover:text-gray-700 transition">Support</a>
//               </div>
//               <p className="text-xs text-gray-500">© 2025 GST Invoice</p>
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
  Sparkles,
  Shield,
  Zap,
  TrendingUp,
} from "lucide-react";
import { supabase } from "../services/supabaseClient";

export default function ModernLoginPage() {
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

  const handleBackToHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6]">
      {/* Top Navigation */}
      <nav className="border-b border-[#6B7280]/10 px-6 py-4 bg-white/80 backdrop-blur-lg flex-shrink-0 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button
            onClick={handleBackToHome}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 bg-gradient-to-br from-[#0A2540] to-[#2563EB] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <FileText className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold text-[#0A2540] tracking-tight">
              GST<span className="text-[#2563EB]">Invoice</span>
            </span>
          </button>
          <button
            onClick={handleSignUp}
            className="px-6 py-2.5 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm"
          >
            Create Account
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 min-h-0">
        {/* Left Section - Hero */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0A2540] via-[#0A2540] to-[#1a3a5f] text-white px-12 xl:px-16 py-10 flex-col justify-between relative overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute top-20 right-0 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl animate-pulse" />

          <div className="relative z-10 flex-1 flex flex-col justify-center">
            {/* Trust Badge */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
                <Sparkles size={16} className="text-[#2563EB]" />
                <span className="text-sm font-semibold">
                  Trusted by 10,000+ Businesses
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-6">
                Professional invoicing
                <br />
                <span className="bg-gradient-to-r from-white to-[#2563EB] bg-clip-text text-transparent">
                  made simple
                </span>
              </h1>
              <p className="text-lg text-gray-200 leading-relaxed max-w-md">
                Join thousands of businesses streamlining their billing with
                GST-compliant invoices in seconds.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-6">
              {[
                {
                  icon: Zap,
                  title: "Lightning Fast",
                  desc: "Create professional invoices in under 30 seconds",
                  gradient: "from-[#2563EB] to-[#0A2540]",
                },
                {
                  icon: Shield,
                  title: "100% Compliant",
                  desc: "Automatic GST calculations and tax compliance",
                  gradient: "from-[#0A2540] to-[#2563EB]",
                },
                {
                  icon: TrendingUp,
                  title: "Business Growth",
                  desc: "Track payments and monitor your cash flow",
                  gradient: "from-[#2563EB] to-[#0A2540]",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg`}
                  >
                    <feature.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Proof */}
          <div className="relative z-10 border-t border-white/10 pt-6 mt-8">
            <p className="text-sm text-gray-300 mb-3">
              Join our growing community
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0A2540] border-2 border-[#0A2540] flex items-center justify-center text-white text-sm font-bold shadow-lg"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="font-bold text-white text-sm">10,000+</div>
                <div className="text-xs text-gray-300">Active Users</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 py-10 bg-[#F3F4F6]">
          <div className="max-w-md w-full">
            {/* Login Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-[#6B7280]/10 p-8 sm:p-10">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#0A2540] mb-2 tracking-tight">
                  Welcome back
                </h1>
                <p className="text-[#6B7280]">
                  Sign in to continue managing your invoices
                </p>
              </div>

              {/* Success Message */}
              {success && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-start gap-3 animate-fade-in">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle size={14} className="text-white" />
                  </div>
                  <p className="text-green-700 font-medium text-sm flex-1">
                    {success}
                  </p>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 animate-fade-in">
                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <AlertCircle size={14} className="text-white" />
                  </div>
                  <p className="text-red-700 font-medium text-sm flex-1">
                    {error}
                  </p>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-[#0A2540] mb-2">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <Mail size={20} className="text-[#6B7280]" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-12 pr-4 py-3.5 border-2 border-[#6B7280]/20 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all bg-white hover:border-[#6B7280]/40 disabled:opacity-60 disabled:cursor-not-allowed"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-bold text-[#0A2540]">
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-sm text-[#2563EB] hover:text-[#0A2540] font-semibold transition-colors"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <Lock size={20} className="text-[#6B7280]" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-12 py-3.5 border-2 border-[#6B7280]/20 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all bg-white hover:border-[#6B7280]/40 disabled:opacity-60 disabled:cursor-not-allowed"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#6B7280] hover:text-[#0A2540] transition-colors disabled:opacity-60"
                      disabled={loading}
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded-md border-2 border-[#6B7280]/30 text-[#2563EB] focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 cursor-pointer transition-all"
                    disabled={loading}
                  />
                  <span className="text-sm text-[#111827] font-medium group-hover:text-[#0A2540] transition-colors">
                    Keep me signed in
                  </span>
                </label>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-[#0A2540] to-[#2563EB] hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 mt-6"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t-2 border-[#6B7280]/10"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-white text-sm text-[#6B7280] font-semibold">
                    New to GST Invoice?
                  </span>
                </div>
              </div>

              {/* Register Link */}
              <div className="text-center">
                <p className="text-[#6B7280] mb-3">
                  Don't have an account yet?
                </p>
                <button
                  onClick={handleSignUp}
                  className="w-full py-3.5 rounded-xl font-bold text-base text-[#0A2540] bg-[#F3F4F6] hover:bg-[#6B7280]/10 border-2 border-[#6B7280]/20 hover:border-[#2563EB]/40 transition-all duration-300"
                >
                  Create a free account
                </button>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center gap-4 text-sm text-[#6B7280] mb-3">
                <a
                  href="#"
                  className="hover:text-[#0A2540] transition-colors font-medium"
                >
                  Privacy Policy
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[#0A2540] transition-colors font-medium"
                >
                  Terms of Service
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[#0A2540] transition-colors font-medium"
                >
                  Support
                </a>
              </div>
              <p className="text-sm text-[#6B7280]">
                © 2025 GST Invoice. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
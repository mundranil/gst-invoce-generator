// import React, { useState, useEffect } from "react";
// import {
//   ArrowRight,
//   Check,
//   Zap,
//   FileText,
//   Shield,
//   BarChart3,
//   Smartphone,
//   Clock,
//   Menu,
//   X,
//   ChevronRight,
// } from "lucide-react";

// export default function LandingPage() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleGetStarted = () => {
//     window.location.href = "/login";
//   };

//   return (
//     <div className="bg-white text-gray-900">
//       {/* Navigation */}
//       <nav
//         className={`fixed w-full z-50 transition-all duration-300 ${
//           scrolled ? "bg-white shadow-sm border-b border-gray-200" : "bg-white border-b border-gray-200"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <a href="/" className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-[#1a2332] rounded flex items-center justify-center">
//               <FileText className="text-white" size={20} />
//             </div>
//             <div className="text-xl font-bold text-[#1a2332] tracking-tight">GST Invoice</div>
//           </a>

//           <div className="hidden md:flex items-center gap-8">
//             <a href="#features" className="text-gray-700 hover:text-[#1a2332] transition font-medium">Features</a>
//             <a href="#pricing" className="text-gray-700 hover:text-[#1a2332] transition font-medium">Pricing</a>
//             <a href="#testimonials" className="text-gray-700 hover:text-[#1a2332] transition font-medium">Testimonials</a>
//           </div>

//           <div className="hidden md:flex gap-3">
//             <button onClick={handleGetStarted} className="px-5 py-2 text-[#1a2332] font-medium hover:text-gray-700 transition">Sign In</button>
//             <button onClick={handleGetStarted} className="px-6 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors">Get Started</button>
//           </div>

//           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded border border-gray-200">
//             {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>

//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white border-t border-gray-200 p-6 space-y-4">
//             <a href="#features" className="block text-gray-700 hover:text-[#1a2332] transition font-medium">Features</a>
//             <a href="#pricing" className="block text-gray-700 hover:text-[#1a2332] transition font-medium">Pricing</a>
//             <a href="#testimonials" className="block text-gray-700 hover:text-[#1a2332] transition font-medium">Testimonials</a>
//             <button onClick={handleGetStarted} className="w-full px-6 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors">Get Started</button>
//           </div>
//         )}
//       </nav>

//       {/* HERO */}
//       <section className="pt-32 pb-20 px-6 bg-[#1a2332] text-white relative overflow-hidden">
//         {/* Subtle decorative elements */}
//         <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-50" />
//         <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-50" />

//         <div className="max-w-7xl mx-auto relative z-10">
//           {/* Tagline */}
//           <div className="text-center mb-8">
//             <p className="text-sm font-medium tracking-wider text-gray-300 uppercase">
//               Professional · Compliant · Efficient
//             </p>
//           </div>

//           {/* Main Headline */}
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-center mb-8 max-w-5xl mx-auto">
//             Scale your business without
//             <br />
//             the invoicing headache.
//           </h1>

//           <p className="text-lg md:text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
//             At GST Invoice, independent businesses get the tools, community, and support they need to manage invoicing professionally and grow efficiently.
//           </p>

//           {/* CTA Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
//             <button onClick={handleGetStarted} className="px-8 py-4 bg-white text-[#1a2332] rounded font-semibold hover:bg-gray-100 transition flex items-center gap-2 justify-center">
//               Get Started Free <ArrowRight size={18} />
//             </button>
//             <button className="px-8 py-4 border-2 border-white/30 text-white rounded font-semibold hover:bg-white/10 transition">
//               Watch Demo
//             </button>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t border-white/20">
//             <div className="text-center">
//               <div className="text-3xl md:text-4xl font-bold mb-2">10,000+</div>
//               <div className="text-gray-300 text-sm">Active Users</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl md:text-4xl font-bold mb-2">₹1M+</div>
//               <div className="text-gray-300 text-sm">Invoices Generated</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl md:text-4xl font-bold mb-2">99.9%</div>
//               <div className="text-gray-300 text-sm">Satisfaction Rate</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Invoice Preview Section */}
//       <section className="py-20 px-6 bg-gray-50">
//         <div className="max-w-5xl mx-auto">
//           <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
//             <div className="px-8 py-6 bg-[#1a2332] text-white border-b border-gray-700">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <div className="text-2xl font-bold mb-1">INVOICE</div>
//                   <div className="text-gray-300 text-sm">#INV-2025-001</div>
//                 </div>
//                 <div className="px-4 py-2 bg-white/10 rounded text-sm font-medium">
//                   Paid
//                 </div>
//               </div>
//             </div>
//             <div className="p-8 space-y-6">
//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Invoice Date</div>
//                   <div className="font-semibold text-gray-900">October 29, 2025</div>
//                 </div>
//                 <div>
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Due Date</div>
//                   <div className="font-semibold text-gray-900">November 5, 2025</div>
//                 </div>
//               </div>

//               <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
//                 <div>
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Bill To</div>
//                   <div className="font-bold text-gray-900 mb-1">Acme Corporation</div>
//                   <div className="text-sm text-gray-600">client@acmecorp.com</div>
//                   <div className="text-sm text-gray-600">Mumbai, Maharashtra</div>
//                 </div>
//                 <div>
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">From</div>
//                   <div className="font-bold text-gray-900 mb-1">Your Business</div>
//                   <div className="text-sm text-gray-600">you@yourbusiness.com</div>
//                   <div className="text-sm text-gray-600">GSTIN: 27XXXXX1234X1ZX</div>
//                 </div>
//               </div>

//               <div className="pt-4 border-t border-gray-200">
//                 <table className="w-full">
//                   <thead>
//                     <tr className="border-b border-gray-200">
//                       <th className="text-left py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Description</th>
//                       <th className="text-right py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
//                     </tr>
//                   </thead>
//                   <tbody className="text-sm">
//                     <tr className="border-b border-gray-100">
//                       <td className="py-3 text-gray-900">Web Development Services (40 hours)</td>
//                       <td className="text-right text-gray-900">₹40,000</td>
//                     </tr>
//                     <tr className="border-b border-gray-100">
//                       <td className="py-3 text-gray-900">GST @ 18%</td>
//                       <td className="text-right text-[#1a2332] font-semibold">₹7,200</td>
//                     </tr>
//                     <tr className="bg-gray-50">
//                       <td className="py-4 font-bold text-gray-900 text-base">Total Amount</td>
//                       <td className="text-right font-bold text-[#1a2332] text-xl">₹47,200</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>

//               <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
//                 <div className="text-sm text-gray-600">
//                   Payment via Bank Transfer • Terms: Net 7
//                 </div>
//                 <div className="flex gap-3">
//                   <button className="px-5 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition text-sm">
//                     Download PDF
//                   </button>
//                   <button className="px-5 py-2.5 border border-gray-300 rounded font-medium hover:bg-gray-50 transition text-sm">
//                     Send Email
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Three Key Benefits */}
//       <section className="py-20 px-6 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
//               Two paths to better invoicing.
//               <br />
//               One faster route to growth.
//             </h2>
//           </div>

//           <div className="space-y-8">
//             {[
//               {
//                 title: "→ Professional Templates",
//                 desc: "Skip the formatting headaches. Create beautiful, GST-compliant invoices instantly with our expertly designed templates. Your clients will notice the difference.",
//               },
//               {
//                 title: "→ Financial Control",
//                 desc: "Track payments and manage cash flow effortlessly. Know exactly where your business stands at all times with comprehensive dashboards and reporting.",
//               },
//               {
//                 title: "→ Time Savings",
//                 desc: "Stop wasting hours on paperwork and spreadsheets. Generate professional invoices in seconds and get back to what matters—growing your business.",
//               },
//             ].map((benefit, i) => (
//               <div key={i} className="border-l-3 border-l-4 border-[#1a2332] pl-8 py-4">
//                 <h3 className="text-2xl font-bold mb-3 text-[#1a2332]">
//                   {benefit.title}
//                 </h3>
//                 <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
//                   {benefit.desc}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Grid */}
//       <section id="features" className="py-20 px-6 bg-gray-50">
//         <div className="max-w-7xl mx-auto text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
//             Everything you need to succeed
//           </h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Comprehensive invoicing tools designed for independent businesses
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
//           {[
//             { icon: Zap, title: "Lightning Fast", desc: "Create professional invoices in under 30 seconds with our streamlined interface" },
//             { icon: Shield, title: "GST Compliant", desc: "100% compliant with Indian GST regulations and tax requirements" },
//             { icon: FileText, title: "Professional PDFs", desc: "Download beautiful, ready-to-send PDF invoices instantly" },
//             { icon: BarChart3, title: "Track & Manage", desc: "Keep track of all your invoices and payments in one centralized dashboard" },
//             { icon: Smartphone, title: "Mobile Ready", desc: "Create and manage invoices on the go from any device, anytime" },
//             { icon: Clock, title: "Save Time", desc: "Automate GST calculations and eliminate repetitive manual tasks" },
//           ].map((feature, i) => (
//             <div key={i} className="p-8 bg-white border border-gray-200 rounded-lg hover:border-[#1a2332] hover:shadow-md transition group">
//               <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mb-5 group-hover:bg-[#1a2332] transition">
//                 <feature.icon size={22} className="text-[#1a2332] group-hover:text-white transition" />
//               </div>
//               <h3 className="text-xl font-bold mb-3 text-[#1a2332]">{feature.title}</h3>
//               <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section id="testimonials" className="py-20 px-6 bg-white">
//         <div className="max-w-7xl mx-auto mb-16 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
//             Trusted by professionals
//           </h2>
//           <p className="text-lg text-gray-600">
//             Join thousands who've simplified their invoicing
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
//           {[
//             { 
//               name: "Priya Sharma", 
//               role: "Freelance Designer", 
//               company: "Design Studio",
//               text: "With GST Invoice, we extended our runway and focused on growing our business for a whole year. The automation is invaluable to our workflow." 
//             },
//             { 
//               name: "Rajesh Kumar", 
//               role: "Web Developer", 
//               company: "Tech Solutions",
//               text: "Joining GST Invoice is one of the best decisions I've made. The tools and support we get are exactly what we needed to scale professionally." 
//             },
//             { 
//               name: "Anjali Patel", 
//               role: "Content Creator", 
//               company: "Creative Agency",
//               text: "The combination of having professional invoices and great support has felt like a weight off my shoulders. My clients love the polished look." 
//             },
//           ].map((t, i) => (
//             <div key={i} className="p-8 bg-gray-50 border border-gray-200 rounded-lg">
//               <p className="text-gray-700 mb-6 leading-relaxed">"{t.text}"</p>
//               <div className="border-t border-gray-200 pt-6">
//                 <div className="font-bold text-gray-900 mb-1">{t.name}</div>
//                 <div className="text-sm text-gray-600 uppercase tracking-wider">{t.role}, {t.company}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Pricing */}
//       <section id="pricing" className="py-20 px-6 bg-gray-50">
//         <div className="max-w-7xl mx-auto mb-16 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
//             Simple, transparent pricing
//           </h2>
//           <p className="text-lg text-gray-600">
//             Choose the plan that works best for your business
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//           {/* Free Plan */}
//           <div className="p-10 bg-white border border-gray-200 rounded-lg">
//             <div className="mb-8">
//               <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">For individuals</span>
//               <h3 className="text-3xl font-bold mt-3 text-[#1a2332]">Free Plan</h3>
//               <p className="text-gray-600 mt-2">Perfect for getting started</p>
//             </div>

//             <div className="mb-8">
//               <span className="text-5xl font-bold text-[#1a2332]">₹0</span>
//               <span className="text-gray-600 ml-2">Forever</span>
//             </div>

//             <button onClick={handleGetStarted} className="w-full px-6 py-3.5 border-2 border-[#1a2332] text-[#1a2332] rounded font-semibold hover:bg-gray-50 transition mb-8">
//               Get Started Free
//             </button>

//             <ul className="space-y-4 text-gray-700">
//               {["Unlimited Invoices","Basic Templates","Watermarked PDFs","Email Support","5MB Storage"].map((f, i) => (
//                 <li key={i} className="flex items-start gap-3">
//                   <Check size={20} className="text-[#1a2332] flex-shrink-0 mt-0.5" /> 
//                   <span>{f}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Premium Plan */}
//           <div className="p-10 bg-[#1a2332] text-white rounded-lg shadow-xl">
//             <div className="mb-8">
//               <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">For professionals</span>
//               <h3 className="text-3xl font-bold mt-3">Premium Plan</h3>
//               <p className="text-gray-300 mt-2">For serious businesses</p>
//             </div>

//             <div className="mb-8">
//               <span className="text-5xl font-bold">₹99</span>
//               <span className="text-gray-300 ml-2">One-time</span>
//             </div>

//             <button onClick={handleGetStarted} className="w-full px-6 py-3.5 bg-white text-[#1a2332] rounded font-semibold hover:bg-gray-100 transition mb-8">
//               Unlock Premium
//             </button>

//             <ul className="space-y-4 text-gray-200">
//               {["Everything in Free","Clean PDFs (No Watermark)","Editable Invoices","Priority Support","Unlimited Storage","Custom Branding","Payment Tracking"].map((f,i) => (
//                 <li key={i} className="flex items-start gap-3">
//                   <Check size={20} className="text-white flex-shrink-0 mt-0.5" /> 
//                   <span>{f}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <div className="text-center mt-12">
//           <p className="text-gray-600 mb-4">For founders who are ready to grow:</p>
//           <button onClick={handleGetStarted} className="inline-flex items-center gap-2 text-[#1a2332] font-semibold hover:gap-3 transition-all">
//             Start creating invoices <ChevronRight size={18} />
//           </button>
//         </div>
//       </section>

//       {/* Final CTA */}
//       <section className="py-24 px-6 bg-[#1a2332] text-white">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
//             Invoice management & support
//             <br />
//             for the rest of us
//           </h2>
//           <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
//             GST Invoice is the first invoicing platform designed to help you scale your business without the headache of traditional paperwork, the risk of errors, or the pressure to hire accountants.
//           </p>
//           <button onClick={handleGetStarted} className="px-10 py-4 bg-white text-[#1a2332] rounded font-semibold hover:bg-gray-100 transition inline-flex items-center gap-2">
//             Get Started Free <ArrowRight size={18} />
//           </button>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-gray-400 py-16 px-6">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
//           <div>
//             <div className="flex items-center gap-2 mb-6">
//               <div className="w-8 h-8 bg-[#1a2332] rounded flex items-center justify-center">
//                 <FileText size={16} className="text-white" />
//               </div>
//               <span className="font-bold text-white">GST Invoice</span>
//             </div>
//             <p className="text-sm leading-relaxed">
//               Professional invoicing for independent businesses across India.
//             </p>
//           </div>

//           <div>
//             <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Product</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="#features" className="hover:text-white transition">Features</a></li>
//               <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
//               <li><a href="#testimonials" className="hover:text-white transition">Testimonials</a></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="#" className="hover:text-white transition">About Us</a></li>
//               <li><a href="#" className="hover:text-white transition">Contact</a></li>
//               <li><a href="#" className="hover:text-white transition">Blog</a></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Legal</h4>
//             <ul className="space-y-3 text-sm">
//               <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
//               <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
//               <li><a href="#" className="hover:text-white transition">Refund Policy</a></li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 pt-8 text-center text-sm">
//           <p>© 2025 GST Invoice Generator. All rights reserved.</p>
//         </div>
//       </footer>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Check,
  Zap,
  FileText,
  Shield,
  BarChart3,
  Smartphone,
  Clock,
  Menu,
  X,
  ChevronRight,
  Star,
  TrendingUp,
  Users,
  Award,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function ModernLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = () => {
    window.location.href = "/login";
  };

  return (
    <div className="bg-[#F3F4F6] text-[#111827]">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-[#0A2540] to-[#2563EB] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <FileText className="text-white" size={22} />
            </div>
            <div className="text-xl font-bold text-[#0A2540] tracking-tight">
              GST<span className="text-[#2563EB]">Invoice</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-[#6B7280] hover:text-[#0A2540] transition-all duration-300 font-medium relative group"
            >
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2563EB] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="#pricing"
              className="text-[#6B7280] hover:text-[#0A2540] transition-all duration-300 font-medium relative group"
            >
              Pricing
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2563EB] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="#testimonials"
              className="text-[#6B7280] hover:text-[#0A2540] transition-all duration-300 font-medium relative group"
            >
              Testimonials
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2563EB] group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>

          <div className="hidden md:flex gap-3">
            <button
              onClick={handleGetStarted}
              className="px-6 py-2.5 text-[#0A2540] font-semibold hover:text-[#2563EB] transition-all duration-300"
            >
              Sign In
            </button>
            <button
              onClick={handleGetStarted}
              className="px-7 py-2.5 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Get Started
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-lg border border-[#6B7280]/20 hover:bg-[#F3F4F6] transition"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#6B7280]/10 p-6 space-y-4 shadow-xl">
            <a
              href="#features"
              className="block text-[#6B7280] hover:text-[#0A2540] transition font-medium py-2"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="block text-[#6B7280] hover:text-[#0A2540] transition font-medium py-2"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="block text-[#6B7280] hover:text-[#0A2540] transition font-medium py-2"
            >
              Testimonials
            </a>
            <button
              onClick={handleGetStarted}
              className="w-full px-7 py-3 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white rounded-lg font-semibold shadow-lg"
            >
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-40 pb-32 px-6 bg-gradient-to-br from-[#0A2540] via-[#0A2540] to-[#1a3a5f] text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#2563EB]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#2563EB]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#2563EB]/5 to-transparent rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Trust Badge */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Sparkles size={16} className="text-[#2563EB]" />
              <span className="text-sm font-semibold tracking-wide">
                Trusted by 10,000+ Businesses
              </span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0A2540] border-2 border-white"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0A2540] to-[#2563EB] border-2 border-white"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0A2540] border-2 border-white"></div>
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] text-center mb-8 max-w-6xl mx-auto">
            Invoice Management
            <br />
            <span className="bg-gradient-to-r from-white via-[#2563EB] to-white bg-clip-text text-transparent">
              Made Effortless
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 text-center max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Create professional GST-compliant invoices in seconds. Focus on
            growing your business while we handle the paperwork.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-20">
            <button
              onClick={handleGetStarted}
              className="group px-10 py-5 bg-white text-[#0A2540] rounded-xl font-bold text-lg hover:bg-[#F3F4F6] hover:shadow-2xl transition-all duration-300 flex items-center gap-3 justify-center shadow-xl hover:scale-105"
            >
              Start Free Today
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button className="px-10 py-5 border-2 border-white/40 backdrop-blur-sm text-white rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white transition-all duration-300 shadow-lg">
              Watch Demo
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Users,
                value: "10,000+",
                label: "Active Users",
                color: "from-[#2563EB] to-[#0A2540]",
              },
              {
                icon: FileText,
                value: "₹1M+",
                label: "Invoices Generated",
                color: "from-[#0A2540] to-[#2563EB]",
              },
              {
                icon: Award,
                value: "99.9%",
                label: "Satisfaction Rate",
                color: "from-[#2563EB] to-[#0A2540]",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="relative group p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <stat.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Invoice Preview Section */}
      <section className="py-24 px-6 bg-[#F3F4F6] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/10 rounded-full mb-6">
              <Sparkles size={16} className="text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#0A2540]">
                Professional Invoice Preview
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">
              Beautiful invoices that impress
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Every detail matters. Create invoices that reflect your brand's
              professionalism.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl border border-[#6B7280]/10 overflow-hidden transform hover:scale-[1.02] transition-all duration-500">
            {/* Invoice Header */}
            <div className="px-10 py-8 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-3xl font-bold mb-2 flex items-center gap-3">
                    INVOICE
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-medium">
                      #INV-2025-001
                    </span>
                  </div>
                  <div className="text-gray-200 text-sm">
                    Generated on {new Date().toLocaleDateString()}
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-xl text-sm font-bold text-green-100 flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  Paid
                </div>
              </div>
            </div>

            {/* Invoice Body */}
            <div className="p-10 space-y-8">
              {/* Date Information */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-5 bg-[#F3F4F6] rounded-xl border border-[#6B7280]/10">
                  <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2">
                    Invoice Date
                  </div>
                  <div className="font-bold text-[#0A2540] text-lg">
                    October 29, 2025
                  </div>
                </div>
                <div className="p-5 bg-[#F3F4F6] rounded-xl border border-[#6B7280]/10">
                  <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2">
                    Due Date
                  </div>
                  <div className="font-bold text-[#0A2540] text-lg">
                    November 5, 2025
                  </div>
                </div>
              </div>

              {/* Billing Information */}
              <div className="grid md:grid-cols-2 gap-8 pt-6 border-t-2 border-[#6B7280]/10">
                <div>
                  <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-4 flex items-center gap-2">
                    <div className="w-1 h-4 bg-[#2563EB] rounded"></div>
                    Bill To
                  </div>
                  <div className="font-bold text-[#0A2540] text-xl mb-2">
                    Acme Corporation
                  </div>
                  <div className="text-[#6B7280] space-y-1">
                    <div>client@acmecorp.com</div>
                    <div>Mumbai, Maharashtra</div>
                    <div className="font-mono text-sm">
                      GSTIN: 27XXXXX1234X1ZX
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-4 flex items-center gap-2">
                    <div className="w-1 h-4 bg-[#0A2540] rounded"></div>
                    From
                  </div>
                  <div className="font-bold text-[#0A2540] text-xl mb-2">
                    Your Business
                  </div>
                  <div className="text-[#6B7280] space-y-1">
                    <div>you@yourbusiness.com</div>
                    <div>Your City, State</div>
                    <div className="font-mono text-sm">
                      GSTIN: 27XXXXX5678X1ZX
                    </div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="pt-6 border-t-2 border-[#6B7280]/10">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#6B7280]/20">
                      <th className="text-left py-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Description
                      </th>
                      <th className="text-center py-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Qty
                      </th>
                      <th className="text-right py-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Rate
                      </th>
                      <th className="text-right py-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-[#6B7280]/10 hover:bg-[#F3F4F6] transition">
                      <td className="py-4 text-[#111827] font-medium">
                        Web Development Services
                      </td>
                      <td className="text-center text-[#6B7280]">40 hrs</td>
                      <td className="text-right text-[#6B7280]">₹1,000</td>
                      <td className="text-right text-[#0A2540] font-semibold">
                        ₹40,000
                      </td>
                    </tr>
                    <tr className="border-b border-[#6B7280]/10 hover:bg-[#F3F4F6] transition">
                      <td className="py-4 text-[#111827] font-medium">
                        GST @ 18%
                      </td>
                      <td className="text-center text-[#6B7280]">-</td>
                      <td className="text-right text-[#6B7280]">-</td>
                      <td className="text-right text-[#2563EB] font-semibold">
                        ₹7,200
                      </td>
                    </tr>
                    <tr className="bg-gradient-to-r from-[#0A2540]/5 to-[#2563EB]/5 border-t-2 border-[#0A2540]/20">
                      <td
                        colSpan="3"
                        className="py-5 font-bold text-[#0A2540] text-lg"
                      >
                        Total Amount Due
                      </td>
                      <td className="text-right font-bold text-[#0A2540] text-2xl">
                        ₹47,200
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t-2 border-[#6B7280]/10">
                <div className="text-sm text-[#6B7280] flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  Payment via Bank Transfer • Terms: Net 7
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-3 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white rounded-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center gap-2">
                    <FileText size={16} />
                    Download PDF
                  </button>
                  <button className="px-6 py-3 border-2 border-[#6B7280]/20 rounded-lg font-semibold hover:bg-[#F3F4F6] transition-all duration-300 text-[#0A2540]">
                    Send Email
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/10 rounded-full mb-6">
              <TrendingUp size={16} className="text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#0A2540]">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-[#0A2540] leading-tight">
              Transform your invoicing
              <br />
              <span className="bg-gradient-to-r from-[#0A2540] to-[#2563EB] bg-clip-text text-transparent">
                workflow today
              </span>
            </h2>
            <p className="text-xl text-[#6B7280] max-w-3xl mx-auto">
              Join thousands of businesses who've modernized their billing
              process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Create professional invoices in under 30 seconds. No more hours wasted on formatting and calculations.",
                gradient: "from-[#2563EB] to-[#0A2540]",
              },
              {
                icon: Shield,
                title: "100% Compliant",
                desc: "Stay worry-free with automatic GST calculations and full compliance with Indian tax regulations.",
                gradient: "from-[#0A2540] to-[#2563EB]",
              },
              {
                icon: TrendingUp,
                title: "Business Growth",
                desc: "Track revenue, monitor payments, and gain insights to make data-driven decisions for your business.",
                gradient: "from-[#2563EB] to-[#0A2540]",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="group relative p-8 bg-gradient-to-br from-[#F3F4F6] to-white rounded-2xl border-2 border-[#6B7280]/10 hover:border-[#2563EB]/30 hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2563EB]/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}
                >
                  <benefit.icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#0A2540] group-hover:text-[#2563EB] transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-[#6B7280] leading-relaxed text-lg">
                  {benefit.desc}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#0A2540] to-[#2563EB] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 bg-[#F3F4F6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A2540]/10 rounded-full mb-6">
              <Star size={16} className="text-[#0A2540]" />
              <span className="text-sm font-semibold text-[#0A2540]">
                Complete Feature Set
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0A2540]">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-[#6B7280] max-w-3xl mx-auto">
              Powerful features designed to streamline your invoicing workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Instant Generation",
                desc: "Create invoices in seconds with smart templates and auto-fill",
              },
              {
                icon: Shield,
                title: "GST Compliance",
                desc: "Automatic tax calculations following all Indian regulations",
              },
              {
                icon: FileText,
                title: "PDF Export",
                desc: "Download professional PDFs ready to send to clients",
              },
              {
                icon: BarChart3,
                title: "Analytics Dashboard",
                desc: "Track payments and monitor business performance",
              },
              {
                icon: Smartphone,
                title: "Mobile Optimized",
                desc: "Create and manage invoices on any device, anywhere",
              },
              {
                icon: Clock,
                title: "Time Saving",
                desc: "Automate repetitive tasks and focus on growth",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-8 bg-white rounded-2xl border-2 border-[#6B7280]/10 hover:border-[#2563EB]/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0A2540]/10 to-[#2563EB]/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon
                    size={24}
                    className="text-[#2563EB] group-hover:text-[#0A2540] transition-colors"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#0A2540]">
                  {feature.title}
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/10 rounded-full mb-6">
              <Award size={16} className="text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#0A2540]">
                Customer Success Stories
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0A2540]">
              Loved by professionals
            </h2>
            <p className="text-xl text-[#6B7280]">
              See what our customers have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                role: "Freelance Designer",
                company: "Design Studio",
                avatar: "PS",
                text: "GST Invoice transformed our billing process completely. The automation saved us countless hours and the professional invoices impressed our clients. Best investment we made this year!",
                rating: 5,
              },
              {
                name: "Rajesh Kumar",
                role: "Web Developer",
                company: "Tech Solutions",
                avatar: "RK",
                text: "The platform is incredibly intuitive. I can generate invoices on the go from my phone, and the GST compliance features give me peace of mind. Highly recommended for all freelancers!",
                rating: 5,
              },
              {
                name: "Anjali Patel",
                role: "Content Creator",
                company: "Creative Agency",
                avatar: "AP",
                text: "Professional templates, instant PDFs, and excellent support. GST Invoice handles all my invoicing needs effortlessly. My clients love the polished look of every invoice.",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="group p-8 bg-gradient-to-br from-[#F3F4F6] to-white rounded-2xl border-2 border-[#6B7280]/10 hover:border-[#2563EB]/30 hover:shadow-2xl transition-all duration-500"
              >
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-[#2563EB] text-[#2563EB]"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-[#111827] mb-8 leading-relaxed text-lg">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t-2 border-[#6B7280]/10">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0A2540] to-[#2563EB] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-[#0A2540] text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[#6B7280]">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-[#F3F4F6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A2540]/10 rounded-full mb-6">
              <CheckCircle2 size={16} className="text-[#0A2540]" />
              <span className="text-sm font-semibold text-[#0A2540]">
                Simple Pricing
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0A2540]">
              Choose your plan
            </h2>
            <p className="text-xl text-[#6B7280]">
              Transparent pricing that grows with your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="p-10 bg-white rounded-3xl border-2 border-[#6B7280]/20 hover:border-[#6B7280]/40 hover:shadow-xl transition-all duration-300">
              <div className="mb-8">
                <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                  For Individuals
                </span>
                <h3 className="text-3xl font-bold mt-4 text-[#0A2540]">
                  Free Plan
                </h3>
                <p className="text-[#6B7280] mt-2 text-lg">
                  Perfect for getting started
                </p>
              </div>

              <div className="mb-10">
                <span className="text-6xl font-bold text-[#0A2540]">₹0</span>
                <span className="text-[#6B7280] ml-3 text-lg">Forever</span>
              </div>

              <button
                onClick={handleGetStarted}
                className="w-full px-8 py-4 border-2 border-[#0A2540] text-[#0A2540] rounded-xl font-bold text-lg hover:bg-[#0A2540] hover:text-white transition-all duration-300 mb-10"
              >
                Get Started Free
              </button>

              <ul className="space-y-4 text-[#111827]">
                {[
                  "Unlimited Invoices",
                  "Basic Templates",
                  "Watermarked PDFs",
                  "Email Support",
                  "5MB Storage",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      size={22}
                      className="text-[#2563EB] flex-shrink-0 mt-0.5"
                    />
                    <span className="text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Plan */}
            <div className="relative p-10 bg-gradient-to-br from-[#0A2540] to-[#2563EB] rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300">
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="px-6 py-2 bg-white text-[#0A2540] rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                  <Sparkles size={14} />
                  MOST POPULAR
                </div>
              </div>

              <div className="mb-8 text-white">
                <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                  For Professionals
                </span>
                <h3 className="text-3xl font-bold mt-4">Premium Plan</h3>
                <p className="text-gray-200 mt-2 text-lg">
                  For serious businesses
                </p>
              </div>

              <div className="mb-10 text-white">
                <span className="text-6xl font-bold">₹99</span>
                <span className="text-gray-200 ml-3 text-lg">One-time</span>
              </div>

              <button
                onClick={handleGetStarted}
                className="w-full px-8 py-4 bg-white text-[#0A2540] rounded-xl font-bold text-lg hover:bg-gray-100 hover:shadow-xl transition-all duration-300 mb-10"
              >
                Unlock Premium
              </button>

              <ul className="space-y-4 text-white">
                {[
                  "Everything in Free",
                  "Clean PDFs (No Watermark)",
                  "Editable Invoices",
                  "Priority Support",
                  "Unlimited Storage",
                  "Custom Branding",
                  "Payment Tracking",
                  "Advanced Analytics",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      size={22}
                      className="text-white flex-shrink-0 mt-0.5"
                    />
                    <span className="text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center mt-16">
            <p className="text-[#6B7280] mb-6 text-lg">
              Ready to streamline your invoicing?
            </p>
            <button
              onClick={handleGetStarted}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#0A2540] to-[#2563EB] text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Start Creating Invoices
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 px-6 bg-gradient-to-br from-[#0A2540] via-[#0A2540] to-[#1a3a5f] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2563EB]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#2563EB]/10 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Sparkles size={16} className="text-[#2563EB]" />
            <span className="text-sm font-semibold">
              Join 10,000+ Happy Users
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
            Ready to transform your
            <br />
            <span className="bg-gradient-to-r from-white to-[#2563EB] bg-clip-text text-transparent">
              invoicing workflow?
            </span>
          </h2>

          <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands of businesses who've ditched spreadsheets and
            embraced professional invoicing. Start creating beautiful,
            GST-compliant invoices today.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button
              onClick={handleGetStarted}
              className="group px-12 py-5 bg-white text-[#0A2540] rounded-xl font-bold text-lg hover:bg-gray-100 hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-3 justify-center"
            >
              Get Started Free
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button className="px-12 py-5 border-2 border-white/40 backdrop-blur-sm text-white rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white transition-all duration-300">
              Schedule Demo
            </button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-12 text-gray-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-400" />
              <span>Free forever</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-400" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A2540] text-gray-300 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-white rounded-xl flex items-center justify-center shadow-lg">
                  <FileText size={20} className="text-[#0A2540]" />
                </div>
                <span className="font-bold text-white text-xl">
                  GST<span className="text-[#2563EB]">Invoice</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">
                Professional invoicing solutions for independent businesses
                across India. Simplify your billing, focus on growth.
              </p>
              <div className="mt-6 flex gap-3">
                {["twitter", "linkedin", "facebook"].map((social, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 bg-white/5 hover:bg-[#2563EB] rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  >
                    <div className="w-5 h-5 bg-white/20 rounded"></div>
                  </a>
                ))}
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">
                Product
              </h4>
              <ul className="space-y-3 text-sm">
                {["Features", "Pricing", "Testimonials", "Demo"].map(
                  (item, i) => (
                    <li key={i}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-3 text-sm">
                {["About Us", "Contact", "Blog", "Careers"].map((item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "Cookie Policy",
                  "GDPR",
                ].map((item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2025 GST Invoice Generator. All rights reserved.</p>
            <p>Made with ❤️ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
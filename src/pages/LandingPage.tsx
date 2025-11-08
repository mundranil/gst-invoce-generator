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
//   Star,
//   Menu,
//   X,
//   Sparkles,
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
//       {/* Navigation (always white background) */}
//       <nav
//         className={`fixed w-full z-50 transition-all duration-300 ${
//           scrolled ? "bg-white shadow-md" : "bg-white"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <a href="/" className="flex items-center gap-3">
//             <div className="p-2 bg-[#0067b8] rounded-lg">
//               <FileText className="text-white" size={22} />
//             </div>
//             <div className="text-2xl font-bold text-[#0067b8]">GST Invoice</div>
//           </a>

//           <div className="hidden md:flex items-center gap-8">
//             <a href="#features" className="text-gray-700 hover:text-[#0067b8] transition font-medium">Features</a>
//             <a href="#pricing" className="text-gray-700 hover:text-[#0067b8] transition font-medium">Pricing</a>
//             <a href="#testimonials" className="text-gray-700 hover:text-[#0067b8] transition font-medium">Testimonials</a>
//           </div>

//           <div className="hidden md:flex gap-3">
//             <button onClick={handleGetStarted} className="px-5 py-2 text-[#0067b8] font-semibold hover:text-[#004f8a] transition">Sign In</button>
//             <button onClick={handleGetStarted} className="px-5 py-2 bg-[#0067b8] text-white rounded-lg font-semibold hover:bg-[#004f8a] shadow-md transition">Get Started</button>
//           </div>

//           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg border border-gray-200">
//             {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>

//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white border-t p-6 space-y-4">
//             <a href="#features" className="block text-gray-700 hover:text-[#0067b8] transition font-medium">Features</a>
//             <a href="#pricing" className="block text-gray-700 hover:text-[#0067b8] transition font-medium">Pricing</a>
//             <a href="#testimonials" className="block text-gray-700 hover:text-[#0067b8] transition font-medium">Testimonials</a>
//             <button onClick={handleGetStarted} className="w-full px-6 py-2 bg-[#0067b8] text-white rounded-lg font-semibold hover:bg-[#004f8a] transition">Get Started</button>
//           </div>
//         )}
//       </nav>

//       {/* HERO (gradient only here) */}
//       <section
//         className="pt-32 pb-24 px-6 text-white relative overflow-hidden"
//         style={{ backgroundImage: "linear-gradient(120deg, #004f8a 20%, #0067b8 70%, #1a86d0 100%)" }}
//       >
//         {/* decorative blobs */}
//         <div className="absolute top-8 right-0 w-[28rem] h-[28rem] bg-white/8 rounded-full blur-3xl opacity-20 pointer-events-none" />
//         <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-white/6 rounded-full blur-3xl opacity-20 pointer-events-none" />

//         <div className="max-w-7xl mx-auto relative z-10 text-center">
//           <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full mb-6 font-semibold">
//             <Sparkles size={16} />
//             GST Compliant • Professional • Fast
//           </div>

//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">Create Perfect Invoices in Seconds</h1>

//           <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
//             Stop wasting time on spreadsheets. Generate beautiful, GST-compliant invoices instantly — perfect for Indian freelancers and small businesses.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
//             <button onClick={handleGetStarted} className="px-8 py-4 bg-white text-[#0067b8] rounded-lg font-semibold hover:bg-white/90 shadow-xl flex items-center gap-2 transition">
//               Start Free Now <ArrowRight size={18} />
//             </button>
//             <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition">
//               Watch Demo
//             </button>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 border-t border-white/20">
//             <div>
//               <div className="text-3xl font-bold">10K+</div>
//               <div className="text-white/80 text-sm">Active Users</div>
//             </div>
//             <div>
//               <div className="text-3xl font-bold">₹1M+</div>
//               <div className="text-white/80 text-sm">Invoices Generated</div>
//             </div>
//             <div>
//               <div className="text-3xl font-bold">99.9%</div>
//               <div className="text-white/80 text-sm">Uptime</div>
//             </div>
//           </div>
//         </div>

//         {/* Invoice Example Card (centered, overlapping hero bottom) */}
//         <div className="max-w-4xl mx-auto mt-14 relative z-20">
//           <div className="bg-white text-gray-800 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
//             <div className="px-8 py-6 text-white" style={{ backgroundColor: "#0067b8" }}>
//               <div className="text-2xl font-bold">INVOICE</div>
//               <div className="text-white/90">#INV-001</div>
//             </div>
//             <div className="p-8 space-y-5">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <div className="text-sm text-gray-600 font-semibold">Invoice Date</div>
//                   <div className="font-bold">Oct 20, 2025</div>
//                 </div>
//                 <div className="inline-flex px-3 py-1 bg-[#0067b8]/10 text-[#0067b8] rounded-full text-sm font-semibold">
//                   Paid
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-4">
//                 <div>
//                   <div className="text-sm text-gray-600 font-semibold mb-2">Bill To</div>
//                   <div className="font-bold">Client Name</div>
//                   <div className="text-sm text-gray-600">client@example.com</div>
//                 </div>
//                 <div>
//                   <div className="text-sm text-gray-600 font-semibold mb-2">From</div>
//                   <div className="font-bold">Your Company</div>
//                   <div className="text-sm text-gray-600">you@yourcompany.com</div>
//                 </div>
//               </div>

//               <div className="border-t pt-4">
//                 <table className="w-full text-sm">
//                   <tbody>
//                     <tr className="border-b">
//                       <td className="py-3 font-semibold">Web Development (10 hrs)</td>
//                       <td className="text-right">₹10,000</td>
//                     </tr>
//                     <tr className="border-b">
//                       <td className="py-3 font-semibold">GST (18%)</td>
//                       <td className="text-right text-[#0067b8] font-bold">₹1,800</td>
//                     </tr>
//                     <tr className="bg-gray-50">
//                       <td className="py-3 font-bold">Total</td>
//                       <td className="text-right font-bold text-[#0067b8] text-lg">₹11,800</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>

//               <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4">
//                 <div className="text-sm text-gray-600">Payment via UPI • Due in 7 days</div>
//                 <div className="flex gap-3">
//                   <button className="px-4 py-2 bg-[#0067b8] text-white rounded-md font-medium hover:bg-[#004f8a] transition">Download PDF</button>
//                   <button className="px-4 py-2 border border-gray-200 rounded-md font-medium hover:bg-gray-50 transition">Send Invoice</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features */}
//       <section id="features" className="py-20 px-6 bg-white">
//         <div className="max-w-7xl mx-auto text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0067b8]">Why Choose GST Invoice?</h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to manage invoicing professionally</p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
//           {[
//             { icon: Zap, title: "Lightning Fast", desc: "Create invoices in under 30 seconds with our streamlined interface" },
//             { icon: Shield, title: "GST Compliant", desc: "100% compliant with Indian GST regulations and tax requirements" },
//             { icon: FileText, title: "Professional PDFs", desc: "Download beautiful, ready-to-send PDF invoices instantly" },
//             { icon: BarChart3, title: "Track & Manage", desc: "Keep track of all your invoices and payments in one place" },
//             { icon: Smartphone, title: "Mobile Ready", desc: "Create invoices on the go from any device, anytime" },
//             { icon: Clock, title: "Save Time", desc: "Automate GST calculations and repetitive tasks" },
//           ].map((feature, i) => (
//             <div key={i} className="p-8 border border-gray-200 rounded-xl hover:border-[#0067b8] hover:bg-[#0067b8]/5 transition group">
//               <div className="w-12 h-12 bg-[#0067b8]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#0067b8] transition">
//                 <feature.icon size={20} className="text-[#0067b8] group-hover:text-white transition" />
//               </div>
//               <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
//               <p className="text-gray-600">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="py-20 px-6 bg-gray-50 text-center">
//         <div className="max-w-7xl mx-auto mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0067b8]">How It Works</h2>
//           <p className="text-lg text-gray-600">Simple 4-step process to create your first invoice</p>
//         </div>

//         <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           {[
//             { num: "1", title: "Sign Up", desc: "Create your account in seconds" },
//             { num: "2", title: "Add Details", desc: "Enter client and service details" },
//             { num: "3", title: "Auto Calculate", desc: "GST is calculated instantly" },
//             { num: "4", title: "Download", desc: "Get your professional PDF" },
//           ].map((step, i) => (
//             <div key={i} className="text-center">
//               <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#0067b8] text-white flex items-center justify-center text-2xl font-bold shadow-lg">
//                 {step.num}
//               </div>
//               <h3 className="text-xl font-bold mb-2">{step.title}</h3>
//               <p className="text-gray-600">{step.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Pricing */}
//       <section id="pricing" className="py-20 px-6 bg-white">
//         <div className="max-w-7xl mx-auto mb-12 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0067b8]">Simple, Transparent Pricing</h2>
//           <p className="text-lg text-gray-600">Choose the plan that works best for you</p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//           {/* Free Plan */}
//           <div className="p-8 border border-gray-200 rounded-2xl hover:border-[#0067b8] transition">
//             <div className="mb-4">
//               <span className="text-xs font-bold text-[#0067b8] uppercase tracking-wider">Starter</span>
//               <h3 className="text-3xl font-bold mt-2">Free Plan</h3>
//               <p className="text-gray-600 mt-2">Perfect for getting started</p>
//             </div>

//             <div className="mb-6">
//               <span className="text-5xl font-bold">₹0</span>
//               <span className="text-gray-600 ml-2">Forever</span>
//             </div>

//             <button onClick={handleGetStarted} className="w-full px-6 py-3 border-2 border-[#0067b8] text-[#0067b8] rounded-lg font-semibold hover:bg-[#0067b8]/10 transition mb-6">Get Started Free</button>

//             <ul className="space-y-3 text-gray-700">
//               {["Unlimited Invoices","Basic Templates","Watermarked PDFs","Email Support","5MB Storage"].map((f, i) => (
//                 <li key={i} className="flex items-center gap-3"><Check size={18} className="text-[#0067b8]" /> <span>{f}</span></li>
//               ))}
//             </ul>
//           </div>

//           {/* Premium Plan */}
//           <div className="p-8 border-2 border-[#0067b8] rounded-2xl bg-[#0067b8]/5 shadow-lg relative transform md:scale-105">
//             <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0067b8] text-white px-4 py-1 rounded-full font-bold text-sm shadow">Most Popular</div>

//             <div className="mb-4">
//               <span className="text-xs font-bold text-[#0067b8] uppercase tracking-wider">Professional</span>
//               <h3 className="text-3xl font-bold mt-2">Premium Plan</h3>
//               <p className="text-gray-600 mt-2">For professionals & businesses</p>
//             </div>

//             <div className="mb-6">
//               <span className="text-5xl font-bold text-[#0067b8]">₹99</span>
//               <span className="text-gray-600 ml-2">One-time</span>
//             </div>

//             <button onClick={handleGetStarted} className="w-full px-6 py-3 bg-[#0067b8] text-white rounded-lg font-semibold hover:bg-[#004f8a] transition mb-6">Unlock Premium</button>

//             <ul className="space-y-3 text-gray-700">
//               {["Everything in Free","Clean PDFs (No Watermark)","Editable Invoices","Priority Support","Unlimited Storage","Custom Branding","Payment Tracking"].map((f,i) => (
//                 <li key={i} className="flex items-center gap-3"><Check size={18} className="text-[#0067b8]" /> <span>{f}</span></li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section id="testimonials" className="py-20 px-6 bg-gray-50">
//         <div className="max-w-7xl mx-auto mb-12 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0067b8]">Loved by Freelancers</h2>
//           <p className="text-lg text-gray-600">Join thousands who've simplified their invoicing</p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
//           {[
//             { name: "Priya Sharma", role: "Freelance Designer", text: "GST Invoice has saved me hours every month. Highly recommended!" },
//             { name: "Rajesh Kumar", role: "Web Developer", text: "Finally, a tool that understands Indian GST requirements perfectly." },
//             { name: "Anjali Patel", role: "Content Creator", text: "So easy to use. My clients love the professional invoices!" },
//           ].map((t, i) => (
//             <div key={i} className="p-8 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition">
//               <div className="flex justify-center gap-1 mb-4">
//                 {[...Array(5)].map((_, j) => <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />)}
//               </div>
//               <p className="text-gray-700 mb-4 italic">"{t.text}"</p>
//               <div className="font-bold text-gray-900">{t.name}</div>
//               <div className="text-sm text-gray-600">{t.role}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Final CTA */}
//       <section className="py-20 px-6 text-white" style={{ backgroundColor: "#0067b8" }}>
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Simplify Your Invoicing?</h2>
//           <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">Join thousands of Indian freelancers generating professional invoices in seconds.</p>
//           <button onClick={handleGetStarted} className="px-8 py-4 bg-white text-[#0067b8] rounded-lg font-bold hover:bg-white/90 shadow-xl transition flex items-center gap-2 mx-auto">
//             Get Started Free <ArrowRight size={18} />
//           </button>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-gray-300 py-12 px-6">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
//           <div>
//             <div className="flex items-center gap-2 mb-4">
//               <FileText size={22} className="text-[#0067b8]" />
//               <span className="font-bold text-white">GST Invoice</span>
//             </div>
//             <p>Professional invoicing for Indian freelancers</p>
//           </div>

//           <div>
//             <h4 className="font-bold text-white mb-4">Product</h4>
//             <ul className="space-y-2">
//               <li><a href="#features" className="hover:text-white transition">Features</a></li>
//               <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
//               <li><a href="#testimonials" className="hover:text-white transition">Testimonials</a></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-bold text-white mb-4">Legal</h4>
//             <ul className="space-y-2">
//               <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
//               <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-bold text-white mb-4">Contact</h4>
//             <p>support@gstinvoice.com</p>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 pt-8 text-center">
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
  Star,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGetStarted = () => {
    window.location.href = "/login";
  };

  return (
    <div className="bg-white text-gray-900">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-sm border-b border-gray-200" : "bg-white border-b border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1a2332] rounded flex items-center justify-center">
              <FileText className="text-white" size={20} />
            </div>
            <div className="text-xl font-bold text-[#1a2332] tracking-tight">GST Invoice</div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-700 hover:text-[#1a2332] transition font-medium">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-[#1a2332] transition font-medium">Pricing</a>
            <a href="#testimonials" className="text-gray-700 hover:text-[#1a2332] transition font-medium">Testimonials</a>
          </div>

          <div className="hidden md:flex gap-3">
            <button onClick={handleGetStarted} className="px-5 py-2 text-[#1a2332] font-medium hover:text-gray-700 transition">Sign In</button>
            <button onClick={handleGetStarted} className="px-6 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors">Get Started</button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded border border-gray-200">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 p-6 space-y-4">
            <a href="#features" className="block text-gray-700 hover:text-[#1a2332] transition font-medium">Features</a>
            <a href="#pricing" className="block text-gray-700 hover:text-[#1a2332] transition font-medium">Pricing</a>
            <a href="#testimonials" className="block text-gray-700 hover:text-[#1a2332] transition font-medium">Testimonials</a>
            <button onClick={handleGetStarted} className="w-full px-6 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition-colors">Get Started</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 bg-[#1a2332] text-white relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Tagline */}
          <div className="text-center mb-8">
            <p className="text-sm font-medium tracking-wider text-gray-300 uppercase">
              Professional · Compliant · Efficient
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-center mb-8 max-w-5xl mx-auto">
            Scale your business without
            <br />
            the invoicing headache.
          </h1>

          <p className="text-lg md:text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            At GST Invoice, independent businesses get the tools, community, and support they need to manage invoicing professionally and grow efficiently.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button onClick={handleGetStarted} className="px-8 py-4 bg-white text-[#1a2332] rounded font-semibold hover:bg-gray-100 transition flex items-center gap-2 justify-center">
              Get Started Free <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 border-2 border-white/30 text-white rounded font-semibold hover:bg-white/10 transition">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">10,000+</div>
              <div className="text-gray-300 text-sm">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">₹1M+</div>
              <div className="text-gray-300 text-sm">Invoices Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">99.9%</div>
              <div className="text-gray-300 text-sm">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Invoice Preview Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
            <div className="px-8 py-6 bg-[#1a2332] text-white border-b border-gray-700">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-2xl font-bold mb-1">INVOICE</div>
                  <div className="text-gray-300 text-sm">#INV-2025-001</div>
                </div>
                <div className="px-4 py-2 bg-white/10 rounded text-sm font-medium">
                  Paid
                </div>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Invoice Date</div>
                  <div className="font-semibold text-gray-900">October 29, 2025</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Due Date</div>
                  <div className="font-semibold text-gray-900">November 5, 2025</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Bill To</div>
                  <div className="font-bold text-gray-900 mb-1">Acme Corporation</div>
                  <div className="text-sm text-gray-600">client@acmecorp.com</div>
                  <div className="text-sm text-gray-600">Mumbai, Maharashtra</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">From</div>
                  <div className="font-bold text-gray-900 mb-1">Your Business</div>
                  <div className="text-sm text-gray-600">you@yourbusiness.com</div>
                  <div className="text-sm text-gray-600">GSTIN: 27XXXXX1234X1ZX</div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="text-right py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 text-gray-900">Web Development Services (40 hours)</td>
                      <td className="text-right text-gray-900">₹40,000</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 text-gray-900">GST @ 18%</td>
                      <td className="text-right text-[#1a2332] font-semibold">₹7,200</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="py-4 font-bold text-gray-900 text-base">Total Amount</td>
                      <td className="text-right font-bold text-[#1a2332] text-xl">₹47,200</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Payment via Bank Transfer • Terms: Net 7
                </div>
                <div className="flex gap-3">
                  <button className="px-5 py-2.5 bg-[#1a2332] text-white rounded font-medium hover:bg-[#2a3342] transition text-sm">
                    Download PDF
                  </button>
                  <button className="px-5 py-2.5 border border-gray-300 rounded font-medium hover:bg-gray-50 transition text-sm">
                    Send Email
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Key Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
              Two paths to better invoicing.
              <br />
              One faster route to growth.
            </h2>
          </div>

          <div className="space-y-8">
            {[
              {
                title: "→ Professional Templates",
                desc: "Skip the formatting headaches. Create beautiful, GST-compliant invoices instantly with our expertly designed templates. Your clients will notice the difference.",
              },
              {
                title: "→ Financial Control",
                desc: "Track payments and manage cash flow effortlessly. Know exactly where your business stands at all times with comprehensive dashboards and reporting.",
              },
              {
                title: "→ Time Savings",
                desc: "Stop wasting hours on paperwork and spreadsheets. Generate professional invoices in seconds and get back to what matters—growing your business.",
              },
            ].map((benefit, i) => (
              <div key={i} className="border-l-3 border-l-4 border-[#1a2332] pl-8 py-4">
                <h3 className="text-2xl font-bold mb-3 text-[#1a2332]">
                  {benefit.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
            Everything you need to succeed
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive invoicing tools designed for independent businesses
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            { icon: Zap, title: "Lightning Fast", desc: "Create professional invoices in under 30 seconds with our streamlined interface" },
            { icon: Shield, title: "GST Compliant", desc: "100% compliant with Indian GST regulations and tax requirements" },
            { icon: FileText, title: "Professional PDFs", desc: "Download beautiful, ready-to-send PDF invoices instantly" },
            { icon: BarChart3, title: "Track & Manage", desc: "Keep track of all your invoices and payments in one centralized dashboard" },
            { icon: Smartphone, title: "Mobile Ready", desc: "Create and manage invoices on the go from any device, anytime" },
            { icon: Clock, title: "Save Time", desc: "Automate GST calculations and eliminate repetitive manual tasks" },
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-white border border-gray-200 rounded-lg hover:border-[#1a2332] hover:shadow-md transition group">
              <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mb-5 group-hover:bg-[#1a2332] transition">
                <feature.icon size={22} className="text-[#1a2332] group-hover:text-white transition" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#1a2332]">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
            Trusted by professionals
          </h2>
          <p className="text-lg text-gray-600">
            Join thousands who've simplified their invoicing
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            { 
              name: "Priya Sharma", 
              role: "Freelance Designer", 
              company: "Design Studio",
              text: "With GST Invoice, we extended our runway and focused on growing our business for a whole year. The automation is invaluable to our workflow." 
            },
            { 
              name: "Rajesh Kumar", 
              role: "Web Developer", 
              company: "Tech Solutions",
              text: "Joining GST Invoice is one of the best decisions I've made. The tools and support we get are exactly what we needed to scale professionally." 
            },
            { 
              name: "Anjali Patel", 
              role: "Content Creator", 
              company: "Creative Agency",
              text: "The combination of having professional invoices and great support has felt like a weight off my shoulders. My clients love the polished look." 
            },
          ].map((t, i) => (
            <div key={i} className="p-8 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-gray-700 mb-6 leading-relaxed">"{t.text}"</p>
              <div className="border-t border-gray-200 pt-6">
                <div className="font-bold text-gray-900 mb-1">{t.name}</div>
                <div className="text-sm text-gray-600 uppercase tracking-wider">{t.role}, {t.company}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-gray-600">
            Choose the plan that works best for your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="p-10 bg-white border border-gray-200 rounded-lg">
            <div className="mb-8">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">For individuals</span>
              <h3 className="text-3xl font-bold mt-3 text-[#1a2332]">Free Plan</h3>
              <p className="text-gray-600 mt-2">Perfect for getting started</p>
            </div>

            <div className="mb-8">
              <span className="text-5xl font-bold text-[#1a2332]">₹0</span>
              <span className="text-gray-600 ml-2">Forever</span>
            </div>

            <button onClick={handleGetStarted} className="w-full px-6 py-3.5 border-2 border-[#1a2332] text-[#1a2332] rounded font-semibold hover:bg-gray-50 transition mb-8">
              Get Started Free
            </button>

            <ul className="space-y-4 text-gray-700">
              {["Unlimited Invoices","Basic Templates","Watermarked PDFs","Email Support","5MB Storage"].map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check size={20} className="text-[#1a2332] flex-shrink-0 mt-0.5" /> 
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Premium Plan */}
          <div className="p-10 bg-[#1a2332] text-white rounded-lg shadow-xl">
            <div className="mb-8">
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">For professionals</span>
              <h3 className="text-3xl font-bold mt-3">Premium Plan</h3>
              <p className="text-gray-300 mt-2">For serious businesses</p>
            </div>

            <div className="mb-8">
              <span className="text-5xl font-bold">₹99</span>
              <span className="text-gray-300 ml-2">One-time</span>
            </div>

            <button onClick={handleGetStarted} className="w-full px-6 py-3.5 bg-white text-[#1a2332] rounded font-semibold hover:bg-gray-100 transition mb-8">
              Unlock Premium
            </button>

            <ul className="space-y-4 text-gray-200">
              {["Everything in Free","Clean PDFs (No Watermark)","Editable Invoices","Priority Support","Unlimited Storage","Custom Branding","Payment Tracking"].map((f,i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check size={20} className="text-white flex-shrink-0 mt-0.5" /> 
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">For founders who are ready to grow:</p>
          <button onClick={handleGetStarted} className="inline-flex items-center gap-2 text-[#1a2332] font-semibold hover:gap-3 transition-all">
            Start creating invoices <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-[#1a2332] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Invoice management & support
            <br />
            for the rest of us
          </h2>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            GST Invoice is the first invoicing platform designed to help you scale your business without the headache of traditional paperwork, the risk of errors, or the pressure to hire accountants.
          </p>
          <button onClick={handleGetStarted} className="px-10 py-4 bg-white text-[#1a2332] rounded font-semibold hover:bg-gray-100 transition inline-flex items-center gap-2">
            Get Started Free <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#1a2332] rounded flex items-center justify-center">
                <FileText size={16} className="text-white" />
              </div>
              <span className="font-bold text-white">GST Invoice</span>
            </div>
            <p className="text-sm leading-relaxed">
              Professional invoicing for independent businesses across India.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#testimonials" className="hover:text-white transition">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>© 2025 GST Invoice Generator. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
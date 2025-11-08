// import React, { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { supabase } from '../services/supabaseClient';
// import { ArrowLeft, Download, Edit } from 'lucide-react';
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';

// interface InvoiceItem {
//   description: string;
//   quantity: number;
//   rate: number;
//   amount: number;
// }

// interface InvoiceData {
//   id: string;
//   invoice_number: string;
//   invoice_date: string;
//   due_date: string | null;
  
//   business_name: string | null;
//   business_gst: string | null;
//   business_address: string | null;
//   business_email: string | null;
//   business_phone: string | null;
  
//   client_name: string;
//   client_email: string | null;
//   client_address: string | null;
//   client_gst: string | null;
  
//   items: InvoiceItem[] | null;
//   service_description: string | null;
  
//   subtotal: number;
//   gst_rate: number;
//   gst_amount: number;
//   total_amount: number;
  
//   notes: string | null;
//   status: string;
//   payment_status: string;
// }

// export default function InvoicePreviewPage() {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();
//   const [invoice, setInvoice] = useState<InvoiceData | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (id) {
//       fetchInvoice();
//     }
//   }, [id]);

//   const fetchInvoice = async () => {
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
      
//       if (!user) {
//         navigate('/login');
//         return;
//       }

//       const { data, error } = await supabase
//         .from('invoices')
//         .select('*')
//         .eq('id', id)
//         .eq('user_id', user.id)
//         .single();

//       if (error) throw error;

//       if (!data) {
//         alert('Invoice not found');
//         navigate('/dashboard');
//         return;
//       }

//       setInvoice(data);
//     } catch (err) {
//       console.error('Error fetching invoice:', err);
//       alert('Failed to load invoice');
//       navigate('/dashboard');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadPDF = () => {
//     if (!invoice) {
//       alert('Invoice data not loaded');
//       return;
//     }

//     try {
//       const doc = new jsPDF('p', 'mm', 'a4');
//       const pageWidth = doc.internal.pageSize.getWidth();
//       const pageHeight = doc.internal.pageSize.getHeight();
      
//       // Colors
//       const primaryColor = [0, 103, 184]; // Blue
//       const darkGray = [64, 64, 64];
//       const lightGray = [128, 128, 128];
//       const accentColor = [245, 247, 250]; // Light blue-gray

//       // Professional Header with background
//       doc.setFillColor(...accentColor);
//       doc.rect(0, 0, pageWidth, 35, 'F');
      
//       // Company Logo Area
//       doc.setFillColor(...primaryColor);
//       doc.rect(15, 8, 8, 8, 'F');
//       doc.setTextColor(255, 255, 255);
//       doc.setFontSize(10);
//       doc.setFont('helvetica', 'bold');
//       doc.text('IH', 17, 13.5);

//       // INVOICE Title
//       doc.setTextColor(...primaryColor);
//       doc.setFontSize(28);
//       doc.setFont('helvetica', 'bold');
//       doc.text('INVOICE', pageWidth - 15, 20, { align: 'right' });

//       // Invoice Details Box
//       doc.setFillColor(255, 255, 255);
//       doc.setDrawColor(...primaryColor);
//       doc.setLineWidth(0.5);
//       doc.rect(pageWidth - 70, 25, 55, 25, 'FD');
      
//       doc.setTextColor(...darkGray);
//       doc.setFontSize(9);
//       doc.setFont('helvetica', 'normal');
//       doc.text(`Invoice #: ${invoice.invoice_number}`, pageWidth - 65, 32);
//       doc.text(`Date: ${new Date(invoice.invoice_date).toLocaleDateString('en-GB')}`, pageWidth - 65, 37);
//       if (invoice.due_date) {
//         doc.text(`Due: ${new Date(invoice.due_date).toLocaleDateString('en-GB')}`, pageWidth - 65, 42);
//       }

//       // Status Badge
//       const statusX = pageWidth - 65;
//       const statusY = 45;
//       if (invoice.payment_status === 'paid') {
//         doc.setFillColor(34, 197, 94); // Green
//       } else {
//         doc.setFillColor(234, 179, 8); // Yellow
//       }
//       doc.roundedRect(statusX, statusY, 25, 4, 1, 1, 'F');
//       doc.setTextColor(255, 255, 255);
//       doc.setFontSize(7);
//       doc.setFont('helvetica', 'bold');
//       doc.text(invoice.payment_status.toUpperCase(), statusX + 12.5, statusY + 2.8, { align: 'center' });

//       // From & To Section
//       let currentY = 60;
      
//       // From Section
//       doc.setTextColor(...primaryColor);
//       doc.setFontSize(12);
//       doc.setFont('helvetica', 'bold');
//       doc.text('FROM:', 15, currentY);
      
//       doc.setTextColor(...darkGray);
//       doc.setFontSize(10);
//       doc.setFont('helvetica', 'bold');
//       doc.text(invoice.business_name || 'Your Business', 15, currentY + 6);
      
//       doc.setFont('helvetica', 'normal');
//       doc.setFontSize(9);
//       let fromY = currentY + 12;
      
//       if (invoice.business_gst) {
//         doc.text(`GST: ${invoice.business_gst}`, 15, fromY);
//         fromY += 5;
//       }
//       if (invoice.business_address) {
//         const addressLines = doc.splitTextToSize(invoice.business_address, 80);
//         doc.text(addressLines, 15, fromY);
//         fromY += addressLines.length * 5;
//       }
//       if (invoice.business_email) {
//         doc.setTextColor(...primaryColor);
//         doc.text(invoice.business_email, 15, fromY);
//         fromY += 5;
//       }
//       if (invoice.business_phone) {
//         doc.setTextColor(...darkGray);
//         doc.text(invoice.business_phone, 15, fromY);
//       }

//       // To Section
//       doc.setTextColor(...primaryColor);
//       doc.setFontSize(12);
//       doc.setFont('helvetica', 'bold');
//       doc.text('BILL TO:', pageWidth - 80, currentY);
      
//       doc.setTextColor(...darkGray);
//       doc.setFontSize(10);
//       doc.setFont('helvetica', 'bold');
//       doc.text(invoice.client_name, pageWidth - 80, currentY + 6);
      
//       doc.setFont('helvetica', 'normal');
//       doc.setFontSize(9);
//       let toY = currentY + 12;
      
//       if (invoice.client_gst) {
//         doc.text(`GST: ${invoice.client_gst}`, pageWidth - 80, toY);
//         toY += 5;
//       }
//       if (invoice.client_address) {
//         const addressLines = doc.splitTextToSize(invoice.client_address, 70);
//         doc.text(addressLines, pageWidth - 80, toY);
//         toY += addressLines.length * 5;
//       }
//       if (invoice.client_email) {
//         doc.setTextColor(...primaryColor);
//         doc.text(invoice.client_email, pageWidth - 80, toY);
//       }

//       // Items Table
//       const items = invoice.items && Array.isArray(invoice.items) && invoice.items.length > 0
//         ? invoice.items
//         : [{ 
//             description: invoice.service_description || 'Service', 
//             quantity: 1, 
//             rate: Number(invoice.subtotal), 
//             amount: Number(invoice.subtotal) 
//           }];

//       // FIXED: Use INR instead of ₹ symbol to avoid encoding issues
//       const tableData = items.map(item => [
//         item.description,
//         item.quantity.toString(),
//         `INR ${Number(item.rate).toFixed(2)}`, // Changed from ₹ to INR
//         `INR ${Number(item.amount).toFixed(2)}` // Changed from ₹ to INR
//       ]);

//       // Professional Table
//       autoTable(doc, {
//         startY: Math.max(fromY, toY) + 15,
//         head: [['DESCRIPTION', 'QTY', 'RATE', 'AMOUNT']],
//         body: tableData,
//         theme: 'grid',
//         headStyles: {
//           fillColor: primaryColor,
//           textColor: [255, 255, 255],
//           fontSize: 10,
//           fontStyle: 'bold',
//           halign: 'center'
//         },
//         bodyStyles: {
//           fontSize: 9,
//           textColor: darkGray
//         },
//         columnStyles: {
//           0: { halign: 'left', cellWidth: 'auto' },
//           1: { halign: 'center', cellWidth: 20 },
//           2: { halign: 'right', cellWidth: 35 },
//           3: { halign: 'right', cellWidth: 35 }
//         },
//         alternateRowStyles: {
//           fillColor: [249, 250, 251]
//         },
//         tableLineColor: [229, 231, 235],
//         tableLineWidth: 0.1,
//         margin: { left: 15, right: 15 }
//       });

//       // Totals Section
//       const finalY = (doc as any).lastAutoTable.finalY + 10;
//       const totalsX = pageWidth - 80;
      
//       // Totals Background
//       doc.setFillColor(...accentColor);
//       doc.rect(totalsX - 5, finalY - 2, 70, 30, 'F');
      
//       doc.setTextColor(...darkGray);
//       doc.setFontSize(10);
//       doc.setFont('helvetica', 'normal');
      
//       // Subtotal
//       doc.text('Subtotal:', totalsX, finalY + 3);
//       doc.text(`INR ${Number(invoice.subtotal).toFixed(2)}`, pageWidth - 15, finalY + 3, { align: 'right' });
      
//       // GST
//       doc.text(`GST (${invoice.gst_rate}%):`, totalsX, finalY + 8);
//       doc.text(`INR ${Number(invoice.gst_amount).toFixed(2)}`, pageWidth - 15, finalY + 8, { align: 'right' });
      
//       // Total Line
//       doc.setLineWidth(0.5);
//       doc.setDrawColor(...primaryColor);
//       doc.line(totalsX, finalY + 11, pageWidth - 15, finalY + 11);
      
//       // Total Amount
//       doc.setFontSize(12);
//       doc.setFont('helvetica', 'bold');
//       doc.setTextColor(...primaryColor);
//       doc.text('TOTAL:', totalsX, finalY + 18);
//       doc.text(`INR ${Number(invoice.total_amount).toFixed(2)}`, pageWidth - 15, finalY + 18, { align: 'right' });

//       // Notes Section
//       if (invoice.notes) {
//         const notesY = finalY + 35;
//         doc.setTextColor(...primaryColor);
//         doc.setFontSize(10);
//         doc.setFont('helvetica', 'bold');
//         doc.text('NOTES:', 15, notesY);
        
//         doc.setTextColor(...darkGray);
//         doc.setFontSize(9);
//         doc.setFont('helvetica', 'normal');
//         const notesLines = doc.splitTextToSize(invoice.notes, pageWidth - 30);
//         doc.text(notesLines, 15, notesY + 6);
//       }

//       // Professional Footer
//       const footerY = pageHeight - 20;
//       doc.setDrawColor(...lightGray);
//       doc.setLineWidth(0.5);
//       doc.line(15, footerY - 5, pageWidth - 15, footerY - 5);
      
//       doc.setTextColor(...lightGray);
//       doc.setFontSize(8);
//       doc.setFont('helvetica', 'normal');
//       doc.text('Generated by InvoiceHub', pageWidth / 2, footerY, { align: 'center' });
//       doc.text('Thank you for your business!', pageWidth / 2, footerY + 4, { align: 'center' });

//       // Save PDF
//       doc.save(`Invoice-${invoice.invoice_number}.pdf`);
      
//       console.log('Professional PDF generated successfully!');
//     } catch (error) {
//       console.error('Error generating PDF:', error);
//       alert('Failed to generate PDF. Please try again.');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[#0067b8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading invoice...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!invoice) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="text-center">
//           <p className="text-gray-600 mb-4">Invoice not found</p>
//           <button 
//             onClick={() => navigate('/dashboard')}
//             className="px-4 py-2 bg-[#0067b8] text-white rounded-lg hover:bg-[#005a9e]"
//           >
//             Back to Dashboard
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Calculate items for display
//   const items = invoice.items && Array.isArray(invoice.items) && invoice.items.length > 0
//     ? invoice.items
//     : [{ 
//         description: invoice.service_description || 'Service', 
//         quantity: 1, 
//         rate: Number(invoice.subtotal), 
//         amount: Number(invoice.subtotal) 
//       }];

//   return (
//     <div className="p-6">
//       <div className="max-w-5xl mx-auto">
//         <div className="flex items-center justify-between mb-6">
//           <button 
//             onClick={() => navigate('/dashboard')} 
//             className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#0067b8] transition"
//           >
//             <ArrowLeft size={16} />
//             Back to Dashboard
//           </button>

//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => navigate(`/edit-invoice/${invoice.id}`)}
//               className="flex items-center gap-2 px-4 py-2 text-sm text-[#0067b8] border border-[#0067b8] rounded-lg hover:bg-[#0067b8]/5 transition"
//             >
//               <Edit size={16} />
//               Edit Invoice
//             </button>
//             <button
//               onClick={handleDownloadPDF}
//               className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-[#0067b8] rounded-lg hover:bg-[#005a9e] transition"
//             >
//               <Download size={16} />
//               Download PDF
//             </button>
//           </div>
//         </div>

//         {/* Invoice Preview Card */}
//         <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-8">
//           {/* Invoice Header */}
//           <div className="border-b border-gray-200 pb-6 mb-8">
//             <div className="flex justify-between items-start">
//               <div>
//                 <h1 className="text-4xl font-bold text-[#0067b8] mb-3">INVOICE</h1>
//                 <div className="space-y-1">
//                   <p className="text-sm text-gray-600">
//                     Invoice Number: <span className="font-semibold text-gray-900">{invoice.invoice_number}</span>
//                   </p>
//                   <p className="text-sm text-gray-600">
//                     Date: <span className="font-semibold text-gray-900">{new Date(invoice.invoice_date).toLocaleDateString('en-IN')}</span>
//                   </p>
//                   {invoice.due_date && (
//                     <p className="text-sm text-gray-600">
//                       Due Date: <span className="font-semibold text-gray-900">{new Date(invoice.due_date).toLocaleDateString('en-IN')}</span>
//                     </p>
//                   )}
//                 </div>
//               </div>
//               <div className="text-right">
//                 <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
//                   invoice.payment_status === 'paid' 
//                     ? 'bg-green-100 text-green-700' 
//                     : 'bg-yellow-100 text-yellow-700'
//                 }`}>
//                   {invoice.payment_status.toUpperCase()}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* From & To */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//             {/* From */}
//             <div>
//               <h3 className="text-sm font-bold text-[#0067b8] mb-3">FROM:</h3>
//               <div className="text-sm text-gray-900 space-y-1">
//                 <p className="font-semibold text-base">{invoice.business_name || 'Your Business'}</p>
//                 {invoice.business_gst && <p className="text-gray-600">GST: {invoice.business_gst}</p>}
//                 {invoice.business_address && <p className="text-gray-600">{invoice.business_address}</p>}
//                 {invoice.business_email && <p className="text-[#0067b8]">{invoice.business_email}</p>}
//                 {invoice.business_phone && <p className="text-gray-600">{invoice.business_phone}</p>}
//               </div>
//             </div>

//             {/* To */}
//             <div>
//               <h3 className="text-sm font-bold text-[#0067b8] mb-3">BILL TO:</h3>
//               <div className="text-sm text-gray-900 space-y-1">
//                 <p className="font-semibold text-base">{invoice.client_name}</p>
//                 {invoice.client_gst && <p className="text-gray-600">GST: {invoice.client_gst}</p>}
//                 {invoice.client_address && <p className="text-gray-600">{invoice.client_address}</p>}
//                 {invoice.client_email && <p className="text-[#0067b8]">{invoice.client_email}</p>}
//               </div>
//             </div>
//           </div>

//           {/* Items Table */}
//           <div className="mb-8 overflow-x-auto">
//             <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
//               <thead className="bg-[#0067b8] text-white">
//                 <tr>
//                   <th className="py-4 px-6 text-left font-semibold">DESCRIPTION</th>
//                   <th className="py-4 px-6 text-center font-semibold">QTY</th>
//                   <th className="py-4 px-6 text-right font-semibold">RATE</th>
//                   <th className="py-4 px-6 text-right font-semibold">AMOUNT</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {items.map((item, index) => (
//                   <tr key={index} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
//                     <td className="py-4 px-6 text-gray-900">{item.description}</td>
//                     <td className="py-4 px-6 text-center text-gray-900">{item.quantity}</td>
//                     <td className="py-4 px-6 text-right text-gray-900">₹{Number(item.rate).toFixed(2)}</td>
//                     <td className="py-4 px-6 text-right font-semibold text-gray-900">₹{Number(item.amount).toFixed(2)}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Totals */}
//           <div className="flex justify-end mb-8">
//             <div className="w-full md:w-1/2 lg:w-1/3">
//               <div className="bg-gray-50 p-4 rounded-lg space-y-3">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">Subtotal:</span>
//                   <span className="font-semibold text-gray-900">₹{Number(invoice.subtotal).toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">GST ({invoice.gst_rate}%):</span>
//                   <span className="font-semibold text-gray-900">₹{Number(invoice.gst_amount).toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-300">
//                   <span className="text-[#0067b8]">TOTAL:</span>
//                   <span className="text-[#0067b8]">₹{Number(invoice.total_amount).toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Notes */}
//           {invoice.notes && (
//             <div className="border-t border-gray-200 pt-6 mb-6">
//               <h3 className="text-sm font-bold text-[#0067b8] mb-3">NOTES:</h3>
//               <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{invoice.notes}</p>
//             </div>
//           )}

//           {/* Footer */}
//           <div className="border-t border-gray-200 pt-6 text-center">
//             <p className="text-xs text-gray-500">Generated by InvoiceHub • Thank you for your business!</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { ArrowLeft, Download, Edit, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  tax_rate?: number;
}

interface InvoiceData {
  id: string;
  invoice_number: string;
  invoice_date: string;
  due_date: string | null;
  
  business_name: string | null;
  business_gst: string | null;
  business_address: string | null;
  business_email: string | null;
  business_phone: string | null;
  
  client_name: string;
  client_email: string | null;
  client_address: string | null;
  client_gst: string | null;
  
  items: InvoiceItem[] | null;
  service_description: string | null;
  
  subtotal: number;
  gst_rate: number;
  gst_amount: number;
  total_amount: number;
  
  notes: string | null;
  status: string;
  payment_status: string;
}

export default function InvoicePreviewPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchInvoice();
    }
  }, [id]);

  const fetchInvoice = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }

      const { data, error } = await supabase
        .from('invoices')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (error) throw error;

      if (!data) {
        alert('Invoice not found');
        navigate('/dashboard');
        return;
      }

      setInvoice(data);
    } catch (err) {
      console.error('Error fetching invoice:', err);
      alert('Failed to load invoice');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!invoice) {
      alert('Invoice data not loaded');
      return;
    }

    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      
      // Colors - Updated to match new design
      const primaryColor = [26, 35, 50]; // #1a2332
      const darkGray = [64, 64, 64];
      const lightGray = [128, 128, 128];
      const accentColor = [249, 250, 251];

      // Header with background
      doc.setFillColor(...accentColor);
      doc.rect(0, 0, pageWidth, 35, 'F');
      
      // Company Logo Area
      doc.setFillColor(...primaryColor);
      doc.rect(15, 8, 8, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('IH', 17, 13.5);

      // INVOICE Title
      doc.setTextColor(...primaryColor);
      doc.setFontSize(28);
      doc.setFont('helvetica', 'bold');
      doc.text('INVOICE', pageWidth - 15, 20, { align: 'right' });

      // Invoice Details Box
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...primaryColor);
      doc.setLineWidth(0.5);
      doc.rect(pageWidth - 70, 25, 55, 25, 'FD');
      
      doc.setTextColor(...darkGray);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text(`Invoice #: ${invoice.invoice_number}`, pageWidth - 65, 32);
      doc.text(`Date: ${new Date(invoice.invoice_date).toLocaleDateString('en-GB')}`, pageWidth - 65, 37);
      if (invoice.due_date) {
        doc.text(`Due: ${new Date(invoice.due_date).toLocaleDateString('en-GB')}`, pageWidth - 65, 42);
      }

      // Status Badge
      const statusX = pageWidth - 65;
      const statusY = 45;
      if (invoice.payment_status === 'paid') {
        doc.setFillColor(34, 197, 94);
      } else {
        doc.setFillColor(234, 179, 8);
      }
      doc.roundedRect(statusX, statusY, 25, 4, 1, 1, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(invoice.payment_status.toUpperCase(), statusX + 12.5, statusY + 2.8, { align: 'center' });

      // From & To Section
      let currentY = 60;
      
      // From Section
      doc.setTextColor(...primaryColor);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('FROM:', 15, currentY);
      
      doc.setTextColor(...darkGray);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text(invoice.business_name || 'Your Business', 15, currentY + 6);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      let fromY = currentY + 12;
      
      if (invoice.business_gst) {
        doc.text(`GST: ${invoice.business_gst}`, 15, fromY);
        fromY += 5;
      }
      if (invoice.business_address) {
        const addressLines = doc.splitTextToSize(invoice.business_address, 80);
        doc.text(addressLines, 15, fromY);
        fromY += addressLines.length * 5;
      }
      if (invoice.business_email) {
        doc.setTextColor(...primaryColor);
        doc.text(invoice.business_email, 15, fromY);
        fromY += 5;
      }
      if (invoice.business_phone) {
        doc.setTextColor(...darkGray);
        doc.text(invoice.business_phone, 15, fromY);
      }

      // To Section
      doc.setTextColor(...primaryColor);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('BILL TO:', pageWidth - 80, currentY);
      
      doc.setTextColor(...darkGray);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text(invoice.client_name, pageWidth - 80, currentY + 6);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      let toY = currentY + 12;
      
      if (invoice.client_gst) {
        doc.text(`GST: ${invoice.client_gst}`, pageWidth - 80, toY);
        toY += 5;
      }
      if (invoice.client_address) {
        const addressLines = doc.splitTextToSize(invoice.client_address, 70);
        doc.text(addressLines, pageWidth - 80, toY);
        toY += addressLines.length * 5;
      }
      if (invoice.client_email) {
        doc.setTextColor(...primaryColor);
        doc.text(invoice.client_email, pageWidth - 80, toY);
      }

      // Items Table with per-item GST
      const items = invoice.items && Array.isArray(invoice.items) && invoice.items.length > 0
        ? invoice.items
        : [{ 
            description: invoice.service_description || 'Service', 
            quantity: 1, 
            rate: Number(invoice.subtotal), 
            amount: Number(invoice.subtotal),
            tax_rate: invoice.gst_rate || 18
          }];

      // Table with GST columns
      const tableData = items.map(item => {
        const gstRate = item.tax_rate || 0;
        const gstAmount = (item.amount * gstRate) / 100;
        const totalWithGst = item.amount + gstAmount;
        
        return [
          item.description,
          item.quantity.toString(),
          `INR ${Number(item.rate).toFixed(2)}`,
          `${gstRate}%`,
          `INR ${Number(item.amount).toFixed(2)}`,
          `INR ${gstAmount.toFixed(2)}`,
          `INR ${totalWithGst.toFixed(2)}`
        ];
      });

      // Professional Table with GST columns
      autoTable(doc, {
        startY: Math.max(fromY, toY) + 15,
        head: [['DESCRIPTION', 'QTY', 'RATE', 'GST%', 'AMOUNT', 'GST AMT', 'TOTAL']],
        body: tableData,
        theme: 'grid',
        headStyles: {
          fillColor: primaryColor,
          textColor: [255, 255, 255],
          fontSize: 8,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: {
          fontSize: 8,
          textColor: darkGray
        },
        columnStyles: {
          0: { halign: 'left', cellWidth: 'auto' },
          1: { halign: 'center', cellWidth: 15 },
          2: { halign: 'right', cellWidth: 25 },
          3: { halign: 'center', cellWidth: 15 },
          4: { halign: 'right', cellWidth: 25 },
          5: { halign: 'right', cellWidth: 25 },
          6: { halign: 'right', cellWidth: 28 }
        },
        alternateRowStyles: {
          fillColor: [249, 250, 251]
        },
        tableLineColor: [229, 231, 235],
        tableLineWidth: 0.1,
        margin: { left: 15, right: 15 }
      });

      // Totals Section
      const finalY = (doc as any).lastAutoTable.finalY + 10;
      const totalsX = pageWidth - 80;
      
      // Totals Background
      doc.setFillColor(...accentColor);
      doc.rect(totalsX - 5, finalY - 2, 70, 30, 'F');
      
      doc.setTextColor(...darkGray);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      
      // Subtotal
      doc.text('Subtotal:', totalsX, finalY + 3);
      doc.text(`INR ${Number(invoice.subtotal).toFixed(2)}`, pageWidth - 15, finalY + 3, { align: 'right' });
      
      // Total GST
      doc.text('Total GST:', totalsX, finalY + 8);
      doc.text(`INR ${Number(invoice.gst_amount).toFixed(2)}`, pageWidth - 15, finalY + 8, { align: 'right' });
      
      // Total Line
      doc.setLineWidth(0.5);
      doc.setDrawColor(...primaryColor);
      doc.line(totalsX, finalY + 11, pageWidth - 15, finalY + 11);
      
      // Total Amount
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryColor);
      doc.text('TOTAL:', totalsX, finalY + 18);
      doc.text(`INR ${Number(invoice.total_amount).toFixed(2)}`, pageWidth - 15, finalY + 18, { align: 'right' });

      // Notes Section
      if (invoice.notes) {
        const notesY = finalY + 35;
        doc.setTextColor(...primaryColor);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text('NOTES:', 15, notesY);
        
        doc.setTextColor(...darkGray);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        const notesLines = doc.splitTextToSize(invoice.notes, pageWidth - 30);
        doc.text(notesLines, 15, notesY + 6);
      }

      // Footer
      const footerY = pageHeight - 20;
      doc.setDrawColor(...lightGray);
      doc.setLineWidth(0.5);
      doc.line(15, footerY - 5, pageWidth - 15, footerY - 5);
      
      doc.setTextColor(...lightGray);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('Generated by InvoiceHub', pageWidth / 2, footerY, { align: 'center' });
      doc.text('Thank you for your business!', pageWidth / 2, footerY + 4, { align: 'center' });

      // Save PDF
      doc.save(`Invoice-${invoice.invoice_number}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Invoice not found</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-[#1a2332] text-white rounded-lg hover:bg-[#2a3342]"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Calculate items for display with GST
  const items = invoice.items && Array.isArray(invoice.items) && invoice.items.length > 0
    ? invoice.items
    : [{ 
        description: invoice.service_description || 'Service', 
        quantity: 1, 
        rate: Number(invoice.subtotal), 
        amount: Number(invoice.subtotal),
        tax_rate: invoice.gst_rate || 18
      }];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Action Bar */}
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition"
          >
            <ArrowLeft size={14} />
            Back
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/edit-invoice/${invoice.id}`)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#1a2332] bg-white border border-[#1a2332] rounded hover:bg-gray-50 transition"
            >
              <Edit size={14} />
              Edit
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-[#1a2332] rounded hover:bg-[#2a3342] transition"
            >
              <Download size={14} />
              Download PDF
            </button>
          </div>
        </div>

        {/* Invoice Preview Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          {/* Invoice Header */}
          <div className="border-b border-gray-200 pb-4 mb-6">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FileText size={24} className="text-[#1a2332]" />
                  <h1 className="text-3xl font-bold text-[#1a2332]">INVOICE</h1>
                </div>
                <div className="space-y-0.5 text-sm">
                  <p className="text-gray-600">
                    <span className="font-semibold">Invoice #:</span> {invoice.invoice_number}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Date:</span> {new Date(invoice.invoice_date).toLocaleDateString('en-IN')}
                  </p>
                  {invoice.due_date && (
                    <p className="text-gray-600">
                      <span className="font-semibold">Due Date:</span> {new Date(invoice.due_date).toLocaleDateString('en-IN')}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  invoice.payment_status === 'paid' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {invoice.payment_status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* From & To */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* From */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <h3 className="text-xs font-bold text-[#1a2332] mb-2">FROM:</h3>
              <div className="text-sm space-y-0.5">
                <p className="font-bold text-[#1a2332]">{invoice.business_name || 'Your Business'}</p>
                {invoice.business_gst && <p className="text-gray-600 text-xs">GST: {invoice.business_gst}</p>}
                {invoice.business_address && <p className="text-gray-600 text-xs">{invoice.business_address}</p>}
                {invoice.business_email && <p className="text-[#1a2332] text-xs">📧 {invoice.business_email}</p>}
                {invoice.business_phone && <p className="text-gray-600 text-xs">📞 {invoice.business_phone}</p>}
              </div>
            </div>

            {/* To */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <h3 className="text-xs font-bold text-[#1a2332] mb-2">BILL TO:</h3>
              <div className="text-sm space-y-0.5">
                <p className="font-bold text-[#1a2332]">{invoice.client_name}</p>
                {invoice.client_gst && <p className="text-gray-600 text-xs">GST: {invoice.client_gst}</p>}
                {invoice.client_address && <p className="text-gray-600 text-xs">{invoice.client_address}</p>}
                {invoice.client_email && <p className="text-[#1a2332] text-xs">📧 {invoice.client_email}</p>}
              </div>
            </div>
          </div>

          {/* Items Table with GST */}
          <div className="mb-6 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg">
              <thead className="bg-[#1a2332] text-white">
                <tr>
                  <th className="py-2 px-3 text-left text-xs font-bold">DESCRIPTION</th>
                  <th className="py-2 px-3 text-center text-xs font-bold">QTY</th>
                  <th className="py-2 px-3 text-right text-xs font-bold">RATE</th>
                  <th className="py-2 px-3 text-center text-xs font-bold">GST%</th>
                  <th className="py-2 px-3 text-right text-xs font-bold">AMOUNT</th>
                  <th className="py-2 px-3 text-right text-xs font-bold">GST AMT</th>
                  <th className="py-2 px-3 text-right text-xs font-bold">TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => {
                  const gstRate = item.tax_rate || 0;
                  const gstAmount = (item.amount * gstRate) / 100;
                  const totalWithGst = item.amount + gstAmount;
                  
                  return (
                    <tr key={index} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                      <td className="py-2 px-3 text-gray-900 text-xs">{item.description}</td>
                      <td className="py-2 px-3 text-center text-gray-900 text-xs">{item.quantity}</td>
                      <td className="py-2 px-3 text-right text-gray-900 text-xs">₹{Number(item.rate).toFixed(2)}</td>
                      <td className="py-2 px-3 text-center text-gray-900 text-xs font-semibold">{gstRate}%</td>
                      <td className="py-2 px-3 text-right text-gray-900 text-xs">₹{Number(item.amount).toFixed(2)}</td>
                      <td className="py-2 px-3 text-right text-blue-700 text-xs font-semibold">₹{gstAmount.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right text-green-700 text-xs font-bold">₹{totalWithGst.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-6">
            <div className="w-full md:w-1/2 lg:w-1/3">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold text-gray-900">₹{Number(invoice.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total GST:</span>
                  <span className="font-semibold text-gray-900">₹{Number(invoice.gst_amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-300">
                  <span className="text-[#1a2332]">TOTAL:</span>
                  <span className="text-[#1a2332]">₹{Number(invoice.total_amount).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="border-t border-gray-200 pt-4 mb-4">
              <h3 className="text-xs font-bold text-[#1a2332] mb-2">NOTES:</h3>
              <p className="text-sm text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-gray-200 pt-4 text-center">
            <p className="text-xs text-gray-500">Generated by InvoiceHub • Thank you for your business!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
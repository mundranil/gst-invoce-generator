// // // import React from 'react';
// // // import { BrowserRouter, Routes, Route } from 'react-router-dom';
// // // import Layout from './components/Layout';
// // // import Dashboard from './pages/DashboardPage';
// // // import InvoiceGeneratorPage from './pages/InvoiceGeneratorPage';
// // // import EditInvoicePage from './pages/EditInvoicePage';
// // // import InvoicePreviewPage from './pages/InvoicePreviewPage';
// // // import LoginPage from './pages/LoginPage';
// // // import LandingPage from './pages/LandingPage';

// // // // Protected Route wrapper
// // // function ProtectedRoute({ children }: { children: React.ReactNode }) {
// // //   return (
// // //     <Layout>
// // //       {children}
// // //     </Layout>
// // //   );
// // // }

// // // function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <Routes>
// // //         {/* Public Routes */}
// // //         <Route path="/" element={<LandingPage />} />
// // //         <Route path="/login" element={<LoginPage />} />
        
// // //         {/* Protected Routes with Layout */}
// // //         <Route path="/dashboard" element={
// // //           <ProtectedRoute>
// // //             <Dashboard />
// // //           </ProtectedRoute>
// // //         } />
        
// // //         <Route path="/invoice-generator" element={
// // //           <ProtectedRoute>
// // //             <InvoiceGeneratorPage />
// // //           </ProtectedRoute>
// // //         } />
        
// // //         <Route path="/create-invoice" element={
// // //           <ProtectedRoute>
// // //             <InvoiceGeneratorPage />
// // //           </ProtectedRoute>
// // //         } />
        
// // //         <Route path="/edit-invoice/:id" element={
// // //           <ProtectedRoute>
// // //             <EditInvoicePage />
// // //           </ProtectedRoute>
// // //         } />
        
// // //         <Route path="/invoice-preview/:id" element={
// // //           <ProtectedRoute>
// // //             <InvoicePreviewPage />
// // //           </ProtectedRoute>
// // //         } />
// // //       </Routes>
// // //     </BrowserRouter>
// // //   );
// // // }

// // // export default App;


// // import React from 'react';
// // import { BrowserRouter, Routes, Route } from 'react-router-dom';
// // import Layout from './components/Layout';
// // import Dashboard from './pages/DashboardPage';
// // import ClientsPage from './pages/Clientspage';
// // import InvoiceGeneratorPage from './pages/InvoiceGeneratorPage';
// // import EditInvoicePage from './pages/EditInvoicePage';
// // import InvoicePreviewPage from './pages/InvoicePreviewPage';
// // import LoginPage from './pages/LoginPage';
// // import LandingPage from './pages/LandingPage';

// // // Protected Route wrapper
// // function ProtectedRoute({ children }: { children: React.ReactNode }) {
// //   return (
// //     <Layout>
// //       {children}
// //     </Layout>
// //   );
// // }

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         {/* Public Routes */}
// //         <Route path="/" element={<LandingPage />} />
// //         <Route path="/login" element={<LoginPage />} />
        
// //         {/* Protected Routes with Layout */}
// //         <Route path="/dashboard" element={
// //           <ProtectedRoute>
// //             <Dashboard />
// //           </ProtectedRoute>
// //         } />
        
// //         <Route path="/clients" element={
// //           <ProtectedRoute>
// //             <ClientsPage />
// //           </ProtectedRoute>
// //         } />
        
// //         <Route path="/invoice-generator" element={
// //           <ProtectedRoute>
// //             <InvoiceGeneratorPage />
// //           </ProtectedRoute>
// //         } />
        
// //         <Route path="/create-invoice" element={
// //           <ProtectedRoute>
// //             <InvoiceGeneratorPage />
// //           </ProtectedRoute>
// //         } />
        
// //         <Route path="/edit-invoice/:id" element={
// //           <ProtectedRoute>
// //             <EditInvoicePage />
// //           </ProtectedRoute>
// //         } />
        
// //         <Route path="/invoice-preview/:id" element={
// //           <ProtectedRoute>
// //             <InvoicePreviewPage />
// //           </ProtectedRoute>
// //         } />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;


// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Layout from './components/Layout';
// import Dashboard from './pages/DashboardPage';
// import OrganizationsPage from './pages/OrganizationsPage';
// import ClientsPage from './pages/Clientspage';
// import InvoiceGeneratorPage from './pages/InvoiceGeneratorPage';
// import EditInvoicePage from './pages/EditInvoicePage';
// import InvoicePreviewPage from './pages/InvoicePreviewPage';
// import LoginPage from './pages/LoginPage';
// import LandingPage from './pages/LandingPage';

// // Protected Route wrapper
// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   return (
//     <Layout>
//       {children}
//     </Layout>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
        
//         {/* Protected Routes with Layout */}
//         <Route path="/dashboard" element={
//           <ProtectedRoute>
//             <Dashboard />
//           </ProtectedRoute>
//         } />
        
//         <Route path="/organizations" element={
//           <ProtectedRoute>
//             <OrganizationsPage />
//           </ProtectedRoute>
//         } />
        
//         <Route path="/clients" element={
//           <ProtectedRoute>
//             <ClientsPage />
//           </ProtectedRoute>
//         } />
        
//         <Route path="/invoice-generator" element={
//           <ProtectedRoute>
//             <InvoiceGeneratorPage />
//           </ProtectedRoute>
//         } />
        
//         <Route path="/create-invoice" element={
//           <ProtectedRoute>
//             <InvoiceGeneratorPage />
//           </ProtectedRoute>
//         } />
        
//         <Route path="/edit-invoice/:id" element={
//           <ProtectedRoute>
//             <EditInvoicePage />
//           </ProtectedRoute>
//         } />
        
//         <Route path="/invoice-preview/:id" element={
//           <ProtectedRoute>
//             <InvoicePreviewPage />
//           </ProtectedRoute>
//         } />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/DashboardPage';
import OrganizationsPage from './pages/OrganizationsPage';
import ClientsPage from './pages/Clientspage';
import ItemsPage from './pages/ItemsPage';
import InvoiceGeneratorPage from './pages/InvoiceGeneratorPage';
import EditInvoicePage from './pages/EditInvoicePage';
import InvoicePreviewPage from './pages/InvoicePreviewPage';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      {children}
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected Routes with Layout */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/organizations" element={
          <ProtectedRoute>
            <OrganizationsPage />
          </ProtectedRoute>
        } />
        
        <Route path="/clients" element={
          <ProtectedRoute>
            <ClientsPage />
          </ProtectedRoute>
        } />
        
        <Route path="/items" element={
          <ProtectedRoute>
            <ItemsPage />
          </ProtectedRoute>
        } />
        
        <Route path="/invoice-generator" element={
          <ProtectedRoute>
            <InvoiceGeneratorPage />
          </ProtectedRoute>
        } />
        
        <Route path="/create-invoice" element={
          <ProtectedRoute>
            <InvoiceGeneratorPage />
          </ProtectedRoute>
        } />
        
        <Route path="/edit-invoice/:id" element={
          <ProtectedRoute>
            <EditInvoicePage />
          </ProtectedRoute>
        } />
        
        <Route path="/invoice-preview/:id" element={
          <ProtectedRoute>
            <InvoicePreviewPage />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
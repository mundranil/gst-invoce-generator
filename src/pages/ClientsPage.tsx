import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import type { User } from "@supabase/supabase-js";
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Mail,
  Building2,
  X,
  Save,
  AlertCircle,
  FileText,
  DollarSign,
  RefreshCw,
} from "lucide-react";

interface Client {
  id: string;
  client_name: string;
  client_email: string;
  client_address: string;
  client_gst: string;
  created_at: string;
  updated_at: string;
  invoice_count?: number;
  total_revenue?: number;
}

interface FormErrors {
  client_name?: string;
  client_email?: string;
  client_gst?: string;
}

interface InvoiceData {
  client_name: string;
  total_amount: number;
}

interface ClientStats {
  [clientName: string]: {
    count: number;
    revenue: number;
  };
}

export default function ClientsPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState<Client[]>([]);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    client_name: "",
    client_email: "",
    client_address: "",
    client_gst: "",
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredClients(clients);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = clients.filter(
        (client) =>
          client.client_name.toLowerCase().includes(query) ||
          client.client_email?.toLowerCase().includes(query) ||
          client.client_gst?.toLowerCase().includes(query)
      );
      setFilteredClients(filtered);
    }
  }, [searchQuery, clients]);

  const checkUser = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        navigate("/login");
        return;
      }
      setUser(session.user);
      await fetchClients(session.user.id);
      setLoading(false);
    } catch (err) {
      console.error("Error:", err);
      navigate("/login");
    }
  };

  const fetchClients = async (userId: string) => {
    try {
      // Fetch clients
      const { data: clientsData, error: clientsError } = await supabase
        .from("clients")
        .select("*")
        .eq("user_id", userId)
        .order("client_name", { ascending: true });

      if (clientsError) throw clientsError;

      // Fetch invoice counts and revenue for each client
      const { data: invoicesData, error: invoicesError } = await supabase
        .from("invoices")
        .select("client_name, total_amount")
        .eq("user_id", userId);

      if (invoicesError) throw invoicesError;

      // Calculate stats per client with proper typing
      const clientStats = (invoicesData || []).reduce<ClientStats>(
        (acc, invoice) => {
          const typedInvoice = invoice as InvoiceData;
          if (!acc[typedInvoice.client_name]) {
            acc[typedInvoice.client_name] = { count: 0, revenue: 0 };
          }
          acc[typedInvoice.client_name].count++;
          acc[typedInvoice.client_name].revenue += Number(typedInvoice.total_amount);
          return acc;
        },
        {}
      );

      // Merge clients with their stats
      const enrichedClients = (clientsData || []).map((client) => ({
        ...client,
        invoice_count: clientStats[client.client_name]?.count || 0,
        total_revenue: clientStats[client.client_name]?.revenue || 0,
      }));

      setClients(enrichedClients);
      setFilteredClients(enrichedClients);
    } catch (err) {
      console.error("Error fetching clients:", err);
      alert("Failed to load clients");
    }
  };

  const validateForm = () => {
    const errors: FormErrors = {};

    if (!formData.client_name.trim()) {
      errors.client_name = "Client name is required";
    }

    if (formData.client_email && !/\S+@\S+\.\S+/.test(formData.client_email)) {
      errors.client_email = "Invalid email format";
    }

    if (
      formData.client_gst &&
      formData.client_gst.length > 0 &&
      formData.client_gst.length !== 15
    ) {
      errors.client_gst = "GST number should be 15 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddClient = async () => {
    if (!validateForm() || !user) return;

    setSubmitLoading(true);
    try {
      const { error } = await supabase.from("clients").insert([
        {
          user_id: user.id,
          ...formData,
        },
      ]);

      if (error) throw error;

      alert("Client added successfully!");
      setShowAddModal(false);
      resetForm();
      await fetchClients(user.id);
    } catch (err) {
      console.error("Error adding client:", err);
      const error = err as { code?: string };
      if (error.code === "23505") {
        alert("A client with this name already exists");
      } else {
        alert("Failed to add client. Please try again.");
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEditClient = async () => {
    if (!validateForm() || !selectedClient || !user) return;

    setSubmitLoading(true);
    try {
      const { error } = await supabase
        .from("clients")
        .update(formData)
        .eq("id", selectedClient.id);

      if (error) throw error;

      alert("Client updated successfully!");
      setShowEditModal(false);
      resetForm();
      await fetchClients(user.id);
    } catch (err) {
      console.error("Error updating client:", err);
      alert("Failed to update client. Please try again.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteClient = async (client: Client) => {
    if (
      !confirm(
        `Delete client "${client.client_name}"? This action cannot be undone.`
      )
    )
      return;

    if (!user) return;

    try {
      const { error } = await supabase
        .from("clients")
        .delete()
        .eq("id", client.id);

      if (error) throw error;

      alert("Client deleted successfully!");
      await fetchClients(user.id);
    } catch (err) {
      console.error("Error deleting client:", err);
      alert("Failed to delete client. Please try again.");
    }
  };

  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  const openEditModal = (client: Client) => {
    setSelectedClient(client);
    setFormData({
      client_name: client.client_name,
      client_email: client.client_email || "",
      client_address: client.client_address || "",
      client_gst: client.client_gst || "",
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({
      client_name: "",
      client_email: "",
      client_address: "",
      client_gst: "",
    });
    setFormErrors({});
    setSelectedClient(null);
  };

  const closeModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    resetForm();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1a2332] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm font-medium">
            Loading clients...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-6">
        {/* Clients Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#1a2332]">Clients</h2>
                <p className="text-xs text-gray-600 mt-0.5">
                  Manage and track all your clients
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => user && fetchClients(user.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition text-xs font-medium"
                >
                  <RefreshCw size={14} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  onClick={openAddModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a2332] hover:bg-[#2a3342] text-white rounded transition text-xs font-medium"
                >
                  <Plus size={14} />
                  <span className="hidden sm:inline">Add Client</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-3 relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Search clients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent"
              />
            </div>
          </div>

          {/* Table */}
          <div className="w-full">
            {filteredClients.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={28} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-[#1a2332] mb-2">
                  No clients yet
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  Get started by adding your first client.
                </p>
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a2332] text-white text-sm font-semibold rounded hover:bg-[#2a3342] transition"
                >
                  <Plus size={18} />
                  Add Client
                </button>
              </div>
            ) : (
              <div className="min-w-full">
                {/* Desktop Table */}
                <div className="hidden lg:block">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Users size={14} className="text-gray-400" />
                            Client
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Mail size={14} className="text-gray-400" />
                            Contact
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <Building2 size={14} className="text-gray-400" />
                            GST Number
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <FileText size={14} className="text-gray-400" />
                            Invoices
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-left">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            <DollarSign size={14} className="text-gray-400" />
                            Revenue
                          </div>
                        </th>
                        <th className="px-4 py-2.5 text-right">
                          <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Actions
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredClients.map((client) => (
                        <tr
                          key={client.id}
                          className="hover:bg-gray-50 transition"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 bg-gradient-to-br from-[#1a2332] to-[#2a3342] rounded flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-xs font-bold">
                                  {client.client_name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#1a2332] truncate">
                                  {client.client_name}
                                </p>
                                {client.client_address && (
                                  <p className="text-xs text-gray-500 truncate">
                                    {client.client_address.substring(0, 30)}...
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs text-gray-600">
                              {client.client_email || "-"}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {client.client_gst ? (
                              <span className="text-xs font-mono text-gray-700">
                                {client.client_gst}
                              </span>
                            ) : (
                              <span className="text-xs text-gray-400">
                                Not provided
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                              {client.invoice_count || 0}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-xs font-bold text-[#1a2332] whitespace-nowrap">
                                ₹
                                {(client.total_revenue || 0).toLocaleString(
                                  "en-IN"
                                )}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() =>
                                  navigate("/invoice-generator", {
                                    state: { client },
                                  })
                                }
                                className="flex items-center gap-1 px-2 py-1 bg-green-50 hover:bg-green-100 text-green-600 hover:text-green-700 rounded text-xs font-medium transition"
                                title="Create Invoice"
                              >
                                <FileText size={12} />
                                <span>Invoice</span>
                              </button>
                              <button
                                onClick={() => openEditModal(client)}
                                className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 rounded text-xs font-medium transition"
                                title="Edit"
                              >
                                <Edit size={12} />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteClient(client)}
                                className="flex items-center gap-1 px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded text-xs font-medium transition"
                                title="Delete"
                              >
                                <Trash2 size={12} />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Cards */}
                <div className="lg:hidden divide-y divide-gray-200">
                  {filteredClients.map((client) => (
                    <div
                      key={client.id}
                      className="p-4 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#1a2332] to-[#2a3342] rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-bold">
                              {client.client_name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#1a2332]">
                              {client.client_name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {client.client_email || "No email"}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                          {client.invoice_count || 0} invoices
                        </span>
                      </div>

                      <div className="space-y-1 mb-3">
                        {client.client_gst && (
                          <p className="text-xs font-mono text-gray-700">
                            GST: {client.client_gst}
                          </p>
                        )}
                        <p className="text-xs font-bold text-[#1a2332]">
                          Revenue: ₹
                          {(client.total_revenue || 0).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() =>
                            navigate("/invoice-generator", {
                              state: { client },
                            })
                          }
                          className="p-2 bg-green-50 hover:bg-green-100 rounded transition"
                        >
                          <FileText size={16} className="text-green-600" />
                        </button>
                        <button
                          onClick={() => openEditModal(client)}
                          className="p-2 bg-amber-50 hover:bg-amber-100 rounded transition"
                        >
                          <Edit size={16} className="text-amber-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteClient(client)}
                          className="p-2 bg-red-50 hover:bg-red-100 rounded transition"
                        >
                          <Trash2 size={16} className="text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Table Footer */}
          {filteredClients.length > 0 && (
            <div className="px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-600">
                Showing{" "}
                <span className="font-semibold">{filteredClients.length}</span>{" "}
                of <span className="font-semibold">{clients.length}</span>{" "}
                clients
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-[#1a2332] text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                {showAddModal ? <Plus size={20} /> : <Edit size={20} />}
                {showAddModal ? "Add New Client" : "Edit Client"}
              </h2>
              <button
                onClick={closeModals}
                className="p-1.5 hover:bg-white/20 rounded transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Client Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Client Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.client_name}
                  onChange={(e) =>
                    setFormData({ ...formData, client_name: e.target.value })
                  }
                  placeholder="Enter client/company name"
                  className={`w-full px-4 py-2.5 text-sm bg-white border ${
                    formErrors.client_name
                      ? "border-red-300"
                      : "border-gray-300"
                  } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
                />
                {formErrors.client_name && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {formErrors.client_name}
                  </p>
                )}
              </div>

              {/* Client Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.client_email}
                  onChange={(e) =>
                    setFormData({ ...formData, client_email: e.target.value })
                  }
                  placeholder="client@example.com"
                  className={`w-full px-4 py-2.5 text-sm bg-white border ${
                    formErrors.client_email
                      ? "border-red-300"
                      : "border-gray-300"
                  } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
                />
                {formErrors.client_email && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {formErrors.client_email}
                  </p>
                )}
              </div>

              {/* GST Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  GST Number
                </label>
                <input
                  type="text"
                  value={formData.client_gst}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      client_gst: e.target.value.toUpperCase(),
                    })
                  }
                  placeholder="22AAAAA0000A1Z5"
                  maxLength={15}
                  className={`w-full px-4 py-2.5 text-sm font-mono bg-white border ${
                    formErrors.client_gst ? "border-red-300" : "border-gray-300"
                  } rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition`}
                />
                {formErrors.client_gst && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {formErrors.client_gst}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  value={formData.client_address}
                  onChange={(e) =>
                    setFormData({ ...formData, client_address: e.target.value })
                  }
                  placeholder="Enter complete address"
                  rows={3}
                  className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a2332] focus:border-transparent transition resize-none"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-lg flex items-center justify-end gap-3 border-t border-gray-200">
              <button
                onClick={closeModals}
                className="px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={showAddModal ? handleAddClient : handleEditClient}
                disabled={submitLoading}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1a2332] hover:bg-[#2a3342] rounded transition flex items-center gap-2 disabled:opacity-50"
              >
                {submitLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    {showAddModal ? "Add Client" : "Update Client"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
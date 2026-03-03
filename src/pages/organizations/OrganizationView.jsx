// // src/pages/organizations/OrganizationView.jsx
// import { useState, useMemo, useEffect } from "react";
// import { ArrowLeft, Download, Settings, Trash2, Edit, X } from "lucide-react";
// import { useNavigate, useParams } from "react-router-dom";
// import AdminLayout from "../../components/layout/AdminLayout";
// import Loader from "../../components/Loader";
// import AddCardsDrawer from "./AddCardsDrawer";
// import api from "../../services/api";
// import { successAlert, errorAlert } from "../../utils/alert";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";

// export default function OrganizationView() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");

//   const [stats, setStats] = useState({
//     total_cards: 0,
//     active_cards: 0,
//     inactive_cards: 0,
//   });

//   const [page, setPage] = useState(1);
//   const [perPage, setPerPage] = useState(5);

//   const [organization, setOrganization] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [showAddCards, setShowAddCards] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [editForm, setEditForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//   });
//   const [editLoading, setEditLoading] = useState(false);
//   // Fetch single organization by ID
//   const fetchOrgss = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get(`/orginazation-dashboard/organization/${id}`, {
//         params: {
//           page,
//           per_page: perPage,
//           search,
//         },
//       });

//       const responseData = res.data;
//       const orgData = responseData.data;

//       setOrganization(orgData);

//       if (responseData.card_summary) {
//         setStats(responseData.card_summary);
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchOrg = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get(`/orginazation-dashboard/organization/${id}`, {
//         params: {
//           page,
//           per_page: perPage,
//           search,
//         },
//       });

//       const responseData = res.data;
//       const orgData = responseData.data;

//       setOrganization({
//         ...orgData,
//         brand: responseData.brand?.[0] || null, // 👈 ADD THIS
//       });

//       if (responseData.card_summary) {
//         setStats(responseData.card_summary);
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatus = (expiryDate) => {
//     const today = new Date();
//     const expiry = new Date(expiryDate);

//     return expiry >= today ? "Active" : "Expired";
//   };

//   useEffect(() => {
//     if (id) {
//       fetchOrg();
//     }
//   }, [id, page, perPage]);

//   // Edit form change handler
//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setEditForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleExportExcel = () => {
//     if (!filteredTransactions.length) {
//       alert("No data to export");
//       return;
//     }

//     const data = filteredTransactions.map((tx) => ({
//       Date: new Date(tx.created_at).toLocaleDateString("en-IN"),
//       Cards: tx.total_cards,
//       Expiry: tx.expiry_date,
//       Status: getStatus(tx.expiry_date),
//       "Payment Status": tx.payment_status,
//       Amount: tx.total_amount,
//     }));

//     const worksheet = XLSX.utils.json_to_sheet(data);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });

//     const blob = new Blob([excelBuffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
//     });

//     saveAs(blob, `Organization_${organization.name}_Transactions.xlsx`);
//   };

//   // Update organization (PUT)
//   const handleUpdateOrg = async () => {
//     if (!editForm.name?.trim() || !editForm.email?.trim()) {
//       errorAlert("Required", "Name and Email are required");
//       return;
//     }

//     setEditLoading(true);

//     try {
//       await api.put(`/orginazation-dashboard/organization/${id}`, {
//         name: editForm.name.trim(),
//         email: editForm.email.trim(),
//         phone: editForm.phone?.trim() || null,
//         password: editForm.password || null,
//       });

//       successAlert("Success", "Organization updated");

//       // Refresh data
//       const res = await api.get(`/orginazation-dashboard/organization/${id}`);
//       const updated = res.data?.data || res.data?.organization || res.data;
//       if (updated && updated.id) {
//         setOrganization(updated);
//         setEditForm({
//           name: updated.name || updated.organization_name || "",
//           email: updated.email || "",
//           phone: updated.phone || "",
//         });
//       }

//       setShowEditModal(false);
//     } catch (err) {
//       console.error("Update failed:", err);
//       const msg = err.response?.data?.message || "Failed to update";
//       errorAlert("Error", msg);
//     } finally {
//       setEditLoading(false);
//     }
//   };

//   // Delete (soft delete)
//   const handleDelete = async () => {
//     if (!window.confirm("Delete this organization? (soft delete)")) return;

//     try {
//       await api.delete(`/orginazation-dashboard/organization/${id}`);
//       successAlert("Success", "Organization deleted");
//       navigate("/organizations");
//     } catch (err) {
//       const msg = err.response?.data?.message || "Delete failed";
//       errorAlert("Error", msg);
//     }
//   };

//   const transactions = organization?.card_purchases?.data || [];

//   const filteredTransactions = transactions.filter((tx) => {
//     const status = getStatus(tx.expiry_date);

//     const matchSearch =
//       tx.payment_status?.toLowerCase().includes(search.toLowerCase()) ||
//       tx.total_cards?.toString().includes(search);

//     const matchStatus = statusFilter === "all" || status === statusFilter;

//     return matchSearch && matchStatus;
//   });

//   const pagination = organization?.card_purchases || null;

//   /* ---------------- SEARCH & FILTER ---------------- */

//   if (loading) {
//     return (
//       <AdminLayout>
//         <div className="flex justify-center items-center h-64">
//           <Loader show text="Loading organization..." />
//         </div>
//       </AdminLayout>
//     );
//   }

//   if (errorMsg || !organization || typeof organization !== "object") {
//     return (
//       <AdminLayout>
//         <div className="text-center py-20 text-red-600">
//           {errorMsg || "Organization not found"}
//           <button
//             onClick={() => navigate("/organizations")}
//             className="ml-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
//           >
//             Go Back
//           </button>
//         </div>
//       </AdminLayout>
//     );
//   }

//   return (
//     <AdminLayout>
//       {/* BACK */}

//       {/* <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 text-gray-600 mb-4 hover:text-indigo-600"
//       >
//         <ArrowLeft size={18} />
//         Back to Organizations
//       </button> */}

//       <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-gray-600 hover:text-indigo-600"
//         >
//           <ArrowLeft size={18} />
//           Back
//         </button>

//         <div className="flex gap-3 flex-wrap">
//           <button
//             onClick={() => setShowEditModal(true)}
//             className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow"
//           >
//             <Edit size={18} />
//             Edit
//           </button>
//         </div>
//       </div>
//       {/* HERO */}
//       <div className="relative mb-20">
//         <img
//           src={organization.brand?.cover_page || "/assets/coverPic.jpg"}
//           onError={(e) => (e.currentTarget.src = "/assets/coverPic.jpg")}
//           className="w-full h-56 object-cover rounded-2xl"
//           alt="Cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />

//         <div className="absolute left-6 -bottom-16 bg-white rounded-2xl shadow-xl p-4 flex gap-4">
//           <img
//             src={organization.brand?.logo || "/assets/logo.jpeg"}
//             onError={(e) => (e.currentTarget.src = "/assets/logo.jpeg")}
//             className="w-20 h-20 rounded-xl border object-cover"
//             alt="Logo"
//           />
//           <div>
//             <h2 className="text-2xl font-bold">
//               {organization.name || organization.organization_name}
//             </h2>
//             <p className="text-sm text-gray-500">{organization.email}</p>
//             <p className="text-sm text-gray-500">{organization.phone}</p>
//           </div>
//         </div>
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
//         <StatCard label="Total Cards" value={stats.total_cards || 0} />
//         <StatCard label="Active Cards" value={stats.active_cards || 0} green />
//         <StatCard
//           label="Inactive Cards"
//           value={stats.inactive_cards || 0}
//           red
//         />
//       </div>

//       {/* ACTION BAR */}
//       <div className="flex flex-wrap gap-3 justify-between items-center mb-4">
//         <div className="flex gap-3">
//           <button
//             onClick={() => {
//               setPage(1);
//               fetchOrg();
//             }}
//             className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm"
//           >
//             Search
//           </button>

//           <select
//             value={perPage}
//             onChange={(e) => {
//               setPerPage(Number(e.target.value));
//               setPage(1);
//             }}
//             className="border rounded-lg px-3 py-2 text-sm"
//           >
//             <option value={5}>5</option>
//             <option value={10}>10</option>
//             <option value={20}>20</option>
//           </select>

//           <input
//             type="text"
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm"
//           />
//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm"
//           >
//             <option value="all">All Status</option>
//             <option value="Active">Active</option>
//             <option value="Expired">Expired</option>
//           </select>
//         </div>

//         <div className="flex gap-3 flex-wrap">
//           <button
//             onClick={() => setShowAddCards(true)}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl shadow"
//           >
//             + Add Cards
//           </button>

//           <button
//             onClick={() =>
//               navigate(`/admin/organizations/${id}/access-settings`)
//             }
//             className="flex items-center gap-2 border px-5 py-2 rounded-xl text-sm"
//           >
//             <Settings size={16} /> Access Settings
//           </button>

//           <button
//             onClick={handleExportExcel}
//             className="flex items-center gap-2 border px-4 py-2 rounded-lg text-sm"
//           >
//             <Download size={16} /> Export Excel
//           </button>
//         </div>
//       </div>

//       {/* TRANSACTIONS TABLE */}
//       <div className="bg-white rounded-2xl shadow overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-50 text-gray-500">
//             <tr>
//               <th className="px-6 py-3 text-left">Date</th>
//               <th className="px-6 py-3 text-left">Cards</th>
//               <th className="px-6 py-3 text-left">Expiry</th>
//               <th className="px-6 py-3 text-left">Status</th>
//               <th className="px-6 py-3 text-left">Payment Status</th>
//               <th className="px-6 py-3 text-left">Amount</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredTransactions.length === 0 ? (
//               <tr>
//                 <td colSpan={6} className="p-12 text-center text-gray-500">
//                   No transactions found
//                 </td>
//               </tr>
//             ) : (
//               filteredTransactions.map((tx) => (
//                 <tr key={tx.id} className="border-t hover:bg-gray-50">
//                   <td className="px-6 py-4">
//                     {new Date(tx.created_at).toLocaleDateString("en-IN")}
//                   </td>

//                   <td className="px-6 py-4">{tx.total_cards}</td>

//                   <td className="px-6 py-4">{tx.expiry_date}</td>

//                   <td className="px-6 py-4">
//                     <span
//                       className={`px-2 py-1 rounded text-xs font-medium ${
//                         getStatus(tx.expiry_date) === "Active"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-600"
//                       }`}
//                     >
//                       {getStatus(tx.expiry_date)}
//                     </span>
//                   </td>

//                   <td className="px-6 py-4">
//                     <span
//                       className={`px-2 py-1 rounded text-xs font-medium ${
//                         tx.payment_status === "paid"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-yellow-100 text-yellow-700"
//                       }`}
//                     >
//                       {tx.payment_status}
//                     </span>
//                   </td>

//                   <td className="px-6 py-4">
//                     ₹{Number(tx.total_amount).toLocaleString("en-IN")}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {pagination && (
//         <div className="flex justify-between items-center mt-4 text-sm">
//           <p>
//             Showing {pagination.from} to {pagination.to} of {pagination.total}
//           </p>

//           <div className="flex gap-2">
//             <button
//               disabled={!pagination.prev_page_url}
//               onClick={() => setPage(page - 1)}
//               className="px-3 py-1 border rounded disabled:opacity-50"
//             >
//               Prev
//             </button>

//             <button
//               disabled={!pagination.next_page_url}
//               onClick={() => setPage(page + 1)}
//               className="px-3 py-1 border rounded disabled:opacity-50"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       )}

//       {/* ADD CARDS DRAWER */}
//       {showAddCards && (
//         <AddCardsDrawer
//           organizationId={id}
//           onClose={() => setShowAddCards(false)}
//           onSuccess={() => {
//             successAlert("Success", "Cards added (refresh to see changes)");
//             // Optional: refresh org data here
//           }}
//         />
//       )}

//       {/* EDIT MODAL */}
//       {showEditModal && (
//         <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
//             {/* Header */}
//             <div className="flex justify-between items-center px-6 py-5 border-b">
//               <h3 className="text-xl font-semibold text-gray-800">
//                 Edit Organization
//               </h3>
//               <button
//                 onClick={() => setShowEditModal(false)}
//                 className="text-gray-500 hover:text-gray-800 transition"
//               >
//                 <X size={22} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="px-6 py-6 space-y-5">
//               {/* Name */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Organization Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   name="name"
//                   value={editForm.name}
//                   onChange={handleEditChange}
//                   className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
//                   placeholder="Enter organization name"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Email Address <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   name="email"
//                   type="email"
//                   value={editForm.email}
//                   onChange={handleEditChange}
//                   className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
//                   placeholder="email@example.com"
//                 />
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Phone Number
//                 </label>
//                 <input
//                   name="phone"
//                   type="tel"
//                   value={editForm.phone}
//                   onChange={handleEditChange}
//                   className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
//                   placeholder="+91 98765 43210"
//                   maxLength={15}
//                 />
//               </div>

//               {/* Optional Password */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   New Password (Optional)
//                 </label>
//                 <input
//                   name="password"
//                   type="password"
//                   value={editForm.password}
//                   onChange={handleEditChange}
//                   className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
//                   placeholder="Leave blank to keep current password"
//                 />
//                 <p className="text-xs text-gray-400 mt-1">
//                   Only fill this if you want to change password.
//                 </p>
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="px-6 py-5 border-t flex gap-4">
//               <button
//                 onClick={() => setShowEditModal(false)}
//                 disabled={editLoading}
//                 className="flex-1 py-3 border rounded-xl text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleUpdateOrg}
//                 disabled={editLoading}
//                 className={`flex-1 py-3 rounded-xl text-white font-semibold transition ${
//                   editLoading
//                     ? "bg-indigo-400 cursor-not-allowed"
//                     : "bg-indigo-600 hover:bg-indigo-700"
//                 }`}
//               >
//                 {editLoading ? "Saving..." : "Save Changes"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }

// /* StatCard (unchanged) */
// function StatCard({ label, value, green, red }) {
//   return (
//     <div className="bg-white rounded-2xl shadow p-6">
//       <p className="text-gray-500 text-sm">{label}</p>
//       <h3
//         className={`text-3xl font-bold mt-2 ${
//           green ? "text-green-600" : red ? "text-red-500" : ""
//         }`}
//       >
//         {value}
//       </h3>
//     </div>
//   );
// }
// src/pages/organizations/OrganizationView.jsx
import { useState, useMemo, useEffect } from "react";
import { ArrowLeft, Download, Settings, Trash2, Edit, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../components/layout/AdminLayout";
import Loader from "../../components/Loader";
import AddCardsDrawer from "./AddCardsDrawer";
import api from "../../services/api";
import { successAlert, errorAlert } from "../../utils/alert";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function OrganizationView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stats, setStats] = useState({
    total_cards: 0,
    active_cards: 0,
    inactive_cards: 0,
  });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [showAddCards, setShowAddCards] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [editLoading, setEditLoading] = useState(false);

  // Fetch single organization by ID
  const fetchOrg = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/orginazation-dashboard/organization/${id}`, {
        params: {
          page,
          per_page: perPage,
          search,
        },
      });

      const responseData = res.data;
      const orgData = responseData.data;

      setOrganization({
        ...orgData,
        brand: responseData.brand?.[0] || null,
      });

      if (responseData.card_summary) {
        setStats(responseData.card_summary);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to load organization details");
    } finally {
      setLoading(false);
    }
  };

  const getStatus = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    return expiry >= today ? "Active" : "Expired";
  };

  useEffect(() => {
    if (id) {
      fetchOrg();
    }
  }, [id, page, perPage, search]);

  // Edit form change handler
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleExportExcel = () => {
    if (!filteredTransactions.length) {
      alert("No data to export");
      return;
    }

    const data = filteredTransactions.map((tx) => ({
      Date: new Date(tx.created_at).toLocaleDateString("en-IN"),
      Cards: tx.total_cards,
      Expiry: tx.expiry_date,
      Status: getStatus(tx.expiry_date),
      "Payment Status": tx.payment_status,
      Amount: tx.total_amount,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    saveAs(blob, `Organization_${organization.name}_Transactions.xlsx`);
  };

  // Update organization (PUT)
  const handleUpdateOrg = async () => {
    if (!editForm.name?.trim() || !editForm.email?.trim()) {
      errorAlert("Required", "Name and Email are required");
      return;
    }

    setEditLoading(true);

    try {
      await api.put(`/orginazation-dashboard/organization/${id}`, {
        name: editForm.name.trim(),
        email: editForm.email.trim(),
        phone: editForm.phone?.trim() || null,
        password: editForm.password || null,
      });

      successAlert("Success", "Organization updated");

      // Refresh data
      const res = await api.get(`/orginazation-dashboard/organization/${id}`);
      const updated = res.data?.data || res.data?.organization || res.data;

      if (updated && updated.id) {
        setOrganization(updated);
        setEditForm({
          name: updated.name || updated.organization_name || "",
          email: updated.email || "",
          phone: updated.phone || "",
        });
      }

      setShowEditModal(false);
    } catch (err) {
      console.error("Update failed:", err);
      const msg = err.response?.data?.message || "Failed to update";
      errorAlert("Error", msg);
    } finally {
      setEditLoading(false);
    }
  };

  // Delete (soft delete)
  const handleDelete = async () => {
    if (!window.confirm("Delete this organization? (soft delete)")) return;

    try {
      await api.delete(`/orginazation-dashboard/organization/${id}`);
      successAlert("Success", "Organization deleted");
      navigate("/organizations");
    } catch (err) {
      const msg = err.response?.data?.message || "Delete failed";
      errorAlert("Error", msg);
    }
  };

  const transactions = organization?.card_purchases?.data || [];
  const filteredTransactions = transactions.filter((tx) => {
    const status = getStatus(tx.expiry_date);
    const matchSearch =
      tx.payment_status?.toLowerCase().includes(search.toLowerCase()) ||
      tx.total_cards?.toString().includes(search);
    const matchStatus = statusFilter === "all" || status === statusFilter;
    return matchSearch && matchStatus;
  });

  const pagination = organization?.card_purchases || null;

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-64">
          <Loader show text="Loading organization..." />
        </div>
      </AdminLayout>
    );
  }

  if (errorMsg || !organization || typeof organization !== "object") {
    return (
      <AdminLayout>
        <div className="text-center py-20 text-rose-500">
          {errorMsg || "Organization not found"}
          <button
            onClick={() => navigate("/organizations")}
            className="ml-4 px-5 py-2.5 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white rounded-xl shadow transition"
          >
            Go Back
          </button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))] transition-colors"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowEditModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white rounded-xl shadow-md transition-all"
            >
              <Edit size={18} />
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-md transition-all"
            >
              <Trash2 size={18} />
              Delete
            </button>
          </div>
        </div>

        {/* HERO / COVER */}
        <div className="relative mb-16 md:mb-20">
          <img
            src={organization.brand?.cover_page || "/assets/coverPic.jpg"}
            onError={(e) => (e.currentTarget.src = "/assets/coverPic.jpg")}
            className="w-full h-64 md:h-80 lg:h-96 rounded-2xl object-cover shadow-2xl"
            alt="Cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent rounded-2xl" />

          <div className="absolute left-6 md:left-8 -bottom-20 md:-bottom-24 bg-[hsl(var(--card-bg))] rounded-2xl shadow-2xl p-5 md:p-6 flex items-center gap-5 border border-[hsl(var(--border))]">
            <img
              src={organization.brand?.logo || "/assets/logo.jpeg"}
              onError={(e) => (e.currentTarget.src = "/assets/logo.jpeg")}
              className="w-20 h-20 md:w-24 md:h-24 rounded-xl border border-[hsl(var(--border))] object-cover"
              alt="Logo"
            />
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[hsl(var(--text-primary))]">
                {organization.name || organization.organization_name}
              </h2>
              <p className="text-sm text-[hsl(var(--text-muted))] mt-1">{organization.email}</p>
              <p className="text-sm text-[hsl(var(--text-muted))]">{organization.phone}</p>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <StatCard label="Total Cards" value={stats.total_cards || 0} />
          <StatCard label="Active Cards" value={stats.active_cards || 0} green />
          <StatCard label="Inactive Cards" value={stats.inactive_cards || 0} red />
        </div>

        {/* ACTION BAR */}
        <div className="flex flex-col md:flex-row flex-wrap gap-4 justify-between items-start md:items-center mb-8">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                setPage(1);
                fetchOrg();
              }}
              className="px-5 py-2.5 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white rounded-xl shadow-md transition-all"
            >
              Refresh
            </button>

            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="px-4 py-2.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))]"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-64 px-4 py-2.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))]"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))]"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowAddCards(true)}
              className="px-6 py-2.5 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white rounded-xl shadow-md transition-all"
            >
              + Add Cards
            </button>

            <button
              onClick={() => navigate(`/admin/organizations/${id}/access-settings`)}
              className="flex items-center gap-2 px-5 py-2.5 border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.1)] rounded-xl transition-all"
            >
              <Settings size={18} />
              Access Settings
            </button>

            <button
              onClick={handleExportExcel}
              className="flex items-center gap-2 px-5 py-2.5 border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.1)] rounded-xl transition-all"
            >
              <Download size={18} />
              Export Excel
            </button>
          </div>
        </div>

        {/* TRANSACTIONS TABLE */}
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-2xl overflow-hidden border border-[hsl(var(--border))]">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm divide-y divide-[hsl(var(--border))]">
              <thead className="bg-[hsl(var(--bg-secondary)/0.6)]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Cards
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Expiry
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Payment Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-[hsl(var(--text-muted))] text-lg">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-[hsl(var(--accent)/0.08)] transition-colors">
                      <td className="px-6 py-4 text-[hsl(var(--text-secondary))]">{new Date(tx.created_at).toLocaleDateString("en-IN")}</td>
                      <td className="px-6 py-4 text-[hsl(var(--text-primary))]">{tx.total_cards}</td>
                      <td className="px-6 py-4 text-[hsl(var(--text-secondary))]">{tx.expiry_date}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border
                            ${getStatus(tx.expiry_date) === "Active"
                              ? "bg-emerald-900/40 text-emerald-400 border-emerald-700/30"
                              : "bg-rose-900/40 text-rose-400 border-rose-700/30"}`}
                        >
                          {getStatus(tx.expiry_date)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border
                            ${tx.payment_status === "paid"
                              ? "bg-emerald-900/40 text-emerald-400 border-emerald-700/30"
                              : "bg-amber-900/40 text-amber-400 border-amber-700/30"}`}
                        >
                          {tx.payment_status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-[hsl(var(--accent))]">
                        ₹{Number(tx.total_amount).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGINATION */}
        {pagination && (
          <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4 text-sm text-[hsl(var(--text-muted))]">
            <p>
              Showing {pagination.from} to {pagination.to} of {pagination.total}
            </p>
            <div className="flex gap-3">
              <button
                disabled={!pagination.prev_page_url}
                onClick={() => setPage(page - 1)}
                className="px-5 py-2.5 rounded-xl border border-[hsl(var(--border))] disabled:opacity-50 hover:bg-[hsl(var(--accent)/0.1)] transition"
              >
                Prev
              </button>
              <button
                disabled={!pagination.next_page_url}
                onClick={() => setPage(page + 1)}
                className="px-5 py-2.5 rounded-xl border border-[hsl(var(--border))] disabled:opacity-50 hover:bg-[hsl(var(--accent)/0.1)] transition"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* ADD CARDS DRAWER */}
        {showAddCards && (
          <AddCardsDrawer
            organizationId={id}
            onClose={() => setShowAddCards(false)}
            onSuccess={() => {
              successAlert("Success", "Cards added (refresh to see changes)");
              fetchOrg(); // ← refresh data after adding cards
            }}
          />
        )}

        {/* EDIT MODAL */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-[hsl(var(--border))]">
              {/* Header */}
              <div className="flex justify-between items-center px-6 py-5 border-b border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary)/0.6)]">
                <h3 className="text-xl font-semibold text-[hsl(var(--text-primary))]">
                  Edit Organization
                </h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))] transition"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-6 space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
                    Organization Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] 
                               bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                               focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                               outline-none transition-all placeholder-[hsl(var(--text-muted))]"
                    placeholder="Enter organization name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={editForm.email}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] 
                               bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                               focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                               outline-none transition-all placeholder-[hsl(var(--text-muted))]"
                    placeholder="email@example.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={editForm.phone}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] 
                               bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                               focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                               outline-none transition-all placeholder-[hsl(var(--text-muted))]"
                    placeholder="+91 98765 43210"
                    maxLength={15}
                  />
                </div>

                {/* Optional Password */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
                    New Password (Optional)
                  </label>
                  <input
                    name="password"
                    type="password"
                    value={editForm.password}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] 
                               bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                               focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                               outline-none transition-all placeholder-[hsl(var(--text-muted))]"
                    placeholder="Leave blank to keep current password"
                  />
                  <p className="text-xs text-[hsl(var(--text-muted))] mt-2">
                    Only fill this if you want to change password.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-5 border-t border-[hsl(var(--border))] flex gap-4 bg-[hsl(var(--bg-secondary)/0.6)]">
                <button
                  onClick={() => setShowEditModal(false)}
                  disabled={editLoading}
                  className="flex-1 py-3 rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.1)] transition disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdateOrg}
                  disabled={editLoading}
                  className={`flex-1 py-3 rounded-xl text-white font-semibold transition shadow-md
                    ${editLoading
                      ? "bg-[hsl(var(--accent)/0.6)] cursor-not-allowed opacity-70"
                      : "bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] active:scale-[0.98]"}`}
                >
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

/* StatCard */
function StatCard({ label, value, green, red }) {
  return (
    <div className="bg-[hsl(var(--card-bg))] rounded-2xl p-6 shadow-xl border border-[hsl(var(--border))] hover:shadow-2xl transition-all duration-300">
      <p className="text-sm text-[hsl(var(--text-muted))] font-medium">{label}</p>
      <h3
        className={`text-4xl md:text-5xl font-extrabold mt-3 tracking-tight ${
          green ? "text-emerald-500" : red ? "text-rose-500" : "text-[hsl(var(--text-primary))]"
        }`}
      >
        {value}
      </h3>
    </div>
  );
}
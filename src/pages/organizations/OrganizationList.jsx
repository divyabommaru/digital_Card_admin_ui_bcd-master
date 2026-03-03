// // src/pages/organizations/OrganizationList.jsx
// import { useState, useEffect } from "react";
// import AdminLayout from "../../components/layout/AdminLayout";
// import AddOrganization from "./AddOrganization";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";
// import { successAlert, errorAlert } from "../../utils/alert";
// import Loader from "../../components/Loader";

// export default function OrganizationList() {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [perPage, setPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const [pagination, setPagination] = useState(null);

//   const [organizations, setOrganizations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [showDrawer, setShowDrawer] = useState(false);
//   const navigate = useNavigate();

//   // Fetch all organizations

//   const fetchOrganizations = async (page = 1) => {
//     try {
//       setLoading(true);
//       setError(null);

//       const res = await api.get(`/orginazation-dashboard/organizations`, {
//         params: {
//           page,
//           per_page: perPage,
//           search,
//         },
//       });

//       const paginated = res.data.data;

//       setOrganizations(paginated.data);
//       setPagination(paginated);
//       setCurrentPage(paginated.current_page);
//     } catch (err) {
//       console.error("Failed to fetch organizations:", err);
//       const msg = err.response?.data?.message || "Failed to load organizations";
//       setError(msg);
//       errorAlert("Error", msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrganizations(currentPage);
//   }, [currentPage, perPage]);

//   // Add new organization + refresh list
//   const addOrganization = async (formData) => {
//     try {
//       await api.post("/orginazation-dashboard/add-organization", {
//         organization_name: formData.name.trim(),
//         email: formData.email.trim(),
//         phone: formData.phone.trim(),
//       });

//       successAlert("Success", "Organization added successfully");
//       setShowDrawer(false);
//       fetchOrganizations(); // refresh list
//     } catch (err) {
//       console.error("Add organization failed:", err);
//       const msg = err.response?.data?.message || "Could not add organization";
//       errorAlert("Failed", msg);
//     }
//   };

//   return (
//     <AdminLayout>
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold">Organizations</h2>

//         <button
//           onClick={() => setShowDrawer(true)}
//           className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
//         >
//           + Add Organization
//         </button>
//       </div>

//       {/* Loading / Error / Table */}
//       {loading ? (
//         <div className="flex justify-center py-20">
//           <Loader show text="Loading organizations..." />
//         </div>
//       ) : error ? (
//         <div className="text-center py-10 text-red-600 bg-red-50 rounded-xl">
//           {error}
//           <button
//             onClick={fetchOrganizations}
//             className="mt-4 ml-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
//           >
//             Retry
//           </button>
//         </div>
//       ) : organizations.length === 0 ? (
//         <div className="text-center py-20 text-gray-500">
//           No organizations found.
//         </div>
//       ) : (
//         <div className="bg-white rounded-xl shadow overflow-x-auto">
//           {/* Search + Per Page */}
//           {/* Search + Per Page */}
//           <div className="flex flex-wrap justify-between items-center gap-4 p-4 border-b bg-gray-50 rounded-t-xl">
//             <div className="flex items-center gap-3">
//               <input
//                 type="text"
//                 placeholder="Search organizations..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 px-4 py-2 rounded-lg text-sm w-64 transition"
//               />

//               <button
//                 onClick={() => fetchOrganizations(1)}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm shadow transition"
//               >
//                 Search
//               </button>
//             </div>

//             <div className="flex items-center gap-2 text-sm">
//               <span className="text-gray-500">Show</span>
//               <select
//                 value={perPage}
//                 onChange={(e) => setPerPage(Number(e.target.value))}
//                 className="border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 px-3 py-2 rounded-lg transition"
//               >
//                 <option value={5}>5</option>
//                 <option value={10}>10</option>
//                 <option value={25}>25</option>
//                 <option value={50}>50</option>
//               </select>
//               <span className="text-gray-500">entries</span>
//             </div>
//           </div>

//           <table className="min-w-full text-sm">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="p-3 text-left">ID</th>
//                 <th className="p-3 text-left">Name</th>
//                 {/* <th className="p-3 text-left">Created At</th> */}
//                 <th className="p-3 text-left">Email</th>
//                 <th className="p-3 text-left">Phone</th>
//                 <th className="p-3 text-center">Total Cards</th>
//                 <th className="p-3 text-center">Active</th>
//                 <th className="p-3 text-center">Inactive</th>
//                 <th className="p-3 text-right">View</th>
//               </tr>
//             </thead>
//             <tbody>
//               {organizations.map((org, index) => (
//                 <tr key={org.id} className="border-t hover:bg-gray-50">
//                   <td className="p-3">{org.id || index + 1}</td>
//                   <td className="p-3 font-medium">
//                     {org.name || org.organization_name || "Unnamed"}
//                   </td>
//                   {/* <td className="p-3">
//                     {org.created_at?.slice(0, 10) || "—"}
//                   </td> */}
//                   <td className="p-3">{org.email || "—"}</td>
//                   <td className="p-3">{org.phone || "—"}</td>
//                   <td className="p-3 text-center">{org.total_cards || 0}</td>
//                   <td className="p-3 text-center text-green-600">
//                     {org.active_cards || 0}
//                   </td>
//                   <td className="p-3 text-center text-red-500">
//                     {org.inactive_cards || 0}
//                   </td>
//                   <td className="p-3 text-right">
//                     <button
//                       onClick={() => navigate(`/organizations/${org.id}`)}
//                       className="text-indigo-600 font-medium hover:underline"
//                     >
//                       View
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* Pagination */}
//           {/* Pagination */}
//           {pagination && (
//             <div className="flex flex-wrap justify-between items-center px-4 py-4 border-t bg-gray-50 rounded-b-xl text-sm">
//               <p className="text-gray-600">
//                 Showing <span className="font-medium">{pagination.from}</span>{" "}
//                 to <span className="font-medium">{pagination.to}</span> of{" "}
//                 <span className="font-medium">{pagination.total}</span> results
//               </p>

//               <div className="flex items-center gap-2">
//                 <button
//                   disabled={!pagination.prev_page_url}
//                   onClick={() => setCurrentPage(currentPage - 1)}
//                   className="px-4 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-40 transition"
//                 >
//                   Prev
//                 </button>

//                 <span className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-medium">
//                   {pagination.current_page}
//                 </span>

//                 <button
//                   disabled={!pagination.next_page_url}
//                   onClick={() => setCurrentPage(currentPage + 1)}
//                   className="px-4 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-40 transition"
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Add Organization Drawer */}
//       {showDrawer && (
//         <AddOrganization
//           onClose={() => setShowDrawer(false)}
//           onSave={addOrganization}
//         />
//       )}
//     </AdminLayout>
//   );
// }

// // src/pages/organizations/OrganizationList.jsx
// import { useState, useEffect } from "react";
// import AdminLayout from "../../components/layout/AdminLayout";
// import AddOrganization from "./AddOrganization";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";
// import { successAlert, errorAlert } from "../../utils/alert";
// import Loader from "../../components/Loader";

// export default function OrganizationList() {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [perPage, setPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const [pagination, setPagination] = useState(null);

//   const [organizations, setOrganizations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [showDrawer, setShowDrawer] = useState(false);

//   const navigate = useNavigate();

//   const fetchOrganizations = async (page = 1) => {
//     try {
//       setLoading(true);
//       setError(null);

//       const res = await api.get("/orginazation-dashboard/organizations", {
//         params: { page, per_page: perPage, search },
//       });

//       const paginated = res.data.data;
//       setOrganizations(paginated.data || []);
//       setPagination(paginated);
//       setCurrentPage(paginated.current_page);
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to load organizations";
//       setError(msg);
//       errorAlert("Error", msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrganizations(currentPage);
//   }, [currentPage, perPage, search]);

//   const addOrganization = async (formData) => {
//     try {
//       await api.post("/orginazation-dashboard/add-organization", {
//         organization_name: formData.name.trim(),
//         email: formData.email.trim(),
//         phone: formData.phone.trim(),
//       });
//       successAlert("Success", "Organization added");
//       setShowDrawer(false);
//       fetchOrganizations(1);
//     } catch (err) {
//       const msg = err.response?.data?.message || "Could not add organization";
//       errorAlert("Failed", msg);
//     }
//   };

//   return (
//     <AdminLayout>
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
//         <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
//           Organizations
//         </h2>

//         <button
//           onClick={() => setShowDrawer(true)}
//           className="bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white px-5 py-2.5 rounded-xl font-medium shadow-md transition-all"
//         >
//           + Add Organization
//         </button>
//       </div>

//       {loading ? (
//         <div className="flex justify-center py-20">
//           <Loader show text="Loading organizations..." />
//         </div>
//       ) : error ? (
//         <div className="text-center py-16 bg-red-50/50 dark:bg-red-950/30 rounded-2xl border border-red-200 dark:border-red-800">
//           <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
//           <button
//             onClick={() => fetchOrganizations(1)}
//             className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl"
//           >
//             Retry
//           </button>
//         </div>
//       ) : organizations.length === 0 ? (
//         <div className="text-center py-20 text-slate-500 dark:text-slate-400">
//           No organizations found.
//         </div>
//       ) : (
//         <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-800">
//           {/* Search + Pagination controls */}
//           <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <input
//                 type="text"
//                 placeholder="Search organizations..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="w-full sm:w-72 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none transition"
//               />
//               <button
//                 onClick={() => fetchOrganizations(1)}
//                 className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-xl font-medium transition"
//               >
//                 Search
//               </button>
//             </div>

//             <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
//               <span>Show</span>
//               <select
//                 value={perPage}
//                 onChange={(e) => {
//                   setPerPage(Number(e.target.value));
//                   setCurrentPage(1);
//                 }}
//                 className="border border-slate-300 dark:border-slate-600 rounded-xl px-3 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-orange-500"
//               >
//                 <option value={5}>5</option>
//                 <option value={10}>10</option>
//                 <option value={25}>25</option>
//                 <option value={50}>50</option>
//               </select>
//               <span>entries</span>
//             </div>
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
//               <thead className="bg-slate-50 dark:bg-slate-800/50">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     ID
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Name
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Email
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Phone
//                   </th>
//                   <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Total Cards
//                   </th>
//                   <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Active
//                   </th>
//                   <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Inactive
//                   </th>
//                   <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
//                 {organizations.map((org) => (
//                   <tr
//                     key={org.id}
//                     className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
//                   >
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 dark:text-slate-100">
//                       {org.id}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-slate-100">
//                       {org.name || org.organization_name || "—"}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
//                       {org.email || "—"}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
//                       {org.phone || "—"}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-900 dark:text-slate-100">
//                       {org.total_cards || 0}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
//                       {org.active_cards || 0}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-rose-600 dark:text-rose-400">
//                       {org.inactive_cards || 0}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
//                       <button
//                         onClick={() => navigate(`/organizations/${org.id}`)}
//                         className="text-orange-600 hover:text-orange-700 font-medium transition"
//                       >
//                         View
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           {pagination && (
//             <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
//               <div>
//                 Showing <span className="font-medium">{pagination.from}</span> to{" "}
//                 <span className="font-medium">{pagination.to}</span> of{" "}
//                 <span className="font-medium">{pagination.total}</span> results
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   disabled={!pagination.prev_page_url}
//                   onClick={() => setCurrentPage(currentPage - 1)}
//                   className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
//                 >
//                   Prev
//                 </button>

//                 <span className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium min-w-[40px] text-center">
//                   {pagination.current_page}
//                 </span>

//                 <button
//                   disabled={!pagination.next_page_url}
//                   onClick={() => setCurrentPage(currentPage + 1)}
//                   className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {showDrawer && (
//         <AddOrganization
//           onClose={() => setShowDrawer(false)}
//           onSave={addOrganization}
//         />
//       )}
//     </AdminLayout>
//   );
// }

// src/pages/organizations/OrganizationList.jsx
import { useState, useEffect } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import AddOrganization from "./AddOrganization";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { successAlert, errorAlert } from "../../utils/alert";
import Loader from "../../components/Loader";

export default function OrganizationList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState(null);

  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const navigate = useNavigate();

  const fetchOrganizations = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);

      const res = await api.get("/orginazation-dashboard/organizations", {
        params: { page, per_page: perPage, search },
      });

      const paginated = res.data.data;
      setOrganizations(paginated.data || []);
      setPagination(paginated);
      setCurrentPage(paginated.current_page);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load organizations";
      setError(msg);
      errorAlert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations(currentPage);
  }, [currentPage, perPage, search]);

  const addOrganization = async (formData) => {
    try {
      await api.post("/orginazation-dashboard/add-organization", {
        organization_name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
      });
      successAlert("Success", "Organization added");
      setShowDrawer(false);
      fetchOrganizations(1);
    } catch (err) {
      const msg = err.response?.data?.message || "Could not add organization";
      errorAlert("Failed", msg);
    }
  };

  return (
    <AdminLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[hsl(var(--text-primary))]">
          Organizations
        </h2>

        <button
          onClick={() => setShowDrawer(true)}
          className="bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] active:bg-[hsl(var(--accent-dark)/0.9)] 
                     text-white px-5 py-2.5 rounded-xl font-medium shadow-md transition-all disabled:opacity-60"
        >
          + Add Organization
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader show text="Loading organizations..." />
        </div>
      ) : error ? (
        <div className="text-center py-16 bg-[hsl(var(--accent)/0.08)] rounded-2xl border border-[hsl(var(--accent)/0.3)]">
          <p className="text-[hsl(var(--accent))] mb-4 font-medium">{error}</p>
          <button
            onClick={() => fetchOrganizations(1)}
            className="px-6 py-2.5 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white rounded-xl transition"
          >
            Retry
          </button>
        </div>
      ) : organizations.length === 0 ? (
        <div className="text-center py-20 text-[hsl(var(--text-muted))]">
          No organizations found.
        </div>
      ) : (
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-xl overflow-hidden border border-[hsl(var(--border))]">
          {/* Search + Pagination controls */}
          <div className="p-5 border-b border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between gap-4">
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Search organizations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-72 px-4 py-2.5 rounded-xl border border-[hsl(var(--border))] 
                           bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                           placeholder-[hsl(var(--text-muted))] 
                           focus:ring-2 focus:ring-[hsl(var(--accent)/0.4)] focus:border-[hsl(var(--accent))] 
                           outline-none transition"
              />
              <button
                onClick={() => fetchOrganizations(1)}
                className="bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white 
                           px-5 py-2.5 rounded-xl font-medium transition"
              >
                Search
              </button>
            </div>

            <div className="flex items-center gap-3 text-sm text-[hsl(var(--text-muted))]">
              <span>Show</span>
              <select
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-[hsl(var(--border))] rounded-xl px-3 py-2 
                           bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                           focus:ring-[hsl(var(--accent)/0.4)] focus:border-[hsl(var(--accent))]"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span>entries</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[hsl(var(--border))]">
              <thead className="bg-[hsl(var(--bg-secondary)/0.6)]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Total Cards
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Active
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Inactive
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {organizations.map((org) => (
                  <tr
                    key={org.id}
                    className="hover:bg-[hsl(var(--accent)/0.08)] transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[hsl(var(--text-primary))]">
                      {org.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[hsl(var(--text-primary))]">
                      {org.name || org.organization_name || "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[hsl(var(--text-secondary))]">
                      {org.email || "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[hsl(var(--text-secondary))]">
                      {org.phone || "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-[hsl(var(--text-primary))]">
                      {org.total_cards || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-emerald-500 dark:text-emerald-400">
                      {org.active_cards || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-rose-500 dark:text-rose-400">
                      {org.inactive_cards || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <button
                        onClick={() => navigate(`/organizations/${org.id}`)}
                        className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] font-medium transition"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination && (
            <div className="px-6 py-4 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[hsl(var(--text-muted))]">
              <div>
                Showing <span className="font-medium">{pagination.from}</span> to{" "}
                <span className="font-medium">{pagination.to}</span> of{" "}
                <span className="font-medium">{pagination.total}</span> results
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={!pagination.prev_page_url}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-4 py-2 rounded-lg border border-[hsl(var(--border))] 
                             disabled:opacity-50 hover:bg-[hsl(var(--accent)/0.1)] transition"
                >
                  Prev
                </button>

                <span className="px-4 py-2 bg-[hsl(var(--accent))] text-white rounded-lg font-medium min-w-[40px] text-center">
                  {pagination.current_page}
                </span>

                <button
                  disabled={!pagination.next_page_url}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-4 py-2 rounded-lg border border-[hsl(var(--border))] 
                             disabled:opacity-50 hover:bg-[hsl(var(--accent)/0.1)] transition"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showDrawer && (
        <AddOrganization
          onClose={() => setShowDrawer(false)}
          onSave={addOrganization}
        />
      )}
    </AdminLayout>
  );
}
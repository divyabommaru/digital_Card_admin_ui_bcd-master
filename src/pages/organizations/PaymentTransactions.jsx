// // src/pages/organizations/PaymentTransactions.jsx
// import { useState, useEffect, useMemo } from "react";
// import { Search, ArrowLeft, FileText, Download, X } from "lucide-react";
// import AdminLayout from "../../components/layout/AdminLayout";
// import { useNavigate } from "react-router-dom";
// import { errorAlert } from "../../utils/alert";
// import Loader from "../../components/Loader";
// import api from "../../services/api";

// export default function PaymentTransactions() {
//   const navigate = useNavigate();

//   /* ---------------- STATE ---------------- */

//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [pagination, setPagination] = useState(null);

//   const [search, setSearch] = useState("");

//   const [receipt, setReceipt] = useState(null);

//   /* ---------------- LIVE DATA ---------------- */

//   const fetchPayments = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get(
//         "/orginazation-dashboard/payment-transactions",
//         {
//           params: {
//             page: page,
//             per_page: 10,
//             search: search,
//           },
//         },
//       );

//       const responseData = res.data.data;

//       setPayments(responseData.data);
//       setTotalPages(responseData.last_page);
//       setPagination(responseData);
//     } catch (error) {
//       console.log("API ERROR:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPayments();
//   }, [page, search]);
//   /* ---------------- SEARCH FILTER ---------------- */
//   const filteredPayments = useMemo(() => {
//     return payments.filter((p) => {
//       return (
//         p.organization?.toLowerCase().includes(search.toLowerCase()) ||
//         String(p.id).includes(search) ||
//         String(p.price).includes(search)
//       );
//     });
//   }, [payments, search]);

//   /* ---------------- PAGINATION ---------------- */

//   /* ---------------- EXPORT CSV ---------------- */
//   const exportCSV = () => {
//     const headers = [
//       "Order ID",
//       "Organization",
//       "Cards",
//       "Amount",
//       "Payment Type",
//       "Payment Method",
//       "Status",
//       "Date",
//       "Start Date",
//       "End Date",
//     ];

//     const rows = payments.map((p) => [
//       `ORD-${p.id}`,
//       p.organization,
//       p.cards,
//       p.price,
//       p.payment_type,
//       p.payment_method,
//       p.status,
//       p.created_at,
//       p.starts_at,
//       p.ends_at,
//     ]);

//     const csv =
//       "data:text/csv;charset=utf-8," +
//       [headers, ...rows].map((r) => r.join(",")).join("\n");

//     const link = document.createElement("a");
//     link.href = encodeURI(csv);
//     link.download = "payment_transactions.csv";
//     link.click();
//   };

//   return (
//     <AdminLayout>
//       {/* HEADER */}
//       <div className="flex items-center gap-3 mb-6">
//         <Loader show={loading} text="Loading transactions..." />
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-gray-600 hover:text-indigo-600"
//         >
//           <ArrowLeft size={18} /> Back
//         </button>
//         <h2 className="text-xl font-semibold">Payment Transactions</h2>
//       </div>

//       {/* SEARCH + EXPORT */}
//       <div className="flex justify-between items-center mb-4 gap-3 flex-wrap">
//         <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-white min-w-[280px]">
//           <Search size={16} className="text-gray-400" />
//           <input
//             placeholder="Search order, org, amount..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//             className="outline-none text-sm flex-1"
//           />
//         </div>

//         <button
//           onClick={exportCSV}
//           disabled={loading || filteredPayments.length === 0}
//           className={`flex items-center gap-2 border px-4 py-2 rounded-xl text-sm transition
//             ${
//               loading || filteredPayments.length === 0
//                 ? "opacity-50 cursor-not-allowed"
//                 : "hover:bg-gray-50"
//             }`}
//         >
//           <Download size={16} /> Export CSV
//         </button>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-2xl shadow overflow-hidden">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="p-4 text-left">Order ID</th>
//               <th className="p-4 text-left">Organization</th>
//               <th className="p-4 text-left">Cards</th>
//               <th className="p-4 text-center">Amount</th>
//               <th className="p-4 text-center">Method</th>
//               <th className="p-4 text-center">Status</th>
//               <th className="p-4 text-center">Date</th>
//               <th className="p-4 text-center">Receipt</th>
//             </tr>
//           </thead>

//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={8} className="p-12 text-center text-gray-500">
//                   Loading transactions...
//                 </td>
//               </tr>
//             ) : payments.length === 0 ? (
//               <tr>
//                 <td colSpan={8} className="p-12 text-center text-gray-500">
//                   {search
//                     ? "No matching transactions found"
//                     : "No transactions found"}
//                 </td>
//               </tr>
//             ) : (
//               payments.map((p) => (
//                 <tr key={p.id} className="border-t hover:bg-gray-50">
//                   <td className="p-4 font-medium">ORD-{p.id}</td>
//                   <td className="p-4">{p.organization}</td>
//                   <td className="p-4 text-center">{p.cards}</td>
//                   <td className="p-4 text-center font-semibold">
//                     ₹{Number(p.price).toFixed(2)}
//                   </td>
//                   <td className="p-4 text-center">
//                     {p.payment_method?.toUpperCase() || "—"}
//                   </td>
//                   <td className="p-4 text-center">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         p.status === "Active"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {p.status}
//                     </span>
//                   </td>
//                   <td className="p-4 text-center">{p.created_at}</td>
//                   <td className="p-4 text-center">
//                     {p.payment_proof ? (
//                       <button
//                         onClick={() => setReceipt(p)}
//                         className="text-indigo-600 hover:text-indigo-800 transition"
//                         title="View receipt"
//                       >
//                         <FileText size={18} />
//                       </button>
//                     ) : (
//                       <span className="text-gray-400 text-xs">N/A</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* PAGINATION */}
//       {!loading && totalPages > 1 && (
//         <div className="flex justify-center mt-8 gap-2 flex-wrap">
//           {Array.from({ length: totalPages }).map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setPage(i + 1)}
//               className={`px-4 py-2 rounded-lg border text-sm min-w-[44px] transition
//           ${
//             page === i + 1
//               ? "bg-indigo-600 text-white border-indigo-600"
//               : "border-gray-300 hover:bg-gray-50"
//           }`}
//             >
//               {i + 1}
//             </button>
//           ))}
//         </div>
//       )}

//       {/* RECEIPT MODAL */}
//       {receipt && (
//         <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
//             <div className="p-5 border-b flex justify-between items-center">
//               <h3 className="font-semibold text-lg">Payment Proof</h3>
//               <button
//                 onClick={() => setReceipt(null)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 <X size={24} />
//               </button>
//             </div>

//             <div className="p-5">
//               <img
//                 src={receipt.payment_proof}
//                 alt="Payment Proof"
//                 className="w-full rounded-lg border shadow-sm object-contain max-h-[70vh]"
//                 onError={(e) => {
//                   e.target.src =
//                     "https://via.placeholder.com/600x800?text=Receipt+Not+Available";
//                   e.target.alt = "Receipt image failed to load";
//                 }}
//               />
//             </div>

//             <div className="p-4 border-t text-right">
//               <button
//                 onClick={() => setReceipt(null)}
//                 className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }


// // src/pages/organizations/PaymentTransactions.jsx
// import { useState, useEffect } from "react";
// import { Search, ArrowLeft, FileText, Download, X } from "lucide-react";
// import AdminLayout from "../../components/layout/AdminLayout";
// import { useNavigate } from "react-router-dom";
// import Loader from "../../components/Loader";
// import api from "../../services/api";

// export default function PaymentTransactions() {
//   const navigate = useNavigate();

//   /* ---------------- STATE ---------------- */
//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [perPage, setPerPage] = useState(5);

//   const [pagination, setPagination] = useState(null);
//   const [receipt, setReceipt] = useState(null);

//   /* ---------------- FETCH DATA ---------------- */
//   const fetchPayments = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get(
//         "/orginazation-dashboard/payment-transactions",
//         {
//           params: {
//             page,
//             per_page: perPage,
//             search,
//           },
//         }
//       );

//       const responseData = res.data.data;

//       setPayments(responseData.data);
//       setPagination(responseData);
//     } catch (error) {
//       console.log("API ERROR:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPayments();
//   }, [page, perPage, search]);

//   /* ---------------- EXPORT CSV ---------------- */
//   const exportCSV = () => {
//     if (!payments.length) return;

//     const headers = [
//       "Order ID",
//       "Organization",
//       "Cards",
//       "Amount",
//       "Payment Type",
//       "Payment Method",
//       "Payment Status",
//       "Card Status",
//       "Date",
//     ];

//     const rows = payments.map((p) => [
//       p.order_id,
//       p.organization,
//       p.cards,
//       p.amount,
//       p.payment_type,
//       p.payment_method,
//       p.payment_status,
//       p.card_status,
//       p.date,
//     ]);

//     const csv =
//       "data:text/csv;charset=utf-8," +
//       [headers, ...rows].map((r) => r.join(",")).join("\n");

//     const link = document.createElement("a");
//     link.href = encodeURI(csv);
//     link.download = "payment_transactions.csv";
//     link.click();
//   };

//   return (
//     <AdminLayout>
//       {/* HEADER */}
//       <div className="flex items-center gap-3 mb-6">
//         <Loader show={loading} text="Loading transactions..." />
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-gray-600 hover:text-indigo-600"
//         >
//           <ArrowLeft size={18} /> Back
//         </button>
//         <h2 className="text-xl font-semibold">Payment Transactions</h2>
//       </div>

//       {/* SEARCH + PER PAGE + EXPORT */}
//       <div className="flex justify-between items-center mb-4 gap-3 flex-wrap">
//         <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-white min-w-[280px]">
//           <Search size={16} className="text-gray-400" />
//           <input
//             placeholder="Search order, org, amount..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//             className="outline-none text-sm flex-1"
//           />
//         </div>

//         <div className="flex gap-3 items-center">
//           <select
//             value={perPage}
//             onChange={(e) => {
//               setPerPage(Number(e.target.value));
//               setPage(1);
//             }}
//             className="border px-3 py-2 rounded-xl text-sm"
//           >
//             <option value={5}>5</option>
//             <option value={10}>10</option>
//             <option value={20}>20</option>
//           </select>

//           <button
//             onClick={exportCSV}
//             disabled={loading || payments.length === 0}
//             className={`flex items-center gap-2 border px-4 py-2 rounded-xl text-sm transition
//               ${
//                 loading || payments.length === 0
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-gray-50"
//               }`}
//           >
//             <Download size={16} /> Export CSV
//           </button>
//         </div>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-2xl shadow overflow-hidden">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="p-4 text-left">Order ID</th>
//               <th className="p-4 text-left">Organization</th>
//               <th className="p-4 text-left">Cards</th>
//               <th className="p-4 text-center">Amount</th>
//               <th className="p-4 text-center">Method</th>
//               <th className="p-4 text-center">Status</th>
//               <th className="p-4 text-center">Date</th>
//               <th className="p-4 text-center">Receipt</th>
//             </tr>
//           </thead>

//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={8} className="p-12 text-center text-gray-500">
//                   Loading transactions...
//                 </td>
//               </tr>
//             ) : payments.length === 0 ? (
//               <tr>
//                 <td colSpan={8} className="p-12 text-center text-gray-500">
//                   No transactions found
//                 </td>
//               </tr>
//             ) : (
//               payments.map((p) => (
//                 <tr key={p.id} className="border-t hover:bg-gray-50">
//                   <td className="p-4 font-medium">{p.order_id}</td>
//                   <td className="p-4">{p.organization}</td>
//                   <td className="p-4 text-center">{p.cards}</td>
//                   <td className="p-4 text-center font-semibold">
//                     ₹{Number(p.amount).toFixed(2)}
//                   </td>
//                   <td className="p-4 text-center">
//                     {p.payment_method?.toUpperCase() || "—"}
//                   </td>
//                   <td className="p-4 text-center">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         p.card_status === "Active"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {p.card_status}
//                     </span>
//                   </td>
//                   <td className="p-4 text-center">{p.date}</td>
//                   <td className="p-4 text-center">
//                     {p.payment_proof ? (
//                       <button
//                         onClick={() => setReceipt(p)}
//                         className="text-indigo-600 hover:text-indigo-800"
//                       >
//                         <FileText size={18} />
//                       </button>
//                     ) : (
//                       <span className="text-gray-400 text-xs">N/A</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* PAGINATION */}
//       {pagination && pagination.last_page > 1 && (
//         <div className="flex justify-center mt-8 gap-2 flex-wrap">
//           {Array.from({ length: pagination.last_page }).map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setPage(i + 1)}
//               className={`px-4 py-2 rounded-lg border text-sm min-w-[44px] transition
//                 ${
//                   page === i + 1
//                     ? "bg-indigo-600 text-white border-indigo-600"
//                     : "border-gray-300 hover:bg-gray-50"
//                 }`}
//             >
//               {i + 1}
//             </button>
//           ))}
//         </div>
//       )}

//       {/* RECEIPT MODAL */}
//       {receipt && (
//         <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
//             <div className="p-5 border-b flex justify-between items-center">
//               <h3 className="font-semibold text-lg">Payment Proof</h3>
//               <button
//                 onClick={() => setReceipt(null)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 <X size={24} />
//               </button>
//             </div>

//             <div className="p-5">
//               <img
//                 src={receipt.payment_proof}
//                 alt="Payment Proof"
//                 className="w-full rounded-lg border shadow-sm object-contain max-h-[70vh]"
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }

// src/pages/organizations/PaymentTransactions.jsx
import { useState, useEffect } from "react";
import { Search, ArrowLeft, FileText, Download, X } from "lucide-react";
import AdminLayout from "../../components/layout/AdminLayout";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import api from "../../services/api";

export default function PaymentTransactions() {
  const navigate = useNavigate();

  /* ---------------- STATE ---------------- */
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  const [pagination, setPagination] = useState(null);
  const [receipt, setReceipt] = useState(null);

  /* ---------------- FETCH DATA ---------------- */
  const fetchPayments = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/orginazation-dashboard/payment-transactions",
        {
          params: {
            page,
            per_page: perPage,
            search,
          },
        }
      );

      const responseData = res.data.data;

      setPayments(responseData.data);
      setPagination(responseData);
    } catch (error) {
      console.log("API ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [page, perPage, search]);

  /* ---------------- EXPORT CSV ---------------- */
  const exportCSV = () => {
    if (!payments.length) return;

    const headers = [
      "Order ID",
      "Organization",
      "Cards",
      "Amount",
      "Payment Type",
      "Payment Method",
      "Payment Status",
      "Card Status",
      "Date",
    ];

    const rows = payments.map((p) => [
      p.order_id,
      p.organization,
      p.cards,
      p.amount,
      p.payment_type,
      p.payment_method,
      p.payment_status,
      p.card_status,
      p.date,
    ]);

    const csv =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((r) => r.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "payment_transactions.csv";
    link.click();
  };

  return (
    <AdminLayout>
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <Loader show={loading} text="Loading transactions..." />
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h2 className="text-xl font-semibold text-[hsl(var(--text-primary))]">
          Payment Transactions
        </h2>
      </div>

      {/* SEARCH + PER PAGE + EXPORT */}
      <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
        <div className="flex items-center gap-2 border border-[hsl(var(--border))] rounded-xl px-4 py-2.5 bg-[hsl(var(--card-bg))] min-w-[280px]">
          <Search size={16} className="text-[hsl(var(--text-muted))]" />
          <input
            placeholder="Search order, org, amount..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="outline-none text-sm flex-1 bg-transparent text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))]"
          />
        </div>

        <div className="flex gap-3 items-center">
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
            className="border border-[hsl(var(--border))] rounded-xl px-3 py-2.5 text-sm 
                       bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                       focus:ring-2 focus:ring-[hsl(var(--accent)/0.4)] focus:border-[hsl(var(--accent))]"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>

          <button
            onClick={exportCSV}
            disabled={loading || payments.length === 0}
            className={`flex items-center gap-2 border border-[hsl(var(--border))] px-4 py-2.5 rounded-xl text-sm transition
              ${loading || payments.length === 0
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-[hsl(var(--accent)/0.1)] hover:text-[hsl(var(--accent))]"}`}
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-xl overflow-hidden border border-[hsl(var(--border))]">
        <table className="min-w-full text-sm divide-y divide-[hsl(var(--border))]">
          <thead className="bg-[hsl(var(--bg-secondary)/0.6)]">
            <tr>
              <th className="p-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Order ID
              </th>
              <th className="p-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Organization
              </th>
              <th className="p-4 text-left text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Cards
              </th>
              <th className="p-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Amount
              </th>
              <th className="p-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Method
              </th>
              <th className="p-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Status
              </th>
              <th className="p-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Date
              </th>
              <th className="p-4 text-center text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                Receipt
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="p-12 text-center text-[hsl(var(--text-muted))]">
                  Loading transactions...
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-12 text-center text-[hsl(var(--text-muted))]">
                  No transactions found
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id} className="hover:bg-[hsl(var(--accent)/0.08)] transition-colors">
                  <td className="p-4 font-medium text-[hsl(var(--text-primary))]">{p.order_id}</td>
                  <td className="p-4 text-[hsl(var(--text-primary))]">{p.organization}</td>
                  <td className="p-4 text-center text-[hsl(var(--text-primary))]">{p.cards}</td>
                  <td className="p-4 text-center font-semibold text-[hsl(var(--accent))]">
                    ₹{Number(p.amount).toFixed(2)}
                  </td>
                  <td className="p-4 text-center text-[hsl(var(--text-secondary))]">
                    {p.payment_method?.toUpperCase() || "—"}
                  </td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        p.card_status === "Active"
                          ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/30"
                          : "bg-rose-500/20 text-rose-500 border border-rose-500/30"
                      }`}
                    >
                      {p.card_status}
                    </span>
                  </td>
                  <td className="p-4 text-center text-[hsl(var(--text-secondary))]">{p.date}</td>
                  <td className="p-4 text-center">
                    {p.payment_proof ? (
                      <button
                        onClick={() => setReceipt(p)}
                        className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] transition"
                      >
                        <FileText size={18} />
                      </button>
                    ) : (
                      <span className="text-[hsl(var(--text-muted))] text-xs">N/A</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {pagination && pagination.last_page > 1 && (
        <div className="flex justify-center mt-8 gap-2 flex-wrap">
          {Array.from({ length: pagination.last_page }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-4 py-2 rounded-lg border text-sm min-w-[44px] transition
                ${
                  page === i + 1
                    ? "bg-[hsl(var(--accent))] text-white border-[hsl(var(--accent))]"
                    : "border-[hsl(var(--border))] hover:bg-[hsl(var(--accent)/0.1)] hover:text-[hsl(var(--accent))]"
                }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* RECEIPT MODAL */}
      {receipt && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[hsl(var(--card-bg))] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-[hsl(var(--border))]">
            <div className="p-5 border-b border-[hsl(var(--border))] flex justify-between items-center">
              <h3 className="font-semibold text-lg text-[hsl(var(--text-primary))]">
                Payment Proof
              </h3>
              <button
                onClick={() => setReceipt(null)}
                className="text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-5">
              <img
                src={receipt.payment_proof}
                alt="Payment Proof"
                className="w-full rounded-lg border border-[hsl(var(--border))] shadow-sm object-contain max-h-[70vh]"
              />
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
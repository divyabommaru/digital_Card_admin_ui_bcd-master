// //src/pages/organizations/AddOrganization.jsx
// import { useState } from "react";
// import { X } from "lucide-react";
// import { successAlert, errorAlert } from "../../utils/alert";

// export default function AddOrganization({ onClose, onSave }) {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   const saveOrg = () => {
//     if (!name || !email) {
//       errorAlert("Required", "Name and Email are required");
//       //alert("Name and Email are required");
//       return;
//     }

//     const phoneRegex = /^[6-9]\d{9}$/;

//     if (!phoneRegex.test(phone)) {
//       errorAlert(
//         "Invalid",
//         "Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9",
//       );
//       //
//       //alert("Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9");
//       return;
//     }

//     onSave({
//       id: Date.now(),
//       name,
//       email,
//       phone,
//       cards: 0,
//       status: "Active",
//     });
//   };

//   return (
//     <>
//       {/* Overlay */}
//       <div
//         className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
//         onClick={onClose}
//       />

//       {/* Drawer */}
//       <div className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col">
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">
//               Add Organization
//             </h3>
//             <p className="text-sm text-gray-500">
//               Create a new organization profile
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="w-9 h-9 rounded-full flex items-center justify-center
//                        hover:bg-gray-100 transition"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Form */}
//         <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Organization Name
//             </label>
//             <input
//               className="w-full rounded-xl border border-gray-300 px-4 py-2.5
//                          focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//               placeholder="e.g. Career Mentorz"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email Address
//             </label>
//             <input
//               type="email"
//               className="w-full rounded-xl border border-gray-300 px-4 py-2.5
//                          focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//               placeholder="org@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Phone Number
//             </label>
//             <input
//               type="number"
//               className="w-full rounded-xl border border-gray-300 px-4 py-2.5
//                          focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//               placeholder="+91 98765 43210"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//             />
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 rounded-xl border border-gray-300 py-2.5
//                        text-gray-700 font-medium hover:bg-gray-50 transition"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={saveOrg}
//             className="flex-1 rounded-xl bg-indigo-600 py-2.5
//                        text-white font-semibold hover:bg-indigo-700
//                        transition shadow"
//           >
//             Save Organization
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// // src/pages/organizations/AddOrganization.jsx
// import { useState } from "react";
// import { X } from "lucide-react";
// import { successAlert, errorAlert } from "../../utils/alert";

// export default function AddOrganization({ onClose, onSave }) {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);

//   const saveOrg = () => {
//     if (!name.trim() || !email.trim()) {
//       return errorAlert("Required Fields", "Organization name and email are required");
//     }

//     const phoneRegex = /^[6-9]\d{9}$/;
//     if (phone && !phoneRegex.test(phone.trim())) {
//       return errorAlert("Invalid Phone", "Enter a valid 10-digit Indian mobile number (starting with 6-9)");
//     }

//     setLoading(true);

//     // Simulate small delay for UX
//     setTimeout(() => {
//       onSave({
//         id: Date.now(),
//         name: name.trim(),
//         email: email.trim(),
//         phone: phone.trim() || null,
//         cards: 0,
//         status: "Active",
//       });
//       successAlert("Success", "Organization created successfully");
//       setLoading(false);
//       onClose();
//     }, 600);
//   };

//   return (
//     <>
//       {/* Overlay */}
//       <div
//         className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
//         onClick={onClose}
//       />

//       {/* Drawer */}
//       <div className="fixed right-0 top-0 h-full w-full sm:w-[420px] md:w-[460px] bg-white dark:bg-slate-900 z-50 shadow-2xl flex flex-col transition-colors duration-300">
//         {/* Header */}
//         <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
//           <div>
//             <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
//               Add New Organization
//             </h3>
//             <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
//               Create a new organization profile
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             disabled={loading}
//             className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition disabled:opacity-50"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Form */}
//         <div className="flex-1 overflow-y-auto px-6 py-8 space-y-7">
//           {/* Name */}
//           <div>
//             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
//               Organization Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               placeholder="e.g. Career Mentorz Pvt Ltd"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               disabled={loading}
//               className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
//               Official Email <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               placeholder="contact@yourcompany.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               disabled={loading}
//               className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60"
//             />
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
//               Contact Phone Number
//             </label>
//             <input
//               type="tel"
//               placeholder="+91 98765 43210"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               maxLength={10}
//               disabled={loading}
//               className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60"
//             />
//             <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
//               10-digit Indian mobile number (optional but recommended)
//             </p>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-5 border-t border-slate-200 dark:border-slate-700 flex gap-4">
//           <button
//             onClick={onClose}
//             disabled={loading}
//             className={`flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-600 
//                        text-slate-700 dark:text-slate-300 font-medium transition
//                        ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}
//           >
//             Cancel
//           </button>

//           <button
//             onClick={saveOrg}
//             disabled={loading}
//             className={`flex-1 py-3 rounded-xl text-white font-semibold transition shadow-md
//                        ${loading 
//                          ? "bg-orange-400 cursor-not-allowed" 
//                          : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"}`}
//           >
//             {loading ? "Creating..." : "Create Organization"}
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// src/pages/organizations/AddOrganization.jsx
import { useState } from "react";
import { X } from "lucide-react";
import { successAlert, errorAlert } from "../../utils/alert";

export default function AddOrganization({ onClose, onSave }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const saveOrg = () => {
    if (!name.trim() || !email.trim()) {
      return errorAlert("Required Fields", "Organization name and email are required");
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (phone && !phoneRegex.test(phone.trim())) {
      return errorAlert("Invalid Phone", "Enter a valid 10-digit Indian mobile number (starting with 6-9)");
    }

    setLoading(true);

    // Simulate small delay for UX
    setTimeout(() => {
      onSave({
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        cards: 0,
        status: "Active",
      });
      successAlert("Success", "Organization created successfully");
      setLoading(false);
      onClose();
    }, 600);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-[420px] md:w-[460px] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] z-50 shadow-2xl flex flex-col transition-all duration-300">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex justify-between items-center">
          <div>
            <h3 className="text-xl font-semibold text-[hsl(var(--text-primary))]">
              Add New Organization
            </h3>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-0.5">
              Create a new organization profile
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="p-2 rounded-full hover:bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--text-secondary))] transition disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-7">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
              Organization Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Career Mentorz Pvt Ltd"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3.5 rounded-xl border border-[hsl(var(--border))] 
                         bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                         placeholder-[hsl(var(--text-muted))] 
                         focus:ring-2 focus:ring-[hsl(var(--accent)/0.4)] focus:border-[hsl(var(--accent))] 
                         outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
              Official Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="contact@yourcompany.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3.5 rounded-xl border border-[hsl(var(--border))] 
                         bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                         placeholder-[hsl(var(--text-muted))] 
                         focus:ring-2 focus:ring-[hsl(var(--accent)/0.4)] focus:border-[hsl(var(--accent))] 
                         outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
              Contact Phone Number
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={10}
              disabled={loading}
              className="w-full px-4 py-3.5 rounded-xl border border-[hsl(var(--border))] 
                         bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                         placeholder-[hsl(var(--text-muted))] 
                         focus:ring-2 focus:ring-[hsl(var(--accent)/0.4)] focus:border-[hsl(var(--accent))] 
                         outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
            />
            <p className="mt-1.5 text-xs text-[hsl(var(--text-muted))]">
              10-digit Indian mobile number (optional but recommended)
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-[hsl(var(--border))] flex gap-4">
          <button
            onClick={onClose}
            disabled={loading}
            className={`flex-1 py-3 rounded-xl border border-[hsl(var(--border))] 
                       text-[hsl(var(--text-secondary))] font-medium transition
                       ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-[hsl(var(--accent)/0.1)]"}`}
          >
            Cancel
          </button>

          <button
            onClick={saveOrg}
            disabled={loading}
            className={`flex-1 py-3 rounded-xl text-white font-semibold transition shadow-md
                       ${loading 
                         ? "bg-[hsl(var(--accent)/0.6)] cursor-not-allowed" 
                         : "bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] active:bg-[hsl(var(--accent-dark)/0.9)]"}`}
          >
            {loading ? "Creating..." : "Create Organization"}
          </button>
        </div>
      </div>
    </>
  );
}
// // src/pages/organizations/AddCardsDrawer.jsx
// import { useState, useEffect } from "react";

// import api from "../../services/api";
// import {
//   X,
//   CreditCard,
//   Calendar,
//   Upload,
//   Wallet,
//   Smartphone,
// } from "lucide-react";
// import { successAlert, errorAlert } from "../../utils/alert";
// import { useAuth } from "../../context/AuthContext";

// export default function AddCardsDrawer({ organizationId, onClose, onSuccess }) {
//   const { cardPricing } = useAuth();

//   const [pricing, setPricing] = useState(null);

//   // const CARD_PRICE = cardPricing?.card_amount || 49;
//   // const MIN_CARDS = cardPricing?.min_card || 10;

//   const CARD_PRICE =
//     Number(pricing?.price_per_card) ||
//     Number(cardPricing?.price_per_card) ||
//     49;

//   const MIN_CARDS =
//     Number(pricing?.minimum_cards) || Number(cardPricing?.minimum_cards) || 10;

//   const [cards, setCards] = useState(0);

//   useEffect(() => {
//     if (MIN_CARDS) {
//       setCards(MIN_CARDS);
//     }
//   }, [MIN_CARDS]);

//   useEffect(() => {
//     const fetchPricing = async () => {
//       try {
//         const res = await api.get("/public/settings/card-pricing");

//         if (res.data?.data) {
//           setPricing(res.data.data);
//         }
//       } catch (err) {
//         console.error("Pricing load failed", err);
//       }
//     };

//     fetchPricing();
//   }, []);

//   const [days] = useState(30);
//   const [paymentType, setPaymentType] = useState("online");
//   const [paymentMethod, setPaymentMethod] = useState("upi");
//   const [proof, setProof] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const amount = cards * CARD_PRICE;

//   const save = async () => {
//     // Basic validation (keep same UI logic)
//     if (!organizationId) {
//       return errorAlert("Error", "Organization not selected");
//     }

//     if (cards < MIN_CARDS) {
//       return errorAlert("Invalid", `Minimum ${MIN_CARDS} cards required`);
//     }

//     if (!proof) {
//       return errorAlert("Required", "Upload payment acknowledgement");
//     }

//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("quantity", cards);
//       formData.append("payment_type", paymentType); // online / cash
//       formData.append("payment_mode", paymentMethod); // upi / card
//       formData.append("payment_proof", proof);

//       const res = await api.post(
//         `/orginazation-dashboard/organizations/${organizationId}/purchase-cards`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         },
//       );

//       if (res.data.success) {
//         successAlert("Success", res.data.message || "Cards added successfully");

//         onSuccess?.(); // refresh parent
//         onClose();
//       } else {
//         errorAlert("Error", res.data.message || "Failed to add cards");
//       }
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to add cards";
//       errorAlert("Error", msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* BACKDROP */}
//       <div
//         className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
//         onClick={onClose}
//       />

//       {/* DRAWER */}
//       <div className="fixed right-0 top-0 h-full w-full sm:w-[440px] bg-white z-50 shadow-2xl flex flex-col">
//         {/* HEADER */}
//         <div className="px-6 py-5 border-b flex justify-between items-center">
//           <div>
//             <h3 className="text-xl font-semibold">Add Cards</h3>
//             <p className="text-sm text-gray-500">
//               Purchase cards for organization
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 rounded-lg hover:bg-gray-100"
//             disabled={loading}
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* BODY */}
//         <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
//           {/* STEP 1 - Card Quantity */}
//           <Section title="Card Quantity">
//             <InputWithIcon
//               icon={<CreditCard size={18} />}
//               type="number"
//               value={cards}
//               min={1}
//               onChange={(e) => {
//                 const val = +e.target.value;
//                 setCards(val < 1 ? 1 : val);
//               }}
//               placeholder="Number of cards"
//               disabled={loading}
//             />
//           </Section>

//           {/* STEP 2 - Validity */}
//           <Section title="Validity">
//             <InputWithIcon
//               icon={<Calendar size={18} />}
//               value={`${days} days`}
//               disabled
//             />
//           </Section>

//           {/* STEP 3 - Payment Type */}
//           <Section title="Payment Type">
//             <div className="grid grid-cols-2 gap-4">
//               <RadioCard
//                 active={paymentType === "online"}
//                 onClick={() => !loading && setPaymentType("online")}
//                 icon={<Smartphone />}
//                 title="Online"
//                 desc="UPI / Card"
//               />
//               <RadioCard
//                 active={paymentType === "cash"}
//                 onClick={() => !loading && setPaymentType("cash")}
//                 icon={<Wallet />}
//                 title="Cash"
//                 desc="Offline payment"
//               />
//             </div>
//           </Section>

//           {/* STEP 4 - Online Method (only shown for online) */}
//           {paymentType === "online" && (
//             <Section title="Online Method">
//               <div className="flex gap-3">
//                 <Pill
//                   active={paymentMethod === "upi"}
//                   onClick={() => !loading && setPaymentMethod("upi")}
//                 >
//                   UPI
//                 </Pill>
//                 <Pill
//                   active={paymentMethod === "card"}
//                   onClick={() => !loading && setPaymentMethod("card")}
//                 >
//                   Card
//                 </Pill>
//               </div>
//             </Section>
//           )}

//           {/* STEP 5 - Payment Proof */}
//           <Section title="Payment Proof">
//             <label
//               className={`block border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition
//                 ${loading ? "opacity-60 cursor-not-allowed" : "hover:border-indigo-500"}`}
//             >
//               <Upload className="mx-auto text-gray-400 mb-2" />
//               <p className="text-sm text-gray-600">
//                 {proof ? proof.name : "Upload payment acknowledgement image"}
//               </p>
//               <input
//                 type="file"
//                 accept="image/png,image/jpeg,image/jpg"
//                 hidden
//                 disabled={loading}
//                 onChange={(e) => {
//                   const file = e.target.files?.[0];
//                   if (!file) return;

//                   if (!file.type.startsWith("image/")) {
//                     errorAlert("Invalid file", "Only image files are allowed");
//                     return;
//                   }

//                   if (file.size > 2 * 1024 * 1024) {
//                     errorAlert("Too large", "Image must be under 2MB");
//                     return;
//                   }

//                   setProof(file);
//                 }}
//               />
//             </label>
//           </Section>

//           {/* SUMMARY */}
//           <div className="bg-gradient-to-br from-indigo-50 to-white border rounded-2xl p-5">
//             <div className="flex justify-between text-sm text-gray-600">
//               <span>Price per card</span>
//               <span>₹{CARD_PRICE}</span>
//             </div>
//             <div className="flex justify-between mt-2">
//               <span className="font-semibold">Total Amount</span>
//               <span className="text-2xl font-bold text-indigo-600">
//                 ₹{amount.toLocaleString("en-IN")}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* FOOTER */}
//         <div className="px-6 py-4 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             disabled={loading}
//             className={`w-1/2 py-3 rounded-xl border transition
//               ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-gray-50"}`}
//           >
//             Cancel
//           </button>
//           <button
//             onClick={save}
//             disabled={loading}
//             className={`w-1/2 py-3 rounded-xl text-white font-medium transition
//               ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
//           >
//             {loading ? "Processing..." : "Confirm Payment"}
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// /* ---------------- UI HELPERS (unchanged) ---------------- */

// function Section({ title, children }) {
//   return (
//     <div>
//       <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}</h4>
//       {children}
//     </div>
//   );
// }

// function InputWithIcon({ icon, ...props }) {
//   return (
//     <div className="relative">
//       <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
//         {icon}
//       </div>
//       <input
//         {...props}
//         className="w-full pl-10 pr-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
//       />
//     </div>
//   );
// }

// function RadioCard({ active, icon, title, desc, onClick }) {
//   return (
//     <div
//       onClick={onClick}
//       className={`cursor-pointer p-4 rounded-xl border transition
//         ${
//           active
//             ? "border-indigo-500 bg-indigo-50 shadow"
//             : "border-gray-200 hover:border-indigo-300"
//         }`}
//     >
//       <div className="flex items-center gap-3">
//         <div
//           className={`p-2 rounded-lg ${
//             active ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
//           }`}
//         >
//           {icon}
//         </div>
//         <div>
//           <p className="font-medium">{title}</p>
//           <p className="text-xs text-gray-500">{desc}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Pill({ active, children, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`px-4 py-2 rounded-full text-sm border transition
//         ${
//           active
//             ? "bg-indigo-600 text-white border-indigo-600"
//             : "bg-white hover:bg-gray-50 border-gray-300"
//         }`}
//     >
//       {children}
//     </button>
//   );
// }


// // src/pages/organizations/AddCardsDrawer.jsx
// import { useState, useEffect } from "react";
// import api from "../../services/api";
// import {
//   X,
//   CreditCard,
//   Calendar,
//   Upload,
//   Wallet,
//   Smartphone,
// } from "lucide-react";
// import { successAlert, errorAlert } from "../../utils/alert";
// import { useAuth } from "../../context/AuthContext";

// export default function AddCardsDrawer({ organizationId, onClose, onSuccess }) {
//   const { cardPricing } = useAuth();

//   const [pricing, setPricing] = useState(null);

//   const CARD_PRICE =
//     Number(pricing?.price_per_card) ||
//     Number(cardPricing?.price_per_card) ||
//     49;

//   const MIN_CARDS =
//     Number(pricing?.minimum_cards) || Number(cardPricing?.minimum_cards) || 10;

//   const [cards, setCards] = useState(0);
//   const [days] = useState(30);
//   const [paymentType, setPaymentType] = useState("online");
//   const [paymentMethod, setPaymentMethod] = useState("upi");
//   const [proof, setProof] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (MIN_CARDS) setCards(MIN_CARDS);
//   }, [MIN_CARDS]);

//   useEffect(() => {
//     const fetchPricing = async () => {
//       try {
//         const res = await api.get("/public/settings/card-pricing");
//         if (res.data?.data) setPricing(res.data.data);
//       } catch (err) {
//         console.error("Pricing fetch failed:", err);
//       }
//     };
//     fetchPricing();
//   }, []);

//   const amount = cards * CARD_PRICE;

//   const save = async () => {
//     if (!organizationId) return errorAlert("Error", "Organization not selected");
//     if (cards < MIN_CARDS) return errorAlert("Invalid", `Minimum ${MIN_CARDS} cards required`);
//     if (!proof) return errorAlert("Required", "Upload payment proof");

//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("quantity", cards);
//       formData.append("payment_type", paymentType);
//       formData.append("payment_mode", paymentMethod);
//       formData.append("payment_proof", proof);

//       const res = await api.post(
//         `/orginazation-dashboard/organizations/${organizationId}/purchase-cards`,
//         formData,
//         { headers: { "Content-Type": "multipart/form-data" } }
//       );

//       if (res.data.success) {
//         successAlert("Success", res.data.message || "Cards added successfully");
//         onSuccess?.();
//         onClose();
//       } else {
//         errorAlert("Error", res.data.message || "Failed to add cards");
//       }
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to add cards";
//       errorAlert("Error", msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* Backdrop */}
//       <div
//         className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
//         onClick={onClose}
//       />

//       {/* Drawer */}
//       <div className="fixed right-0 top-0 h-full w-full sm:w-[440px] md:w-[480px] bg-white dark:bg-slate-900 z-50 shadow-2xl flex flex-col transition-colors duration-300">
//         {/* Header */}
//         <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
//           <div>
//             <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
//               Add Cards
//             </h3>
//             <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
//               Purchase digital cards for this organization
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

//         {/* Body */}
//         <div className="flex-1 overflow-y-auto px-6 py-8 space-y-10">
//           {/* Card Quantity */}
//           <Section title="Number of Cards">
//             <InputWithIcon
//               icon={<CreditCard size={20} />}
//               type="number"
//               value={cards}
//               min={1}
//               onChange={(e) => {
//                 const val = +e.target.value;
//                 setCards(val < 1 ? 1 : val);
//               }}
//               placeholder="Enter quantity"
//               disabled={loading}
//             />
//           </Section>

//           {/* Validity */}
//           <Section title="Validity Period">
//             <InputWithIcon
//               icon={<Calendar size={20} />}
//               value={`${days} days`}
//               disabled
//               className="bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
//             />
//           </Section>

//           {/* Payment Type */}
//           <Section title="Payment Type">
//             <div className="grid grid-cols-2 gap-4">
//               <RadioCard
//                 active={paymentType === "online"}
//                 onClick={() => !loading && setPaymentType("online")}
//                 icon={<Smartphone size={20} />}
//                 title="Online Payment"
//                 desc="UPI, Card, Netbanking"
//               />
//               <RadioCard
//                 active={paymentType === "cash"}
//                 onClick={() => !loading && setPaymentType("cash")}
//                 icon={<Wallet size={20} />}
//                 title="Cash / Offline"
//                 desc="Bank transfer or cash"
//               />
//             </div>
//           </Section>

//           {/* Online Method */}
//           {paymentType === "online" && (
//             <Section title="Payment Method">
//               <div className="flex gap-3 flex-wrap">
//                 <Pill
//                   active={paymentMethod === "upi"}
//                   onClick={() => !loading && setPaymentMethod("upi")}
//                 >
//                   UPI
//                 </Pill>
//                 <Pill
//                   active={paymentMethod === "card"}
//                   onClick={() => !loading && setPaymentMethod("card")}
//                 >
//                   Credit/Debit Card
//                 </Pill>
//               </div>
//             </Section>
//           )}

//           {/* Payment Proof */}
//           <Section title="Payment Proof">
//             <label
//               className={`block border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all
//                 ${loading 
//                   ? "opacity-50 cursor-not-allowed border-slate-300 dark:border-slate-600" 
//                   : "border-slate-300 dark:border-slate-600 hover:border-orange-500 dark:hover:border-orange-500 hover:bg-orange-50/30 dark:hover:bg-orange-950/20"}`}
//             >
//               <Upload className="mx-auto text-slate-400 dark:text-slate-500 mb-3" size={32} />
//               <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
//                 {proof ? proof.name : "Click to upload payment proof (image)"}
//               </p>
//               <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
//                 PNG, JPG or JPEG • Max 2MB
//               </p>
//               <input
//                 type="file"
//                 accept="image/png,image/jpeg,image/jpg"
//                 hidden
//                 disabled={loading}
//                 onChange={(e) => {
//                   const file = e.target.files?.[0];
//                   if (!file) return;
//                   if (!file.type.startsWith("image/")) {
//                     errorAlert("Invalid", "Only image files allowed");
//                     return;
//                   }
//                   if (file.size > 2 * 1024 * 1024) {
//                     errorAlert("Too large", "Image must be under 2MB");
//                     return;
//                   }
//                   setProof(file);
//                 }}
//               />
//             </label>
//           </Section>

//           {/* Summary */}
//           <div className="bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/30 dark:to-slate-900 border border-orange-200 dark:border-orange-900/50 rounded-2xl p-6">
//             <div className="flex justify-between items-center text-sm text-slate-600 dark:text-slate-400 mb-3">
//               <span>Price per card</span>
//               <span className="font-medium">₹{CARD_PRICE.toLocaleString("en-IN")}</span>
//             </div>
//             <div className="flex justify-between items-center">
//               <span className="text-base font-semibold text-slate-900 dark:text-slate-100">
//                 Total Amount
//               </span>
//               <span className="text-2xl md:text-3xl font-bold text-orange-600 dark:text-orange-400">
//                 ₹{amount.toLocaleString("en-IN")}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-5 border-t border-slate-200 dark:border-slate-700 flex gap-4">
//           <button
//             onClick={onClose}
//             disabled={loading}
//             className={`flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium transition
//               ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}
//           >
//             Cancel
//           </button>

//           <button
//             onClick={save}
//             disabled={loading}
//             className={`flex-1 py-3 rounded-xl text-white font-semibold transition shadow-md
//               ${loading 
//                 ? "bg-orange-400 cursor-not-allowed" 
//                 : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"}`}
//           >
//             {loading ? (
//               <span className="flex items-center justify-center gap-2">
//                 <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
//                 </svg>
//                 Processing...
//               </span>
//             ) : (
//               "Confirm & Pay"
//             )}
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// /* ────────────────────────────────────────────────
//    Reusable UI Helpers (updated with dark mode)
// ───────────────────────────────────────────────── */

// function Section({ title, children }) {
//   return (
//     <div>
//       <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
//         {title}
//       </h4>
//       {children}
//     </div>
//   );
// }

// function InputWithIcon({ icon, className = "", ...props }) {
//   return (
//     <div className="relative">
//       <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
//         {icon}
//       </div>
//       <input
//         {...props}
//         className={`w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-600 
//                    bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 
//                    focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition
//                    disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
//       />
//     </div>
//   );
// }

// function RadioCard({ active, icon, title, desc, onClick }) {
//   return (
//     <div
//       onClick={onClick}
//       className={`cursor-pointer p-5 rounded-2xl border transition-all duration-200
//         ${active
//           ? "border-orange-500 bg-orange-50 dark:bg-orange-950/30 shadow-md"
//           : "border-slate-200 dark:border-slate-700 hover:border-orange-400 dark:hover:border-orange-500 hover:bg-orange-50/50 dark:hover:bg-orange-950/20"}`}
//     >
//       <div className="flex items-center gap-4">
//         <div
//           className={`p-3 rounded-xl ${
//             active ? "bg-orange-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
//           }`}
//         >
//           {icon}
//         </div>
//         <div>
//           <p className="font-semibold text-slate-900 dark:text-slate-100">{title}</p>
//           <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{desc}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Pill({ active, children, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`px-6 py-2.5 rounded-full text-sm font-medium border transition-all
//         ${active
//           ? "bg-orange-600 text-white border-orange-600 shadow-sm"
//           : "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:border-orange-400"}`}
//     >
//       {children}
//     </button>
//   );
// }

// src/pages/organizations/AddCardsDrawer.jsx
import { useState, useEffect } from "react";
import api from "../../services/api";
import {
  X,
  CreditCard,
  Calendar,
  Upload,
  Wallet,
  Smartphone,
} from "lucide-react";
import { successAlert, errorAlert } from "../../utils/alert";
import { useAuth } from "../../context/AuthContext";

export default function AddCardsDrawer({ organizationId, onClose, onSuccess }) {
  const { cardPricing } = useAuth();

  const [pricing, setPricing] = useState(null);

  const CARD_PRICE =
    Number(pricing?.price_per_card) ||
    Number(cardPricing?.price_per_card) ||
    49;

  const MIN_CARDS =
    Number(pricing?.minimum_cards) || Number(cardPricing?.minimum_cards) || 10;

  const [cards, setCards] = useState(0);
  const [days] = useState(30);
  const [paymentType, setPaymentType] = useState("online");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [proof, setProof] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (MIN_CARDS) setCards(MIN_CARDS);
  }, [MIN_CARDS]);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await api.get("/public/settings/card-pricing");
        if (res.data?.data) setPricing(res.data.data);
      } catch (err) {
        console.error("Pricing fetch failed:", err);
      }
    };
    fetchPricing();
  }, []);

  const amount = cards * CARD_PRICE;

  const save = async () => {
    if (!organizationId) return errorAlert("Error", "Organization not selected");
    if (cards < MIN_CARDS) return errorAlert("Invalid", `Minimum ${MIN_CARDS} cards required`);
    if (!proof) return errorAlert("Required", "Upload payment proof");

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("quantity", cards);
      formData.append("payment_type", paymentType);
      formData.append("payment_mode", paymentMethod);
      formData.append("payment_proof", proof);

      const res = await api.post(
        `/orginazation-dashboard/organizations/${organizationId}/purchase-cards`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.success) {
        successAlert("Success", res.data.message || "Cards added successfully");
        onSuccess?.();
        onClose();
      } else {
        errorAlert("Error", res.data.message || "Failed to add cards");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to add cards";
      errorAlert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-[440px] md:w-[480px] bg-[hsl(var(--card-bg))] z-50 shadow-2xl flex flex-col border-l border-[hsl(var(--border))] transition-colors duration-300">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex justify-between items-center bg-[hsl(var(--bg-secondary)/0.6)]">
          <div>
            <h3 className="text-xl font-semibold text-[hsl(var(--text-primary))]">
              Add Cards
            </h3>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-0.5">
              Purchase digital cards for this organization
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="p-2.5 rounded-full hover:bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--text-secondary))] transition disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-10">
          {/* Card Quantity */}
          <Section title="Number of Cards">
            <InputWithIcon
              icon={<CreditCard size={20} />}
              type="number"
              value={cards}
              min={1}
              onChange={(e) => {
                const val = +e.target.value;
                setCards(val < 1 ? 1 : val);
              }}
              placeholder="Enter quantity"
              disabled={loading}
            />
          </Section>

          {/* Validity */}
          <Section title="Validity Period">
            <InputWithIcon
              icon={<Calendar size={20} />}
              value={`${days} days`}
              disabled
              className="bg-[hsl(var(--bg-secondary))] cursor-not-allowed text-[hsl(var(--text-muted))]"
            />
          </Section>

          {/* Payment Type */}
          <Section title="Payment Type">
            <div className="grid grid-cols-2 gap-4">
              <RadioCard
                active={paymentType === "online"}
                onClick={() => !loading && setPaymentType("online")}
                icon={<Smartphone size={20} />}
                title="Online Payment"
                desc="UPI, Card, Netbanking"
              />
              <RadioCard
                active={paymentType === "cash"}
                onClick={() => !loading && setPaymentType("cash")}
                icon={<Wallet size={20} />}
                title="Cash / Offline"
                desc="Bank transfer or cash"
              />
            </div>
          </Section>

          {/* Online Method */}
          {paymentType === "online" && (
            <Section title="Payment Method">
              <div className="flex gap-3 flex-wrap">
                <Pill
                  active={paymentMethod === "upi"}
                  onClick={() => !loading && setPaymentMethod("upi")}
                >
                  UPI
                </Pill>
                <Pill
                  active={paymentMethod === "card"}
                  onClick={() => !loading && setPaymentMethod("card")}
                >
                  Credit/Debit Card
                </Pill>
              </div>
            </Section>
          )}

          {/* Payment Proof */}
          <Section title="Payment Proof">
            <label
              className={`block border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200
                ${loading 
                  ? "opacity-50 cursor-not-allowed border-[hsl(var(--border))]" 
                  : "border-[hsl(var(--border))] hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)]"}`}
            >
              <Upload className="mx-auto text-[hsl(var(--text-muted))] mb-3" size={32} />
              <p className="text-sm font-medium text-[hsl(var(--text-primary))]">
                {proof ? proof.name : "Click to upload payment proof (image)"}
              </p>
              <p className="text-xs text-[hsl(var(--text-muted))] mt-1">
                PNG, JPG or JPEG • Max 2MB
              </p>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                hidden
                disabled={loading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (!file.type.startsWith("image/")) {
                    errorAlert("Invalid", "Only image files allowed");
                    return;
                  }
                  if (file.size > 2 * 1024 * 1024) {
                    errorAlert("Too large", "Image must be under 2MB");
                    return;
                  }
                  setProof(file);
                }}
              />
            </label>
          </Section>

          {/* Summary */}
          <div className="bg-[hsl(var(--accent)/0.08)] border border-[hsl(var(--accent)/0.3)] rounded-2xl p-6 space-y-4">
            <div className="flex justify-between text-sm text-[hsl(var(--text-muted))]">
              <span>Price per card</span>
              <span className="font-medium">₹{CARD_PRICE.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base font-semibold text-[hsl(var(--text-primary))]">
                Total Amount
              </span>
              <span className="text-2xl md:text-3xl font-bold text-[hsl(var(--accent))]">
                ₹{amount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-[hsl(var(--border))] flex gap-4 bg-[hsl(var(--bg-secondary)/0.6)]">
          <button
            onClick={onClose}
            disabled={loading}
            className={`flex-1 py-3 rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))] font-medium transition
              ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-[hsl(var(--accent)/0.1)]"}`}
          >
            Cancel
          </button>

          <button
            onClick={save}
            disabled={loading}
            className={`flex-1 py-3 rounded-xl text-white font-semibold transition shadow-md
              ${loading 
                ? "bg-[hsl(var(--accent)/0.6)] cursor-not-allowed opacity-70" 
                : "bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] active:bg-[hsl(var(--accent-dark)/0.9)]"}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
                </svg>
                Processing...
              </span>
            ) : (
              "Confirm & Pay"
            )}
          </button>
        </div>
      </div>
    </>
  );
}

/* ────────────────────────────────────────────────
   Reusable UI Helpers (dark/light mode ready)
───────────────────────────────────────────────── */

function Section({ title, children }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-[hsl(var(--text-primary))] mb-3">
        {title}
      </h4>
      {children}
    </div>
  );
}

function InputWithIcon({ icon, className = "", ...props }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--text-muted))]">
        {icon}
      </div>
      <input
        {...props}
        className={`w-full pl-12 pr-4 py-3.5 rounded-xl border border-[hsl(var(--border))] 
                   bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] 
                   placeholder-[hsl(var(--text-muted))] 
                   focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                   outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      />
    </div>
  );
}

function RadioCard({ active, icon, title, desc, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer p-5 rounded-2xl border transition-all duration-200
        ${active
          ? "border-[hsl(var(--accent))] bg-[hsl(var(--accent)/0.08)] shadow-md"
          : "border-[hsl(var(--border))] hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)]"}`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`p-3 rounded-xl ${
            active ? "bg-[hsl(var(--accent))] text-white" : "bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-muted))]"
          }`}
        >
          {icon}
        </div>
        <div>
          <p className="font-semibold text-[hsl(var(--text-primary))]">{title}</p>
          <p className="text-sm text-[hsl(var(--text-muted))] mt-0.5">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function Pill({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2.5 rounded-full text-sm font-medium border transition-all
        ${active
          ? "bg-[hsl(var(--accent))] text-white border-[hsl(var(--accent))] shadow-sm"
          : "border-[hsl(var(--border))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.08)] hover:border-[hsl(var(--accent))]"}`}
    >
      {children}
    </button>
  );
}
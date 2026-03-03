// // src/pages/settings/Settings.jsx
// import { User, Palette, IndianRupee } from "lucide-react";
// import { useEffect, useState } from "react";
// import AdminLayout from "../../components/layout/AdminLayout";
// import { successAlert, errorAlert } from "../../utils/alert";
// import { useAuth } from "../../context/AuthContext";
// import Loader from "../../components/Loader";
// import { setFavicon, resetFavicon } from "../../utils/favicon";
// import api from "../../services/api";

// export default function Settings() {
//   const { user: authUser, branding: authBranding, updateBranding } = useAuth();

//   const [activeTab, setActiveTab] = useState("profile");
//   const [saving, setSaving] = useState(false);

//   // Profile
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   // Branding
//   const [brandName, setBrandName] = useState("One Desk Digital");
//   const [logoPreview, setLogoPreview] = useState("/logo.jpeg");
//   const [faviconPreview, setFaviconPreview] = useState("/favicon.ico");
//   const [logoFile, setLogoFile] = useState(null);
//   const [faviconFile, setFaviconFile] = useState(null);

//   // Pricing
//   const [cardAmount, setCardAmount] = useState("");
//   const [minCard, setMinCard] = useState("");

//   const tabs = [
//     { key: "profile", label: "Profile", icon: User },
//     { key: "branding", label: "Branding", icon: Palette },
//     { key: "pricing", label: "Card Pricing", icon: IndianRupee },
//   ];

//   // Load Initial Data
//   useEffect(() => {
//     setName(authUser?.name || "");
//     setEmail(authUser?.email || "");

//     // Branding (local)
//     // const savedBranding = JSON.parse(localStorage.getItem("branding") || "{}");

//     const savedBranding =
//       JSON.parse(localStorage.getItem("branding") || "null") || {};
//     setBrandName(
//       savedBranding.brand_name ||
//         authBranding?.brand_name ||
//         "One Desk Digital",
//     );
//     setLogoPreview(savedBranding.logo || authBranding?.logo || "/logo.jpeg");
//     setFaviconPreview(
//       savedBranding.favicon || authBranding?.favicon || "/favicon.ico",
//     );

//     if (savedBranding.favicon || authBranding?.favicon) {
//       setFavicon(savedBranding.favicon || authBranding.favicon);
//     }

//     fetchPricing(); // backend pricing
//   }, []);

//   // Fetch Pricing
//   const fetchPricing = async () => {
//     try {
//       const res = await api.get("/orginazation-dashboard/card-pricing");
//       if (res.data?.data) {
//         setCardAmount(res.data.data.price_per_card || "");
//         setMinCard(res.data.data.minimum_cards || "");
//       }
//     } catch (err) {
//       console.error("Pricing fetch error:", err);
//     }
//   };

//   // Save Pricing
//   const handleSavePricing = async () => {
//     if (!cardAmount || !minCard) {
//       errorAlert("Validation Error", "Both fields are required");
//       return;
//     }

//     setSaving(true);

//     try {
//       await api.post("/orginazation-dashboard/card-pricing", {
//         price_per_card: Number(cardAmount),
//         minimum_cards: Number(minCard),
//       });

//       successAlert("Saved", "Card pricing updated successfully");
//       fetchPricing();
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to update pricing";
//       errorAlert("Error", msg);
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Save Profile (mock)
//   const handleProfileSave = () => {
//     if (password && password !== confirmPassword) {
//       errorAlert("Validation Error", "Passwords do not match");
//       return;
//     }

//     successAlert("Profile Updated", "Profile updated successfully");
//     setPassword("");
//     setConfirmPassword("");
//   };

//   // Save Branding (local only)
//   const handleSaveBranding = async () => {
//     if (!brandName) {
//       errorAlert("Validation Error", "Brand name is required");
//       return;
//     }

//     setSaving(true);

//     try {
//       const formData = new FormData();
//       formData.append("brand_name", brandName);

//       if (logoFile) formData.append("logo", logoFile);
//       if (faviconFile) formData.append("favicon", faviconFile);

//       const res = await api.post("/orginazation-dashboard/branding", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       console.log("Branding response:", res.data);

//       if (res.data?.success === false) {
//         errorAlert("Error", res.data.message);
//         return;
//       }

//       // 🔥 IMPORTANT PART
//       if (res.data?.data) {
//         updateBranding(res.data.data); // ✅ UPDATE CONTEXT
//         setLogoPreview(res.data.data.logo);
//         setFaviconPreview(res.data.data.favicon);

//         if (res.data.data.favicon) {
//           setFavicon(res.data.data.favicon);
//         }
//       }

//       successAlert("Success", res.data.message || "Branding updated");
//     } catch (err) {
//       console.log("Branding error:", err.response?.data);

//       errorAlert(
//         "Error",
//         err.response?.data?.message || "Failed to update branding",
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <AdminLayout>
//       <div className="mb-8">
//         <h2 className="text-2xl font-semibold text-slate-800">Settings</h2>
//         <p className="text-slate-500">
//           Manage your account and application preferences
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//         {/* SIDEBAR */}
//         <div className="bg-white rounded-2xl shadow-sm p-4">
//           {tabs.map((tab) => {
//             const Icon = tab.icon;
//             return (
//               <button
//                 key={tab.key}
//                 onClick={() => setActiveTab(tab.key)}
//                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2
//                 ${
//                   activeTab === tab.key
//                     ? "bg-indigo-600 text-white shadow"
//                     : "text-slate-700 hover:bg-slate-100"
//                 }`}
//               >
//                 <Icon size={18} />
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>

//         {/* CONTENT */}
//         <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm p-8">
//           <Loader show={saving} text="Saving..." />

//           {/* PROFILE */}
//           {activeTab === "profile" && (
//             <section>
//               <h3 className="text-lg font-semibold mb-6">Profile Settings</h3>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <Input
//                   label="Admin Name"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//                 <Input
//                   label="Email Address"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//                 <Input
//                   label="New Password"
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//                 <Input
//                   label="Confirm Password"
//                   type="password"
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                 />
//               </div>

//               <PrimaryButton className="mt-8" onClick={handleProfileSave}>
//                 Save Profile
//               </PrimaryButton>
//             </section>
//           )}

//           {/* BRANDING */}
//           {activeTab === "branding" && (
//             <section className="space-y-8">
//               <div>
//                 <h3 className="text-lg font-semibold">Branding</h3>
//                 <p className="text-sm text-slate-500">
//                   Customize your organization branding
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {/* LOGO */}
//                 <div className="rounded-xl border bg-white p-5">
//                   <h4 className="font-medium mb-4">Brand Logo</h4>

//                   <div className="flex items-center gap-4">
//                     <div className="h-20 w-20 rounded-lg border border-dashed flex items-center justify-center overflow-hidden bg-slate-50">
//                       {logoPreview ? (
//                         <img
//                           src={logoPreview}
//                           alt="Brand Logo"
//                           className="h-full w-full object-contain"
//                         />
//                       ) : (
//                         <span className="text-xs text-slate-400">No Logo</span>
//                       )}
//                     </div>

//                     <label className="cursor-pointer">
//                       <input
//                         type="file"
//                         accept="image/*"
//                         hidden
//                         onChange={(e) => {
//                           const file = e.target.files?.[0];
//                           if (!file) return;

//                           setLogoFile(file);
//                           setLogoPreview(URL.createObjectURL(file));
//                         }}
//                       />
//                       <span className="px-4 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white">
//                         Upload Logo
//                       </span>
//                     </label>
//                   </div>
//                 </div>

//                 {/* FAVICON */}
//                 <div className="rounded-xl border bg-white p-5">
//                   <h4 className="font-medium mb-4">Favicon</h4>

//                   <div className="flex items-center gap-4">
//                     <div className="h-12 w-12 rounded border border-dashed flex items-center justify-center overflow-hidden bg-slate-50">
//                       {faviconPreview ? (
//                         <img
//                           src={faviconPreview}
//                           alt="Favicon"
//                           className="h-full w-full object-contain"
//                         />
//                       ) : (
//                         <span className="text-[10px] text-slate-400">
//                           Default
//                         </span>
//                       )}
//                     </div>

//                     <label className="cursor-pointer">
//                       <input
//                         type="file"
//                         accept=".ico,image/png,image/svg+xml"
//                         hidden
//                         onChange={(e) => {
//                           const file = e.target.files?.[0];
//                           if (!file) return;

//                           setFaviconFile(file);
//                           setFaviconPreview(URL.createObjectURL(file));
//                         }}
//                       />
//                       <span className="px-4 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-900 text-white">
//                         Upload Favicon
//                       </span>
//                     </label>
//                   </div>

//                   <div className="flex items-center justify-between mt-3">
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setFaviconPreview("/favicon.ico");
//                         setFaviconFile(null);
//                       }}
//                       className="text-xs text-red-600 hover:underline"
//                     >
//                       Restore default
//                     </button>
//                     <span className="text-xs text-slate-400">
//                       32×32 PNG or ICO
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* BRAND NAME */}
//               <div className="max-w-xl">
//                 <Input
//                   label="Brand Name"
//                   value={brandName}
//                   onChange={(e) => setBrandName(e.target.value)}
//                 />
//               </div>

//               {/* SAVE BUTTON */}
//               <div className="flex justify-end border-t pt-6">
//                 <button
//                   type="button"
//                   onClick={handleSaveBranding}
//                   disabled={saving}
//                   className={`px-6 py-2 rounded-lg font-medium flex items-center gap-2
//           ${
//             saving
//               ? "bg-indigo-400 cursor-not-allowed"
//               : "bg-indigo-600 hover:bg-indigo-700"
//           }
//           text-white`}
//                 >
//                   {saving && (
//                     <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   )}
//                   {saving ? "Saving..." : "Save Branding"}
//                 </button>
//               </div>
//             </section>
//           )}

//           {/* PRICING */}
//           {activeTab === "pricing" && (
//             <section>
//               <h3 className="text-lg font-semibold mb-6">Card Pricing</h3>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl">
//                 <Input
//                   label="Price per card (₹)"
//                   type="number"
//                   value={cardAmount}
//                   onChange={(e) => setCardAmount(e.target.value)}
//                 />
//                 <Input
//                   label="Minimum cards"
//                   type="number"
//                   value={minCard}
//                   onChange={(e) => setMinCard(e.target.value)}
//                 />
//               </div>

//               <PrimaryButton className="mt-8" onClick={handleSavePricing}>
//                 Save Pricing
//               </PrimaryButton>
//             </section>
//           )}
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }

// function Input({ label, type = "text", value, onChange, ...props }) {
//   return (
//     <div>
//       <label className="block text-sm font-medium text-slate-700 mb-1">
//         {label}
//       </label>
//       <input
//         type={type}
//         value={value}
//         onChange={onChange}
//         className="w-full rounded-xl border border-slate-300 px-4 py-2.5
//                    focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//         {...props}
//       />
//     </div>
//   );
// }

// function PrimaryButton({ children, className = "", ...props }) {
//   return (
//     <button
//       type="button"
//       className={`inline-flex items-center justify-center
//         px-6 py-2.5 rounded-xl
//         bg-indigo-600 text-white text-sm font-semibold
//         hover:bg-indigo-700 transition shadow
//         disabled:opacity-60 disabled:cursor-not-allowed
//         ${className}`}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }


// src/pages/settings/Settings.jsx
import { User, Palette, IndianRupee, Save, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { successAlert, errorAlert } from "../../utils/alert";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import { setFavicon, resetFavicon } from "../../utils/favicon";
import api from "../../services/api";

const ORANGE = "#ea580c";
const ORANGE_DARK = "#c2410c";
const ORANGE_LIGHT = "#f97316";
const ORANGE_BG = "#ea580c10"; // subtle background tint

export default function Settings() {
  const { user: authUser, branding: authBranding, updateBranding } = useAuth();

  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);

  // Profile
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Branding
  const [brandName, setBrandName] = useState("One Desk Digital");
  const [logoPreview, setLogoPreview] = useState("/logo.jpeg");
  const [faviconPreview, setFaviconPreview] = useState("/favicon.ico");
  const [logoFile, setLogoFile] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);

  // Pricing
  const [cardAmount, setCardAmount] = useState("");
  const [minCard, setMinCard] = useState("");

  const tabs = [
    { key: "profile", label: "Profile", icon: User },
    { key: "branding", label: "Branding", icon: Palette },
    { key: "pricing", label: "Card Pricing", icon: IndianRupee },
  ];

  useEffect(() => {
    setName(authUser?.name || "");
    setEmail(authUser?.email || "");

    const savedBranding = JSON.parse(localStorage.getItem("branding") || "{}") || {};

    setBrandName(
      savedBranding.brand_name ||
        authBranding?.brand_name ||
        "One Desk Digital"
    );
    setLogoPreview(savedBranding.logo || authBranding?.logo || "/logo.jpeg");
    setFaviconPreview(
      savedBranding.favicon || authBranding?.favicon || "/favicon.ico"
    );

    if (savedBranding.favicon || authBranding?.favicon) {
      setFavicon(savedBranding.favicon || authBranding.favicon);
    }

    fetchPricing();
  }, []);

  const fetchPricing = async () => {
    try {
      const res = await api.get("/orginazation-dashboard/card-pricing");
      if (res.data?.data) {
        setCardAmount(res.data.data.price_per_card || "");
        setMinCard(res.data.data.minimum_cards || "");
      }
    } catch (err) {
      console.error("Pricing fetch error:", err);
    }
  };

  const handleSavePricing = async () => {
    if (!cardAmount || !minCard) {
      errorAlert("Validation Error", "Both fields are required");
      return;
    }
    setSaving(true);
    try {
      await api.post("/orginazation-dashboard/card-pricing", {
        price_per_card: Number(cardAmount),
        minimum_cards: Number(minCard),
      });
      successAlert("Saved", "Card pricing updated successfully");
      fetchPricing();
    } catch (err) {
      errorAlert("Error", err.response?.data?.message || "Failed to update pricing");
    } finally {
      setSaving(false);
    }
  };

  const handleProfileSave = () => {
    if (password && password !== confirmPassword) {
      errorAlert("Validation Error", "Passwords do not match");
      return;
    }
    successAlert("Profile Updated", "Profile updated successfully");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSaveBranding = async () => {
    if (!brandName.trim()) {
      errorAlert("Validation Error", "Brand name is required");
      return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("brand_name", brandName.trim());
      if (logoFile) formData.append("logo", logoFile);
      if (faviconFile) formData.append("favicon", faviconFile);

      const res = await api.post("/orginazation-dashboard/branding", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data?.success === false) {
        errorAlert("Error", res.data.message);
        return;
      }

      if (res.data?.data) {
        updateBranding(res.data.data);
        setLogoPreview(res.data.data.logo);
        setFaviconPreview(res.data.data.favicon);
        if (res.data.data.favicon) {
          setFavicon(res.data.data.favicon);
        }
        localStorage.setItem("branding", JSON.stringify(res.data.data));
      }

      successAlert("Success", "Branding updated successfully");
    } catch (err) {
      errorAlert("Error", err.response?.data?.message || "Failed to update branding");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-8">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Settings</h2>
          <p className="text-muted-foreground mt-1">
            Manage your account, appearance and pricing preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar – vivid orange active state */}
          <div className="lg:col-span-3">
            <div className="card p-3 space-y-1.5 sticky top-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.key;

                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200
                      ${
                        isActive
                          ? "bg-[#ea580c] text-white shadow-md font-semibold"
                          : "text-muted-foreground hover:bg-[#ea580c10] hover:text-foreground"
                      }
                    `}
                  >
                    <Icon size={18} className={isActive ? "text-white" : ""} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            <div className="card p-6 md:p-8">
              <Loader show={saving} text="Saving changes..." />

              {/* PROFILE TAB */}
              {activeTab === "profile" && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Profile Settings</h3>
                    <p className="text-muted-foreground mt-1 text-sm">
                      Update your personal information
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Admin Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                        disabled
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">New Password</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                        placeholder="Leave blank to keep current"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Confirm Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleProfileSave}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-8 py-2.5 rounded-xl font-medium text-white transition-all shadow-sm"
                      style={{
                        backgroundColor: saving ? ORANGE_DARK : ORANGE,
                        opacity: saving ? 0.7 : 1,
                      }}
                      onMouseEnter={(e) => !saving && (e.currentTarget.style.backgroundColor = ORANGE_DARK)}
                      onMouseLeave={(e) => !saving && (e.currentTarget.style.backgroundColor = ORANGE)}
                    >
                      <Save size={16} />
                      Save Profile
                    </button>
                  </div>
                </div>
              )}

              {/* BRANDING TAB */}
              {activeTab === "branding" && (
                <div className="space-y-10">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Branding</h3>
                    <p className="text-muted-foreground mt-1 text-sm">
                      Customize how your application appears to users
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Logo */}
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Brand Logo</h4>
                      <div className="flex items-center gap-6">
                        <div className="h-24 w-24 rounded-xl border border-border overflow-hidden bg-muted/30 flex items-center justify-center">
                          {logoPreview ? (
                            <img
                              src={logoPreview}
                              alt="Logo preview"
                              className="h-full w-full object-contain p-2"
                            />
                          ) : (
                            <span className="text-muted-foreground text-sm">No logo</span>
                          )}
                        </div>

                        <div className="space-y-3">
                          <label
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white cursor-pointer transition-all shadow-sm"
                            style={{
                              backgroundColor: ORANGE,
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = ORANGE_DARK)}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = ORANGE)}
                          >
                            <Upload size={16} />
                            <span>Upload Logo</span>
                            <input
                              type="file"
                              accept="image/*"
                              hidden
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  setLogoFile(file);
                                  setLogoPreview(URL.createObjectURL(file));
                                }
                              }}
                            />
                          </label>
                          <p className="text-xs text-muted-foreground">
                            Recommended: 512×512 PNG or SVG
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Favicon */}
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Favicon</h4>
                      <div className="flex items-center gap-6">
                        <div className="h-16 w-16 rounded-xl border border-border overflow-hidden bg-muted/30 flex items-center justify-center">
                          {faviconPreview ? (
                            <img
                              src={faviconPreview}
                              alt="Favicon preview"
                              className="h-full w-full object-contain p-2"
                            />
                          ) : (
                            <span className="text-muted-foreground text-xs">Default</span>
                          )}
                        </div>

                        <div className="space-y-3">
                          <label
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white cursor-pointer transition-all shadow-sm"
                            style={{
                              backgroundColor: ORANGE,
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = ORANGE_DARK)}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = ORANGE)}
                          >
                            <Upload size={16} />
                            <span>Upload Favicon</span>
                            <input
                              type="file"
                              accept=".ico,image/png,image/svg+xml"
                              hidden
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  setFaviconFile(file);
                                  setFaviconPreview(URL.createObjectURL(file));
                                }
                              }}
                            />
                          </label>

                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <button
                              type="button"
                              onClick={() => {
                                setFaviconPreview("/favicon.ico");
                                setFaviconFile(null);
                                resetFavicon();
                              }}
                              className="text-red-500 hover:underline"
                            >
                              Restore default
                            </button>
                            <span>32×32 PNG or ICO preferred</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Brand Name */}
                  <div className="max-w-md space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Brand Name</label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                      placeholder="Your organization name"
                    />
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <button
                      onClick={handleSaveBranding}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-10 py-2.5 rounded-xl font-medium text-white transition-all shadow-sm"
                      style={{
                        backgroundColor: saving ? ORANGE_DARK : ORANGE,
                        opacity: saving ? 0.7 : 1,
                      }}
                      onMouseEnter={(e) => !saving && (e.currentTarget.style.backgroundColor = ORANGE_DARK)}
                      onMouseLeave={(e) => !saving && (e.currentTarget.style.backgroundColor = ORANGE)}
                    >
                      {saving && (
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      )}
                      <Save size={16} />
                      Save Branding
                    </button>
                  </div>
                </div>
              )}

              {/* PRICING TAB */}
              {activeTab === "pricing" && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Card Pricing</h3>
                    <p className="text-muted-foreground mt-1 text-sm">
                      Set pricing rules for purchasing cards
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">
                        Price per card (₹)
                      </label>
                      <input
                        type="number"
                        value={cardAmount}
                        onChange={(e) => setCardAmount(e.target.value)}
                        className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                        min="1"
                        step="0.01"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">
                        Minimum cards per purchase
                      </label>
                      <input
                        type="number"
                        value={minCard}
                        onChange={(e) => setMinCard(e.target.value)}
                        className="input focus:ring-[#ea580c] focus:border-[#ea580c]/50"
                        min="1"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSavePricing}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-10 py-2.5 rounded-xl font-medium text-white transition-all shadow-sm"
                      style={{
                        backgroundColor: saving ? ORANGE_DARK : ORANGE,
                        opacity: saving ? 0.7 : 1,
                      }}
                      onMouseEnter={(e) => !saving && (e.currentTarget.style.backgroundColor = ORANGE_DARK)}
                      onMouseLeave={(e) => !saving && (e.currentTarget.style.backgroundColor = ORANGE)}
                    >
                      {saving && (
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      )}
                      <Save size={16} />
                      Save Pricing
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
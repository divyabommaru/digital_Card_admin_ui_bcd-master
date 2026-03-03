// //src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// const menu = [
//   { name: "Dashboard", path: "/", icon: "🏠" },
//   { name: "Organizations", path: "/organizations", icon: "🏢" },
//   { name: "Transactions", path: "/transactions", icon: "📦" },
//   { name: "Settings", path: "/settings", icon: "⚙️" },
// ];

// export default function Sidebar() {
//   const { user, branding } = useAuth();

//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl z-40">
//       <div className="h-full flex flex-col">
//         {/* Brand */}
//         <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
//           <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow overflow-hidden">
//             <img
//               src={branding?.logo || "/logo.jpeg"}
//               alt="Logo"
//               className="h-7 object-contain"
//             />
//           </div>

//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide">
//               {branding?.brand_name || "One Desk"}{" "}
//               <span className="text-indigo-400">Digital</span>
//             </h1>
//             <p className="text-xs text-white/60">{user?.role || "AAA"}</p>
//           </div>
//         </div>

//         {/* Menu */}
//         <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-4 py-3 rounded-xl transition-all
//                 ${
//                   isActive
//                     ? "bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg"
//                     : "hover:bg-white/10"
//                 }`
//               }
//             >
//               <span className="text-lg">{item.icon}</span>
//               <span className="font-medium">{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-white/10 text-xs text-white/60">
//           © 2026 {branding?.brand_name || "One Desk Digital"}. All rights
//           reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// const menu = [
//   { name: "Dashboard", path: "/", icon: "🏠" },
//   { name: "Organizations", path: "/organizations", icon: "🏢" },
//   { name: "Transactions", path: "/transactions", icon: "📦" },
//   { name: "Settings", path: "/settings", icon: "⚙️" },
// ];

// export default function Sidebar() {
//   const { user, branding } = useAuth();

//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xl z-40 border-r border-[var(--card-border)]">
//       <div className="h-full flex flex-col">
//         {/* Brand / Logo Area */}
//         <div className="px-6 py-5 border-b border-[var(--card-border)] flex items-center gap-3">
//           <div className="h-10 w-10 rounded-xl bg-[var(--accent-orange)] flex items-center justify-center shadow overflow-hidden">
//             <img
//               src={branding?.logo || "/logo.jpeg"}
//               alt="Logo"
//               className="h-7 object-contain"
//             />
//           </div>

//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide">
//               {branding?.brand_name || "One Desk"}{" "}
//               <span className="text-[var(--accent-orange)]">Digital</span>
//             </h1>
//             <p className="text-xs text-[var(--text-muted)]">{user?.role || "Admin"}</p>
//           </div>
//         </div>

//         {/* Menu */}
//         <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
//                 ${
//                   isActive
//                     ? "bg-[var(--accent-orange)]/10 text-[var(--accent-orange)] shadow-sm border border-[var(--accent-orange)]/30"
//                     : "hover:bg-[var(--accent-orange)]/5 text-[var(--text-secondary)]"
//                 }`
//               }
//             >
//               <span className="text-xl">{item.icon}</span>
//               <span className="font-medium">{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-[var(--card-border)] text-xs text-[var(--text-muted)]">
//           © 2026 {branding?.brand_name || "One Desk Digital"}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { LayoutDashboard, Building2, Receipt, Settings } from "lucide-react";

// const menu = [
//   { name: "Dashboard", path: "/", icon: "🏠" },
//   { name: "Organizations", path: "/organizations", icon: "🏢" },
//   { name: "Transactions", path: "/transactions", icon: "📦" },
//   { name: "Settings", path: "/settings", icon: "⚙️" },
// ];

// export default function Sidebar() {

  
//   const { user, branding } = useAuth();

//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xl z-40 border-r border-[var(--card-border)]">
//       <div className="h-full flex flex-col">
//         {/* Brand / Logo Area */}
//         <div className="px-6 py-5 border-b border-[var(--card-border)] flex items-center gap-3">
//           <div className="h-10 w-10 rounded-xl bg-[var(--accent-orange)] flex items-center justify-center shadow overflow-hidden">
//             <img
//               src={branding?.logo || "../assets/ONE Desk.svg"}
//               alt="Logo"
//               className="h-7 object-contain"
//             />
//           </div>

//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide">
//               {branding?.brand_name || "One Desk"}{" "}
//               <span className="text-[var(--accent-orange)]">Digital</span>
//             </h1>
//             <p className="text-xs text-[var(--text-muted)]">{user?.role || "Admin"}</p>
//           </div>
//         </div>

//         {/* Menu – ACTIVE = solid orange, HOVER = light orange tint */}
//         <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium
//                 ${
//                   isActive
//                     ? "bg-[var(--accent-orange)] text-white shadow-md"
//                     : "text-[var(--text-secondary)] hover:bg-[var(--accent-orange)]/10 hover:text-[var(--accent-orange)]"
//                 }`
//               }
//             >
//               <span className="text-2xl opacity-90 group-hover:opacity-100 transition-opacity">
//                 {item.icon}
//               </span>
//               <span>{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-[var(--card-border)] text-xs text-[var(--text-muted)]">
//           © 2026 {branding?.brand_name || "One Desk Digital"}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }


// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { LayoutDashboard, Building2, Receipt, Settings,ShieldUser } from "lucide-react";

// const menu = [
//   { name: "Dashboard", path: "/", icon: "🏠" },
//   { name: "Organizations", path: "/organizations", icon: "🏢" },
//   { name: "Transactions", path: "/transactions", icon: "📦" },
//   { name: "Settings", path: "/settings", icon: "⚙️" },
// ];

// export default function Sidebar() {
//   const { user, branding } = useAuth();

//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] border-r border-[hsl(var(--border))] shadow-2xl z-40 hidden lg:block">
//       <div className="h-full flex flex-col">
//         {/* Brand / Logo Area */}
//         <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center gap-3">
//           <div className="h-10 w-10 rounded-xl bg-[hsl(var(--accent))] flex items-center justify-center shadow-md overflow-hidden">
//             <img
//               src={branding?.logo || "../assets/ONE Desk.svg"}
//               alt="Logo"
//               className="h-7 object-contain"
//             />
//           </div>

//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide text-[hsl(var(--text-primary))]">
//               {branding?.brand_name || "One Desk"}{" "}
//               <span className="text-[hsl(var(--accent))]">Digital</span>
//             </h1>
//             <p className="text-xs text-[hsl(var(--text-muted))] mt-0.5">
//               {user?.role || "Admin"}
//             </p>
//           </div>
//         </div>

//         {/* Menu */}
//         <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium ${
//                   isActive
//                     ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                     : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))] active:bg-[hsl(var(--accent)/0.2)]"
//                 }`
//               }
//             >
//               <span className="text-2xl opacity-90 group-hover:opacity-100 transition-opacity">
//                 {item.icon}
//               </span>
//               <span>{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--text-muted))]">
//           © {new Date().getFullYear()}{" "}
//           {branding?.brand_name || "One Desk Digital"}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import {
//   LayoutDashboard,
//   Building2,
//   ReceiptIndianRupee,
//   Settings,
// } from "lucide-react";
// import OneDeskLogo from "../../assets/One Desk.svg";
// // import OneDeskLogodark from "../../assets/darkmodelogo.jpeg";
// const menu = [
//   { name: "Dashboard", path: "/", icon: LayoutDashboard },
//   { name: "Organizations", path: "/organizations", icon: Building2 },
//   { name: "Transactions", path: "/transactions", icon: ReceiptIndianRupee },
//   { name: "Settings", path: "/settings", icon: Settings },
// ];

// export default function Sidebar() {
//   const { user, branding } = useAuth();

//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] border-r border-[hsl(var(--border))] shadow-2xl z-40 hidden lg:block">
//       <div className="h-full flex flex-col">
//         {/* Brand / Logo Area */}
//         <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center gap-3">
//           <div className="h-10 w-10 rounded-xl bg-[hsl(var(--accent))] flex items-center justify-center shadow-md overflow-hidden">
//             <img
//               src={branding?.logo || OneDeskLogo}
//               alt="One Desk Logo"
//               className="h-9 w-9 object-contain"
//               onError={(e) => {
//                 e.target.src = OneDeskLogo; // fallback to your local file
//                 e.target.onerror = null;
//               }}
//             />
//           </div>

//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide text-[hsl(var(--text-primary))]">
//               {branding?.brand_name || "One Desk"}
//               <span className="text-[hsl(var(--accent))]"> Digital</span>
//             </h1>
//             <p className="text-xs text-[hsl(var(--text-muted))] mt-0.5">
//               {user?.role || "Admin"}
//             </p>
//           </div>
//         </div>

//         {/* Menu – this is the fixed part */}
//         <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium ${
//                   isActive
//                     ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                     : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))] active:bg-[hsl(var(--accent)/0.2)]"
//                 }`
//               }
//             >
//               <item.icon
//                 size={22}
//                 className="opacity-90 group-hover:opacity-100 transition-opacity"
//               />
//               <span>{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--text-muted))]">
//           © {new Date().getFullYear()}{" "}
//           {branding?.brand_name || "One Desk Digital"}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Building2,
//   ReceiptIndianRupee,
//   Settings,
// } from "lucide-react";

// const menu = [
//   { name: "Dashboard", path: "/", icon: LayoutDashboard },
//   { name: "Organizations", path: "/organizations", icon: Building2 },
//   { name: "Transactions", path: "/transactions", icon: ReceiptIndianRupee },
//   { name: "Settings", path: "/settings", icon: Settings },
// ];

// export default function Sidebar() {
//   // Static brand name (change here if you want)
//   const brandName = "One Desk Digital";

//   // Static logo paths from public/assets/
//   const logoLight = "/assets/logo.jpeg";        // or "/assets/logo1.jpeg" if that's your file
//   const logoDark  = "/assets/darkmodelogo.jpeg";

//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] border-r border-[hsl(var(--border))] shadow-2xl z-40 hidden lg:block">
//       <div className="h-full flex flex-col">
//         {/* Brand / Logo Area - STATIC */}
//         <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center gap-3">
//           {/* Logo container */}
//           {/* <div className="h-10 w-10 rounded-xl bg-[hsl(var(--accent))] flex items-center justify-center shadow-md overflow-hidden"> */}
//             <picture>
//               {/* Dark mode logo */}
//               <source
//                 media="(prefers-color-scheme: dark)"
//                 srcSet={logoDark}
//                 type="image/jpeg"
//               />
//               {/* Light mode / default logo */}
//               <img
//                 src={logoLight}
//                 alt="One Desk Logo"
//                 className="h-9 w-9 object-contain"
//                 onError={(e) => {
//                   // Fallback to light logo if dark fails (or vice versa)
//                   e.target.src = logoLight;
//                   e.target.onerror = null;
//                 }}
//               />
//             </picture>
//           {/* </div> */}

//           {/* Brand name + static role */}
//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide text-[hsl(var(--text-primary))]">
//               {brandName}
//               <span className="text-[hsl(var(--accent))]"> Digital</span>
//             </h1>
//             <p className="text-xs text-[hsl(var(--text-muted))] mt-0.5">
//               Admin
//             </p>
//           </div>
//         </div>

//         {/* Menu */}
//         <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium ${
//                   isActive
//                     ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                     : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))] active:bg-[hsl(var(--accent)/0.2)]"
//                 }`
//               }
//             >
//               <item.icon
//                 size={22}
//                 className="opacity-90 group-hover:opacity-100 transition-opacity"
//               />
//               <span>{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--text-muted))]">
//           © {new Date().getFullYear()} {brandName}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Building2,
//   ReceiptIndianRupee,
//   Settings,
// } from "lucide-react";

// // Static brand name (you can change this anytime)
// const brandName = "ONE ";

// // Static logo paths (served from public/assets/)
// const logoLight = "/assets/download.png";           // Light mode logo
// const logoDark  = "/assets/darkmodelogo.jpeg";   // Dark mode logo

// const menu = [
//   { name: "Dashboard", path: "/", icon: LayoutDashboard },
//   { name: "Organizations", path: "/organizations", icon: Building2 },
//   { name: "Transactions", path: "/transactions", icon: ReceiptIndianRupee },
//   { name: "Settings", path: "/settings", icon: Settings },
// ];

// export default function Sidebar() {
//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] border-r border-[hsl(var(--border))] shadow-2xl z-40 hidden lg:block">
//       <div className="h-full flex flex-col">
//         {/* Brand / Logo Area - STATIC with smaller logo */}
//         <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center gap-3">
//           {/* Smaller logo container */}
//           {/* <div className="h-8 w-8 rounded-xl bg-[hsl(var(--accent))] flex items-center justify-center shadow-md overflow-hidden"> */}
//             <picture>
//               {/* Dark mode logo */}
//               <source
//                 media="(prefers-color-scheme: dark)"
//                 srcSet={logoDark}
//                 type="image/jpeg"
//               />
//               {/* Light mode / fallback logo */}
//               <img
//                 src={logoLight}
//                 alt="One Desk Logo"
//                 className="h-12 w-12 object-contain"  // ← smaller size: h-7 w-7
//                 onError={(e) => {
//                   // Fallback to light logo if dark fails
//                   e.target.src = logoLight;
//                   e.target.onerror = null;
//                 }}
//               />
//             </picture>
//           {/* </div> */}

//           {/* Brand name + static role */}
//           <div className="leading-tight">
//             <h1 className="text-lg font-extrabold tracking-wide text-[hsl(var(--text-primary))]">
//               {brandName}
//               <span className="text-[hsl(var(--accent))]">DESK</span>
//             </h1>
//             <p className="text-xs text-[hsl(var(--text-muted))] mt-0.5">
//               Admin
//             </p>
//           </div>
//         </div>

//         {/* Menu – unchanged */}
//         <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium ${
//                   isActive
//                     ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                     : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))] active:bg-[hsl(var(--accent)/0.2)]"
//                 }`
//               }
//             >
//               <item.icon
//                 size={22}
//                 className="opacity-90 group-hover:opacity-100 transition-opacity"
//               />
//               <span>{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer – unchanged except static brand name */}
//         <div className="px-6 py-4 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--text-muted))]">
//           © {new Date().getFullYear()} {brandName}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/Sidebar.jsx
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Building2,
//   ReceiptIndianRupee,
//   Settings,
// } from "lucide-react";

// // Static logo paths (served from public/assets/)
// const logoLight = "/assets/1.png";           // Light mode logo
// const logoDark  = "/assets/darkmodelogo.jpeg"; // Dark mode logo

// const menu = [
//   { name: "Dashboard", path: "/", icon: LayoutDashboard },
//   { name: "Organizations", path: "/organizations", icon: Building2 },
//   { name: "Transactions", path: "/transactions", icon: ReceiptIndianRupee },
//   { name: "Settings", path: "/settings", icon: Settings },
// ];

// export default function Sidebar() {
//   return (
//     <aside className="fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] border-r border-[hsl(var(--border))] shadow-2xl z-40 hidden lg:block">
//       <div className="h-full flex flex-col">
//         {/* Logo Area ONLY - NO TEXT */}
//         <div className="px-6 py-6 border-b border-[hsl(var(--border))] flex justify-center">
//           <picture>
//             {/* Dark mode logo */}
//             <source
//               media="(prefers-color-scheme: dark)"
//               srcSet={logoDark}
//               type="image/jpeg"
//             />
//             {/* Light mode / fallback logo */}
//             <img
//               src={logoLight}
//               alt="ONEDESK Logo"
//               className="h-30 w-30 object-contain"  // ← your chosen large size
//               onError={(e) => {
//                 // Fallback to light logo if dark fails
//                 e.target.src = logoLight;
//                 e.target.onerror = null;
//               }}
//             />
//           </picture>
//         </div>

//         {/* Menu – unchanged */}
//         <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//           {menu.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium ${
//                   isActive
//                     ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                     : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))] active:bg-[hsl(var(--accent)/0.2)]"
//                 }`
//               }
//             >
//               <item.icon
//                 size={22}
//                 className="opacity-90 group-hover:opacity-100 transition-opacity"
//               />
//               <span>{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>

//         {/* Footer – no brand name */}
//         <div className="px-6 py-4 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--text-muted))] text-center">
//           © {new Date().getFullYear()}. All rights reserved.
//         </div>
//       </div>
//     </aside>
//   );
// }

// src/components/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  ReceiptIndianRupee,
  Settings,
} from "lucide-react";

// Static logo paths (served from public/assets/)
const logoLight = "/assets/2.jpeg";              // Light mode logo
const logoDark  = "/assets/1.png";  // Dark mode logo

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Organizations", path: "/organizations", icon: Building2 },
  { name: "Transactions", path: "/transactions", icon: ReceiptIndianRupee },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] border-r border-[hsl(var(--border))] shadow-2xl z-40 hidden lg:block">
      <div className="h-full flex flex-col">
        {/* Logo Area ONLY - NO TEXT */}
        <div className="px-6 py-6 border-b border-[hsl(var(--border))] flex justify-center">
          {/* Light mode logo – hidden when dark mode is active */}
          <img
            src={logoLight}
            alt="ONEDESK Logo"
            className="h-30 w-30 object-contain dark:hidden"  // visible only in light mode
          />
          {/* Dark mode logo – hidden in light mode */}
          <img
            src={logoDark}
            alt="ONEDESK Logo"
            className="h-30 w-30 object-contain hidden dark:block"  // visible only in dark mode
          />
        </div>

        {/* Menu – unchanged */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium ${
                  isActive
                    ? "bg-[hsl(var(--accent))] text-white shadow-md"
                    : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))] active:bg-[hsl(var(--accent)/0.2)]"
                }`
              }
            >
              <item.icon
                size={22}
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer – no brand name */}
        <div className="px-6 py-4 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--text-muted))] text-center">
          © {new Date().getFullYear()} One Desk. All rights reserved.
        </div>
      </div>
    </aside>
  );
}
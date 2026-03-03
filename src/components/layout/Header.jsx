// //src/components/layout/Header.jsx
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// export default function Header() {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <header className="h-16 bg-white/80 backdrop-blur-md shadow flex items-center justify-between px-6">
//       <h2 className="text-lg font-semibold">
//         Welcome, <span className="text-indigo-600">{user?.name}</span>
//       </h2>

//       <div className="flex items-center gap-4">
//         <button
//           onClick={() => navigate("/settings")}
//           className="text-slate-600 hover:text-indigo-600 text-sm"
//         >
//           Settings
//         </button>

//         <button
//           onClick={() => {
//             logout();
//             navigate("/login");
//           }}
//           className="text-red-500 text-sm font-medium"
//         >
//           Logout
//         </button>
//       </div>
//     </header>
//   );
// }


// // src/components/layout/Header.jsx
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import ThemeToggle from "../ThemeToggle";           // ← add import

// export default function Header() {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <header className="h-16 bg-white dark:bg-slate-900/90 backdrop-blur-md shadow flex items-center justify-between px-6 border-b dark:border-slate-700">
//       <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
//         Welcome, <span className="text-orange-500">{user?.name}</span>
//       </h2>

//       <div className="flex items-center gap-4">
//         <ThemeToggle />                                 {/* ← add here */}

//         <button
//           onClick={() => navigate("/settings")}
//           className="text-slate-600 dark:text-slate-300 hover:text-orange-500 text-sm"
//         >
//           Settings
//         </button>

//         <button
//           onClick={() => {
//             logout();
//             navigate("/login");
//           }}
//           className="text-red-500 text-sm font-medium"
//         >
//           Logout
//         </button>
//       </div>
//     </header>
//   );
// }


// // src/components/layout/Header.jsx
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import ThemeToggle from "../ThemeToggle";

// export default function Header() {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <header className="h-16 bg-[var(--bg-primary)] backdrop-blur-md shadow flex items-center justify-between px-6 border-b border-[var(--card-border)]">
//       <h2 className="text-lg font-semibold text-[var(--text-primary)]">
//         Welcome, <span className="text-[var(--accent-orange)]">{user?.name }</span>
//       </h2>

//       <div className="flex items-center gap-5">
//         <ThemeToggle />

//         <button
//           onClick={() => navigate("/settings")}
//           className="text-[var(--text-secondary)] hover:text-[var(--accent-orange)] text-sm font-medium transition"
//         >
//           Settings
//         </button>

//         <button
//           onClick={() => {
//             logout();
//             navigate("/login");
//           }}
//           className="text-red-500 hover:text-red-400 text-sm font-medium transition"
//         >
//           Logout
//         </button>
//       </div>
//     </header>
//   );
// }

// src/components/layout/Header.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "../ThemeToggle";

export default function Header() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-[hsl(var(--card-bg))] backdrop-blur-md border-b border-[hsl(var(--border))] shadow-sm flex items-center justify-between px-5 sm:px-6 z-30">
      <h2 className="text-lg font-semibold text-[hsl(var(--text-primary))]">
        Welcome,{" "}
        <span className="text-[hsl(var(--accent))] font-bold">
          {user?.name || "Admin"}
        </span>
      </h2>

      <div className="flex items-center gap-4 sm:gap-6">
        <ThemeToggle />

        <button
          onClick={() => navigate("/settings")}
          className="text-sm font-medium text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))] transition-colors"
        >
          Settings
        </button>

        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300 transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
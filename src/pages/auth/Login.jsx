// // src/pages/auth/Login.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { successAlert, errorAlert } from "../../utils/alert";
// import Loader from "../../components/Loader";
// import Footer from "../../components/Footer";

// export default function Login() {
//   const { login, branding } = useAuth();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const [rememberMe, setRememberMe] = useState(
//     localStorage.getItem("remember_me") === "true"
//   );

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     setTimeout(() => {
//       const mockUser = {
//         name: "Demo Admin",
//         email: email || "admin@example.com",
//         role: "Super Admin",
//       };

//       const mockToken = "mock-jwt-token-abcdef123456789";

//       login(mockUser, mockToken, rememberMe);

//       successAlert("Login Successful", "Welcome back!");

//       setTimeout(() => {
//         navigate("/");
//       }, 800);

//       setLoading(false);
//     }, 1200);
//   };

//  return (
//   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-orange-950 px-4 py-12">
//     <Loader show={loading} text="Signing you in..." />

//     {/* Card – glass effect with orange accent */}
//     <div className="w-full max-w-md bg-[hsl(var(--card-bg)/0.92)] backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-[hsl(var(--border))] transition-all duration-300">
//       {/* Logo / Title */}
//       <div className="text-center mb-8">
//         <div className="mx-auto mb-5 h-16 w-16 rounded-full bg-[hsl(var(--accent))] shadow-lg flex items-center justify-center overflow-hidden ring-2 ring-[hsl(var(--accent)/0.3)]">
//           <img
//             src={branding?.logo || "/logo.jpeg"}
//             alt="Logo"
//             className="h-10 w-10 object-contain"
//           />
//         </div>
//         <h1 className="font-bold text-2xl text-[hsl(var(--text-primary))]">
//           {branding?.brand_name || "One Desk Digital"}
//         </h1>
//         <p className="text-[hsl(var(--text-muted))] text-sm mt-2">
//           Sign in to access admin dashboard
//         </p>
//       </div>

//       {/* Form – rest remains unchanged */}
//       <form onSubmit={handleSubmit} className="space-y-5">
//         {/* Email input */}
//         <div>
//           <label className="text-sm font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
//             Email Address
//           </label>
//           <input
//             type="email"
//             placeholder="admin@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--card-bg))] border border-[hsl(var(--border))] 
//                        text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))]
//                        focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
//                        outline-none transition-all disabled:opacity-60"
//           />
//         </div>

//         {/* Password input */}
//         <div>
//           <label className="text-sm font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
//             Password
//           </label>
//           <input
//             type="password"
//             placeholder="••••••••"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--card-bg))] border border-[hsl(var(--border))] 
//                        text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))]
//                        focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
//                        outline-none transition-all disabled:opacity-60"
//           />
//         </div>

//         {/* Remember me + Forgot password */}
//         <div className="flex items-center justify-between text-sm">
//           <label className="flex items-center gap-2 cursor-pointer text-[hsl(var(--text-secondary))]">
//             <input
//               type="checkbox"
//               checked={rememberMe}
//               onChange={(e) => {
//                 setRememberMe(e.target.checked);
//                 localStorage.setItem("remember_me", e.target.checked ? "true" : "false");
//               }}
//               className="w-4 h-4 rounded border-[hsl(var(--border))] text-[hsl(var(--accent))] focus:ring-[hsl(var(--accent)/0.3)]"
//             />
//             Remember me
//           </label>

//           <span
//             onClick={() => navigate("/forget-password")}
//             className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] cursor-pointer transition"
//           >
//             Forgot password?
//           </span>
//         </div>

//         {/* Sign In Button */}
//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full py-3 rounded-xl font-semibold transition-all shadow-md
//             ${loading
//               ? "bg-[hsl(var(--accent)/0.6)] cursor-not-allowed opacity-70"
//               : "bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] active:scale-[0.98]"} 
//             text-white`}
//         >
//           {loading ? "Signing In..." : "Sign In"}
//         </button>
//       </form>

//       {/* Footer */}
//       <div className="mt-8 text-center text-xs text-[hsl(var(--text-muted))]">
//         <Footer />
//       </div>
//     </div>
//   </div>
// );
// }


// src/pages/auth/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { successAlert, errorAlert } from "../../utils/alert";
import Loader from "../../components/Loader";
import api from "../../services/api";
import Footer from "../../components/Footer";

export default function Login() {
  const { login, branding } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [rememberMe, setRememberMe] = useState(
    localStorage.getItem("remember_me") === "true"
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/admin-login", {
        username,
        password,
      });

      const { token, token_type, user } = res.data;

      if (rememberMe) {
        localStorage.setItem("token", token);
        localStorage.setItem("remember_me", "true");
        sessionStorage.removeItem("token");
      } else {
        sessionStorage.setItem("token", token);
        localStorage.removeItem("token");
        localStorage.removeItem("remember_me");
      }

      login(user, token, rememberMe);

      successAlert("Login Successful", `Welcome back, ${user.name || "Admin"}!`);

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (error) {
      console.error("Login error:", error);

      let message = "Login failed – please try again";

      if (error.response) {
        const { status, data } = error.response;

        if (status === 401) {
          message = "Invalid username or password";
        } else if (status === 422) {
          message = Object.values(data.errors || {})[0]?.[0] || "Please fill all required fields";
        } else if (status === 403) {
          message = "Access forbidden – contact support";
        } else if (status === 404) {
          message = "Login endpoint not found (wrong URL)";
        } else {
          message = data.message || "Server error – please try later";
        }
      } else if (error.request) {
        message = "No response from server – check your internet";
      }

      errorAlert("Login Failed", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--bg-primary))] px-4 py-12">
      <Loader show={loading} text="Signing you in..." />

      <div className="w-full max-w-md bg-[hsl(var(--card-bg))] backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-10 border border-[hsl(var(--border))]">
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 h-16 w-16 md:h-20 md:w-20  shadow-lg flex items-center justify-center overflow-hidden">
            <img
              src={branding?.logo || "../assets/31.svg"}
              alt="Logo"
              className="h-10 w-10 md:h-12 md:w-12 object-contain"
            />
          </div>
          <h1 className="font-bold text-2xl md:text-3xl text-[hsl(var(--text-primary))]">
            {branding?.brand_name || "Admin Panel"}
          </h1>
          <p className="text-[hsl(var(--text-muted))] text-sm md:text-base mt-2">
            Sign in to manage your dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
          {/* Username (Email or Phone) */}
          <div>
            <label className="text-sm font-medium text-[hsl(var(--text-muted))] mb-2 block">
              Username / Email / Phone
            </label>
            <input
              type="text"
              placeholder="admin@example.com or 9876543210"
              value={username}
              onChange={(e) => setUsername(e.target.value.trim())}
              required
              className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--card-bg))] border border-[hsl(var(--border))] 
                         text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] 
                         focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                         outline-none transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-[hsl(var(--text-muted))] mb-2 block">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--card-bg))] border border-[hsl(var(--border))] 
                         text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] 
                         focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] 
                         outline-none transition-all"
            />
          </div>

          {/* Remember Me + Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-[hsl(var(--text-secondary))]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => {
                  setRememberMe(e.target.checked);
                  localStorage.setItem("remember_me", e.target.checked ? "true" : "false");
                }}
                className="w-4 h-4 accent-[hsl(var(--accent))] rounded"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => navigate("/forget-password")}
              className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] transition-colors underline-offset-2 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold shadow-lg transition-all duration-200
              ${loading 
                ? "bg-[hsl(var(--accent)/0.6)] cursor-not-allowed opacity-70" 
                : "bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] active:scale-[0.98]"} 
              text-white`}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* Register Link */}
          <p className="text-center text-[hsl(var(--text-muted))] text-sm mt-6">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] font-medium transition-colors underline-offset-2 hover:underline"
            >
              Register here
            </button>
          </p>
        </form>

        <Footer />
      </div>
    </div>
  );
}

// // src/pages/auth/Login.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { successAlert, errorAlert } from "../../utils/alert";
// import Loader from "../../components/Loader";
// import api from "../../services/api";
// import Footer from "../../components/Footer";

// export default function Login() {
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const { branding } = useAuth();

//   const [username, setUsername] = useState(""); // ← username (email or phone)
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const [rememberMe, setRememberMe] = useState(
//     localStorage.getItem("remember_me") === "true"
//   );

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // ────────────────────────────────────────────────
//       //  REAL LIVE API – exact endpoint from your Swagger
//       // ────────────────────────────────────────────────
//       const res = await api.post("/auth/admin-login", {
//         username,     // this field accepts email OR phone
//         password,
//       });

//       const { token, token_type, user } = res.data;

//       // Store token based on "Remember Me"
//       if (rememberMe) {
//         localStorage.setItem("token", token);
//         localStorage.setItem("remember_me", "true");
//         sessionStorage.removeItem("token");
//       } else {
//         sessionStorage.setItem("token", token);
//         localStorage.removeItem("token");
//         localStorage.removeItem("remember_me");
//       }

//       // Save user to context + localStorage
//       login(user, token, rememberMe);

//       successAlert("Login Successful", `Welcome back, ${user.name || "Admin"}!`);

//       // Small delay so user sees the success message
//       setTimeout(() => {
//         navigate("/");
//       }, 800);

//     } catch (error) {
//       console.error("Login error:", error);

//       let message = "Login failed – please try again";

//       if (error.response) {
//         const { status, data } = error.response;

//         if (status === 401) {
//           message = "Invalid username or password";
//         } else if (status === 422) {
//           // Laravel validation error (missing username/password)
//           message = Object.values(data.errors || {})[0]?.[0] || "Please fill all required fields";
//         } else if (status === 403) {
//           message = "Access forbidden – contact support";
//         } else if (status === 404) {
//           message = "Login endpoint not found (wrong URL)";
//         } else {
//           message = data.message || "Server error – please try later";
//         }
//       } else if (error.request) {
//         message = "No response from server – check your internet";
//       }

//       errorAlert("Login Failed", message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
//       <Loader show={loading} text="Signing you in..." />

//       <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30">
//         {/* Logo / Title */}
//         <div className="text-center mb-6">
//           <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
//             <img
//               src={branding?.logo || "/logo.jpeg"}
//               alt="Logo"
//               className="h-10 w-10 object-contain"
//             />
//           </div>
//           <h1 className="font-bold text-lg text-white">
//             {branding?.brand_name || "Admin Panel"}
//           </h1>
//           <p className="text-white/80 text-sm mt-1">
//             Sign in to manage your dashboard
//           </p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Username (Email or Phone) */}
//           <div>
//             <label className="text-white text-sm mb-1 block">
//               Username / Email / Phone
//             </label>
//             <input
//               type="text"
//               placeholder="admin@example.com or 9876543210"
//               value={username}
//               onChange={(e) => setUsername(e.target.value.trim())}
//               required
//               className="w-full px-4 py-2 rounded-lg bg-white/90 focus:bg-white outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="text-white text-sm mb-1 block">Password</label>
//             <input
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-4 py-2 rounded-lg bg-white/90 focus:bg-white outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             />
//           </div>

//           {/* Remember Me + Forgot Password */}
//           <div className="flex items-center justify-between text-sm text-white/80">
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={rememberMe}
//                 onChange={(e) => {
//                   setRememberMe(e.target.checked);
//                   localStorage.setItem("remember_me", e.target.checked ? "true" : "false");
//                 }}
//                 className="accent-indigo-500"
//               />
//               Remember me
//             </label>

//             <span
//               onClick={() => navigate("/forget-password")}
//               className="hover:underline cursor-pointer"
//             >
//               Forgot password?
//             </span>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-2.5 rounded-lg font-semibold transition shadow-lg
//               ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"} text-white`}
//           >
//             {loading ? "Signing In..." : "Sign In"}
//           </button>
//           <p className="text-center text-white/80 text-sm mt-4">
//   Don't have an account?{" "}
//   <button
//     onClick={() => navigate("/register")}
//     className="text-indigo-300 hover:text-indigo-200 underline"
//   >
//     Register here
//   </button>
// </p>
//         </form>

//         <Footer />
//       </div>
//     </div>
//   );
// }

// //src/pages/auth/ForgotPassword.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function ForgotPassword() {
//   const navigate = useNavigate();

//   const [step, setStep] = useState(1);
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSendOtp = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       await api.post("/forgot-password", { email });
//       setStep(2);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to send OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOtp = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       await api.post("/verify-otp", { email, otp });
//       setStep(3);
//     } catch (err) {
//       setError("Invalid OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResetPassword = async () => {
//     if (password !== confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     try {
//       await api.post("/reset-password", {
//         email,
//         otp,
//         password,
//         password_confirmation: confirmPassword,
//       });

//       navigate("/login");
//     } catch (err) {
//       setError("Password reset failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
//       <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30">
//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           Forgot Password
//         </h1>

//         {error && (
//           <div className="bg-red-500/20 text-white text-sm p-3 rounded mb-4">
//             {error}
//           </div>
//         )}

//         {/* STEP 1: EMAIL */}
//         {step === 1 && (
//           <>
//             <label className="text-white text-sm mb-1 block">
//               Registered Email
//             </label>
//             <input
//               type="email"
//               placeholder="admin@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-2 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-500"
//             />

//             <button
//               onClick={handleSendOtp}
//               disabled={loading}
//               className="w-full mt-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
//             >
//               {loading ? "Sending OTP..." : "Send OTP"}
//             </button>
//           </>
//         )}

//         {/* STEP 2: OTP */}
//         {step === 2 && (
//           <>
//             <label className="text-white text-sm mb-1 block">Enter OTP</label>
//             <input
//               type="text"
//               placeholder="6-digit OTP"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//               className="w-full px-4 py-2 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-500 text-center tracking-widest"
//             />

//             <button
//               onClick={handleVerifyOtp}
//               disabled={loading}
//               className="w-full mt-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
//             >
//               {loading ? "Verifying..." : "Verify OTP"}
//             </button>
//           </>
//         )}

//         {/* STEP 3: RESET PASSWORD */}
//         {step === 3 && (
//           <>
//             <label className="text-white text-sm mb-1 block">
//               New Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-2 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-500"
//             />

//             <label className="text-white text-sm mt-3 mb-1 block">
//               Confirm Password
//             </label>
//             <input
//               type="password"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               className="w-full px-4 py-2 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-500"
//             />

//             <button
//               onClick={handleResetPassword}
//               disabled={loading}
//               className="w-full mt-4 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold transition"
//             >
//               {loading ? "Resetting..." : "Reset Password"}
//             </button>
//           </>
//         )}

//         <p
//           className="text-center text-white/80 text-sm mt-6 cursor-pointer hover:underline"
//           onClick={() => navigate("/login")}
//         >
//           Back to Login
//         </p>
//       </div>
//     </div>
//   );
// // }
// // src/pages/auth/ForgotPassword.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function ForgotPassword() {
//   const navigate = useNavigate();

//   const [step, setStep] = useState(1);
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSendOtp = () => {
//     setLoading(true);
//     setError("");

//     // Mock email validation & OTP send
//     setTimeout(() => {
//       if (!email || !email.includes("@")) {
//         setError("Please enter a valid email address");
//         setLoading(false);
//         return;
//       }

//       // Simulate successful OTP send
//       setStep(2);
//       setLoading(false);
//       // You can show a toast/alert here if you want:
//       // successAlert("OTP Sent", "Check your email (mock mode)");
//     }, 1200);
//   };

//   const handleVerifyOtp = () => {
//     setLoading(true);
//     setError("");

//     // Mock OTP verification
//     setTimeout(() => {
//       // For demo: accept any 6-digit OTP, or fail randomly
//       if (otp.length !== 6 || !/^\d{6}$/.test(otp)) {
//         setError("Invalid OTP format");
//         setLoading(false);
//         return;
//       }

//       // Simulate success (you can make it fail sometimes for testing)
//       // if (Math.random() > 0.8) {
//       //   setError("Invalid OTP");
//       //   setLoading(false);
//       //   return;
//       // }

//       setStep(3);
//       setLoading(false);
//     }, 1400);
//   };

//   const handleResetPassword = () => {
//     setError("");

//     if (!password || !confirmPassword) {
//       setError("Please fill both password fields");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     setLoading(true);

//     // Mock password reset success
//     setTimeout(() => {
//       // successAlert("Password Reset", "You can now log in with your new password");
//       navigate("/login");
//       setLoading(false);
//     }, 1600);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
//       <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30">
//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           Forgot Password
//         </h1>

//         {error && (
//           <div className="bg-red-500/30 text-white text-sm p-3 rounded mb-6 text-center">
//             {error}
//           </div>
//         )}

//         {/* STEP 1: EMAIL */}
//         {step === 1 && (
//           <>
//             <label className="text-white text-sm mb-2 block font-medium">
//               Registered Email
//             </label>
//             <input
//               type="email"
//               placeholder="admin@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-3 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-400 transition"
//               disabled={loading}
//             />

//             <button
//               onClick={handleSendOtp}
//               disabled={loading}
//               className={`w-full mt-6 py-3 rounded-lg font-semibold text-white transition shadow-md
//                 ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
//             >
//               {loading ? "Sending OTP..." : "Send OTP"}
//             </button>
//           </>
//         )}

//         {/* STEP 2: OTP */}
//         {step === 2 && (
//           <>
//             <label className="text-white text-sm mb-2 block font-medium">
//               Enter OTP
//             </label>
//             <input
//               type="text"
//               placeholder="6-digit OTP"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//               maxLength={6}
//               className="w-full px-4 py-3 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-400 transition text-center tracking-widest text-lg font-medium"
//               disabled={loading}
//             />

//             <button
//               onClick={handleVerifyOtp}
//               disabled={loading}
//               className={`w-full mt-6 py-3 rounded-lg font-semibold text-white transition shadow-md
//                 ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
//             >
//               {loading ? "Verifying..." : "Verify OTP"}
//             </button>
//           </>
//         )}

//         {/* STEP 3: RESET PASSWORD */}
//         {step === 3 && (
//           <>
//             <label className="text-white text-sm mb-2 block font-medium">
//               New Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="••••••••"
//               className="w-full px-4 py-3 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-400 transition mb-4"
//               disabled={loading}
//             />

//             <label className="text-white text-sm mb-2 block font-medium">
//               Confirm Password
//             </label>
//             <input
//               type="password"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               placeholder="••••••••"
//               className="w-full px-4 py-3 rounded-lg bg-white/90 outline-none focus:ring-2 focus:ring-indigo-400 transition"
//               disabled={loading}
//             />

//             <button
//               onClick={handleResetPassword}
//               disabled={loading}
//               className={`w-full mt-6 py-3 rounded-lg font-semibold text-white transition shadow-md
//                 ${loading ? "bg-green-500 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
//             >
//               {loading ? "Resetting..." : "Reset Password"}
//             </button>
//           </>
//         )}

//         <p
//           className="text-center text-white/80 text-sm mt-8 cursor-pointer hover:underline"
//           onClick={() => navigate("/login")}
//         >
//           Back to Login
//         </p>
//       </div>
//     </div>
//   );
// }

// src/pages/auth/ForgotPassword.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = () => {
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (!email || !email.includes("@")) {
        setError("Please enter a valid email address");
        setLoading(false);
        return;
      }

      setStep(2);
      setLoading(false);
    }, 1200);
  };

  const handleVerifyOtp = () => {
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (otp.length !== 6 || !/^\d{6}$/.test(otp)) {
        setError("Invalid OTP format");
        setLoading(false);
        return;
      }

      setStep(3);
      setLoading(false);
    }, 1400);
  };

  const handleResetPassword = () => {
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill both password fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      navigate("/login");
      setLoading(false);
    }, 1600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-orange-950 px-4 py-12">
      <div className="w-full max-w-md bg-black/60 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-orange-900/30">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Reset Password
        </h1>

        {error && (
          <div className="bg-orange-900/40 border border-orange-700/50 text-orange-200 text-sm p-3 rounded-xl mb-6 text-center">
            {error}
          </div>
        )}

        {/* STEP 1: EMAIL */}
        {step === 1 && (
          <>
            <label className="text-gray-300 text-sm mb-2 block font-medium">
              Registered Email
            </label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-700 
                         text-white placeholder-gray-500 focus:border-orange-500 
                         focus:ring-2 focus:ring-orange-500/30 outline-none transition-all"
              disabled={loading}
            />

            <button
              onClick={handleSendOtp}
              disabled={loading}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-white transition-all shadow-md
                ${loading 
                  ? "bg-orange-700/60 cursor-not-allowed opacity-70" 
                  : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"}`}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </>
        )}

        {/* STEP 2: OTP */}
        {step === 2 && (
          <>
            <label className="text-gray-300 text-sm mb-2 block font-medium">
              Enter OTP
            </label>
            <input
              type="text"
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              className="w-full px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-700 
                         text-white placeholder-gray-500 focus:border-orange-500 
                         focus:ring-2 focus:ring-orange-500/30 outline-none transition-all 
                         text-center tracking-widest text-lg font-medium"
              disabled={loading}
            />

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-white transition-all shadow-md
                ${loading 
                  ? "bg-orange-700/60 cursor-not-allowed opacity-70" 
                  : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"}`}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}

        {/* STEP 3: RESET PASSWORD */}
        {step === 3 && (
          <>
            <label className="text-gray-300 text-sm mb-2 block font-medium">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-700 
                         text-white placeholder-gray-500 focus:border-orange-500 
                         focus:ring-2 focus:ring-orange-500/30 outline-none transition-all mb-5"
              disabled={loading}
            />

            <label className="text-gray-300 text-sm mb-2 block font-medium">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-700 
                         text-white placeholder-gray-500 focus:border-orange-500 
                         focus:ring-2 focus:ring-orange-500/30 outline-none transition-all"
              disabled={loading}
            />

            <button
              onClick={handleResetPassword}
              disabled={loading}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-white transition-all shadow-md
                ${loading 
                  ? "bg-orange-700/60 cursor-not-allowed opacity-70" 
                  : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"}`}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </>
        )}

        <p
          className="text-center text-gray-400 text-sm mt-8 cursor-pointer hover:text-orange-400 transition"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </p>
      </div>
    </div>
  );
}
// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

const AuthContext = createContext();

/* ================= TOKEN VALIDATION ================= */
const isTokenValid = (token) => {
  if (!token || typeof token !== "string" || token.split(".").length !== 3) {
    return false;
  }

  try {
    const decoded = jwtDecode(token);
    // exp is in seconds → convert to ms
    return decoded.exp * 1000 > Date.now();
  } catch (err) {
    console.warn("Invalid or expired JWT:", err.message);
    return false;
  }
};

export function AuthProvider({ children }) {
  /* ================= STATE ================= */
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem("admin_user");
    return cached ? JSON.parse(cached) : null;
  });

  const [branding, setBranding] = useState(() => {
    const cached = localStorage.getItem("branding");
    return cached ? JSON.parse(cached) : null;
  });

  const [cardPricing, setCardPricing] = useState(() => {
    const cached = localStorage.getItem("card_pricing");
    return cached ? JSON.parse(cached) : null;
  });

  const [loading, setLoading] = useState(true);

  // Prevent duplicate calls in StrictMode
  const hasFetched = useRef(false);

  /* ================= BOOTSTRAP / AUTO-LOAD DATA ================= */
  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const bootstrap = async () => {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      // If no valid token → skip loading protected data
      if (!token || !isTokenValid(token)) {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        localStorage.removeItem("admin_user");
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        // 1. Fetch user profile (protected)
        if (!user) {
          const profileRes = await api.get("/profile");
          const userData = profileRes.data.user || profileRes.data;
          if (userData && userData.id) {
            setUser(userData);
            localStorage.setItem("admin_user", JSON.stringify(userData));
          }
        }

        // 2. Fetch branding (public endpoint)
        if (!branding) {
          const brandRes = await api.get("/public/settings/brand");
          const brandData = brandRes.data.data || brandRes.data;
          if (brandData) {
            setBranding(brandData);
            localStorage.setItem("branding", JSON.stringify(brandData));
          }
        }

        // 3. Fetch card pricing (assuming protected or public)
        if (!cardPricing) {
          const pricingRes = await api.get("/public/settings/card-pricing");
          const pricingData = pricingRes.data.data || pricingRes.data;
          if (pricingData) {
            setCardPricing(pricingData);
            localStorage.setItem("card_pricing", JSON.stringify(pricingData));
          }
        }
      } catch (err) {
        console.error("Bootstrap failed:", err);

        // Auto-logout on auth failure
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          sessionStorage.removeItem("token");
          localStorage.removeItem("admin_user");
          setUser(null);
          // Optional: redirect or show message
          // window.location.href = "/login";
        }
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []); // empty deps → runs once on mount

  const updateBranding = (brandData) => {
    setBranding(brandData);
    localStorage.setItem("branding", JSON.stringify(brandData));
  };
  /* ================= LOGIN ================= */
  const login = (userData, token, remember = false) => {
    if (!token || !userData || !userData.id) {
      console.warn("Invalid login data");
      return;
    }

    // Store token
    if (remember) {
      localStorage.setItem("token", token);
      localStorage.setItem("remember_me", "true");
      sessionStorage.removeItem("token");
    } else {
      sessionStorage.setItem("token", token);
      localStorage.removeItem("token");
      localStorage.removeItem("remember_me");
    }

    // Store user
    localStorage.setItem("admin_user", JSON.stringify(userData));
    setUser(userData);

    // Optional: trigger bootstrap again after login (to load branding/pricing)
    // (not strictly needed if you call it on mount)
  };

  /* ================= LOGOUT ================= */
  const logout = async () => {
    try {
      // Optional: call server logout
      await api.post("/logout");
    } catch (err) {
      console.warn("Logout API failed:", err);
    }

    // Clear all storage
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("admin_user");
    localStorage.removeItem("branding");
    localStorage.removeItem("card_pricing");
    localStorage.removeItem("remember_me");

    // Reset state
    setUser(null);
    setBranding(null);
    setCardPricing(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        branding,
        cardPricing,
        loading,
        login,
        logout,
        updateBranding,
        isAuthenticated:
          !!user &&
          isTokenValid(
            localStorage.getItem("token") || sessionStorage.getItem("token"),
          ),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* ================= HOOK ================= */
export const useAuth = () => useContext(AuthContext);

// // src/context/AuthContext.jsx
// import { createContext, useContext, useEffect, useRef, useState } from "react";
// import { jwtDecode } from "jwt-decode";
// import api from "../services/api";

// const AuthContext = createContext();

// /* ================= TOKEN VALIDATION ================= */
// const isTokenValid = (token) => {
//   if (!token || typeof token !== "string" || token.split(".").length !== 3) {
//     return false;
//   }

//   try {
//     const decoded = jwtDecode(token);
//     // exp is in seconds → convert to ms
//     const isValid = decoded.exp * 1000 > Date.now();
//     if (!isValid) {
//       console.warn("Token expired at:", new Date(decoded.exp * 1000));
//     }
//     return isValid;
//   } catch (err) {
//     console.warn("Invalid or malformed JWT:", err.message);
//     return false;
//   }
// };

// export function AuthProvider({ children }) {
//   /* ================= STATE ================= */
//   const [user, setUser] = useState(() => {
//     const cached = localStorage.getItem("admin_user");
//     return cached ? JSON.parse(cached) : null;
//   });

//   const [branding, setBranding] = useState(() => {
//     const cached = localStorage.getItem("branding");
//     return cached ? JSON.parse(cached) : null;
//   });

//   const [cardPricing, setCardPricing] = useState(() => {
//     const cached = localStorage.getItem("card_pricing");
//     return cached ? JSON.parse(cached) : null;
//   });

//   const [loading, setLoading] = useState(true);

//   // Prevent duplicate bootstrap calls in StrictMode/dev
//   const hasFetched = useRef(false);

//   /* ================= BOOTSTRAP / AUTO-LOAD DATA ================= */
//   useEffect(() => {
//     if (hasFetched.current) return;
//     hasFetched.current = true;

//     const bootstrap = async () => {
//       const token =
//         localStorage.getItem("token") || sessionStorage.getItem("token");

//       // No valid token → skip protected data loading
//       if (!token || !isTokenValid(token)) {
//         console.warn("No valid token found on bootstrap");
//         localStorage.removeItem("token");
//         sessionStorage.removeItem("token");
//         localStorage.removeItem("admin_user");
//         setUser(null);
//         setLoading(false);
//         return;
//       }

//       try {
//         // 1. Fetch user profile (protected route)
//         if (!user) {
//           const profileRes = await api.get("/profile");
//           const userData = profileRes.data.user || profileRes.data;
//           if (userData && userData.id) {
//             setUser(userData);
//             localStorage.setItem("admin_user", JSON.stringify(userData));
//           }
//         }

//         // 2. Fetch branding (public settings)
//         if (!branding) {
//           const brandRes = await api.get("/public/settings/brand");
//           const brandData = brandRes.data.data || brandRes.data;
//           if (brandData) {
//             setBranding(brandData);
//             localStorage.setItem("branding", JSON.stringify(brandData));
//           }
//         }

//         // 3. Fetch card pricing (public or protected)
//         if (!cardPricing) {
//           const pricingRes = await api.get("/public/settings/card-pricing");
//           const pricingData = pricingRes.data.data || pricingRes.data;
//           if (pricingData) {
//             setCardPricing(pricingData);
//             localStorage.setItem("card_pricing", JSON.stringify(pricingData));
//           }
//         }
//       } catch (err) {
//         console.error("Bootstrap failed:", err);

//         // Auto-logout on auth-related errors
//         if (err.response?.status === 401 || err.response?.status === 403) {
//           console.warn("Auth error during bootstrap → logging out");
//           localStorage.removeItem("token");
//           sessionStorage.removeItem("token");
//           localStorage.removeItem("admin_user");
//           setUser(null);
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     bootstrap();
//   }, []); // empty deps → runs once on mount

//   /* ================= UPDATE BRANDING ================= */
//   const updateBranding = (brandData) => {
//     setBranding(brandData);
//     localStorage.setItem("branding", JSON.stringify(brandData));
//   };

//   /* ================= LOGIN ================= */
//   const login = (userData, token, remember = false) => {
//     if (!token || !userData || !userData.id) {
//       console.warn("Invalid login data received");
//       return;
//     }

//     // Store token based on "Remember Me"
//     if (remember) {
//       localStorage.setItem("token", token);
//       localStorage.setItem("remember_me", "true");
//       sessionStorage.removeItem("token");
//     } else {
//       sessionStorage.setItem("token", token);
//       localStorage.removeItem("token");
//       localStorage.removeItem("remember_me");
//     }

//     // Store user
//     localStorage.setItem("admin_user", JSON.stringify(userData));
//     setUser(userData);

//     // Optional: re-bootstrap to load branding/pricing after login
//     // (usually not needed if bootstrap runs on every mount)
//   };

//   /* ================= LOGOUT ================= */
//   const logout = async () => {
//     try {
//       // Optional server-side logout (best practice)
//       await api.post("/logout");
//     } catch (err) {
//       console.warn("Server logout failed:", err);
//     }

//     // Clear everything
//     localStorage.removeItem("token");
//     sessionStorage.removeItem("token");
//     localStorage.removeItem("admin_user");
//     localStorage.removeItem("branding");
//     localStorage.removeItem("card_pricing");
//     localStorage.removeItem("remember_me");

//     // Reset state
//     setUser(null);
//     setBranding(null);
//     setCardPricing(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         branding,
//         cardPricing,
//         loading,
//         login,
//         logout,
//         updateBranding,
//         isAuthenticated:
//           !!user &&
//           isTokenValid(
//             localStorage.getItem("token") || sessionStorage.getItem("token")
//           ),
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// /* ================= HOOK ================= */
// export const useAuth = () => useContext(AuthContext);

// // src/context/AuthContext.jsx
// import { createContext, useContext, useEffect, useRef, useState } from "react";
// import { jwtDecode } from "jwt-decode";
// import api from "../services/api";

// const AuthContext = createContext();

// /* ================= TOKEN VALIDATION ================= */
// const isTokenValid = (token) => {
//   if (!token || typeof token !== "string") return false;

//   // If it's a mock token → allow it
//   if (token === "mock-jwt-token-abcdef123456789") {
//     return true;
//   }

//   // Real JWT must have 3 parts
//   if (token.split(".").length !== 3) return false;

//   try {
//     const decoded = jwtDecode(token);
//     return decoded.exp * 1000 > Date.now();
//   } catch (err) {
//     console.warn("Invalid JWT:", err.message);
//     return false;
//   }
// };

// export function AuthProvider({ children }) {
//   /* ================= STATE ================= */

//   const [user, setUser] = useState(() => {
//     const cached = localStorage.getItem("admin_user");
//     return cached ? JSON.parse(cached) : null;
//   });

//   const [branding, setBranding] = useState(() => {
//     const cached = localStorage.getItem("branding");
//     return cached ? JSON.parse(cached) : null;
//   });

//   const [cardPricing, setCardPricing] = useState(() => {
//     const cached = localStorage.getItem("card_pricing");
//     return cached ? JSON.parse(cached) : null;
//   });

//   const [loading, setLoading] = useState(true);

//   const hasFetched = useRef(false);

//   /* ================= BOOTSTRAP ================= */

//   useEffect(() => {
//     if (hasFetched.current) return;
//     hasFetched.current = true;

//     const bootstrap = async () => {
//       const token =
//         localStorage.getItem("token") || sessionStorage.getItem("token");

//       // If no valid token → clear everything
//       if (!isTokenValid(token)) {
//         clearStorage();
//         setUser(null);
//         setLoading(false);
//         return;
//       }

//       try {
//         // If using real API, fetch protected data here
//         // For mock mode this won't run unless real JWT exists

//         if (!branding) {
//           try {
//             const brandRes = await api.get("/public/settings/brand");
//             const brandData = brandRes.data.data || brandRes.data;
//             if (brandData) {
//               setBranding(brandData);
//               localStorage.setItem("branding", JSON.stringify(brandData));
//             }
//           } catch (err) {
//             console.warn("Brand fetch failed (ignored)");
//           }
//         }

//         if (!cardPricing) {
//           try {
//             const pricingRes = await api.get(
//               "/public/settings/card-pricing"
//             );
//             const pricingData =
//               pricingRes.data.data || pricingRes.data;
//             if (pricingData) {
//               setCardPricing(pricingData);
//               localStorage.setItem(
//                 "card_pricing",
//                 JSON.stringify(pricingData)
//               );
//             }
//           } catch (err) {
//             console.warn("Pricing fetch failed (ignored)");
//           }
//         }
//       } catch (err) {
//         console.error("Bootstrap error:", err);

//         if (
//           err.response?.status === 401 ||
//           err.response?.status === 403
//         ) {
//           clearStorage();
//           setUser(null);
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     bootstrap();
//   }, []);

//   /* ================= LOGIN ================= */

//   const login = (userData, token, remember = false) => {
//     if (!token || !userData) {
//       console.warn("Invalid login data");
//       return;
//     }

//     // Store token
//     if (remember) {
//       localStorage.setItem("token", token);
//       localStorage.setItem("remember_me", "true");
//       sessionStorage.removeItem("token");
//     } else {
//       sessionStorage.setItem("token", token);
//       localStorage.removeItem("token");
//       localStorage.removeItem("remember_me");
//     }

//     // Store user
//     localStorage.setItem("admin_user", JSON.stringify(userData));
//     setUser(userData);
//   };

//   /* ================= LOGOUT ================= */

//   const logout = async () => {
//     try {
//       await api.post("/logout"); // optional
//     } catch (err) {
//       console.warn("Logout API failed (ignored)");
//     }

//     clearStorage();

//     setUser(null);
//     setBranding(null);
//     setCardPricing(null);
//   };

//   /* ================= CLEAR STORAGE ================= */

//   const clearStorage = () => {
//     localStorage.removeItem("token");
//     sessionStorage.removeItem("token");
//     localStorage.removeItem("admin_user");
//     localStorage.removeItem("branding");
//     localStorage.removeItem("card_pricing");
//     localStorage.removeItem("remember_me");
//   };

//   /* ================= UPDATE BRANDING ================= */

//   const updateBranding = (brandData) => {
//     setBranding(brandData);
//     localStorage.setItem("branding", JSON.stringify(brandData));
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         branding,
//         cardPricing,
//         loading,
//         login,
//         logout,
//         updateBranding,
//         isAuthenticated:
//           !!user &&
//           isTokenValid(
//             localStorage.getItem("token") ||
//               sessionStorage.getItem("token")
//           ),
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// /* ================= HOOK ================= */

// export const useAuth = () => useContext(AuthContext);
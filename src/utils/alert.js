// // src/utils/alert.js
// import Swal from "sweetalert2";

// export const successAlert = (title, text) => {
//   Swal.fire({
//     icon: "success",
//     title,
//     text,
//     confirmButtonColor: "#4f46e5", // indigo
//   });
// };

// export const errorAlert = (title, text) => {
//   Swal.fire({
//     icon: "error",
//     title,
//     text,
//     confirmButtonColor: "#dc2626", // red
//   });
// };

// export const infoAlert = (title, text) => {
//   Swal.fire({
//     icon: "info",
//     title,
//     text,
//     confirmButtonColor: "#4f46e5",
//   });
// };
// src/utils/alert.js
import Swal from "sweetalert2";

export const successAlert = (title, text) => {
  Swal.fire({
    icon: "success",
    title,
    text,
    confirmButtonColor: "#f97316",      // --accent (orange)
    confirmButtonText: "OK",
    customClass: {
      popup: "swal2-dark-theme",        // optional: add custom class if needed
      title: "text-white",
      content: "text-gray-300",
      icon: "text-orange-500",
    },
    background: "#0f0f0f",              // dark background
    color: "#ffffff",
  });
};

export const errorAlert = (title, text) => {
  Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonColor: "#f97316",      // orange instead of red
    confirmButtonText: "OK",
    customClass: {
      popup: "swal2-dark-theme",
      title: "text-white",
      content: "text-gray-300",
      icon: "text-orange-500",
    },
    background: "#0f0f0f",
    color: "#ffffff",
  });
};

export const infoAlert = (title, text) => {
  Swal.fire({
    icon: "info",
    title,
    text,
    confirmButtonColor: "#f97316",      // orange
    confirmButtonText: "OK",
    customClass: {
      popup: "swal2-dark-theme",
      title: "text-white",
      content: "text-gray-300",
      icon: "text-orange-400",
    },
    background: "#0f0f0f",
    color: "#ffffff",
  });
};
// //Made By Dalia
// //Updated  By HEBA

// import axios from "axios";
// import { toast } from "react-toastify";
// import {baseUrl } from "./index";
// import { store } from "../store/store";

// // Common response interceptor function
// const responseInterceptor = (error) => {
//   if (process.env.NODE_ENV === "development") {
//     console.error("Axios error:", error);
//   }

//   if (error.response) {
//     const { status, data } = error.response;
//     switch (status) {
//       case 400:
//         toast.error(
//           `طلب غير صالح: ${data.message || "تحقق من البيانات المدخلة."}`
//         );
//         break;
//       case 401:
//         toast.error("غير مصرح: الرجاء تسجيل الدخول مرة أخرى.");
//         break;
//       case 403:
//         toast.error("ممنوع: ليس لديك صلاحية للقيام بهذا الإجراء.");
//         break;
//       case 404:
//         toast.error("غير موجود: لم يتم العثور على المورد المطلوب.");
//         break;
//       case 500:
//         toast.error("خطأ في الخادم: حدث خطأ غير متوقع.");
//         break;
//       default:
//         toast.error(`خطأ: ${data.message || "حدث خطأ غير معروف."}`);
//     }
//   } else if (error.request) {
//     toast.error("لم يتم تلقي أي استجابة من الخادم.");
//   } else {
//     toast.error(`خطأ: ${error.message}`);
//   }

//   return Promise.reject(error);
// };

// // Main Axios instance with authorization token interceptor
// const api = axios.create({
//   baseURL: baseUrl,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Request interceptor
// api.interceptors.request.use(
//   (config) => {
//     const token = store.getState().auth.token;

//     if (token) {
//       config.headers.Authorization = ` ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor
// api.interceptors.response.use((response) => response, responseInterceptor);

// // Axios instance without authorization token interceptor
// const apiWithoutAuth = axios.create({
//   baseURL: baseUrl,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Response interceptor
// apiWithoutAuth.interceptors.response.use(
//   (response) => response,
//   responseInterceptor
// );

// export { api, apiWithoutAuth };

//////////////////////////////////////////////////////////
// apiInstance.js
// made with Dalia
// import axios from "axios";
// import { toast } from "react-toastify";
// import {baseUrl } from "./index";

// // Common response interceptor function
// const responseInterceptor = (error) => {
//   if (process.env.NODE_ENV === "development") {
//     console.error("Axios error:", error);
//   }

//   if (error.response) {
//     const { status, data } = error.response;
//     switch (status) {
//       case 400:
//         toast.error(`Bad Request: ${data.message}`);
//         break;
//       case 401:
//         toast.error("Unauthorized: Please log in again.");
//         break;
//       case 403:
//         toast.error(
//           "Forbidden: You do not have permission to perform this action."
//         );
//         break;
//       case 404:
//         toast.error("Not Found: The requested resource could not be found.");
//         break;
//       case 500:
//         toast.error(
//           "Internal Server Error: Something went wrong on the server."
//         );
//         break;
//       default:
//         toast.error(` ${data.message}`);
//     }
//   } else if (error.request) {
//     toast.error("No response received from the server.");
//   } else {
//     toast.error(`Error: ${error.message}`);
//   }

//   return Promise.reject(error);
// };

// // Main Axios instance with authorization token interceptor
// const api = axios.create({
//   baseURL: baseUrl,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Request interceptor
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = ` ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor
// api.interceptors.response.use((response) => response, responseInterceptor);

// // Axios instance without authorization token interceptor
// const apiWithoutAuth = axios.create({
//   baseURL: baseUrl,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Response interceptor
// apiWithoutAuth.interceptors.response.use(
//   (response) => response,
//   responseInterceptor
// );

// export { api, apiWithoutAuth };
// Made By Dalia
// Updated By HEBA
// Enhanced with proper token handling and error management

// import axios from "axios";
// import { toast } from "react-toastify";
// import { baseUrl } from "../utils/localization";
// import { logout } from "../store/slices/authSlice";

// // Common response interceptor function
// const responseInterceptor = (error) => {
//   if (process.env.NODE_ENV === "development") {
//     console.error("Axios error:", error);
//   }

//   if (error.response) {
//     const { status, data } = error.response;

//     // Auto-logout if 401 Unauthorized
//     if (status === 401) {
//       store.dispatch(logout());
//     }

//     const errorMessages = {
//       400: `طلب غير صالح: ${data.message || "تحقق من البيانات المدخلة."}`,
//       401: "غير مصرح: الرجاء تسجيل الدخول مرة أخرى.",
//       403: "ممنوع: ليس لديك صلاحية للقيام بهذا الإجراء.",
//       404: "غير موجود: لم يتم العثور على المورد المطلوب.",
//       500: "خطأ في الخادم: حدث خطأ غير متوقع.",
//       default: `خطأ: ${data.message || "حدث خطأ غير معروف."}`,
//     };

//     toast.error(errorMessages[status] || errorMessages.default);
//   } else if (error.request) {
//     toast.error("لم يتم تلقي أي استجابة من الخادم.");
//   } else {
//     toast.error(`خطأ في الإعدادات: ${error.message}`);
//   }

//   return Promise.reject(error);
// };

// // Create Axios instance with default config
// const createAxiosInstance = (withAuth = true) => {
//   const instance = axios.create({
//     baseURL: baseUrl,
//     headers: {
//       "Content-Type": "application/json",
//       "Accept-Language": "ar", // Default to Arabic
//     },
//     // timeout: 30000, // 30 seconds timeout
//   });

//   // Add auth interceptor only if needed
//   if (withAuth) {
//     instance.interceptors.request.use(
//       (config) => {
//         const token = localStorage.getItem("token");
//         // console.log("🚀 ~ createAxiosInstance ~ token:", token);
//         if (token) {
//           config.headers.Authorization = ` ${token}`; // Fixed: Added 'Bearer' prefix
//         }
//         return config;
//       },
//       (error) => Promise.reject(error)
//     );
//   }

//   // Add response interceptor
//   instance.interceptors.response.use((response) => {
//     // You can modify successful responses here if needed
//     return response;
//   }, responseInterceptor);

//   return instance;
// };

// // Main Axios instances
// const api = createAxiosInstance(true); // With authentication
// const apiWithoutAuth = createAxiosInstance(false); // Without authentication

// export { api, apiWithoutAuth };
import axios from "axios";
import { toast } from "react-toastify";
import { baseUrl } from "../utils/localization";
import { logout } from "../store/slices/authSlice";

// Common response interceptor function
const responseInterceptor = (error) => {
  if (process.env.NODE_ENV === "development") {
    console.error("Axios error:", error);
  }

  if (error.response) {
    const { status, data } = error.response;

    // Auto-logout if 401 Unauthorized
    if (status === 401) {
      store.dispatch(logout());
    }

    const errorMessages = {
      400: `طلب غير صالح: ${data.message || "تحقق من البيانات المدخلة."}`,
      401: "غير مصرح: الرجاء تسجيل الدخول مرة أخرى.",
      403: "ممنوع: ليس لديك صلاحية للقيام بهذا الإجراء.",
      404: "غير موجود: لم يتم العثور على المورد المطلوب.",
      500: "خطأ في الخادم: حدث خطأ غير متوقع.",
      default: `خطأ: ${data.message || "حدث خطأ غير معروف."}`,
    };

    const msg = errorMessages[status] || errorMessages.default;
    if (!toast.isActive("axios-error")) {
      toast.error(msg, { toastId: "axios-error" });
    }
  } else if (error.request) {
    if (!toast.isActive("axios-error")) {
      toast.error("لم يتم تلقي أي استجابة من الخادم.", {
        toastId: "axios-error",
      });
    }
  } else {
    if (!toast.isActive("axios-error")) {
      toast.error(`خطأ في الإعدادات: ${error.message}`, {
        toastId: "axios-error",
      });
    }
  }

  return Promise.reject(error);
};

// Create Axios instance with default config
const createAxiosInstance = (withAuth = true) => {
  const instance = axios.create({
    baseURL: baseUrl,
    headers: {
      "Content-Type": "application/json",
      "Accept-Language": "ar", // Default to Arabic
    },
    // timeout: 30000, // 30 seconds timeout
  });

  // Add auth interceptor only if needed
  if (withAuth) {
    instance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("token");
        // console.log("🚀 ~ createAxiosInstance ~ token:", token);
        if (token) {
          config.headers.Authorization = ` ${token}`; // Fixed: Added 'Bearer' prefix
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  // Add response interceptor
  instance.interceptors.response.use((response) => {
    // You can modify successful responses here if needed
    return response;
  }, responseInterceptor);

  return instance;
};

// Main Axios instances
const api = createAxiosInstance(true); // With authentication
const apiWithoutAuth = createAxiosInstance(false); // Without authentication

export { api, apiWithoutAuth };

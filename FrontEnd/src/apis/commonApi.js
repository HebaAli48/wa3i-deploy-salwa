import { api, apiWithoutAuth } from "./api_config";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Configure toast notifications
// toast.configure({
//   position: "top-center",
//   autoClose: 5000,
//   hideProgressBar: false,
//   closeOnClick: true,
//   pauseOnHover: true,
//   draggable: true,
// });

export const downloadFile = async (filename) => {
  try {
    const response = await apiWithoutAuth.get(`/download/${filename}`, {
      responseType: "blob",
    });

    toast.success("تم تنزيل الملف بنجاح", {
      // position: toast.POSITION.TOP_CENTER,
      // className: "toast-success",
      rtl: true,
    });

    return response.data;
  } catch (error) {
    console.error("Download error:", error);

    toast.error("فشل تحميل الملف", {
      // position: toast.POSITION.TOP_CENTER,
      // className: "toast-error",
      rtl: true,
    });

    throw error;
  }
};

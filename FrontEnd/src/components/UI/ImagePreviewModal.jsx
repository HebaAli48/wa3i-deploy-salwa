import React from "react";
import {baseUrl }from "../../utils/localization";
import { downloadFile } from "../../apis/commonApi";
import { FaDownload } from "react-icons/fa";

const ImageViewerModal = ({
  imageSrc,
  imageName,
  downloadName = "image",
  onClose,
}) => {
  if (!imageSrc) return null;

  const handleDownload = async () => {
    try {
      const filename = imageName;
      const fileBlob = await downloadFile(filename);
      const extension = filename.split(".").pop();

      const downloadUrl = window.URL.createObjectURL(new Blob([fileBlob]));
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.setAttribute("download", `${downloadName}.${extension}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Image download failed:", error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute -top-8 -left-0 text-white text-3xl hover:text-gray-300 z-10"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="relative">
          <img
            src={`${baseUrl}/${imageSrc}`}
            alt="Preview"
            className="w-auto h-auto max-w-full max-h-[90vh] "
          />
          <button
            className="absolute flex justify-center items-center gap-2  bottom-2 right-4 bg-white   px-4 py-2 rounded-lg shadow-md hover:bg-gray-100 hover:scale-105 transition-colors"
            onClick={handleDownload}
          >
            <span>تحميل الصورة</span>
            <FaDownload className="text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageViewerModal;

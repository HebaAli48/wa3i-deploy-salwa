import React, { useEffect, useState, useMemo } from "react";
import { FiUpload, FiTrash2, FiFile, FiImage } from "react-icons/fi";

const FileUploadWithTitle = ({
  name,
  register,
  setValue,
  watch,
  errors,
  label,
  accept = "*/*",
  fileTypes = "Any file",
  maxSizeMB = 10,
  required = false,
}) => {
  const file = watch(`${name}.file`);
  const titleField = `${name}.title`;
  const [nestedError, setNestedError] = useState(null);

  // Memoize the object URL to avoid reloading on every render
  const filePreviewUrl = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  // Revoke the URL on unmount or file change
  useEffect(() => {
    // console.log(errors?.file?.message);
    console.log(nestedError);
  }, [nestedError]);
  // Revoke the URL on unmount or file change
  useEffect(() => {
    return () => {
      if (filePreviewUrl) {
        console.log(
          "🚀 ~ FileUploadWithTitle ~ filePreviewUrl:",
          filePreviewUrl
        );
        URL.revokeObjectURL(filePreviewUrl);
      }
    };
  }, [filePreviewUrl]);

  // Extract nested errors
  useEffect(() => {
    const pathParts = name.split(".");
    let currentError = errors;
    for (const part of pathParts) {
      currentError = currentError?.[part];
      if (!currentError) break;
    }
    setNestedError(currentError);
  }, [errors, name]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > maxSizeMB * 1024 * 1024) {
        return;
      }
      setValue(`${name}.file`, selectedFile);
      setValue(titleField, "");
    }
  };

  const handleRemoveFile = () => {
    setValue(`${name}.file`, null);
    setValue(titleField, "");
  };

  const renderFilePreview = () => {
    if (!file || !filePreviewUrl) return null;

    if (file.type === "application/pdf") {
      return (
        <div className="flex-1 border border-gray-200 rounded-lg p-3 bg-white h-full">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <FiFile size={20} />
            <span className="font-medium">معاينة PDF</span>
          </div>
          <div className="h-64 w-full flex items-center justify-center rounded overflow-hidden mb-3">
            <iframe
              src={filePreviewUrl}
              className="w-full h-full"
              title="PDF Preview"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              النص البديل <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                {...register(titleField, {
                  required: "النص البديل مطلوب",
                })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition"
                placeholder={`أدخل النص البديل لـ ${label.toLowerCase()}`}
              />
              {errors?.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors?.title?.message}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    } else if (file.type.startsWith("image/")) {
      return (
        <div className="flex-1 border border-gray-200 rounded-lg p-3 bg-white h-full">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <FiImage size={20} />
            <span className="font-medium">معاينة الصورة</span>
          </div>
          <div className="h-64 w-full flex items-center justify-center rounded overflow-hidden mb-3">
            <img
              src={filePreviewUrl}
              alt="Preview"
              className="max-h-full max-w-full object-cover"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              النص البديل <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                {...register(titleField, {
                  required: "النص البديل مطلوب",
                })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition"
                placeholder={`أدخل النص البديل لـ ${label.toLowerCase()}`}
              />
              {errors?.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors?.title?.message}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="flex flex-col gap-3">
        {/* Upload Area */}
        <label className="relative w-full group">
          <div
            className={`flex items-center justify-between p-3 border-2 border-dashed rounded-lg transition-all duration-200 ${
              file
                ? "border-gray-300 bg-gray-50"
                : nestedError
                ? "border-red-300 bg-red-50 hover:bg-red-100"
                : "border-blue-300 bg-blue-50 hover:bg-blue-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <FiUpload
                className={`${file ? "text-gray-400" : "text-blue-500"}`}
                size={20}
              />
              <div className="text-left">
                <p
                  className={`text-sm ${
                    file ? "text-gray-700" : "text-blue-600"
                  }`}
                >
                  {file ? file.name : "انقر لرفع الملف أو اسحبه هنا"}
                </p>
                <p className="text-xs text-gray-500">
                  {fileTypes} (حتى {maxSizeMB}MB)
                  {file && ` • ${(file.size / (1024 * 1024)).toFixed(2)}MB`}
                </p>
              </div>
            </div>

            {file && (
              <button
                type="button"
                onClick={handleRemoveFile}
                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 p-1 rounded-full transition-opacity duration-200"
                aria-label="Remove file"
              >
                <FiTrash2 size={16} />
              </button>
            )}

            <input
              type="file"
              accept={accept}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
            />
          </div>
        </label>

        {/* Error message */}
        {nestedError && (
          <p className="mt-1 text-sm text-red-600">{nestedError.message}</p>
        )}
        {nestedError !== undefined && errors?.file?.message && (
          <p className="mt-1 text-sm text-red-600">{errors?.file?.message}</p>
        )}

        {/* File Preview and Title Input */}
        {file && (
          <div className="flex flex-col md:flex-row gap-4">
            {renderFilePreview()}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploadWithTitle;

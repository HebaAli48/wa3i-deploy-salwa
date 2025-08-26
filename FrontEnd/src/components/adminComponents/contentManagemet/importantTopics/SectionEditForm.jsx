import React, { useState, useMemo, useEffect } from "react";
import {
  FiTrash2,
  FiUpload,
  FiFile,
  FiImage,
  FiEdit2,
  FiX,
} from "react-icons/fi";
import { FilmIcon } from "@heroicons/react/24/outline";
import { GrDocumentPdf } from "react-icons/gr";
import { useFormContext, useWatch } from "react-hook-form";

// Utility function to get asset URL (you may need to adjust this based on your setup)
const getAssetUrl = (url) => {
  if (!url) return "";
  // Handle different URL formats
  if (url.startsWith("http")) return url;
  // Assuming local assets need a base path
  return url.replace(/\\/g, "/");
};

// Display Component for Video & File Section
export const VideoFileDisplay = ({ section }) => {
  return (
    <div className="grid md:grid-cols-2 gap-10 pb-4 mt-10 px-8">
      {/* Video Section - Always shown */}
      {section.video?.url && (
        <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-xs">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <FilmIcon className="w-5 h-5" />
            <span className="text-sm font-medium">فيديو</span>
          </div>
          <div className="aspect-w-16 aspect-h-9 w-full">
            {section.video.url.includes("youtube.com") ||
            section.video.url.includes("youtu.be") ? (
              <iframe
                src={`https://www.youtube.com/embed/${
                  section.video.url.includes("youtu.be")
                    ? section.video.url.split("youtu.be/")[1].split("?")[0]
                    : section.video.url.split("v=")[1].split("&")[0]
                }`}
                className="w-full h-64 sm:h-80 rounded-md border border-gray-200"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={section.video.title || "Embedded video"}
              />
            ) : (
              <a
                href={section.video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                <FilmIcon className="w-5 h-5 mx-2" />
                {section.video.title || "شاهد الفيديو"}
              </a>
            )}
          </div>
        </div>
      )}

      {/* File Section - Only shown when video is from YouTube */}
      {section.video?.url &&
        (section.video.url.includes("youtube.com") ||
          section.video.url.includes("youtu.be")) &&
        section.file?.url && (
          <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-xs">
            <div className="flex items-center gap-2 text-gray-500 my-2">
              <GrDocumentPdf className="w-5 h-5" />
              <span className="text-sm font-medium">ملف</span>
            </div>

            {/* PDF Preview */}
            <div className="relative rounded-md overflow-hidden max-w-full mb-3">
              <iframe
                src={getAssetUrl(section.file.url)}
                title={section.file.title || "File preview"}
                className="w-full h-64 sm:h-80 border rounded-md"
              ></iframe>

              {/* Floating Download Links - Centered */}
              <div className="absolute inset-0 bg-black bg-opacity-50 p-2 flex items-center justify-center gap-2 transition-opacity duration-300 hover:bg-opacity-60">
                <a
                  href={getAssetUrl(section.file.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 bg-opacity-90 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                >
                  عرض الملف
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        )}

      {/* Show file as link when no video or video is not from YouTube */}
      {(!section.video?.url ||
        !(
          section.video.url.includes("youtube.com") ||
          section.video.url.includes("youtu.be")
        )) &&
        section.file?.url && (
          <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-xs">
            <div className="flex items-center gap-2 text-gray-500 my-2">
              <GrDocumentPdf className="w-5 h-5" />
              <span className="text-sm font-medium">ملف</span>
            </div>
            <a
              href={getAssetUrl(section.file.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              <GrDocumentPdf className="w-5 h-5 mx-2" />
              {section.file.title || "عرض الملف"}
            </a>
          </div>
        )}
    </div>
  );
};

// Enhanced Section Edit Form
export const SectionEditForm = ({
  sectionId,
  sectionIndex,
  onRemove,
  canRemove,
  orderDisabled = true,
}) => {
  const {
    register,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const prefix = `sections.${sectionIndex}`;

  // Watch for media changes
  const imageData = useWatch({ control, name: `${prefix}.image` });
  const fileData = useWatch({ control, name: `${prefix}.file` });
  const videoUrl = useWatch({ control, name: `${prefix}.video.url` });

  // State for editing modes
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [isEditingFile, setIsEditingFile] = useState(false);

  // Get nested errors for each field
  const getNestedError = (fieldPath) => {
    const pathParts = fieldPath.split(".");
    let currentError = errors;

    for (const part of pathParts) {
      currentError = currentError?.[part];
      if (!currentError) break;
    }

    return currentError;
  };

  // Image preview logic
  const imagePreviewUrl = useMemo(() => {
    if (imageData?.file) {
      return URL.createObjectURL(imageData.file);
    }
    return imageData?.url || null;
  }, [imageData?.file, imageData?.url]);

  // File preview logic
  const filePreviewUrl = useMemo(() => {
    if (fileData?.file) {
      return URL.createObjectURL(fileData.file);
    }
    return fileData?.url ? fileData.url.replace(/\\/g, "/") : null;
  }, [fileData?.file, fileData?.url]);

  // Cleanup URLs
  useEffect(() => {
    return () => {
      if (imageData?.file && imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      if (fileData?.file && filePreviewUrl) {
        URL.revokeObjectURL(filePreviewUrl);
      }
    };
  }, [imageData?.file, fileData?.file, imagePreviewUrl, filePreviewUrl]);

  //   useEffect(() => {
  //     console.log("sectionId", sectionId);
  //   }, []);

  // Image handlers
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue(`${prefix}.image.file`, file);
      setValue(`${prefix}.image.url`, "");
      setValue(`${prefix}.image.title`, "");
    }
  };

  const handleRemoveImage = () => {
    setValue(`${prefix}.image.file`, null);
    setValue(`${prefix}.image.url`, "");
    setValue(`${prefix}.image.title`, "");
    setIsEditingImage(false);
  };

  // File handlers
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue(`${prefix}.file.file`, file);
      setValue(`${prefix}.file.url`, "");
      setValue(`${prefix}.file.title`, "");
    }
  };

  const handleRemoveFile = () => {
    setValue(`${prefix}.file.file`, null);
    setValue(`${prefix}.file.url`, "");
    setValue(`${prefix}.file.title`, "");
    setIsEditingFile(false);
  };

  // Image preview component
  const renderImagePreview = () => {
    if (!imagePreviewUrl) return null;

    return (
      <div className="mt-4 flex flex-col gap-4 w-full">
        <div className="relative rounded-lg overflow-hidden border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 gap-4 p-4">
            <div className="relative h-48 w-full flex items-center justify-center">
              <img
                src={imagePreviewUrl}
                alt="Preview"
                className="max-h-full max-w-full object-contain"
              />
              <div className="absolute top-2 left-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                  <FiTrash2 className="text-red-500" size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700">
                  النص البديل للصورة *
                </label>
                <button
                  type="button"
                  onClick={() => setIsEditingImage(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX size={16} />
                </button>
              </div>
              <input
                {...register(`${prefix}.image.title`, {
                  required: "وصف الصورة مطلوب",
                })}
                placeholder="أدخل وصفًا للصورة"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
              {getNestedError(`${prefix}.image.title`) && (
                <p className="mt-1 text-sm text-red-600">
                  {getNestedError(`${prefix}.image.title`).message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // File preview component
  const renderFilePreview = () => {
    // console.log("🚀 ~ filePreviewUrl:", filePreviewUrl);
    if (!filePreviewUrl) return null;

    const isNewFile = fileData?.file;
    const fileName = isNewFile
      ? fileData.file.name
      : fileData?.url?.split("/").pop() || "Unknown file";

    return (
      <div className="mt-4 flex flex-col gap-4 w-full">
        <div className="relative rounded-lg overflow-hidden border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 gap-4 p-4">
            <div className="relative h-48 w-full flex items-center justify-center bg-gray-50">
              {isNewFile && fileData.file.type === "application/pdf" ? (
                <iframe
                  src={filePreviewUrl}
                  className="w-full h-full rounded"
                  title="PDF Preview"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-500 relative">
                  {!isNewFile && (
                    <>
                      <iframe
                        src={filePreviewUrl}
                        className="w-full h-full rounded"
                        title="PDF Preview"
                      />
                      {/* Floating Download Links - Centered */}
                      <div className="absolute inset-0 bg-black bg-opacity-50 p-2 flex items-center justify-center gap-2 transition-opacity duration-300 hover:bg-opacity-60">
                        <a
                          href={filePreviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 bg-opacity-90 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                        >
                          عرض الملف
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                        </a>
                      </div>
                    </>
                  )}
                </div>
              )}
              <div className="absolute top-2 left-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                  <FiTrash2 className="text-red-500" size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700">
                  عنوان الملف *
                </label>
                <button
                  type="button"
                  onClick={() => setIsEditingFile(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX size={16} />
                </button>
              </div>
              <input
                {...register(`${prefix}.file.title`, {
                  required: "عنوان الملف مطلوب",
                })}
                placeholder="أدخل عنوان الملف"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
              {getNestedError(`${prefix}.file.title`) && (
                <p className="mt-1 text-sm text-red-600">
                  {getNestedError(`${prefix}.file.title`).message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="border border-gray-200 rounded-lg p-6 relative mb-6 bg-gray-50 pt-10">
      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-4 left-4 text-gray-400 hover:text-red-500 transition-colors duration-200"
          aria-label="إزالة القسم"
        >
          <FiTrash2 size={18} />
        </button>
      )}
      <h3 className="text-lg font-medium text-gray-800 mb-4">
        القسم {sectionIndex + 1}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            العنوان *
          </label>
          <input
            type="text"
            {...register(`${prefix}.title`, { required: "هذا الحقل مطلوب" })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="أدخل عنوان القسم"
          />
          {getNestedError(`${prefix}.title`) && (
            <p className="mt-1 text-sm text-red-600">
              {getNestedError(`${prefix}.title`).message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            الترتيب
          </label>
          <input
            type="number"
            {...register(`${prefix}.order`)}
            className={`w-full px-4 py-2 border ${
              orderDisabled ? "bg-gray-200" : "bg-white"
            } border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition`}
            placeholder="ترتيب القسم"
            disabled={orderDisabled}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            الوصف *
          </label>
          <textarea
            {...register(`${prefix}.description`, {
              required: "هذا الحقل مطلوب",
            })}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="أدخل وصف القسم"
          />
          {getNestedError(`${prefix}.description`) && (
            <p className="mt-1 text-sm text-red-600">
              {getNestedError(`${prefix}.description`).message}
            </p>
          )}
        </div>

        {/* Image Section */}
        <div className="border-l-2 border-gray-200 pl-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            صورة القسم <span className="text-red-500">*</span>
          </label>

          {!imagePreviewUrl ? (
            <div
              className={`border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center ${
                getNestedError(`${prefix}.image`)
                  ? "border-red-300 bg-red-50"
                  : "border-blue-300 bg-blue-50 hover:bg-blue-100"
              } transition-colors cursor-pointer`}
              onClick={() =>
                document.getElementById(`image-upload-${sectionIndex}`).click()
              }
            >
              <div className="text-center">
                <FiImage className="mx-auto text-blue-500 mb-2" size={24} />
                <p className="text-sm text-blue-600 font-medium">
                  انقر لرفع صورة
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PNG, JPG, GIF (حتى 5MB)
                </p>
              </div>
              <input
                id={`image-upload-${sectionIndex}`}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
          ) : (
            renderImagePreview()
          )}

          {getNestedError(`${prefix}.image`) && (
            <p className="mt-1 text-sm text-red-600">
              {getNestedError(`${prefix}.image`).message}
            </p>
          )}
        </div>

        {/* File Section */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ملف القسم
          </label>

          {!filePreviewUrl ? (
            <div
              className="border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center border-blue-300 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
              onClick={() =>
                document.getElementById(`file-upload-${sectionIndex}`).click()
              }
            >
              <div className="text-center">
                <FiFile className="mx-auto text-gray-500 mb-2" size={24} />
                <p className="text-sm text-gray-600 font-medium">
                  انقر لرفع ملف
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOC, DOCX (حتى 10MB)
                </p>
              </div>
              <input
                id={`file-upload-${sectionIndex}`}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            renderFilePreview()
          )}

          {getNestedError(`${prefix}.file`) && (
            <p className="mt-1 text-sm text-red-600">
              {getNestedError(`${prefix}.file`).message}
            </p>
          )}
        </div>

        {/* Video Section */}
        <div className="md:col-span-2 space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            فيديو القسم (إن وجد)
          </label>
          <input
            type="url"
            {...register(`${prefix}.video.url`)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="أدخل رابط الفيديو"
          />
          {videoUrl && (
            <div className="mt-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                عنوان الفيديو *
              </label>
              <input
                type="text"
                {...register(`${prefix}.video.title`, {
                  required: "عنوان الفيديو مطلوب",
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="أدخل عنوان الفيديو"
              />
              {getNestedError(`${prefix}.video.title`) && (
                <p className="mt-1 text-sm text-red-600">
                  {getNestedError(`${prefix}.video.title`).message}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SectionEditForm;

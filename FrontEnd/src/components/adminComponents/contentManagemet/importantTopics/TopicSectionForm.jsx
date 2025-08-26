import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { useFormContext, useWatch } from "react-hook-form";
import FileUploadWithTitle from "../../../UI/FileUploadWithTitle";

const TopicSectionForm = ({
  sectionIndex,
  onRemove,
  canRemove,
  orderDisabled = true, // Changed default to boolean true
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
  const imageFile = useWatch({ control, name: `${prefix}.image.file` });
  const fileUpload = useWatch({ control, name: `${prefix}.file.file` });
  const videoUrl = useWatch({ control, name: `${prefix}.video.url` });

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
        <div className="border-l-2 border-gray-200 pl-5">
          {/* Image Section */}
          <FileUploadWithTitle
            name={`${prefix}.image`}
            register={register}
            setValue={setValue}
            watch={watch}
            errors={getNestedError(`${prefix}.image`)}
            label=" صورة القسم"
            accept="image/*"
            fileTypes="PNG, JPG, GIF"
            required={true}
          />
        </div>
        <div>
          {/* File Section */}
          <FileUploadWithTitle
            name={`${prefix}.file`}
            register={register}
            setValue={setValue}
            watch={watch}
            errors={getNestedError(`${prefix}.file`)}
            label="ملف القسم"
            fileTypes="PDF, DOC, DOCX"
          />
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

export default TopicSectionForm;

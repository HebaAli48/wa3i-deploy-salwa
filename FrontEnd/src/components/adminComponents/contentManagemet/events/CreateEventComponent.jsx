import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import {
  FiArrowLeft,
  FiUpload,
  FiTrash2,
  FiFile,
  FiStar,
} from "react-icons/fi";
import { setLoading } from "../../../../store/slices/loadingSlice";
import { getAllTargetGroups } from "../../../../apis/targetGroupApi";
import {
  eventCategoryValues,
  targetTypeToArabic,
} from "../../../../utils/localization";
import {
  createNewEvent,
  getAllEventPossibleCategories,
} from "../../../../apis/eventApi";
import Toastify from "../../../UI/Toastify";
import CustomDropdown from "../../../UI/CustomDropdown";
import { getAllGovernorates } from "../../../../apis/governorateApi";

// Validation schema
const eventSchema = yup.object().shape({
  title: yup
    .string()
    .min(4, "Title must be at least 4 characters")
    .required("Title is required"),
  description: yup
    .string()
    .min(8, "Description must be at least 8 characters")
    .required("Description is required"),
  eventAddress: yup
    .string()
    .min(3, "Event address must be at least 3 characters")
    .required("Event address is required"),
  addressGovId: yup.string().optional(),
  category: yup.string().required("Category is required"),
  targetGroupType: yup
    .array()
    .of(yup.string())
    .min(1, "Select at least one group")
    .required(),
  registerStart_at: yup.date().required(),
  registerEnd_at: yup
    .date()
    .min(yup.ref("registerStart_at"), "Must be after register start")
    .required(),
  eventStart_at: yup
    .date()
    .min(yup.ref("registerEnd_at"), "Must be after register end")
    .required(),
  eventEnd_at: yup
    .date()
    .min(yup.ref("eventStart_at"), "Must be after event start")
    .required(),
  files: yup
    .mixed()
    .test("required", "At least one image is required", (value) => {
      return value && value.length > 0;
    }),
  isHighlighted: yup.boolean().default(false),
  highlightedTargetGroups: yup
    .array()
    .of(yup.string())
    .when("isHighlighted", {
      is: true,
      then: (schema) =>
        schema.min(1, "Select at least one target group to highlight"),
      otherwise: (schema) => schema.optional(),
    }),
});

const defaultValues = {
  title: "",
  description: "",
  eventAddress: "",
  addressGovId: "",
  category: "",
  targetGroupType: [],
  registerStart_at: "",
  registerEnd_at: "",
  eventStart_at: "",
  eventEnd_at: "",
  files: [],
  isHighlighted: false,
  highlightedTargetGroups: [],
};

const CreateEventComponent = () => {
  const navigate = useNavigate();
  const [targetGroups, setTargetGroups] = useState([]);
  const [categories, setCategories] = useState([]);
  const [govs, setGovs] = useState([]);
  const [coverImageIndex, setCoverImageIndex] = useState(0);
  const isLoading = useSelector((state) => state.loading.isLoading);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(eventSchema),
    mode: "onBlur",
  });

  const files = watch("files");
  const selectedCategory = watch("category");
  const selectedGov = watch("addressGovId");
  const isHighlighted = watch("isHighlighted");
  const selectedTargetGroups = watch("targetGroupType");
  const highlightedTargetGroups = watch("highlightedTargetGroups");
  useEffect(() => {
    console.log("selectedTargetGroups", selectedTargetGroups);
  }, [selectedTargetGroups]);

  // Function to format date to "Wed Jun 18 2025 21:30:53" format
  // Function to format date to "Wed Jun 18 2025 21:30:53" format
  const formatDateToCustomString = (date) => {
    if (!date) return "";

    // Convert to Date object if it's a string
    const dateObj = new Date(date);

    // Check if the date is valid
    if (isNaN(dateObj.getTime())) return "";

    // Format the date manually to ensure consistency
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const day = days[dateObj.getUTCDay()];
    const month = months[dateObj.getUTCMonth()];
    const dateNum = dateObj.getUTCDate();
    const year = dateObj.getUTCFullYear();

    // Format time
    const hours = dateObj.getUTCHours().toString().padStart(2, "0");
    const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
    const seconds = dateObj.getUTCSeconds().toString().padStart(2, "0");

    return `${day} ${month} ${dateNum} ${year} ${hours}:${minutes}:${seconds}`;
  };

  const onSubmit = async (data) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      const formData = new FormData();

      // Append basic fields
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("eventAddress", data.eventAddress);
      if (data.addressGovId) formData.append("addressGovId", data.addressGovId);
      formData.append("category", data.category);
      formData.append("isHighlighted", data.isHighlighted);

      // Append dates in correct format
      formData.append(
        "registerStart_at",
        formatDateToCustomString(data.registerStart_at)
      );
      formData.append(
        "registerEnd_at",
        formatDateToCustomString(data.registerEnd_at)
      );
      formData.append(
        "eventStart_at",
        formatDateToCustomString(data.eventStart_at)
      );
      formData.append(
        "eventEnd_at",
        formatDateToCustomString(data.eventEnd_at)
      );

      // Ensure targetGroupType is always an array and append each element
      const targetGroups = Array.isArray(data.targetGroupType)
        ? data.targetGroupType
        : [];

      targetGroups.forEach((groupId) => {
        formData.append("targetGroupType", groupId);
      });

      // Handle highlighted target groups if needed
      if (data.isHighlighted && data.highlightedTargetGroups) {
        const highlightedGroups = Array.isArray(data.highlightedTargetGroups)
          ? data.highlightedTargetGroups
          : [];

        highlightedGroups.forEach((groupId) => {
          formData.append("highlightedTargetGroups", groupId);
        });
      }

      // Append files
      for (let i = 0; i < data.files.length; i++) {
        formData.append("files", data.files[i]);
      }

      // Add cover index
      formData.append("coverIndex", 0);

      // Log FormData contents for debugging
      console.log("FormData contents:");
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }

      dispatch(setLoading(true));
      const response = await createNewEvent(formData);
      console.log("🚀 ~ onSubmit ~ response:", response);

      if (response.status === 201) {
        Toastify("success", response.data.message);
        // reset();
        // navigate("/events"); // Move this inside the success condition
      }
    } catch (error) {
      console.error("Submission error:", error);
      Toastify(
        "error",
        error.response?.data?.message || "حدث خطأ أثناء إنشاء الفعالية"
      );
    } finally {
      dispatch(setLoading(false)); // Fixed this line
    }
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setValue("files", selectedFiles, { shouldValidate: true });
    // Reset cover index to 0 when new files are selected
    setCoverImageIndex(0);
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setValue("files", updatedFiles, { shouldValidate: true });

    // Adjust cover index if needed
    if (index === coverImageIndex) {
      setCoverImageIndex(0); // Reset to first image if cover is removed
    } else if (index < coverImageIndex) {
      setCoverImageIndex(coverImageIndex - 1); // Adjust index if file before cover is removed
    }
  };

  const handleSetCover = (index) => {
    setCoverImageIndex(index);
  };

  const handleTargetGroupChange = (groupId, isChecked) => {
    const currentGroups = watch("targetGroupType") || [];

    const updatedGroups = isChecked
      ? [...currentGroups, groupId]
      : currentGroups.filter((id) => id !== groupId);

    console.log("🚀 ~ handleTargetGroupChange ~ updatedGroups:", updatedGroups);
    setValue("targetGroupType", updatedGroups, { shouldValidate: true });
  };

  const handleHighlightTargetGroup = (groupId) => {
    const updatedGroups = highlightedTargetGroups?.includes(groupId)
      ? highlightedTargetGroups.filter((id) => id !== groupId)
      : [...(highlightedTargetGroups || []), groupId];

    setValue("highlightedTargetGroups", updatedGroups, {
      shouldValidate: true,
    });
  };

  const renderFilePreviews = () => {
    if (!files || files.length === 0) return null;

    return (
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {files.map((file, index) => {
          const fileUrl = URL.createObjectURL(file);
          const isImage = file.type.startsWith("image/");
          const isCover = index === coverImageIndex;

          return (
            <div
              key={index}
              className={`relative rounded-lg overflow-hidden border-2 p-4 ${
                isCover ? "border-blue-500 bg-blue-50" : "border-gray-200"
              }`}
            >
              <div className="flex items-center gap-4">
                {isImage ? (
                  <div className="h-16 w-16 flex-shrink-0">
                    <img
                      src={fileUrl}
                      alt="Preview"
                      className="h-full w-full object-cover rounded"
                    />
                  </div>
                ) : (
                  <div className="h-16 w-16 flex items-center justify-center bg-gray-100 rounded">
                    <FiFile size={24} className="text-gray-500" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                  {isCover && (
                    <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      صورة الغلاف
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleSetCover(index)}
                    className={`p-2 rounded-full ${
                      isCover
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    title="تعيين كغلاف"
                  >
                    <FiStar
                      size={16}
                      fill={isCover ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    className="p-2 text-red-500 hover:text-red-700 transition-colors rounded-full hover:bg-red-50"
                    title="حذف الصورة"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderHighlightSection = () => {
    if (!selectedTargetGroups || selectedTargetGroups.length === 0) return null;

    return (
      <div className="md:col-span-2 space-y-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="isHighlighted"
            {...register("isHighlighted")}
            className="h-5 w-5 rounded-md focus:outline-none"
          />
          <label
            htmlFor="isHighlighted"
            className="mr-2 text-sm font-medium text-gray-700"
          >
            تمييز الفعالية
          </label>
        </div>

        {isHighlighted && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              اختر الفئات المستهدفة المميزة (اختياري)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {targetGroups
                .filter((group) => selectedTargetGroups.includes(group._id))
                .map((group) => (
                  <div key={group._id} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`highlight-${group._id}`}
                      checked={
                        highlightedTargetGroups?.includes(group._id) || false
                      }
                      onChange={() => handleHighlightTargetGroup(group._id)}
                      className="h-5 w-5 rounded-md focus:outline-none"
                      style={{
                        accentColor: group.color,
                        color: group.color,
                        boxShadow: `0 0 0 2px ${group.color}`,
                      }}
                    />
                    <label
                      htmlFor={`highlight-${group._id}`}
                      className="mr-2 text-sm font-medium"
                      style={{ color: group.color }}
                    >
                      {targetTypeToArabic[group.type]}
                    </label>
                  </div>
                ))}
            </div>
            {errors.highlightedTargetGroups && (
              <p className="mt-2 text-sm text-red-600">
                {errors.highlightedTargetGroups.message}
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      dispatch(setLoading(true));
      try {
        const [groupsResponse, categoriesResponse, govsResponse] =
          await Promise.all([
            getAllTargetGroups(),
            getAllEventPossibleCategories(),
            getAllGovernorates(),
          ]);

        setTargetGroups(groupsResponse.data.targetGroups);
        setCategories(categoriesResponse.data.categories);
        setGovs(govsResponse.data.governorates);
      } catch (err) {
        console.error("Error fetching initial data:", err);
        Toastify("error", "حدث خطأ أثناء جلب البيانات الأولية");
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchInitialData();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-gray-800">
              إنشاء فعالية جديدة
            </h1>
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
            >
              <span className="font-medium mr-1">رجوع</span>
              <FiArrowLeft size={18} />
            </button>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
            encType="multipart/form-data"
          >
            {/* Event Info */}
            <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 pb-2 border-b border-gray-200">
                بيانات الفعالية الأساسية
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Title */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    عنوان الفعالية *
                  </label>
                  <input
                    {...register("title")}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="أدخل عنوان الفعالية"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    وصف الفعالية *
                  </label>
                  <textarea
                    {...register("description")}
                    rows={4}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="أدخل وصفًا تفصيليًا للفعالية"
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                {/* Event Address */}
                <div className="">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    مكان الفعالية *
                  </label>
                  <input
                    type="text"
                    {...register("eventAddress")}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="أدخل مكان الفعالية"
                  />
                  {errors.eventAddress && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.eventAddress.message}
                    </p>
                  )}
                </div>

                {/* Governorates */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm  text-gray-700 mb-3">
                      محافظه الفعالية{" "}
                    </label>
                    <CustomDropdown
                      options={govs.map((gov) => ({
                        value: gov._id,
                        label: gov.name,
                      }))}
                      value={selectedGov}
                      onChange={(value) =>
                        setValue("addressGovId", value, {
                          shouldValidate: true,
                        })
                      }
                      placeholder="اختر محافظة الفعالية"
                      className="w-full"
                    />
                    {errors.addressGovId && (
                      <p className="mt-1.5 text-sm text-red-600">
                        {errors.addressGovId.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm  text-gray-700 mb-3">
                      اختر تصنيف الفعالية *
                    </label>
                    <CustomDropdown
                      options={categories.map((category) => ({
                        value: category,
                        label: eventCategoryValues[category] || category,
                      }))}
                      value={selectedCategory}
                      onChange={(value) =>
                        setValue("category", value, { shouldValidate: true })
                      }
                      placeholder="اختر تصنيف الفعالية"
                      className="w-full"
                    />
                    {errors.category && (
                      <p className="mt-1.5 text-sm text-red-600">
                        {errors.category.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Target Groups */}
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-3 block">
                    الفئات المستهدفة <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    {targetGroups.map((group) => (
                      <div key={group._id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`target-${group._id}`}
                          checked={
                            selectedTargetGroups?.includes(group._id) || false
                          }
                          onChange={(e) =>
                            handleTargetGroupChange(group._id, e.target.checked)
                          }
                          className="h-5 w-5 rounded-md focus:outline-none"
                          style={{
                            accentColor: group.color,
                            color: group.color,
                            boxShadow: `0 0 0 2px ${group.color}`,
                          }}
                        />
                        <label
                          htmlFor={`target-${group._id}`}
                          className="mr-2 text-sm font-medium"
                          style={{ color: group.color }}
                        >
                          {targetTypeToArabic[group.type]}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.targetGroupType && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.targetGroupType.message}
                    </p>
                  )}
                </div>

                {/* Highlight Section */}
                {renderHighlightSection()}

                {/* Dates */}
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      بداية التسجيل *
                    </label>
                    <input
                      type="datetime-local"
                      {...register("registerStart_at")}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                    {errors.registerStart_at && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.registerStart_at.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نهاية التسجيل *
                    </label>
                    <input
                      type="datetime-local"
                      {...register("registerEnd_at")}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                    {errors.registerEnd_at && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.registerEnd_at.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      بداية الفعالية *
                    </label>
                    <input
                      type="datetime-local"
                      {...register("eventStart_at")}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                    {errors.eventStart_at && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.eventStart_at.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نهاية الفعالية *
                    </label>
                    <input
                      type="datetime-local"
                      {...register("eventEnd_at")}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                    {errors.eventEnd_at && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.eventEnd_at.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* File Upload */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    صور الفعالية *
                  </label>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div
                      className={`border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center ${
                        errors.files
                          ? "border-red-300 bg-red-50"
                          : "border-blue-300 bg-blue-50 hover:bg-blue-100"
                      } transition-colors`}
                    >
                      <div className="flex flex-col items-center">
                        <FiUpload
                          className="mx-auto text-blue-500 mb-2"
                          size={28}
                        />
                        <p className="text-sm text-blue-600 font-medium">
                          {files && files.length > 0
                            ? `تم اختيار ${files.length} ملف/ملفات`
                            : "انقر لرفع صور الفعالية"}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          الصيغ المسموحة: JPEG, PNG, JPG (حتى 5MB لكل صورة)
                        </p>
                      </div>
                    </div>
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  {errors.files && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.files.message}
                    </p>
                  )}

                  {/* Add hint for users */}
                  <div className="mt-2 text-sm text-gray-500">
                    الصورة الأولى ستكون صورة الغلاف. يمكنك النقر على أيقونة
                    النجمة لتعيين صورة أخرى كغلاف.
                  </div>
                </div>

                {/* File Previews */}
                <div className="md:col-span-2">{renderFilePreviews()}</div>
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 disabled:bg-blue-400 font-medium"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    جاري الحفظ...
                  </span>
                ) : (
                  "إنشاء الفعالية"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEventComponent;

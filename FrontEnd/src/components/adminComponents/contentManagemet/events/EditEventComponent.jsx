import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
import {
  FiArrowLeft,
  FiUpload,
  FiTrash2,
  FiFile,
  FiStar,
  FiX,
} from "react-icons/fi";
import { setLoading } from "../../../../store/slices/loadingSlice";
import { getAllTargetGroups } from "../../../../apis/targetGroupApi";
import {
  eventCategoryValues,
  targetTypeToArabic,
} from "../../../../utils/localization";
import {
  getAllEventPossibleCategories,
  getEventById,
  editEventInfo,
  addImagesToEvent,
  removeImagesFromEvent, // Assuming you'll create this API function
} from "../../../../apis/eventApi";
import Toastify from "../../../UI/Toastify";
import CustomDropdown from "../../../UI/CustomDropdown";
import { getAllGovernorates } from "../../../../apis/governorateApi";
import { getAssetUrl } from "../../../../utils/CommonFunctions";
import Loading from "../../../UI/Loading";

// Validation schema for edit
const editEventSchema = yup.object().shape({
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

const EditEventComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [targetGroups, setTargetGroups] = useState([]);
  const [categories, setCategories] = useState([]);
  const [govs, setGovs] = useState([]);
  const [existingEvent, setExistingEvent] = useState(null);
  const [existingImages, setExistingImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [removedImageIds, setRemovedImageIds] = useState([]);
  const [coverImageIndex, setCoverImageIndex] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);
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
    resolver: yupResolver(editEventSchema),
    mode: "onBlur",
  });

  const selectedCategory = watch("category");
  const selectedGov = watch("addressGovId");
  const isHighlighted = watch("isHighlighted");
  const selectedTargetGroups = watch("targetGroupType");
  const highlightedTargetGroups = watch("highlightedTargetGroups");

  // Format date for datetime-local input
  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  // Format date for submission
  const formatDateToCustomString = (date) => {
    if (!date) return "";
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return "";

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
    const hours = dateObj.getUTCHours().toString().padStart(2, "0");
    const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
    const seconds = dateObj.getUTCSeconds().toString().padStart(2, "0");

    return `${day} ${month} ${dateNum} ${year} ${hours}:${minutes}:${seconds}`;
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      dispatch(setLoading(true));
      try {
        const [
          groupsResponse,
          categoriesResponse,
          govsResponse,
          eventResponse,
        ] = await Promise.all([
          getAllTargetGroups(),
          getAllEventPossibleCategories(),
          getAllGovernorates(),
          getEventById(id),
        ]);

        setTargetGroups(groupsResponse.data.targetGroups);
        setCategories(categoriesResponse.data.categories);
        setGovs(govsResponse.data.governorates);

        const eventData = eventResponse.data.event;
        console.log(
          "🚀 ~ fetchInitialData ~ eventResponse.data.event:",
          eventResponse.data.event
        );
        setExistingEvent(eventData);

        // Set existing images
        const allImages = [];
        if (eventData.coverImage) {
          allImages.push({
            url: getAssetUrl(eventData.coverImage),
            type: "cover",
            id: "cover",
          });
        }
        if (eventData.eventImages && eventData.eventImages.length > 0) {
          eventData.eventImages.forEach((img, index) => {
            allImages.push({
              url: getAssetUrl(img),
              type: "event",
              id: `event_${index}`,
            });
          });
        }
        setExistingImages(allImages);

        // Reset form with event data
        reset({
          title: eventData.title || "",
          description: eventData.description || "",
          eventAddress: eventData.eventAddress || "",
          addressGovId: eventData.addressGovId || "",
          category: eventData.category || "",
          targetGroupType: eventData.targetGroupType || [],
          registerStart_at: formatDateForInput(eventData.registerStart_at),
          registerEnd_at: formatDateForInput(eventData.registerEnd_at),
          eventStart_at: formatDateForInput(eventData.eventStart_at),
          eventEnd_at: formatDateForInput(eventData.eventEnd_at),
          isHighlighted: eventData.highlight?.isHighlighted || false,
          highlightedTargetGroups: eventData.highlight?.targetGroups || [],
        });

        setIsInitialized(true);
      } catch (err) {
        console.error("Error fetching initial data:", err);
        Toastify("error", "حدث خطأ أثناء جلب البيانات الأولية");
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchInitialData();
  }, [id, dispatch, reset]);

  // In your EditEventComponent, update the onSubmit function:
  const onSubmit = async (data) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      dispatch(setLoading(true));

      // 1. Prepare basic event data (without files)
      const eventData = {
        title: data.title,
        description: data.description,
        eventAddress: data.eventAddress,
        addressGovId: data.addressGovId || undefined,
        category: data.category,
        targetGroupType: data.targetGroupType,
        registerStart_at: formatDateToCustomString(data.registerStart_at),
        registerEnd_at: formatDateToCustomString(data.registerEnd_at),
        eventStart_at: formatDateToCustomString(data.eventStart_at),
        eventEnd_at: formatDateToCustomString(data.eventEnd_at),
        isHighlighted: data.isHighlighted,
        highlightedTargetGroups: data.isHighlighted
          ? data.highlightedTargetGroups
          : [],
      };
      console.log("🚀 ~ onSubmit ~ eventData:", eventData);

      // 2. Update basic event info
      await editEventInfo(id, eventData);

      // 3. Handle new file uploads
      if (newFiles.length > 0) {
        const uploadFormData = new FormData();
        newFiles.forEach((file) => {
          uploadFormData.append("images", file);
        });
        await addImagesToEvent(id, uploadFormData);
      }

      // 4. Handle image removals
      if (removedImageIds.length > 0) {
        // Convert image IDs to paths
        const pathsToRemove = removedImageIds
          .map((id) => {
            const image = existingImages.find((img) => img.id === id);
            return image ? image.url.replace(getAssetUrl(""), "") : null;
          })
          .filter((path) => path !== null);

        if (pathsToRemove.length > 0) {
          // Check if cover image is being removed and send the new cover index
          const activeExistingImages = existingImages.filter(
            (img, index) => !removedImageIds.includes(img.id)
          );

          // Find the index of the new cover image in the remaining images
          let newCoverIndexForBackend = null;
          if (pathsToRemove.some((path) => path === existingEvent.coverImage)) {
            // If cover image is being deleted, send the new cover index
            newCoverIndexForBackend = coverImageIndex;
          }

          await removeImagesFromEvent(
            id,
            pathsToRemove,
            newCoverIndexForBackend
          );
        }
      }

      Toastify("success", "تم تحديث الفعالية بنجاح");
      navigate(`/content-management/events/edit`, {
        state: { operation: "edit" },
      });
    } catch (error) {
      console.error("Submission error:", error);
      Toastify(
        "error",
        error.response?.data?.message || "حدث خطأ أثناء تحديث الفعالية"
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const totalImages =
      existingImages.length -
      removedImageIds.length +
      newFiles.length +
      selectedFiles.length;

    if (totalImages > 10) {
      Toastify("error", "لا يمكن رفع أكثر من 10 صور");
      return;
    }

    setNewFiles([...newFiles, ...selectedFiles]);
  };

  const handleRemoveExistingImage = (imageId, index) => {
    const imageToRemove = existingImages.find((img) => img.id === imageId);
    const isRemovingCoverImage =
      imageToRemove && imageToRemove.type === "cover";

    setRemovedImageIds([...removedImageIds, imageId]);

    // Adjust cover index if needed
    const totalExistingImages = existingImages.length;

    if (isRemovingCoverImage) {
      // If removing cover image, automatically set the first remaining image as cover
      const remainingCount = existingImages.length - removedImageIds.length - 1;
      if (remainingCount > 0) {
        setCoverImageIndex(0); // Set first remaining image as cover
      } else {
        setCoverImageIndex(-1); // No cover image
      }
    } else if (index === coverImageIndex && index < totalExistingImages) {
      setCoverImageIndex(0);
    } else if (index < coverImageIndex && index < totalExistingImages) {
      setCoverImageIndex(coverImageIndex - 1);
    }
  };

  const handleRemoveNewFile = (index) => {
    const updatedFiles = [...newFiles];
    updatedFiles.splice(index, 1);
    setNewFiles(updatedFiles);

    // Adjust cover index if it was pointing to a new file
    const existingCount = existingImages.length - removedImageIds.length;
    const newFileIndex = index + existingCount;
    if (newFileIndex === coverImageIndex) {
      setCoverImageIndex(0);
    } else if (newFileIndex < coverImageIndex) {
      setCoverImageIndex(coverImageIndex - 1);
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

  const renderImagePreviews = () => {
    const activeExistingImages = existingImages.filter(
      (img, index) => !removedImageIds.includes(img.id)
    );
    const allImages = [...activeExistingImages, ...newFiles];

    if (allImages.length === 0) return null;

    return (
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {allImages.map((item, index) => {
          const isExisting = index < activeExistingImages.length;
          const fileUrl = isExisting ? item.url : URL.createObjectURL(item);
          const isCover = index === coverImageIndex;
          const fileName = isExisting ? `صورة موجودة ${index + 1}` : item.name;
          const isOriginalCover = isExisting && item.type === "cover";

          return (
            <div
              key={isExisting ? `existing-${item.id}` : `new-${index}`}
              className={`relative rounded-lg overflow-hidden border-2 p-4 ${
                isCover ? "border-blue-500 bg-blue-50" : "border-gray-200"
              } ${isOriginalCover ? "ring-2 ring-yellow-400" : ""}`}
            >
              {isOriginalCover && (
                <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-medium">
                  الغلاف الحالي
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="h-16 w-16 flex-shrink-0">
                  <img
                    src={fileUrl}
                    alt="Preview"
                    className="h-full w-full object-cover rounded"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {fileName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {isExisting
                      ? "صورة موجودة"
                      : `${(item.size / 1024).toFixed(1)} KB`}
                  </p>
                  {isCover && (
                    <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      صورة الغلاف الجديدة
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
                    disabled={isOriginalCover} // Disable if it's the original cover being removed
                  >
                    <FiStar
                      size={16}
                      fill={isCover ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      isExisting
                        ? handleRemoveExistingImage(item.id, index)
                        : handleRemoveNewFile(
                            index - activeExistingImages.length
                          )
                    }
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

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
          <div className="flex flex-col items-center">
            <Loading />
            {/* <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div> */}
            <p>جاري تحميل بيانات الفعالية...</p>
          </div>
        </div>
      </div>
    );
  }

  const totalImages =
    existingImages.length - removedImageIds.length + newFiles.length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-gray-800">تعديل الفعالية</h1>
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
                <div>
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
                <div>
                  <label className="block text-sm text-gray-700 mb-3">
                    محافظه الفعالية
                  </label>
                  <CustomDropdown
                    options={govs.map((gov) => ({
                      value: gov._id,
                      label: gov.name,
                    }))}
                    value={selectedGov}
                    onChange={(value) =>
                      setValue("addressGovId", value, { shouldValidate: true })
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

                {/* Category */}
                <div>
                  <label className="block text-sm text-gray-700 mb-3">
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
                    صور الفعالية{" "}
                    {totalImages === 0 && (
                      <span className="text-red-500">*</span>
                    )}
                    <span className="text-sm text-gray-500">
                      ({totalImages}/10)
                    </span>
                  </label>

                  {totalImages < 10 && (
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center border-blue-300 bg-blue-50 hover:bg-blue-100 transition-colors">
                        <div className="flex flex-col items-center">
                          <FiUpload
                            className="mx-auto text-blue-500 mb-2"
                            size={28}
                          />
                          <p className="text-sm text-blue-600 font-medium">
                            انقر لإضافة المزيد من الصور
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            الصيغ المسموحة: JPEG, PNG, JPG (حتى 5MB لكل صورة)
                          </p>
                        </div>
                      </div>
                    </label>
                  )}

                  {totalImages >= 10 && (
                    <div className="border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center border-gray-300 bg-gray-100">
                      <div className="flex flex-col items-center">
                        <FiX className="mx-auto text-gray-400 mb-2" size={28} />
                        <p className="text-sm text-gray-500 font-medium">
                          تم الوصول للحد الأقصى من الصور (10)
                        </p>
                      </div>
                    </div>
                  )}

                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={totalImages >= 10}
                  />

                  {totalImages === 0 && (
                    <p className="mt-1 text-sm text-red-600">
                      يجب إضافة صورة واحدة على الأقل
                    </p>
                  )}

                  <div className="mt-2 text-sm text-gray-500">
                    الصورة الأولى ستكون صورة الغلاف. يمكنك النقر على أيقونة
                    النجمة لتعيين صورة أخرى كغلاف.
                  </div>
                </div>

                {/* File Previews */}
                <div className="md:col-span-2">{renderImagePreviews()}</div>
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
                disabled={isLoading || totalImages === 0}
                className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 disabled:bg-green-400 font-medium"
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
                  "حفظ التعديلات"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEventComponent;

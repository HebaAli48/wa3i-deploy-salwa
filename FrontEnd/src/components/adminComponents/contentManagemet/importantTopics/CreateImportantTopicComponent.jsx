import React, { useEffect, useState, useMemo } from "react";
import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { topicSchema } from "./validationSchema";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiPlus,
  FiUpload,
  FiTrash2,
  FiFile,
  FiImage,
} from "react-icons/fi";
import TopicSectionForm from "./TopicSectionForm";
import { setLoading } from "../../../../store/slices/loadingSlice";
import { getAllTargetGroups } from "../../../../apis/targetGroupApi";
import { getAllCategoriesOfImportantTopicGroups } from "../../../../apis/importantTopicGroupApi";
import {
  importantTopicCategoryToArabic,
  targetTypeToArabic,
} from "../../../../utils/localization";
import {
  createNewImportantTopic,
  getAllImportantTopicsCategories,
} from "../../../../apis/importantTopicApi";
import Toastify from "../../../UI/Toastify";

const defaultValues = {
  title: "",
  description: "",
  category: "",
  importantTopicGroupType: "",
  targetGroupType: [],
  cover: {
    image: {
      title: "",
      file: null,
    },
  },
  sections: [
    {
      title: "",
      description: "",
      image: { title: "", file: null },
      file: { title: "", file: null },
      video: { title: "", url: "" },
      order: 1,
      status: "active",
    },
  ],
};

const CreateImportantTopicComponent = () => {
  const navigate = useNavigate();
  const [targetGroups, setTargetGroups] = useState([]);
  const [categories, setCategories] = useState([]);
  const isLoading = useSelector((state) => state.loading.isLoading);
  const dispatch = useDispatch();

  const methods = useForm({
    defaultValues,
    resolver: yupResolver(topicSchema),
    mode: "onBlur",
  });

  const {
    handleSubmit,
    register,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = methods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "sections",
  });

  const coverImage = watch("cover.image");

  const onSubmit = async (data) => {
    const formData = new FormData();

    // Append main topic data
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);

    // Append target groups
    data.targetGroupType.forEach((groupId) => {
      formData.append("targetGroupType[]", groupId);
    });

    // Append cover image
    if (data.cover?.image) {
      formData.append("cover[title]", data.cover.image.title || "");
      if (data.cover.image.file) {
        formData.append("cover[image]", data.cover.image.file);
      }
    }

    // Append sections data
    data.sections.forEach((section, index) => {
      formData.append(`sections[${index}][title]`, section.title);
      formData.append(`sections[${index}][description]`, section.description);
      formData.append(`sections[${index}][order]`, section.order || index);

      // Image
      if (section.image?.file) {
        formData.append(
          `sections[${index}][image][title]`,
          section.image.title || ""
        );
        formData.append(`sections[${index}][image][image]`, section.image.file);
      }

      // File
      if (section.file?.file) {
        formData.append(
          `sections[${index}][file][title]`,
          section.file.title || ""
        );
        formData.append(`sections[${index}][file][file]`, section.file.file);
      }

      // Video
      if (section.video?.url) {
        formData.append(
          `sections[${index}][video][title]`,
          section.video.title || ""
        );
        formData.append(`sections[${index}][video][url]`, section.video.url);
      }
    });

    try {
      dispatch(setLoading(true));
      const response = await createNewImportantTopic(formData);
      if (response.status === 201) {
        Toastify("success", response.data.message);
        reset();
      }
    } catch (error) {
      console.error("Submission error:", error);
      Toastify(
        "error",
        error.response?.data?.message || "حدث خطأ أثناء إنشاء الموضوع"
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleCoverImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue("cover.image.file", file, { shouldValidate: true });
      setValue("cover.image.title", "", { shouldValidate: true }); // Reset alt text to empty
    }
  };

  const handleRemoveCoverImage = () => {
    setValue("cover.image.file", null, { shouldValidate: true });
    setValue("cover.image.title", "", { shouldValidate: true });
  };

  const renderCoverImagePreview = () => {
    if (!coverImage?.file) return null;

    const fileUrl = URL.createObjectURL(coverImage.file);

    return (
      <div className="mt-4 flex flex-col gap-4 w-full  mx-auto">
        <div className="relative rounded-lg overflow-hidden border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 gap-4 p-4">
            <div className="relative h-64 w-full  flex items-center justify-center">
              <img
                src={fileUrl}
                alt="Preview"
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                onClick={handleRemoveCoverImage}
                className="absolute top-2 left-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
              >
                <FiTrash2 className="text-red-500" size={18} />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                النص البديل للصورة (وصف الصورة) *
              </label>
              <input
                {...register("cover.image.title", {
                  required: "يرجى إدخال وصف مناسب للصورة",
                })}
                placeholder="أدخل وصفًا واضحًا للصورة"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
              {errors.cover?.image?.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.cover.image.title.message}
                </p>
              )}
              <p className="text-xs text-gray-500">
                هذا النص يساعد في وصول المحتوى للأشخاص ذوي الإعاقة البصرية
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Memoize target groups to prevent unnecessary re-renders
  const targetGroupCheckboxes = useMemo(() => {
    return targetGroups.map((group) => (
      <div key={group._id} className="flex items-center">
        <input
          type="checkbox"
          id={`target-${group._id}`}
          value={group._id}
          {...register("targetGroupType", {
            required: "يجب اختيار فئة واحدة على الأقل",
          })}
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
    ));
  }, [targetGroups, register]);

  useEffect(() => {
    const fetchInitialData = async () => {
      dispatch(setLoading(true));
      try {
        const [groupsResponse, categoriesResponse] = await Promise.all([
          getAllTargetGroups(),
          getAllImportantTopicsCategories(),
        ]);
        setTargetGroups(groupsResponse.data.targetGroups);
        setCategories(categoriesResponse.data.categories);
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
    <FormProvider {...methods}>
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold text-gray-800">
                إنشاء موضوع جديد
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
              {/* Topic Info */}
              <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 pb-2 border-b border-gray-200">
                  بيانات الموضوع الأساسية
                </h2>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Title */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان الموضوع *
                    </label>
                    <input
                      {...register("title")}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="أدخل عنوان الموضوع"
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
                      وصف الموضوع *
                    </label>
                    <textarea
                      {...register("description")}
                      rows={4}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="أدخل وصفًا تفصيليًا للموضوع"
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  {/* Category */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      تصنيف الموضوع *
                    </label>
                    <select
                      {...register("category")}
                      className="w-full px-4 py-2.5 pr-8 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-150 appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiAjdjY3N2U4ZCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tZG93biI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-no-repeat bg-[center_right_0.75rem] bg-[length:1.25rem_1.25rem]"
                    >
                      <option value="">اختر تصنيف الموضوع</option>
                      {categories.map((category, index) => (
                        <option key={index} value={category}>
                          {importantTopicCategoryToArabic[category]}

                          {/* {category} */}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1.5 text-sm text-red-600">
                        {errors.category.message}
                      </p>
                    )}
                  </div>

                  {/* Cover Image Upload */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      صورة الغلاف *
                    </label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center ${
                        errors.cover?.image?.file
                          ? "border-red-300 bg-red-50"
                          : "border-blue-300 bg-blue-50 hover:bg-blue-100"
                      } transition-colors cursor-pointer`}
                      onClick={() =>
                        document.getElementById("cover-upload").click()
                      }
                    >
                      <label className="text-center cursor-pointer">
                        <div className="flex flex-col items-center">
                          <FiUpload
                            className="mx-auto text-blue-500 mb-2"
                            size={28}
                          />
                          <p className="text-sm text-blue-600 font-medium">
                            {coverImage?.file
                              ? "تم اختيار صورة الغلاف"
                              : "انقر لرفع صورة الغلاف"}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            الصيغ المسموحة: JPEG, PNG, JPG (حتى 5MB)
                          </p>
                        </div>
                        <input
                          id="cover-upload"
                          type="file"
                          // accept="image/*"
                          className="hidden"
                          onChange={handleCoverImageChange}
                        />
                      </label>
                    </div>
                    {errors.cover?.image?.file && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.cover.image.file.message}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    {renderCoverImagePreview()}
                  </div>

                  {/* Target Groups */}
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 mb-3 block">
                      الفئات المستهدفة <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-4 bg-gray-50 rounded-lg ">
                      {targetGroups.map((group) => (
                        <div key={group._id} className="flex items-center">
                          <input
                            type="checkbox"
                            id={`target-${group._id}`}
                            value={group._id}
                            {...register("targetGroupType", {
                              required: "يجب اختيار فئة واحدة على الأقل",
                            })}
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
                </div>
              </div>

              {/* Section Fields */}
              <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800">
                    أجزاء الموضوع
                  </h2>
                </div>

                {fields.map((field, index) => (
                  <TopicSectionForm
                    key={field.id}
                    sectionIndex={index}
                    canRemove={fields.length > 1}
                    onRemove={() => remove(index)}
                  />
                ))}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      append({
                        title: "",
                        description: "",
                        image: { title: "", file: null },
                        file: { title: "", file: null },
                        video: { title: "", url: "" },
                        order: fields.length + 1,
                        status: "active",
                      })
                    }
                    className="flex items-center px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-md transition-colors duration-200"
                  >
                    أضف قسم أخر
                    <FiPlus className="mr-2" size={16} />
                  </button>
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
                    "إنشاء الموضوع"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default CreateImportantTopicComponent;

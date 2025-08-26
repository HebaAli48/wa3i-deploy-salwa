import React, { useEffect, useState, useMemo } from "react";
import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { topicSchema } from "./validationSchema";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiPlus,
  FiUpload,
  FiTrash2,
  FiEdit2,
  FiX,
  FiArrowUp,
  FiArrowDown,
} from "react-icons/fi";
import { setLoading } from "../../../../store/slices/loadingSlice";
import { getAllTargetGroups } from "../../../../apis/targetGroupApi";
import { getAllCategoriesOfImportantTopicGroups } from "../../../../apis/importantTopicGroupApi";
import {
  importantTopicCategoryToArabic,
  targetTypeToArabic,
} from "../../../../utils/localization";
import {
  getImportantTopicById,
  editImportantTopicInfo,
  getAllImportantTopicsCategories,
} from "../../../../apis/importantTopicApi";
import Toastify from "../../../UI/Toastify";
import { getAssetUrl } from "../../../../utils/CommonFunctions";
import SectionEditForm from "./SectionEditForm";
import { editTopicSchema } from "./validationEditSchema";
import Loading from "../../../UI/Loading";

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
      url: "",
    },
  },
  sections: [
    {
      id: "",
      title: "",
      description: "",
      image: { title: "", file: null, url: "" },
      file: { title: "", file: null, url: "" },
      video: { title: "", url: "" },
      order: 1,
      status: "active",
    },
  ],
};

const EditImportantTopicComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [targetGroups, setTargetGroups] = useState([]);
  const [categories, setCategories] = useState([]);
  const [existingTopic, setExistingTopic] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isEditingCover, setIsEditingCover] = useState(false);
  const isLoading = useSelector((state) => state.loading.isLoading);
  const dispatch = useDispatch();

  const methods = useForm({
    defaultValues,
    resolver: yupResolver(editTopicSchema),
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
    getValues,
  } = methods;

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "sections",
  });

  const coverImage = watch("cover.image");
  const watchedSections = watch("sections");

  useEffect(() => {
    const fetchInitialData = async () => {
      dispatch(setLoading(true));
      try {
        const [groupsResponse, categoriesResponse, topicResponse] =
          await Promise.all([
            getAllTargetGroups(),
            getAllImportantTopicsCategories(),
            getImportantTopicById(id),
          ]);

        setTargetGroups(groupsResponse.data.targetGroups);
        setCategories(categoriesResponse.data.categories);
        const topicData = topicResponse.data.importantTopic;
        setExistingTopic(topicData);

        const formData = transformTopicData(topicData);
        reset(formData);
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

  const transformTopicData = (topic) => {
    if (!topic) return defaultValues;

    return {
      title: topic.title || "",
      description: topic.description || "",
      category: topic.category || "",
      importantTopicGroupType: topic.importantTopicGroupType || "",
      targetGroupType: topic.targetGroupType || [],
      cover: {
        image: {
          title: topic.cover?.title || "",
          file: null,
          url: topic.cover?.image ? getAssetUrl(topic.cover.image) : "",
        },
      },
      sections:
        topic.orderedSections?.length > 0
          ? topic.orderedSections.map((section, index) => ({
              id: section._id,
              title: section.title || "",
              description: section.description || "",
              order: section.order || index + 1,
              status: section.status || "active",
              image: {
                title: section.image?.title || "",
                file: null,
                url: section.image?.url ? getAssetUrl(section.image.url) : "",
              },
              file: {
                title: section.file?.title || "",
                file: null,
                url: section.file?.url ? getAssetUrl(section.file.url) : "",
              },
              video: {
                title: section.video?.title || "",
                url: section.video?.url || "",
              },
            }))
          : [defaultValues.sections[0]],
    };
  };

  // Simplified move functions without drag and drop
  const handleMoveUp = (index) => {
    if (index > 0) {
      move(index, index - 1);
      setTimeout(() => {
        const currentSections = watchedSections;
        currentSections.forEach((_, idx) => {
          setValue(`sections.${idx}.order`, idx + 1);
        });
      }, 0);
    }
  };

  const handleMoveDown = (index) => {
    if (index < fields.length - 1) {
      move(index, index + 1);
      setTimeout(() => {
        const currentSections = watchedSections;
        currentSections.forEach((_, idx) => {
          setValue(`sections.${idx}.order`, idx + 1);
        });
      }, 0);
    }
  };

  // Updated onSubmit handler with better file/image handling
  const onSubmit = async (data) => {
    dispatch(setLoading(true));

    try {
      const formData = new FormData();

      // Append main topic data
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("category", data.category);

      // Append target groups
      data.targetGroupType.forEach((groupId) => {
        formData.append("targetGroupType[]", groupId);
      });

      // Append cover image data
      formData.append("cover[title]", data.cover.image.title || "");
      if (data.cover.image.file) {
        formData.append("cover[image]", data.cover.image.file);
      } else if (data.cover.image.url) {
        formData.append("cover[existingImageUrl]", data.cover.image.url);
      }

      // Append sections data with proper empty value handling
      data.sections.forEach((section, index) => {
        // Section metadata
        formData.append(`sections[${index}][id]`, section.id || "");
        formData.append(`sections[${index}][title]`, section.title);
        formData.append(`sections[${index}][description]`, section.description);
        formData.append(
          `sections[${index}][order]`,
          section.order || index + 1
        );
        formData.append(
          `sections[${index}][status]`,
          section.status || "active"
        );

        // Image data - only append if there's actual data
        if (
          section.image &&
          (section.image.title || section.image.file || section.image.url)
        ) {
          formData.append(
            `sections[${index}][image][title]`,
            section.image.title || ""
          );
          if (section.image.file) {
            formData.append(
              `sections[${index}][image][image]`,
              section.image.file
            );
          } else if (section.image.url) {
            formData.append(
              `sections[${index}][image][existingImageUrl]`,
              section.image.url
            );
          }
        }

        // File data - only append if there's actual data
        if (
          section.file &&
          (section.file.title || section.file.file || section.file.url)
        ) {
          formData.append(
            `sections[${index}][file][title]`,
            section.file.title || ""
          );
          if (section.file.file) {
            formData.append(
              `sections[${index}][file][file]`,
              section.file.file
            );
          } else if (section.file.url) {
            formData.append(
              `sections[${index}][file][existingFileUrl]`,
              section.file.url
            );
          }
        }

        // Video data - only append if there's actual data
        if (section.video && (section.video.title || section.video.url)) {
          formData.append(
            `sections[${index}][video][title]`,
            section.video.title || ""
          );
          if (section.video.url) {
            formData.append(
              `sections[${index}][video][url]`,
              section.video.url
            );
          }
        }
      });

      const response = await editImportantTopicInfo(id, formData);

      if (response.status >= 200 && response.status < 300) {
        Toastify("success", response.data.message || "تم تحديث الموضوع بنجاح");
        navigate(-1);
      } else {
        Toastify(
          "error",
          response.data.message || "حدث خطأ أثناء تحديث الموضوع"
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      Toastify(
        "error",
        error.response?.data?.message ||
          error.message ||
          "حدث خطأ أثناء تحديث الموضوع"
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleCoverImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Cover image selected:", file);
      setValue("cover.image.file", file, { shouldValidate: true });
      setValue("cover.image.url", "", { shouldValidate: true });
      setValue("cover.image.title", "", { shouldValidate: true });
    }
  };

  const handleRemoveCoverImage = () => {
    setValue("cover.image.file", null, { shouldValidate: true });
    setValue("cover.image.url", "", { shouldValidate: true });
    setValue("cover.image.title", "", { shouldValidate: true });
    setIsEditingCover(false);
  };

  const renderCoverImagePreview = () => {
    if (!coverImage?.url && !coverImage?.file) return null;

    const fileUrl = coverImage?.file
      ? URL.createObjectURL(coverImage.file)
      : coverImage.url;

    return (
      <div className="mt-4 flex flex-col gap-4 w-full mx-auto">
        <div className="relative rounded-lg overflow-hidden border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 gap-4 p-4">
            <div className="relative h-64 w-full flex items-center justify-center">
              <img
                src={fileUrl}
                alt="Preview"
                className="max-h-full max-w-full object-contain"
              />
              <div className="absolute top-2 left-2 flex gap-2">
                {!isEditingCover && (
                  <button
                    type="button"
                    onClick={() => setIsEditingCover(true)}
                    className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <FiEdit2 className="text-blue-500" size={18} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRemoveCoverImage}
                  className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                  <FiTrash2 className="text-red-500" size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700">
                  النص البديل للصورة (وصف الصورة) *
                </label>
                <button
                  type="button"
                  onClick={() => setIsEditingCover(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX size={18} />
                </button>
              </div>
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
            </div>

            <p className="text-xs text-gray-500">
              هذا النص يساعد في وصول المحتوى للأشخاص ذوي الإعاقة البصرية
            </p>
          </div>
        </div>
      </div>
    );
  };

  const targetGroupCheckboxes = useMemo(() => {
    if (!targetGroups.length || !existingTopic) return null;

    return targetGroups.map((group) => {
      const isChecked = existingTopic.targetGroupType?.includes(group._id);

      return (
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
            defaultChecked={isChecked}
          />
          <label
            htmlFor={`target-${group._id}`}
            className="mr-2 text-sm font-medium"
            style={{ color: group.color }}
          >
            {targetTypeToArabic[group.type]}
          </label>
        </div>
      );
    });
  }, [targetGroups, register, existingTopic]);

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
          {isLoading ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <Loading />
              <p>جاري تحميل بيانات الموضوع...</p>
            </div>
          ) : (
            <p>لا يوجد موضوع بهذا المعرف</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold text-gray-800">
                تعديل الموضوع: {existingTopic?.title || ""}
              </h1>
              <button
                type="button"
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
              <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 pb-2 border-b border-gray-200">
                  بيانات الموضوع الأساسية
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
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
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1.5 text-sm text-red-600">
                        {errors.category.message}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      صورة الغلاف *
                    </label>
                    {!coverImage?.url && !coverImage?.file ? (
                      <div
                        className={`border-2 border-dashed rounded-lg p-6 h-32 flex items-center justify-center ${
                          errors.cover?.image?.file || errors.cover?.image?.url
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
                              انقر لرفع صورة الغلاف
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              الصيغ المسموحة: JPEG, PNG, JPG (حتى 5MB)
                            </p>
                          </div>
                          <input
                            id="cover-upload"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleCoverImageChange}
                          />
                        </label>
                      </div>
                    ) : (
                      renderCoverImagePreview()
                    )}
                    {(errors.cover?.image?.file ||
                      errors.cover?.image?.url) && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.cover.image.file?.message ||
                          errors.cover.image.url?.message}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 mb-3 block">
                      الفئات المستهدفة <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-4 bg-gray-50 rounded-lg ">
                      {targetGroupCheckboxes}
                    </div>
                    {errors.targetGroupType && (
                      <p className="mt-2 text-sm text-red-600">
                        {errors.targetGroupType.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-2 border-b border-gray-200 gap-2">
                  <h2 className="text-xl font-semibold text-gray-800">
                    أجزاء الموضوع
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <FiArrowUp size={14} />
                      <FiArrowDown size={14} />
                      استخدم الأسهم لإعادة ترتيب الأقسام
                    </span>
                  </div>
                </div>

                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="relative border rounded-lg p-4 bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all duration-200"
                    role="listitem"
                    aria-label={`القسم ${index + 1} من ${fields.length}`}
                    tabIndex={0}
                  >
                    {/* Section Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-600">
                          القسم {index + 1}
                        </span>

                        {/* Arrow navigation buttons */}
                        <div className="flex items-center gap-1 ml-2">
                          <button
                            type="button"
                            onClick={() => handleMoveUp(index)}
                            disabled={index === 0}
                            className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${
                              index === 0
                                ? "text-gray-300 cursor-not-allowed"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                            title="تحريك لأعلى"
                            aria-label={`تحريك القسم ${index + 1} لأعلى`}
                          >
                            <FiArrowUp size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveDown(index)}
                            disabled={index === fields.length - 1}
                            className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${
                              index === fields.length - 1
                                ? "text-gray-300 cursor-not-allowed"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                            title="تحريك لأسفل"
                            aria-label={`تحريك القسم ${index + 1} لأسفل`}
                          >
                            <FiArrowDown size={14} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <SectionEditForm
                      sectionId={field.id}
                      originalSectionId={watch(`sections.${index}.id`)}
                      sectionIndex={index}
                      canRemove={fields.length > 1}
                      onRemove={() => remove(index)}
                      orderDisabled={true}
                    />
                  </div>
                ))}

                {/* Add Section Button */}
                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const newOrder = fields.length + 1;
                      append({
                        id: "",
                        title: "",
                        description: "",
                        image: { title: "", file: null, url: "" },
                        file: { title: "", file: null, url: "" },
                        video: { title: "", url: "" },
                        order: newOrder,
                        status: "active",
                      });
                    }}
                    className="flex items-center px-6 py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg transition-all duration-200 border border-blue-200 hover:border-blue-300 shadow-sm hover:shadow-md"
                  >
                    <FiPlus className="ml-2" size={18} />
                    أضف قسم جديد
                  </button>
                </div>

                {/* Form Actions */}
                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 gap-0 sm:gap-5 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="order-2 sm:order-1 px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="order-1 sm:order-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed font-medium"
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
              </div>
            </form>
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default EditImportantTopicComponent;

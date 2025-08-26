import * as yup from "yup";

// Common file validation constants
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const SUPPORTED_IMAGE_FORMATS = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/bmp",
  "image/tiff",
  "image/x-icon",
  "image/vnd.microsoft.icon",
];

// const SUPPORTED_IMAGE_FORMATS = ["image/*"];  // This will accept any image type
const SUPPORTED_FILE_FORMATS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const sectionSchema = yup.object().shape({
  title: yup.string().required("هذا الحقل مطلوب"),
  description: yup.string().required("هذا الحقل مطلوب"),

  image: yup.object().shape({
    title: yup
      .string()
      .nullable()
      .when(["file", "url"], {
        is: (file, url) => file || url,
        then: (schema) => schema.required("النص البديل للصورة مطلوب"),
        otherwise: (schema) => schema,
      }),
    file: yup
      .mixed()
      .nullable()
      .test("fileSize", "حجم الصورة لا يجب أن يتجاوز 5 ميجابايت", (value) => {
        if (!value) return true;
        return value.size <= MAX_FILE_SIZE;
      })
      .test("fileType", "نوع الصورة غير مدعوم", (value) => {
        if (!value) return true;
        return SUPPORTED_IMAGE_FORMATS.includes(value.type);
      }),
    url: yup.string().nullable(),
  }),

  file: yup.object().shape({
    title: yup
      .string()
      .nullable()
      .when(["file", "url"], {
        is: (file, url) => file || url,
        then: (schema) => schema.required("عنوان الملف مطلوب"),
        otherwise: (schema) => schema,
      }),
    file: yup
      .mixed()
      .nullable()
      .test("fileSize", "حجم الملف لا يجب أن يتجاوز 5 ميجابايت", (value) => {
        if (!value) return true;
        return value.size <= MAX_FILE_SIZE;
      })
      .test("fileType", "نوع الملف غير مدعوم", (value) => {
        if (!value) return true;
        return SUPPORTED_FILE_FORMATS.includes(value.type);
      }),
    url: yup.string().nullable(),
  }),

  video: yup.object().shape({
    title: yup
      .string()
      .nullable()
      .when("url", {
        is: (url) => url && url.trim() !== "",
        then: (schema) => schema.required("عنوان الفيديو مطلوب"),
        otherwise: (schema) => schema,
      }),
    url: yup.string().nullable().url("يجب أن يكون رابط صحيح"),
  }),
});

export const topicSchema = yup.object().shape({
  title: yup.string().required("هذا الحقل مطلوب"),
  description: yup.string().required("هذا الحقل مطلوب"),
  category: yup
    .string()
    .required("هذا الحقل مطلوب")
    .oneOf(
      ["Risks", "Safety Skills", "Support"],
      "يجب اختيار نوع الموضوع من القائمة المحددة"
    ),
  targetGroupType: yup
    .array()
    .of(yup.string())
    .min(1, "على الأقل يجب أختيار قيمة واحدة"),
  cover: yup.object().shape({
    image: yup
      .object()
      .required("هذا الحقل مطلوب")
      .shape({
        file: yup
          .mixed()
          .required("هذا الحقل مطلوب")
          .test("fileSize", "حجم الصورة لا يجب ان يتخطى 5 ميجا", (value) => {
            return value && value.size <= MAX_FILE_SIZE;
          })
          .test("fileType", "غير مسموح إلا بــ png /jpg/jpeg", (value) => {
            return value && SUPPORTED_IMAGE_FORMATS.includes(value.type);
          }),
        title: yup.string().required("النص البديل مطلوب"),
      }),
  }),
  sections: yup
    .array()
    .of(sectionSchema)
    .min(1, " يجب إدخال قسم واحد علي الأقل"),
});

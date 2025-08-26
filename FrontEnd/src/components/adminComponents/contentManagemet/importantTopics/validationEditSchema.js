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

const SUPPORTED_FILE_FORMATS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const sectionEditSchema = yup.object().shape({
  id: yup.string().nullable(),
  title: yup.string().trim().required("عنوان القسم مطلوب"),
  description: yup.string().trim().required("وصف القسم مطلوب"),
  order: yup.number().required("ترتيب القسم مطلوب"),
  status: yup.string().oneOf(["active", "inactive"]).default("active"),

  image: yup.object().shape({
    title: yup
      .string()
      .trim()
      .when(["file", "url"], {
        is: (file, url) => file || url,
        then: (schema) => schema.required("النص البديل للصورة مطلوب"),
        otherwise: (schema) => schema.nullable(),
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
      .trim()
      .when(["file", "url"], {
        is: (file, url) => file || url,
        then: (schema) => schema.required("عنوان الملف مطلوب"),
        otherwise: (schema) => schema.nullable(),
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
      .trim()
      .when("url", {
        is: (url) => url,
        then: (schema) => schema.required("عنوان الفيديو مطلوب"),
        otherwise: (schema) => schema.nullable(),
      }),
    url: yup.string().nullable().url("يجب أن يكون رابط صحيح"),
  }),
});

export const editTopicSchema = yup.object().shape({
  title: yup.string().trim().required("عنوان الموضوع مطلوب"),
  description: yup.string().trim().required("وصف الموضوع مطلوب"),
  category: yup.string().trim().required("تصنيف الموضوع مطلوب"),
  importantTopicGroupType: yup.string().trim().nullable(),
  targetGroupType: yup
    .array()
    .of(yup.string().trim())
    .min(1, "يجب اختيار فئة مستهدفة واحدة على الأقل"),

  cover: yup.object().shape({
    image: yup.object().shape({
      title: yup.string().trim().required("النص البديل لصورة الغلاف مطلوب"),
      file: yup
        .mixed()
        .nullable()
        .test("fileOrUrl", "يجب إضافة صورة غلاف", function (value) {
          // Either file or url must be present
          return value || this.parent.url;
        })
        .test("fileSize", "حجم الصورة لا يجب أن يتجاوز 5 ميجابايت", (value) => {
          if (!value) return true;
          return value.size <= MAX_FILE_SIZE;
        })
        .test("fileType", "نوع صورة الغلاف غير مدعوم", (value) => {
          if (!value) return true;
          return SUPPORTED_IMAGE_FORMATS.includes(value.type);
        }),
      url: yup.string().nullable(),
    }),
  }),

  sections: yup
    .array()
    .of(sectionEditSchema)
    .min(1, "يجب إضافة قسم واحد على الأقل"),
});

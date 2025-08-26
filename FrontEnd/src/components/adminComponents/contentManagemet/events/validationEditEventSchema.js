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

export const validationEditEventSchema = yup.object().shape({
  title: yup.string().trim().required("عنوان الموضوع مطلوب"),
  description: yup.string().trim().required("وصف الموضوع مطلوب"),
  category: yup.string().trim().required("تصنيف الموضوع مطلوب"),
  importantTopicGroupType: yup.string().trim().nullable(),
  targetGroupType: yup
    .array()
    .of(yup.string().trim())
    .min(1, "يجب اختيار فئة مستهدفة واحدة على الأقل"),
});

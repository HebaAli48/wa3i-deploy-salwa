import { object, string } from "yup";

const contactUsSchema = object({
  firstName: string()
    .required("  الأسم الأول مطلوب")
    .matches(/^[a-zA-Z\u0621-\u064A\u0660-\u0669]+$/, "  يجب أن يكون أحرف فقط")
    .min(3, "غير مسموح أقل من 3 أحرف"),
  lastName: string()
    .required("  الأسم الأخير مطلوب")
    .matches(/^[a-zA-Z\u0621-\u064A\u0660-\u0669]+$/, "  يجب أن يكون أحرف فقط")
    .min(3, "غير مسموح أقل من 3 أحرف"),
  email: string()
    .email("هذا الإيميل غير صحيح")
    .required("البريد الإلكتروني مطلوب"),
  content: string()
    .required("محتوى الرسالة مطلوب")
    .min(3, "غير مسموح أقل من 3 أحرف")
    .max(100, "غير مسموح أكثر من 100 أحرف"),
});
export default contactUsSchema;

import { object, string, number, date, ref } from "yup";

const signUpSchema = object({
  firstName: string()
    .required("  مطلوب")
    .matches(/^[a-zA-Z\u0621-\u064A\u0660-\u0669]+$/, "  يجب أن يكون أحرف فقط")
    .min(3, "غير مسموح أقل من 3 أحرف"),
  lastName: string()
    .required("  مطلوب")
    .matches(/^[a-zA-Z\u0621-\u064A\u0660-\u0669]+$/, "  يجب أن يكون أحرف فقط")
    .min(3, "غير مسموح أقل من 3 أحرف"),
  nationalId: string()
    .transform((value) => (value === "" ? undefined : value)) // Transform empty string to undefined
    .test(
      "nationalId",
      "الرجاء إدخال 14 رقمًا صحيحًا",
      (value) => !value || /^[0-9]{14}$/.test(value)
    ),
  email: string().email("هذا الإيميل غير صحيح").required("هذا الحقل مطلوب"),
  password: string()
    .required("يجب إدخال كلمه المرور")
    .min(8, "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل")
    .matches(
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
      "يجب أن تحتوي كلمة المرور على الأقل على حرف كبير واحد، حرف صغير واحد، رقم واحد، ورمز خاص واحد مثل !@#$%^&*()"
    ),
  confirmPassword: string()
    .required("يجب إدخال تأكيد كلمه المرور")
    .oneOf([ref("password")], "كلمة المرور غير متطابقة"),
  birthdate: date()
    .nullable()
    .required("تاريخ الميلاد مطلوب")
    .max(new Date(), "يجب أن يكون تاريخ الميلاد في الماضي"),
  mobile: string()
    .required("هذا الحقل مطلوب")
    .max(11, "تأكد من إدخال 11 رقم")
    .matches(/^[0-9]+$/, "الرجاء إدخال أرقام فقط"),
  gender: string().required("النوع مطلوب"),
  governorate: string().required("المحافظة مطلوبة"),
  interests: string().required("يجب اختيار اهتمام واحد على الأقل"),
});

export default signUpSchema;

// import { object, string, number, date, ref } from "yup";
import { object, string, date as yupDate, number } from "yup";

// Validation Schema
const profileSchema = object({
  firstName: string().required("الاسم الأول مطلوب"),
  lastName: string().required("الاسم الأخير مطلوب"),
  email: string()
    .email("بريد إلكتروني غير صالح")
    .required("البريد الإلكتروني مطلوب"),
  mobile: string()
    .matches(/^01[0-2,5]{1}[0-9]{8}$/, "رقم هاتف غير صالح")
    .required("رقم الهاتف مطلوب"),
  nationalId: string()
    .matches(/^[0-9]{14}$/, "الرقم القومي يجب أن يكون 14 رقمًا")
    .required("الرقم القومي مطلوب"),
  birthdate: yupDate()
    .max(new Date(), "تاريخ الميلاد لا يمكن أن يكون في المستقبل")
    .required("تاريخ الميلاد مطلوب"),
  gender: string()
    .oneOf(["ذكر", "أنثى"], "النوع غير صالح")
    .required("النوع مطلوب"),
});

export default profileSchema;

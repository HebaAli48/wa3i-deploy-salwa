import { object, string, ref } from "yup";
import { translations } from "../utils/localization";

const resetPasswordSchema = object({
  newPassword: string()
    .required(translations.passwordRequired)
    .min(8, translations.passwordLength)
    .matches(
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
      translations.passwordFormat
    ),
  confirmPassword: string()
    .required(translations.confirmPasswordRequired)
    .oneOf([ref("newPassword")], translations.passwordMismatch),
});
export default resetPasswordSchema;

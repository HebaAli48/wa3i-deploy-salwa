import { object, string } from "yup";
import { translations } from "../utils/localization";

const forgetPasswordSchema = object({
  email: string()
    .required(translations.requiredField)
    .email(translations.wrongEmail)
    .matches(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/, translations.wrongEmailFormat),
});
export default forgetPasswordSchema;

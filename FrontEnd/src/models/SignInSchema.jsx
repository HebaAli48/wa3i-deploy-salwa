import { object, string } from "yup";
import { translations } from "../utils/localization";

const signInSchema = object({
  email: string()
    .required(translations.requiredField)
    .email(translations.wrongEmail)
    .matches(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/, translations.wrongEmailFormat),
  password: string().required(translations.requiredField),
});
export default signInSchema; // parse and assert validity - This part should be handled in your component or form submission logic

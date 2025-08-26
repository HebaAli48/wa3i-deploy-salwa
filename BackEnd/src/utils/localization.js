let testing = true;
// frontend url
const devUrl = "http://localhost:5173";
const productionUrl = "";
let baseUrl = testing ? devUrl : productionUrl;
// Define your translation objects
const ar = {
  //general
  userName: "أسم المستخدم",
  status: "الحالة",
  createdAt: "تاريخ الإبلاغ",
  gov: "محافظة",
  govNotFound: "محافظة غير موجود ",
  country: "بلد",
  recordNotFound: "لم يتم العثور علي هذا الريكورد بقاعدة البيانات",
  internalServerError: "هناك عطل بالسيرفر ",
  for: "لــ",
  roleNotFound: "هذا الدور غير موجود",
  commentNotFound: "تعليق غير موجود",
  error: "حدث خطأ برجاء المحاولة مرة أخرى",
  notAvailable: "غير متاح",
  checkImageType: "صيغة ملف غير مدعوم ,مسموح بـ jpeg,jpg,png,gif,webp فقط",
  wrongImageSize: "حجم صور غير مناسب , يجب ان لا يزيد عن  500 كيلو.بايت  ",
  timeMustBeInToday: "يجب أن يكون الوقت خلال نفس  اليوم  ",
  dateMustBeFuture: "يجب أختيار تاريخ تالى لليوم أو تاريخ اليوم",
  dateMustBePast: " يجب أختيار تاريخ سابق لليوم أو تاريخ اليوم",
  requiredDate: "التاريخ مطلوب",
  invalidDate: "يجب أن يكون التاريخ صالحاً",
  invalidData: "يجب أن يكون النص صالحاً",
  requiredNotes: "الملاحظات مطلوبة",
  requiredTitle: "العنوان مطلوب",
  requiredMessage: "محتوى الرسالة مطلوب",
  stringMin: "يجب أن يحتوي الحقل على 3 أحرف على الأقل",
  stringMax: "يجب أن لا يزيد الحقل عن 150 حرف",
  textSize: "يجب أن لا يزيد طول النص عن 150 حرف    ",
  msgSize: "يجب أن لا يزيد طول النص عن 300 حرف    ",
  titleSize: "يجب أن لا يزيد طول النص عن 50 حرف    ",
  required: "مطلوب",
  wrongLength: "يجب ألا يزيد عدد الصور عن 3",
  arabicMonths: [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ],
  statusToggledSucessfully: "تم تغيير الحالة بنجاح",
  unKnown: "غير معروف",
  // role
  role: "الدور",
  rolesRetrieved: "تم استرجاع الأدوار بنجاح",
  roleRetrieved: "تم استرجاع الدور بنجاح",
  // roleCreated: "تم إنشاء الدور بنجاح",
  // roleUpdated: "تم تحديث الدور بنجاح",
  // roleErrorCreated: "حدث خطأ أثناء إنشاء الدور",
  // roleErrorUpdated: "حدث خطأ أثناء تحديث الدور",
  // roleDeleted: "تم حذف الدور بنجاح",

  // Governorate
  govsRetrieved: "تم استرجاع المحافظات بنجاح",
  govRetrieved: "تم استرجاع المحافظة بنجاح",
  govCreated: "تم إنشاء المحافظة بنجاح",
  govErrorCreated: "حدث خطأ أثناء إنشاء المحافظة",
  govDeleted: "تم حذف المحافظة بنجاح",
  //country
  countryRetrieved: "تم إارجاع البلد بنجاح",
  countriesRetrieved: "تم إارجاع البلاد بنجاح",
  countryNotFound: "بلد غير موجود ",
  countryCreated: "تم إنشاء البلد بنجاح",
  countryErrorCreated: "حدث خطأ فى إنشاء البلد ",
  countryDeleted: "تم حذف البلد بنجاح",

  //importantTopic
  importantTopicNotFound: "موضوع غير موجود",
  importantTopicsRetrieved: "تم استرجاع المواضيع الهامة بنجاح",
  importantTopicsInCategoryRetrieved: "تم استرجاع المواضيع الهامة الخاصة بفئة ",
  importantTopicRetrieved: "تم استرجاع الموضوع  بنجاح",
  categoriesRetrieved: "تم استرجاع المواضيع الهامة بنجاح",
  statusesRetrieved: "تم استرجاع الحالات  بنجاح",
  importantTopicCreated: "تم انشاء الموضوع  بنجاح",
  importantTopicUpdated: "تم تعديل الموضوع  بنجاح",
  // : "  ",
  // : "  ",
  // : "  ",
  // : "  ",
  // : "  ",
  //user
  userNotUpdate: "لم يتم تحديث المستخدم ، تم إدخال نفس البيانات  ",

  userRetrieved: "تم إرجاع المستخدم بنجاح",
  usersRetrieved: "تم إرجاع المستخدمين بنجاح",
  userNotFound: "مستخدم غير موجود ",
  profilePicChanged: "لقد تم تعديل صورتك الشخصية بنجاح",
  wrongPassword: "خطأ فى كلمة المرور",
  passwordMismatch: "عدم تطابق فى كلمة المرور",
  userCreated: "لقد تم انشاء الحساب بنجاح🥳",
  forbiddenLogin: "هذا المستخدم تم ايقاف حسابه ",
  forRole: "الخاصة بالدور",
  isExsist: "موجود بالفعل",
  forGov: "الخاصة بالمحافظة",
  emailExist: " الإيميل موجود بالفعل",
  email: " البريد الإلكترونى  ",
  userNameExist: "أسم المستخدم موجود بالفعل",
  govRequired: "يجب إدخال أسم محافظة لهذا المستخدم ",
  invalidUserCredentials: "أسم المستخدم أو كلمة المرور خاطئة",
  userDeActivated: "لا يمكنك الدخول ، نأسف لقد تم إيقاف عضوية هذا المستخدم .",
  invalidUserPassword: " كلمة المرور الحالية خاطئة",
  PasswordMismatch: "كلمة المرور غير منطابقة",
  loginSuccessfully: " لقد تم تسجيل دخولك بنجاح 😊 , مرحباً ",
  updatedSuccessfully: "تم التعديل بنجاح ",
  passwordUpdatedSuccessfully: "تم تعديل كلمة المرور بنجاح ",
  passwordresetSuccessfully: "😊 تم إعادة التعيين لكلمة المرور بنجاح ",
  roleUpdatedSuccessfully: "تم تغيير الدور بنجاح",
  from: "من",
  to: "إلى",
  resetRequest:
    "بناء علي طلبكم لتغيير كلمة السر ،أضغط الزر أدناه لتغيير كلمة السر ،",
  linkValidation: "هذا البريد صالح لمدة 30 دقيقة .",
  resetPassword: "إعادة تعيين كلمة السر",
  ignoreResetPassword:
    "فى حالة عدم طلب تغيير لكلمة السر ، برجاء تجاهل هذا البريد .",
  notReply:
    "يرجى العلم أن هذا البريد الإلكتروني مُخصص للإرسال فقط، ولا يمكن استقبال الردود أو الاستفسارات عبره. نقدر تفهمكم ونوصي باستخدام قنوات التواصل الأخرى للحصول على المساعدة المطلوبة.",

  Copyright: "جميع الحقوق محفوظة © منصة واعى",
  mailExpired: "لقد إنتهت صلاحية البريد الإلكترونى",
  passwordAlreadyChanged: "لقد تم تغيير كلمة المرور بالفعل ",
  resetEmailSucessfulSend:
    "لقد تم إرسال البريد الإلكتروني الخاص بتعيين كلمة المرور بنجاح 😊",
  resetMailName: "منصة واعى -أعادة تعيين كلمة السر",
  active: "active",
  deactive: "deactive",
  // messages
  msgsRetrievedSucessfully: "تم أسترجاع الرسائل بنجاح",
  msgsCreatedSucessfully: "تم انشاء الرسالة بنجاح",
  msgRetrievedSucessfully: "تم أسترجاع الرسالة بنجاح",
  msgNotFound: "رسالة غير موجودة!",

  eventssRetrieved: "تم استرجاع الفعاليات بنجاح",
};

const statuses = [ar.active, ar.deactive];
const en = {};

let language = "ar";
const translations = language === "ar" ? ar : en;

module.exports = {
  baseUrl,
  translations,
  statuses,
};

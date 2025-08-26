import {} from "./Colors";

let testing = true;
// frontend url
const devUrl = "http://localhost:8000";
const productionUrl = "https://wa3ibe.oscc.org.eg";
let baseUrl = testing ? devUrl : productionUrl;
// Map English target group types to Arabic names
//
const statusesToArabic = {
  soon: "قريباً",
  registering: "مرحلة التسجيل",
  upcoming: "قادمة",
  "on going": "حالية",
  finished: "منتهية",
};

const targetTypeToArabic = {
  women: "سيدات",
  elderly: "كبار السن",
  parents: "آباء ووصاه",
  teachers: "معلمين",
  youth: "شباب",
  childern: "أطفال", // Note: typo in original key is preserved as per data
};
const importantTopicCategoryToArabic = {
  Risks: "المخاطر الألكترونية",
  "Safety Skills": "مهارات الحماية",
  Support: "الدعم والمساندة",
};

const ROLES = {
  ADMIN: "admin",
  EDITOR: "editor",
  MONITOR: "monitor",
  TRAINER: "trainer",
  TRAINEE: "trainee",
  USER: "user",
};
const eventCategoryValues = {
  workShop: "ورشة عمل",
  webinar: "ندوة توعوية عن بعد",
  seminar: "ندوة توعوية",
  conference: "مؤتمر",
  training: "تدريب",
  competition: "مسابقة",
};
const ar = {
  days: [
    "الأحد",
    "الأثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت",
  ],
  currentEvent: "الفعاليات الحالية",
  eventCalender: "تقويم الفعاليات",
  registerSoon: "سيبدأ التسجيل قريباً",
  registerNow: "سجل الآن",
  upcomingEvent: "الفعالية ستبدأ قريباً",
  onGoingEvent: "الفعالية جارية",
  finishedEvent: "الفعالية منتهية",
  registering: "مرحلة التسجيل",
  finished: "أنتهت الفعالية",
  registerStartIn: "موعد التسجيل  ",

  description: " الوصف",
  undefined: "غير محدد",
  registerStartDate: "بداية مرحلة التسجيل",
  registerEndDate: "نهاية  مرحلة التسجيل",
  eventStartDate: "بداية الفعالية",
  eventEndDate: "نهاية الفعالية",
  eventCategory: "نوع الفعالية",
  close: " إغلاق",
  eventsInDate: " فعاليات يوم ",
  all: "الجميع",
  targetGroups: "الفئات المستهدفة",
  inGov: "بمحافظة ",
  address: "العنوان",
  aboutEvent: "معلومات الفعالية",
  more: "أعرف المزيد",
  // : " ",
  // : " ",
  // : " ",
  //user
  confirmation: "تأكيد ",
  cancel: "إلغاء ",
  yes: "نعم ",
  areUSureChangePW: "هل أنت متأكد أنك تريد تغيير كلمة المرور؟",
  changePassword: "تغيير كلمة المرور",
  changing: "جارى التغيير...",
  confirmPassword: "تأكيد كلمة المرور",
  enterNewPassword: "أدخل كلمة المرور الجديدة",
  newPassword: " كلمة المرور الجديدة",
  enterCurrentPassword: "أدخل كلمة المرور الحالية",
  CurrentPassword: " كلمة المرور الحالية",
  CurrentPasswordRequired: " يجب إدخال كلمة المرور الحالية",
  passwordRequired: " يجب إدخال كلمة المرور الجديدة",
  confirmPasswordRequired: " يجب إدخال تأكيد كلمة المرور ",
  passwordMismatch: "كلمة المرور غير متطابقة",
  passwordLength: "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل",
  passwordFormat:
    "يجب أن تحتوي كلمة المرور على الأقل على حرف كبير واحد، حرف صغير واحد، رقم واحد، ورمز خاص واحد مثل !@#$%^&*()",
  doUWantChangePW: "هل تود تغيير كلمة المرور؟",
  firstName: " الاسم الأول",
  lastName: "اسم العائلة",
  nationalId: "رقم البطاقة",
  birthOfDate: "تاريخ الميلاد ",
  selectGov: "أختر محافظتك ",
  phoneNumber: "رقم التليفون ",
  gender: "النوع ",
  contentInterests: "انت مهتم بالمحتوى الخاص بــ: * ",
  selectOneAtLeast: "يجب اختيار اهتمام واحد على الأقل",
  // createAccount: "إنشئ حساب",
  send: "ارسل",
  sending: "جاري الإرسال...",
  sendingAvailableIn: "إعادة الإرسال متاحة خلال:",
  second: "ثانية",
  notRecievedReSendAgain: "لم تتلقى رسالة؟ اعد الإرسال",
  reSendAgain: "إرسال بريد إعادة تعيين كلمة المرور مرة أخرى",
  email: "البريد الإلكتروني",
  password: "كلمة المرور",
  passwordIsRequired: "يجب إدخال كلمة المرور",
  resetPassword: "إعادة تعيين كلمة المرور",
  resetMailSent: "تم إرسال البريد بنجاح! تحقق من صندوق الوارد",
  doYouForgetPassword: "هل نسيت كلمة المرور؟",
  wrongEmail: "هذا الإيميل غير صحيح",
  wrongEmailFormat: "صيغة الإيميل خاطئة",
  requiredField: "هذا الحقل يجب إدخاله",
  doNotHaveAccount: "ليس لديك حساب ؟",
  createAccount: "انشاء حساب",
  save: "حفظ",
  // send: "",
  logout: "تسجيل الخروج",
  signIn: "تسجيل دخول",
  profile: "الملف الشخصي",
  myEvents: "فعالياتى",
  myCourses: "كورساتى",
  noEventsFound: "لا توجد فعاليات",
  active: "active",
  deactive: "deactive",
};
//

const statuses = [ar.active, ar.deactive];
const en = {};

let language = "ar";
const translations = language === "ar" ? ar : en;

export {
  baseUrl,
  statusesToArabic,
  targetTypeToArabic,
  importantTopicCategoryToArabic,
  ROLES,
  eventCategoryValues,
  translations,
  statuses,
};

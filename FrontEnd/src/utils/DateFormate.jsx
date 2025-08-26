// src/utils/DateFormate.jsx

const formatDateOnly = (dateString) => {
  if (!dateString) return "لا يوجد تاريخ محدد";
  try {
    const eventDate = new Date(dateString);
    const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    const toArabicDigits = (number) =>
      number.toString().replace(/\d/g, (digit) => arabicNumerals[digit]);

    const year = toArabicDigits(eventDate.getFullYear());
    const month = toArabicDigits(
      (eventDate.getMonth() + 1).toString().padStart(2, "0")
    );
    const day = toArabicDigits(eventDate.getDate().toString().padStart(2, "0"));

    return `${day} / ${month} / ${year}`;
  } catch (e) {
    console.error("Error formatting date:", e);
    return "تاريخ غير صالح";
  }
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
};

// const formatAllDate = (dateString) => {
//   if (!dateString) return "غير محدد";
//   const options = {
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   };
//   return new Date(dateString).toLocaleDateString("ar-EG", options);
// };
const formatAllDate = (dateString) => {
  if (!dateString) return "لا يوجد تاريخ محدد";

  try {
    const eventDate = new Date(dateString);
    const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    const toArabicDigits = (number) =>
      number.toString().replace(/\d/g, (digit) => arabicNumerals[digit]);

    const arabicMonths = [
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
    ];
    const arabicDays = [
      "الأحد",
      "الإثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
      "السبت",
    ];

    const dayOfWeek = arabicDays[eventDate.getDay()];
    const day = toArabicDigits(eventDate.getDate());
    const month = arabicMonths[eventDate.getMonth()];
    const year = toArabicDigits(eventDate.getFullYear());

    let hours = eventDate.getHours();
    const ampm = hours >= 12 ? "م" : "ص";
    hours = hours % 12 || 12;
    const minutes = toArabicDigits(
      eventDate.getMinutes().toString().padStart(2, "0")
    );

    const timeString = `${toArabicDigits(hours)}:${minutes} ${ampm}`;
    return `${dayOfWeek}، ${day} ${month} ${year} - ${timeString}`;
  } catch (e) {
    console.error("Error formatting date:", e);
    return "تاريخ غير صالح";
  }
};
// Export both correctly
export { formatDateOnly, formatDate, formatAllDate };

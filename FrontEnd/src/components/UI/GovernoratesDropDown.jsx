import React from "react";
import Dropdown from "react-dropdown";
import "react-dropdown/style.css";

const GovernoratesDropDown = ({ className, value, onChange }) => {
  const Governorates = [
    "القاهرة",
    "الإسكندرية",
    "الإسماعيلية",
    "أسوان",
    "أسيوط",
    "الأقصر",
    "البحر الأحمر",
    "البحيرة",
    "بني سويف",
    "بور سعيد",
    "جنوب سيناء",
    "الجيزة",
    "الدقهلية",
    "دمياط",
    "سوهاج",
    "السويس",
    "الشرقية",
    "الغربية",
    "الفيوم",
    "القليوبية",
    "قنا",
    "كفر الشيخ",
    "شمال سيناء",
    "مطروح",
    "المنوفية",
    "المنيا",
    "الوادي الجديد",
  ];

  return (
    <Dropdown
      controlClassName={` relative z-50 pr-7 ${className} flex items-center justify-between border-primary rounded-3xl border-2 text-right px-2 py-2 p-auto`}
      placeholderClassName={value ? "text-black" : "text-[#707070]"} // Corrected syntax
      options={Governorates.sort()}
      onChange={onChange} // Changed to use the provided onChange function
      value={value} // Changed to use the provided value prop
      placeholder="أختر محافظتك"
      arrowClosed={<span className="text-[#707070]">&#x25BC;</span>} // Set the arrow color to blue
      arrowOpen={<span className="text-primary">&#x25B2;</span>} // Set the arrow color to blue
      menuClassName="absolute z-10 top-9 rounded-b-3xl pt-3 w-[97%]  mx-1 border-2 text-right px-2 py-1  shadow-xl overflow-y-auto " // Set the background color to green and enable vertical scrolling
    />
  );
};

export default GovernoratesDropDown;

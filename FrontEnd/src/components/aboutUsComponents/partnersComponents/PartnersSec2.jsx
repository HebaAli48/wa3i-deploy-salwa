import React from "react";
import EmptyCard from "../../../components/UI/Card";
import partner1 from "../../../assets/images/partner1.png";
import partner2 from "../../../assets/images/partner2.png";
import partner3 from "../../../assets/images/partner3.png";
import partner4 from "../../../assets/images/partner4.png";

const PartnersSec2 = () => {
  const PartnersData = [
    {
      text2: "المجلس القومى للأمومة و الطفولة",
      image: partner1,
    },
    {
      text2: "المجلس القومى للمرأه",
      image: partner2,
    },

    {
      text2: "ITU",
      image: partner3,
    },
    {
      text2: "اليونيسيف",
      image: partner4,
    },
    {
      text2: "المجلس القومى للأمومة و الطفولة",
      image: partner1,
    },
    {
      text2: "المجلس القومى للمرأه",
      image: partner2,
    },

    {
      text2: "ITU",
      image: partner3,
    },
    {
      text2: "اليونيسيف",
      image: partner4,
    },
  ];
  return (
    <div className=" w-full bg-[#F2F7FB] pt-10 pb-6 ">
      {/* Title */}
      <div className="flex items-center justify-center  ">
        <p className="font-extrabold text-center text-[35px] text-primary ">
          الشركاء
        </p>
      </div>

      {/* Partners Grid */}
      <div className="flex flex-col justify-center w-full items-center mt-10 ">
        <div className=" grid grid-cols-1 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 gap-y-14 lg:gap-x-12">
          {/* Mapping through partners and rendering EmptyCard */}
          {PartnersData.map((item, index) => (
            <EmptyCard
              key={index}
              shadow="drop-shadow-[0_5px_5px_rgba(9,94,178,0.3)]"
              text2={item.text2}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersSec2;

import React from "react";
const IconTitleCard = ({ text, color, shadow, image }) => {
  return (
    <div
      className={`flex flex-col backdrop-blur-[1px]  items-center justify-center rounded-2xl ${shadow} bg-white h-fit w-[80vw] xs:w-[128px]  gap-y-3 py-2  hover:bg-slate-50 mx-auto`}
    >
      <div className=" flex items-center justify-center drop-shadow-lg rounded-3xl ">
        <img className="  w-[80px]" src={image} />
      </div>
      <p className={`text-[${color}]     text-[15px] font-bold text-center `}>
        {text}
      </p>
    </div>
  );
};

export default IconTitleCard;

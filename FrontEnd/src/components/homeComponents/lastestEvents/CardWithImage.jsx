import React from "react";
import Tag1 from "../../UI/Tag";
import ImageOnSVG from "../../UI/ImageOnShape";
const CardWithImage = ({ title, image, tagText, text, color }) => {
  return (
    <div className="  overflow-hidden  px-5 cursor-pointer  bg-white grid grid-cols-2  items-center    h-fit py-4 rounded-[4rem]  shadow-md border-2 border-slate-50 relative z-50">
      <div className="flex flex-col items-center justify-center bg-transparent  drop-shadow-lg rounded-3xl  ">
        <ImageOnSVG imageUrl={image} />
      </div>
      <div className="">
        <div className=" lg:relative lg:-top-10 flex flex-col justify-center items-end gap-y-1 lg:gap-y-5 lg:justify-end">
          <p className="  font-bold text-[25px] lg:text-[30px]  text-primary">
            {title}
          </p>
          <Tag1 text={tagText} classname={color + " text-[15px]"} />
          <p className="  w-fit line-clamp-3 lg:line-clamp-none font-normal text-right text-[14px]  text-[#666666]">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardWithImage;

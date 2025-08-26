import React, { useState } from "react";
import { RightArrowHead } from "../../../utils/Icons";

const ImageWithOverlay = ({ imageUrl, text, title, onClick }) => {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  return (
    <div className="relative overflow-hidden">
      <img
        src={imageUrl}
        alt="Image"
        className="w-full h-full rounded-t-3xl object-cover "
      />

      <div
        className={`absolute bottom-0 left-0 right-0 rounded-t-xl flex items-end bg-primary ${
          isOverlayVisible ? "h-full" : "h-[50px]"
        } transition-all duration-300`}
        onMouseEnter={() => setIsOverlayVisible(true)}
        onMouseLeave={() => setIsOverlayVisible(false)}
      >
        <div
          className={`flex flex-col  h-full  w-full p-5 items-center justify-center gap-2`}
        >
          <p
            className={`  font-bold ${
              isOverlayVisible ? " mt-2" : " mt-12"
            }  text-white text-[20px] leading-[38px] text-right gap-y-2 `}
          >
            {title}
          </p>

          <p className="  font-normal mt-4 w-44  text-white text-[10px] leading-[22px] line-clamp-2 text-right ">
            {text}
          </p>
          <div className="flex flex-row gap-2  w-full items-center justify-end">
            <p className="  font-bold  text-white text-[18px]  ">شاهد الصور</p>
            <div className="w-8 h-8 cursor-pointer" onClick={onClick}>
              {RightArrowHead}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageWithOverlay;

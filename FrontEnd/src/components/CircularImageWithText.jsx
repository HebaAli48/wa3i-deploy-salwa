import React from "react";
const CircularImageWithText = ({ text, image, textAbove }) => {
  return (
    <>
      {textAbove ? (
        <div className="lg:absolute flex flex-col gap-y-6 items-center justify-center">
          <p className="   text-center font-normal w-[100px] text-[15px] leading-[30px] text-[#666666]">
            {text}
          </p>

          <div className=" bg-white shadow-sm shadow-secondary flex items-center justify-center rounded-full h-[100px] w-[100px]">
            <img className="h-[60px] w-[70px]" src={image} />
          </div>
        </div>
      ) : (
        <div className="lg:absolute  flex flex-col-reverse gap-y-6 items-center justify-center">
          <p className="text-center font-normal w-[100px] text-[15px] leading-[30px] text-[#666666]">
            {text}
          </p>

          <div className=" bg-white shadow-sm shadow-secondary flex items-center p-2 justify-center rounded-full h-[100px] w-[100px]">
            <img className="h-[60px] w-[70px]" src={image} />
          </div>
        </div>
      )}
    </>
  );
};

export default CircularImageWithText;

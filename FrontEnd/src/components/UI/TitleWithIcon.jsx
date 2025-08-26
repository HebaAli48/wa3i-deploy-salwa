import React from "react";
const TitleWithIcon = ({ icon, text }) => {
  return (
    <div className="flex gap-x-5 justify-start items-center md:justify-center  mb-5 w-full">
      <img className=" lg:w-auto w-[50px]" src={icon} />
      <p className="  text-primary font-extrabold text-[18px] sm:text-[25px] lg:text-[35px] ">
        {text}
      </p>
    </div>
  );
};

export default TitleWithIcon;

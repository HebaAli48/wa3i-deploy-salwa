import React from "react";
import LatestNewsPopUp from "./../LatestNewsPopUp";

const ActivityMainContent = ({
  title,
  describtion,
  closePopup,
  isPopupOpen,
  image,
}) => {
  return (
    <div className="flex flex-col  items-center gap-y-3 justify-center p-5 lg:p-0 mb-10 lg:ml-[180px] lg:mr-[180px] ">
      {/* LatestNewsPopUp component that appears on clicking the image */}
      {isPopupOpen && (
        <LatestNewsPopUp onClose={closePopup} onOpen={isPopupOpen} />
      )}
      <div className=" grid grid-cols-1 lg:grid-cols-2 lg:gap-x-10">
        {/* Section with competition details */}
        <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start">
          {/* Long description of the competition */}
          <p className="   font-normal mb-5 leading-9 text-center lg:text-right text-[15px] text-[#666666] px-10 lg:px-5">
            {describtion}
          </p>
        </div>

        {/* Section with an image and competition details */}
        <div className="flex flex-col items-center justify-center">
          <img className=" rounded-[35px] h-auto lg:h-[450px]" src={image} />
        </div>
      </div>
    </div>
  );
};

export default ActivityMainContent;

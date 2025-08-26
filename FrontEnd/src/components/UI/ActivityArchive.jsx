import React from "react";
import { arrowButton } from "../../utils/Icons";

const ActivityArchive = ({ title, openPopup, archivedActivities }) => {
  return (
    <div className="w-full pt-10 pb-6">
      <div className="flex flex-col items-center justify-center  lg:ml-[240px] lg:mr-[200px] lg:pr-12 mb-10 p-5 lg:p-0">
        {/* Title for the archive section */}
        <p className="font-extrabold text-center text-[35px] text-primary">
          {title}
        </p>

        {/* Images representing different competitions in the archive */}
        <div className="flex flex-col justify-center w-full items-center mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-14 lg:gap-x-16">
            {/* Image for a competition in the archive */}
            {archivedActivities.map((archivedActivity, index) => (
              <img
                key={index}
                className="cursor-pointer"
                onClick={() => openPopup()}
                src={archivedActivity.image}
                alt={`Archived activity ${index + 1}`}
              />
            ))}

            {/* Repeat similar image components for other competitions */}
          </div>
          <div className="flex flex-row items-center justify-center gap-1 hover:-translate-x-1 cursor-pointer">
            <p className=" text-right  text-xl font-bold  text-primary cursor-pointer hover:scale-105 w-fit">
              للمزيد
            </p>
            <span className="text-primary mt-2 font-bold w-8 h-8">
              {arrowButton}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityArchive;

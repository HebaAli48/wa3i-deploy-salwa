import React from "react";
import { useNavigate } from "react-router-dom";

const EmptyCard = ({ image, text, text2, link, shadow }) => {
  // Hook to navigate to the specified link
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(link)}
      className={`flex cursor-pointer flex-col items-center ${shadow} justify-center gap-y-5 hover:scale-[101%]`}
    >
      {/* Container for the card with image and text */}
      <div className="flex flex-col items-center justify-center p-5 bg-white h-[211px] w-[217px] rounded-3xl">
        {/* Image element */}
        <img src={image} alt="Card Image" className="h-[150px]" />

        {/* Subtitle or additional text */}
        <p className="text-primary text-[20px] font-bold text-center">
          {text2}
        </p>
      </div>

      {/* Main title or primary text */}
      <p className="text-primary text-xl font-bold text-center">{text}</p>
    </div>
  );
};

export default EmptyCard;

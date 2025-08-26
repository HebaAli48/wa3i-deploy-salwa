import React from "react";
import Navbar from "./layout/header/Navbar";
import { Primary } from "../utils/Colors";
// Navbar with Elipsee and title
const EllipseHeader = ({
  ellipse,

  title,
  color = Primary,
}) => {
  return (
    <>
      <div className="relative -z-40 mb-10">
        <img
          src={ellipse}
          className="-mt-[450px] -z-30 w-full h-[600px]"
          alt="Background"
        />
        {/* Title for the main section */}
        <p
          className={`absolute bottom-16 left-0 right-0 text-center text-[${color}] font-extrabold text-3xl`}
        >
          {title}
        </p>
      </div>
    </>
  );
};

export default EllipseHeader;

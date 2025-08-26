import React, { useState, useEffect } from "react";
import rocket from "../../../assets/images/rocket.svg";
import arrow from "../../../assets/images/Arrow.svg";
import image1 from "../../../assets/images/First.png";
import image2 from "../../../assets/images/Second.png";
import image3 from "../../../assets/images/Third.png";
import image4 from "../../../assets/images/Fourth.png";
import image5 from "../../../assets/images/Fifth.png";
import CircularImageWithText from "../../CircularImageWithText";
import { DashedCurve } from "../../../utils/Icons";
const BasicPillarsGraphSec4 = ({ className = "" }) => {
  //   const [textDirection, setTextDirection] = useState(null);
  //   useEffect(() => {
  //     const handleResize = () => {
  //       // Set numberOfItems to 1 for mobile view, else 4 for larger screens
  //       setTextDirection(window.innerWidth < 840 ? false : true);
  //     };

  //     // Initial setup
  //     handleResize();

  //     // Add event listener for window resize
  //     window.addEventListener("resize", handleResize);

  //     // Cleanup the event listener on component unmount
  //     return () => {
  //       window.removeEventListener("resize", handleResize);
  //     };
  //   }, []);

  return (
    <div className={` w-full bg-[#F2F7FB] p-10 ${className} `}>
      <div className="flex flex-col  items-center gap-y-5 justify-center mb-10 lg:ml-[180px] bg-[#F2F7FB]  lg:mr-[200px] ">
        {/* Main title */}
        <p className="  font-bold text-right text-[25px] lg:text-[30px] leading-[48px] text-primary ">
          الركائز الأساسية للمواطنة الرقمية و الحماية على الانترنت
        </p>
        <div className="flex flex-row lg:flex-col items-center">
          {/* Circular images with text */}
          <div className=" relative lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-y-4 right-5 ">
            {/* Ellipse for decorative purposes */}
            <div className=" hidden lg:block ">
              {/* Ellipse SVG */}
              {DashedCurve}
            </div>

            {/* Circular images with text */}
            <div className=" lg:absolute lg:top-[15rem] lg:left-[5rem] ">
              {/* Circular image with text (1st image) */}
              <CircularImageWithText
                image={image1}
                text="منصة الكترونية متخصصة في المواطنة الرقمية و الحماية على الأنترنت"
              />
            </div>

            <div className=" lg:absolute lg:top-[15rem] lg:left-[18rem]">
              {/* Circular image with text (2nd image) */}
              <CircularImageWithText
                image={image2}
                text="محتوى متخصص تفاعلي باللغة العربية"
              />
            </div>

            <div className="lg:absolute lg:top-[7rem] lg:left-[35rem] ">
              {/* Circular image with text (3rd image) */}
              <CircularImageWithText
                image={image3}
                text="برامج تدريبية للمدرسين و المدربيين"
              />
            </div>

            <div className="lg:absolute lg:top-[13rem] lg:left-[48rem]">
              {/* Circular image with text (4th image) */}
              <CircularImageWithText
                image={image4}
                text="ندوات التوعية و المسابقات التحفيزية"
              />
            </div>

            <div className="lg:absolute lg:top-28 lg:left-[58rem] ">
              {/* Circular image with text (5th image) */}
              <CircularImageWithText
                image={image5}
                text="التشبيك و بناء الشركات على المستوى الوطن"
              />
            </div>

            <div className="    ">
              {/* Rocket image  */}
              <img
                className="absolute   lg:left-[55.5rem] lg:-top-7 -rotate-12 hidden lg:block"
                src={rocket}
              />
            </div>
          </div>

          {/* Arrow icon */}
          <img className="mt-20 hidden lg:block" src={arrow} />
          <img
            className="absolute  -left-[8rem] rotate-90  block lg:hidden"
            src={arrow}
          />
        </div>
      </div>
    </div>
  );
};

export default BasicPillarsGraphSec4;

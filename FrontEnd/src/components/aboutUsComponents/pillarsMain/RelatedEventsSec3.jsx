import React from "react";
import MoreInfo from "../../../components/MoreInfo";
import image from "../../../assets/images/teen.png";

const RelatedEventsSec3 = () => {
  return (
    <>
      {/* Related Events Section */}
      <div className="w-full pt-10 pb-10">
        {/* Title for Related Events */}
        <div className="flex items-center justify-center mb-10 ">
          <p className="font-extrabold text-right text-[35px] text-primary ">
            احداث ذات صلة
          </p>
        </div>

        {/* More Info Components for Related Events */}
        <div className="flex flex-col lg:flex-row lg:gap-x-10 m-5 lg:m-0 space-y-3 items-center lg:items-end justify-center lg:mx-[10%] mb-20">
          <MoreInfo image={image} text="لوريم ابسوم" color="bg-[#2EE5C2]" />
          <MoreInfo image={image} text="لوريم ابسوم" color="bg-[#2EE5C2]" />
          <MoreInfo image={image} text="لوريم ابسوم" color="bg-[#2EE5C2]" />
        </div>
      </div>
    </>
  );
};

export default RelatedEventsSec3;

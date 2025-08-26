import React from "react";
import MoreInfo from "../../../components/MoreInfo";
import CustomizedVideo from "../../../components/CustomizedVideo";
import video from "../../../assets/images/video.mp4";
import youth from "../../../assets/images/teen.png";

const SuccessStoriesSec3 = () => {
  return (
    <>
      <div className="flex items-center justify-center  ">
        <p className="font-extrabold text-center text-[35px] text-primary ">
          قصص ونماذج ناجحة
        </p>
      </div>

      <div className="flex flex-col items-center m-10 lg:m-0 justify-center gap-y-3 pt-10 pb-20 mb-10 lg:ml-[20%] lg:mr-[18%]">
        <div className="grid grid-cols-1  lg:grid-cols-2 gap-y-12 lg:gap-x-20">
          {/* Placeholder for MoreInfo component */}
          <MoreInfo image={youth} text="لوريم ابسوم" color="bg-[#2EE5C2]" />
          <MoreInfo image={youth} text="لوريم ابسوم" color="bg-[#2EE5C2]" />
          {/* Placeholder for CustomizedVideo component */}
          <CustomizedVideo
            width="  md:w-[350px]  lg:w-[350px]"
            video={video}
            color="#2EE5C2"
          />
          <CustomizedVideo
            width="  md:w-[350px]  lg:w-[350px]"
            video={video}
            color="#2EE5C2"
          />
        </div>
      </div>
    </>
  );
};

export default SuccessStoriesSec3;

import React from "react";
import CustomizedVideo from "../../../components/CustomizedVideo";
import video from "../../../assets/images/video.mp4";

const ModelsFromCommunitySec2 = () => {
  return (
    <>
      {/* Models from the Community Section */}
      <div className="  bg-[#F2F7FB] pt-10 pb-10">
        {/* Title for Models from the Community */}
        <div className="flex items-center justify-center mb-10 ">
          <p className="font-extrabold text-right text-[35px] text-primary ">
            نماذج من المجتمع
          </p>
        </div>

        {/* Videos from the Community Section */}
        <div className="flex flex-col lg:flex-row lg:gap-x-10 m-5 lg:m-0 space-y-3 items-center lg:items-end justify-center lg:mx-[10%] mb-20">
          <CustomizedVideo
            width=" w-auto md:w-[400px] lg:w-[400px]"
            video={video}
            color="#2EE5C2"
          />
          <CustomizedVideo
            width=" w-auto md:w-[400px] lg:w-[400px]"
            video={video}
            color="#2EE5C2"
          />
          <CustomizedVideo
            width=" w-auto md:w-[400px] lg:w-[400px]"
            video={video}
            color="#2EE5C2"
          />
        </div>
      </div>
    </>
  );
};

export default ModelsFromCommunitySec2;

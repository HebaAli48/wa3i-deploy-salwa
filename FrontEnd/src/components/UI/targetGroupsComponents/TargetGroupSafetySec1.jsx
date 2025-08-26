import React from "react";
import DotCarousel from "./../DotCarousel";
import IconTitleCard from "./../../IconTitleCard";
import ImageWithHalfOverlay from "./../ImageWithHalfOverlay";
import IconTextCard from "./../../IconTextCard";
const TargetGroupSafetySec1 = ({
  items,
  CarouselItems,
  ImageWithHalfOverlayItems,
  IconTextCardItems,
  color,
  target,
  image,
  mobile,
  shadow,
}) => {
  return (
    <div className=" grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 gap-y-10 ">
      {/* 1st row */}
      <div className=" col-span-2 grid grid-cols-1 xl:grid-cols-2 lg:gap-x-16 gap-y-10">
        {/* Carousel URS */}
        <div className="grid grid-cols-1 m-auto ">
          <DotCarousel
            width="w-full lg:w-[70%] xl:w-full  "
            showDots={true}
            numberOfItems={1}
            items={CarouselItems}
            color={`bg-[${color}] outline outline-2 outline-[${color}]`}
          />
        </div>
        {/* Safety Ways ULS */}
        <div className=" grid grid-cols-1  xs:grid-cols-2  md:grid-cols-3 gap-x-10 gap-y-5  xl:gap-y-0 mx-auto">
          {items.map((item, index) => (
            <IconTitleCard
              key={index}
              image={item.image}
              shadow={shadow}
              text={item.text}
              color={color}
            />
          ))}
        </div>
      </div>
      {/* 2nd row */}

      <div className="  col-span-2 grid grid-cols-1 xl:grid-cols-2 lg:gap-x-16 gap-y-10">
        {/* LRS */}
        <div className="grid  grid-cols-1 lg:grid-cols-2 gap-y-6 lg:gap-x-14">
          <ImageWithHalfOverlay
            title={ImageWithHalfOverlayItems[0].title}
            text={ImageWithHalfOverlayItems[0].text}
            color={color}
            imageUrl={ImageWithHalfOverlayItems[0].image}
          />
          <IconTextCard
            title={IconTextCardItems[0].title}
            text={IconTextCardItems[0].text}
            color={color}
            imageUrl={IconTextCardItems[0].image}
            target={target}
          />
        </div>
        {/* LLS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-6 lg:gap-x-14">
          <ImageWithHalfOverlay
            title={ImageWithHalfOverlayItems[1].title}
            text={ImageWithHalfOverlayItems[1].text}
            color={color}
            imageUrl={ImageWithHalfOverlayItems[1].image}
          />
          <IconTextCard
            title={IconTextCardItems[1].title}
            text={IconTextCardItems[1].text}
            color={color}
            imageUrl={IconTextCardItems[1].image}
            target={target}
          />
        </div>
      </div>
    </div>
  );
};

export default TargetGroupSafetySec1;

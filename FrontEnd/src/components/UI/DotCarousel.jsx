import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";

// Import slick-carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const DotCarousel = ({ items, color, ArrowColor, numberOfItems, width }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);
  useEffect(() => {
    sliderRef.current.slickGoTo(currentSlide);
  }, [currentSlide]);
  const settings = {
    infinite: false,
    slidesToShow: numberOfItems ? numberOfItems : 1,
    slidesToScroll: numberOfItems ? numberOfItems : 1,
    dots: false,
    initialSlide: numberOfItems
      ? items.length - numberOfItems
      : items.length - 1, // Set the initial slide to the last index
    afterChange: (index) => setCurrentSlide(index),
  };

  const handleDotClick = (index) => {
    const targetSlide = index * numberOfItems;
    setCurrentSlide(targetSlide);
    sliderRef.current.slickGoTo(targetSlide);
  };

  const SliderDots = ({
    items,
    currentSlide,
    handleDotClick,
    color,
    numberOfItems,
  }) => {
    const numberOfDots = Math.ceil(items.length / numberOfItems);

    return (
      <div className="flex gap-x-1">
        {Array.from({ length: numberOfDots }).map((_, index) => (
          <CustomDot
            key={index}
            color={color}
            current={
              currentSlide >= index * numberOfItems &&
              currentSlide < (index + 1) * numberOfItems
            }
            onClick={() => handleDotClick(index)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className={` ${width} relative  w-[90vw] mx-auto overflow-hidden`}>
      <Slider className=" " ref={sliderRef} {...settings}>
        {items.map((item, index) => (
          <div className="w-full h-full overflow-hidden" key={index}>
            {item}
          </div>
        ))}
      </Slider>

      <div className="flex items-center justify-center gap-x-3 my-5 ">
        <SliderDots
          numberOfItems={numberOfItems ? numberOfItems : 1}
          ArrowColor={ArrowColor}
          items={items}
          currentSlide={currentSlide}
          handleDotClick={handleDotClick}
          color={color}
        />
      </div>
    </div>
  );
};

const CustomDot = ({ current, onClick, color }) => {
  return (
    <button
      onClick={onClick}
      className={`h-3 w-3 rounded-full cursor-pointer -mt-3 mx-1 ${
        current ? color : "bg-white outline outline-2 outline-primary"
      }`}
    ></button>
  );
};

export default DotCarousel;

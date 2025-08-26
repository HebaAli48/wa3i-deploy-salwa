import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { NextArrow, PrevArrow } from "./../../UI/PaginationArrows";

const FullBleedCarousel = ({ items }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const settings = {
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    variableWidth: false,
    dots: false,
    initialSlide: items.length - 1,
    afterChange: (index) => setCurrentSlide(index),
    // responsive: [
    //   {
    //     breakpoint: 768,
    //     settings: {
    //       slidesToShow: 1,
    //       centerMode: false,
    //       variableWidth: false,
    //     },
    //   },
    //   {
    //     breakpoint: 640,
    //     settings: {
    //       slidesToShow: 1,
    //       centerMode: false,
    //       variableWidth: false,
    //     },
    //   },
    // ],
  };
  useEffect(() => {
    // console.log(currentSlide);
    sliderRef.current.slickGoTo(currentSlide);
  }, [currentSlide]);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
    sliderRef.current.slickGoTo(index);
  };

  const handlePrevArrowClick = () => {
    if (currentSlide > 0) {
      const newSlide = currentSlide - 1;
      setCurrentSlide(newSlide);
      // console.log("New Slide:", newSlide);
      sliderRef.current.slickGoTo(newSlide);
    } else {
      sliderRef.current.slickGoTo(items.length - 1);
    }
  };
  const handleNextArrowClick = () => {
    const newIndex = currentSlide >= items.length - 1 ? 0 : currentSlide + 1;
    setCurrentSlide(newIndex);
    sliderRef.current.slickGoTo(newIndex);
  };
  return (
    <div className="overflow-x-hidden w-screen lg:w-[75vw]   ">
      <Slider ref={sliderRef} {...settings}>
        {items.map((item, index) => (
          <div
            className="relative  p-2"
            style="width: 95%; display: inline-block;"
            key={index}
          >
            {item}
          </div>
        ))}
      </Slider>
      <div className="flex items-center justify-center gap-x-3 bg-transparent mt-10 h-fit">
        <CustomPrevArrow
          onClick={handlePrevArrowClick}
          currentSlide={currentSlide}
        />
        <SliderDots
          items={items}
          currentSlide={currentSlide}
          handleDotClick={handleDotClick}
        />
        <CustomNextArrow
          onClick={handleNextArrowClick}
          currentSlide={currentSlide}
          sliderLength={items.length}
        />
      </div>
    </div>
  );
};

const SliderDots = ({ items, currentSlide, handleDotClick }) => {
  return (
    <div className="flex gap-x-1 ">
      {items.map((_, index) => (
        <CustomDot
          key={index}
          current={index === currentSlide}
          onClick={() => handleDotClick(index)}
        />
      ))}
    </div>
  );
};

const CustomDot = ({ current, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`lg:h-4 h-2 w-2 lg:w-4 rounded-full cursor-pointer mx-1 ${
        current
          ? "bg-secondary outline outline-2 outline-secondary"
          : "bg-white outline outline-2 outline-primary"
      }`}
    ></button>
  );
};

const CustomPrevArrow = ({ onClick }) => {
  return <PrevArrow handlePrev={onClick} color={"#095EB2"} />;
};

const CustomNextArrow = ({ onClick }) => {
  return <NextArrow handleNext={onClick} color={"#095EB2"} />;
};

export default FullBleedCarousel;

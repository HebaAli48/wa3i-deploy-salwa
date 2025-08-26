import React from "react";
import { Carousel } from "antd";
import CarouselSlide from "./CarouselSlide";
import children from "../../../assets/images/childern.png";
import eldery from "../../../assets/images/eldery.png";
import teacher from "../../../assets/images/teacher.png";
import family from "../../../assets/images/family.png";
import women from "../../../assets/images/women.png";
import "antd/dist/reset.css"; // Ant Design's CSS
import "./carouselStyles.css"; // Your custom CSS

import { LeftOutlined, RightOutlined } from "@ant-design/icons"; // Import arrow icons

const HeroIconCarousel = () => {
  const images = [children, teacher, eldery, family, women];

  const onChange = (currentSlide) => {
    // console.log(currentSlide);
  };

  // Custom arrow components
  const SampleNextArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="arrow next" onClick={onClick}>
        <RightOutlined />
      </div>
    );
  };

  const SamplePrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="arrow prev" onClick={onClick}>
        <LeftOutlined />
      </div>
    );
  };

  return (
    <div className="slider-container w-[98vw]">
      <Carousel
        arrows={true}
        afterChange={onChange}
        rtl={true}
        autoplay
        draggable={true}
        focusOnSelect={true}
        infinite={true}
        className="py-5 "
        dotsClass="custom-dots " // Apply custom class to dots container
        dots={{ className: "mx-auto text-red-500" }} // Apply custom class to dots        autoplaySpeed={3000}
        dotPosition={"bottom"}
        effect="scrollx" // Set the direction of motion to right to left
        nextArrow={<SampleNextArrow />} // Custom next arrow
        prevArrow={<SamplePrevArrow />} // Custom previous arrow
      >
        {images.map((item, index) => (
          <div key={index}>
            <CarouselSlide image={item} index={index} />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default HeroIconCarousel;

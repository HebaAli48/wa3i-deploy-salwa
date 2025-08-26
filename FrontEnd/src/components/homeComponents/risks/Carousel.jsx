import React, { useState, useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import NextPageCarousel from "../../UI/NextPageCarousel";
import PrevPageCarousel from "../../UI/PrevPageCarousel";

function Carousel({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef();

  const handleSlideChanged = ({ item }) => {
    setCurrentIndex(item);
  };

  const responsive = {
    0: { items: 1 },
    568: { items: 1 },
    1024: { items: 2 },
    1280: { items: 4 },
  };

  const handleNext = () => {
    if (carouselRef.current && carouselRef.current.slideNext) {
      carouselRef.current.slideNext();
    }
  };

  const handlePrev = () => {
    if (carouselRef.current && carouselRef.current.slidePrev) {
      carouselRef.current.slidePrev();
    }
  };

  const prevButton = (
    <div
      className={` rounded-full  -left-14  lg:-left-8  cursor-pointer mr-5 absolute top-1/2 transform -translate-y-11`}
      onClick={() => currentIndex !== 0 && handlePrev()}
    >
      <PrevPageCarousel currentIndex={currentIndex} />
    </div>
  );

  const nextButton = (
    <div
      className={` rounded-full  cursor-pointer -right-12 lg:-right-8 ml-5 absolute top-1/2 transform -translate-y-11`}
      onClick={() => currentIndex < items.length - 4 && handleNext()}
    >
      <NextPageCarousel currentIndex={currentIndex} items={items} />
    </div>
  );

  const handleInitialized = (c) => {
    setCurrentIndex(c.item);
    carouselRef.current = c.slide;
  };

  return (
    <div className="relative w-2/4 lg:w-[60%] xl:w-4/5 mt-10 bg-transparent mx-auto">
      <AliceCarousel
        disableDotsControls
        disableButtonsControls={false}
        autoPlay={false}
        infinite={false}
        responsive={responsive}
        mouseTracking
        items={items}
        startIndex={currentIndex}
        onSlideChanged={handleSlideChanged}
        ref={carouselRef}
        renderPrevButton={() => prevButton}
        renderNextButton={() => nextButton}
      />
    </div>
  );
}

export default Carousel;

import React, { useState, useRef, useEffect } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

function EventCarousel({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerScreen, setItemsPerScreen] = useState(1);
  const carouselRef = useRef(null);

  // Responsive configuration
  const responsive = {
    0: { items: 1 },
    680: { items: 2 },
    1024: { items: 3 },
    1280: { items: 4 },
  };

  useEffect(() => {
    // Function to calculate the number of items per screen based on the window size
    const calculateItemsPerScreen = () => {
      const width = window.innerWidth;
      if (width >= 1280) {
        setItemsPerScreen(responsive[1280].items);
      } else if (width >= 1024) {
        setItemsPerScreen(responsive[1024].items);
      } else if (width >= 680) {
        setItemsPerScreen(responsive[680].items);
      } else {
        setItemsPerScreen(responsive[0].items);
      }
    };

    // Calculate on initial load
    calculateItemsPerScreen();

    // Recalculate on window resize
    window.addEventListener("resize", calculateItemsPerScreen);

    return () => {
      window.removeEventListener("resize", calculateItemsPerScreen);
    };
  }, []);

  const handleSlideChanged = (e) => {
    setCurrentIndex(e.item);
  };

  const goToSlide = (index) => {
    if (carouselRef.current && carouselRef.current.slideTo) {
      carouselRef.current.slideTo(index);
    }
  };

  const CustomDots = () => {
    const totalDots = Math.ceil(items.length / itemsPerScreen); // Calculate the total number of dots
    return (
      <div className="flex gap-x-2 mt-4 justify-center">
        {[...Array(totalDots)].map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i * itemsPerScreen)}
            className={`w-3 h-3 rounded-full  ${
              currentIndex === i * itemsPerScreen
                ? "bg-secondary outline outline-2 outline-secondary"
                : "bg-white outline outline-2 outline-primary"
            }`}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={
              currentIndex === i * itemsPerScreen ? "true" : "false"
            }
          />
        ))}
      </div>
    );
  };

  return (
    <div className="  w-[90%] mt-10 bg-transparent mx-auto">
      <AliceCarousel
        ref={carouselRef}
        autoPlay={false}
        infinite={false}
        disableDotsControls
        disableButtonsControls
        responsive={responsive}
        mouseTracking
        items={[...items].reverse()}
        startIndex={currentIndex}
        onSlideChanged={handleSlideChanged}
        controlsStrategy="alternate"
        className="alice-carousel-no-buttons   "
      />

      {/* Custom Dots */}
      <CustomDots />
    </div>
  );
}

export default EventCarousel;

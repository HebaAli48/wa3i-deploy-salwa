import React, { useState } from "react";
import NavigationArrowCircle from "./NavigationArrowCircle";

const ImageWithHalfOverlay = ({
  imageUrl,
  text,
  title,
  color = "#4F46E5", // Default color if none provided
  navigateTo,
  className = "",
}) => {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  // Dynamic styles
  const styles = {
    overlay: {
      backgroundColor: color,
    },
    outline: {
      outlineColor: color,
    },
    shadow: {
      boxShadow: `0 4px 6px -1px ${color}40, 0 2px 4px -1px ${color}20`,
    },
  };

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 rounded-lg overflow-hidden w-full max-w-2xl mx-auto ${className}`}
      style={{ ...styles.outline, ...styles.shadow }}
    >
      {/* Image Section */}
      <div className="relative overflow-hidden h-full min-h-[200px] md:min-h-[250px]">
        <img
          src={imageUrl}
          alt="Image"
          className="w-full h-full object-cover"
        />

        <div
          className="absolute bottom-0 left-0 right-0 flex items-center h-1/4"
          style={styles.overlay}
        >
          <p className="font-bold text-white text-right text-sm md:text-base px-3 md:px-4 w-full">
            {title}
          </p>
        </div>
      </div>

      {/* Text Section */}
      <div
        className="relative p-4 md:p-6 bg-white flex flex-col"
        onMouseEnter={() => setIsOverlayVisible(true)}
        onMouseLeave={() => setIsOverlayVisible(false)}
      >
        {/* Text container */}
        <div className="flex-grow flex flex-col justify-center">
          <p
            className={`text-gray-800 text-sm md:text-base ${
              isOverlayVisible ? "line-clamp-5" : "line-clamp-4"
            } transition-all duration-300`}
          >
            {text}
          </p>
        </div>

        {/* Navigation arrow - only show on hover for mobile */}
        <div className="mt-4 flex justify-end md:absolute md:bottom-3 md:left-3">
          <NavigationArrowCircle
            color={color}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
            width="36"
            height="36"
            navigate={navigateTo}
          />
        </div>

        {/* Full text overlay for mobile */}
        <div
          className={`md:hidden fixed inset-0 bg-white p-6 z-10 flex items-center justify-center transition-opacity duration-300 ${
            isOverlayVisible ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsOverlayVisible(false)}
        >
          <div className="bg-white p-6 rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
            <h3 className="font-bold text-lg mb-4" style={{ color }}>
              {title}
            </h3>
            <p className="text-gray-800 text-base">{text}</p>
            <button
              className="mt-4 px-4 py-2 rounded-md"
              style={{ backgroundColor: color }}
              onClick={(e) => {
                e.stopPropagation();
                setIsOverlayVisible(false);
              }}
            >
              <span className="text-white">Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageWithHalfOverlay;

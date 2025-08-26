import React, { useState } from "react";
import { baseUrl } from "../../utils/localization";
import {
  eventCategoryValues,
  targetTypeToArabic,
  translations,
} from "../../utils/localization";
import { formatAllDate } from "../../utils/DateFormate";
import ImageViewerModal from "../UI/ImagePreviewModal";

const statusColors = {
  soon: "bg-blue-100 text-blue-800",
  registering: "bg-green-100 text-green-800",
  upcoming: "bg-purple-100 text-purple-800",
  "on going": "bg-yellow-100 text-yellow-800",
  finished: "bg-gray-100 text-gray-800",
};

const statusButtons = {
  soon: {
    text: "سيبدأ التسجيل قريباً",
    class: "bg-slate-500 hover:bg-slate-600 text-white",
  },
  registering: {
    text: "سجل الآن",
    class: "bg-green-500 hover:bg-green-600 text-white",
  },
  upcoming: {
    text: "الفعالية ستبدأ قريباً",
    class: "bg-purple-500 hover:bg-purple-600 text-white",
  },
  "on going": {
    text: "انضم الآن",
    class: "bg-yellow-500 hover:bg-yellow-600 text-white",
  },
  finished: {
    text: "الفعالية منتهية",
    class: "bg-gray-500 hover:bg-gray-600 text-white",
  },
};

const LatestEventContentModal = ({ event }) => {
  const [selectedImageSrc, setSelectedImageSrc] = useState(null);
  const [visibleImageCount, setVisibleImageCount] = useState(6);

  if (!event) return null;

  const status = event.status?.toLowerCase() || "soon";
  const buttonConfig = statusButtons[status] || statusButtons.soon;

  const openImageModal = (index) => {
    setSelectedImageSrc(index);
  };

  const closeImageModal = () => {
    setSelectedImageSrc(null);
  };

  const showMoreImages = () => {
    setVisibleImageCount((prevCount) => prevCount + 6);
  };

  const renderImageGrid = (images, startIndex, endIndex) => {
    const imagesToRender = images.slice(startIndex, endIndex);

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {imagesToRender.map((image, index) => {
          const actualIndex = startIndex + index;
          return (
            <div
              key={actualIndex}
              className="rounded-md overflow-hidden shadow cursor-pointer transition-transform duration-300 hover:scale-105"
              onClick={() => openImageModal(image)}
            >
              <img
                src={`${baseUrl}/${image}`}
                alt={`Gallery ${actualIndex + 1}`}
                className="w-full h-80 object-cover rounded-md hover:opacity-90 transition-opacity"
              />
            </div>
          );
        })}
      </div>
    );
  };

  // Check if we need to show the "Show More" button
  const shouldShowMoreButton = event.eventImages.length > visibleImageCount;

  return (
    <div className="relative w-[90vw] sm:w-[85vw] md:w-[75vw] max-w-6xl h-[85vh] mx-auto my-6 p-6 bg-white rounded-xl shadow-xl overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      <div className="grid grid-cols-1 gap-y-8">
        {/* Title & Description */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-extrabold text-primary text-3xl sm:text-4xl md:text-[2.5rem] mb-2">
            {event.title}
          </h2>
          <p className="font-normal text-gray-600 text-lg leading-relaxed max-w-3xl">
            {event.description}
          </p>
        </div>

        {/* Additional Info */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-xl text-primary">
            {translations.aboutEvent}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-2">
              <p className="text-gray-600">
                <span className="font-semibold">
                  {translations.eventStartDate}:
                </span>{" "}
                {formatAllDate(event.eventStart_at) || translations.undefined}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">
                  {translations.eventEndDate}:
                </span>{" "}
                {formatAllDate(event.eventEnd_at) || translations.undefined}
              </p>
            </div>

            <div className="grid grid-cols-2">
              <p className="text-gray-600">
                <span className="font-semibold">
                  {translations.targetGroups}:
                </span>{" "}
                {event.targetGroups?.length > 0
                  ? event.targetGroups
                      .map((tg) => targetTypeToArabic[tg.type] || tg.type)
                      .join("، ")
                  : translations.all}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">
                  {translations.eventCategory}:
                </span>{" "}
                {eventCategoryValues[event.category] || translations.undefined}
              </p>
            </div>

            <div className="grid grid-cols-2">
              <p className="text-gray-600">
                <span className="font-semibold">{translations.address}:</span>{" "}
                {event.eventAddress || translations.undefined}
              </p>
              {event?.gov?.[0]?.name && (
                <p className="text-gray-600">
                  <span className="font-semibold">{translations.inGov}:</span>{" "}
                  {event.gov[0].name}
                </p>
              )}
            </div>

            <button
              className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
                buttonConfig.class
              } ${
                status === "finished"
                  ? "opacity-75"
                  : "shadow-md hover:shadow-lg"
              }`}
              disabled={status === "finished" || status === "soon"}
            >
              {buttonConfig.text}
            </button>
          </div>
        </div>

        {/* Main Image */}
        {event.coverImage && (
          <div className="w-full max-h-[700px] rounded-lg overflow-hidden cursor-pointer">
            <img
              src={`${baseUrl}/${event.coverImage}`}
              alt="Main Event"
              className="w-full h-fit rounded-lg hover:opacity-90 transition-opacity object-center"
              onClick={() => openImageModal(event.coverImage)}
            />
          </div>
        )}

        {/* Gallery for Finished Events */}
        {event.eventImages.length > 0 && status === "finished" && (
          <div className="space-y-6">
            <h3 className="font-bold text-xl text-primary">
              {translations.eventGallery}
            </h3>

            {/* Display images based on visible count */}
            {renderImageGrid(event.eventImages, 0, visibleImageCount)}

            {/* Show More Button */}
            {shouldShowMoreButton && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={showMoreImages}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span className="text-lg">عرض المزيد من الصور</span>
                  <svg
                    className="w-6 h-6 animate-bounce"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image Modal Reused Component */}
      {selectedImageSrc !== null && (
        <ImageViewerModal
          imageSrc={selectedImageSrc}
          imageName={selectedImageSrc}
          downloadName={`event`}
          onClose={closeImageModal}
        />
      )}
    </div>
  );
};

export default LatestEventContentModal;

import React from "react";
import {
  ChevronDownIcon,
  FilmIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { getAssetUrl } from "../../utils/CommonFunctions";
import { GrDocumentPdf } from "react-icons/gr";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  importantTopicCategoryToArabic,
  targetTypeToArabic,
} from "../../utils/localization";

const TopicLayout = ({ topic }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const sortedSections = topic?.orderedSections
    ? [...topic.orderedSections].sort((a, b) => a.order - b.order)
    : [];

  const handleBack = () => {
    if (category) {
      navigate(`/important-topics?category=${category}`);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="w-full mx-auto p-14 relative">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="fixed left-6 bottom-6 bg-[#095EB2] text-white p-3 rounded-full shadow-lg hover:bg-[#0a4d94] transition-colors z-50"
        aria-label="Back to topics"
      >
        <ArrowLeftIcon className="w-6 h-6" />
      </button>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{topic?.title}</h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-10">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
          {importantTopicCategoryToArabic[topic?.category]}
        </span>
        {topic?.targetGroups?.map((group) => (
          <span
            key={group.id}
            className="px-3 py-1 rounded-full text-sm text-white"
            style={{ backgroundColor: group.color }}
          >
            {targetTypeToArabic[group.type]}
          </span>
        ))}
      </div>

      {/* Cover Image */}
      {topic?.cover?.image && (
        <div className="h-64 w-full object-cover mb-6">
          <img
            src={getAssetUrl(topic.cover.image)}
            alt={topic.cover.title}
            className="w-full h-full object-contain rounded-lg"
          />
        </div>
      )}

      {/* Description */}
      <p className="text-lg text-gray-700 mb-8 leading-relaxed whitespace-pre-line">
        {topic?.description}
      </p>

      <hr className="my-8 border-gray-200" />

      {/* Sections */}
      <div className="space-y-4">
        {sortedSections.map((section, index) => (
          <div
            key={section.id}
            className="rounded-lg overflow-hidden border border-gray-100 "
          >
            <details className="group" open={index === 0}>
              <summary className="flex items-center justify-between p-4 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <h3 className="text-lg font-semibold text-primary ">
                  {section.title}
                </h3>
                <ChevronDownIcon className="w-5 h-5 text-gray-500 transition-transform duration-200 group-open:rotate-180" />
              </summary>

              {/* Text & Image */}
              <div
                className={`pb-4  px-8 grid grid-cols-1 gap-10 pt-8 ${
                  section.image?.url ? "md:grid-cols-2" : ""
                }`}
              >
                <p className="text-gray-700 whitespace-pre-line ">
                  {section.description}
                </p>

                {section.image?.url && (
                  <div>
                    <img
                      src={getAssetUrl(section.image.url)}
                      alt={section.image.title || "Section Image"}
                      className="rounded-md border border-gray-200 w-full h-full "
                    />
                  </div>
                )}
              </div>

              {/* Video & File */}
              <div className="grid md:grid-cols-2 gap-10  pb-4 mt-10 px-8">
                {/* Video Section - Always shown */}
                {section.video?.url && (
                  <div
                    className={`bg-white p-3 rounded-lg border border-gray-100 shadow-xs ${
                      section.file?.url ? "" : "col-span-2"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                      <FilmIcon className="w-5 h-5" />
                      <span className="text-sm font-medium">فيديو</span>
                    </div>
                    <div className="aspect-w-16 aspect-h-9 w-full">
                      {section.video.url.includes("youtube.com") ||
                      section.video.url.includes("youtu.be") ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${
                            section.video.url.includes("youtu.be")
                              ? section.video.url
                                  .split("youtu.be/")[1]
                                  .split("?")[0]
                              : section.video.url.split("v=")[1].split("&")[0]
                          }`}
                          className="w-full h-64 sm:h-96 rounded-md border border-gray-200"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={section.video.title || "Embedded video"}
                        />
                      ) : (
                        <a
                          href={section.video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                        >
                          <FilmIcon className="w-5 h-5 mx-2" />
                          {section.video.title || "شاهد الفيديو"}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* File Section - Only shown when video is from YouTube */}
                {section.video?.url &&
                  (section.video.url.includes("youtube.com") ||
                    section.video.url.includes("youtu.be")) &&
                  section.file?.url && (
                    <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-xs">
                      <div className="flex items-center gap-2 text-gray-500 my-2">
                        <GrDocumentPdf className="w-5 h-5" />
                        <span className="text-sm font-medium">ملف</span>
                      </div>

                      {/* PDF Preview */}
                      <div className="relative rounded-md overflow-hidden max-w-full mb-3">
                        <iframe
                          src={getAssetUrl(section.file.url)}
                          title={section.file.title || "File preview"}
                          className="w-full h-64 sm:h-96 border rounded-md"
                        ></iframe>

                        {/* Floating Download Links - Centered */}
                        <div className="absolute inset-0 bg-black bg-opacity-50 p-2 flex items-center justify-center gap-2 transition-opacity duration-300 hover:bg-opacity-60">
                          <a
                            href={getAssetUrl(section.file.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 bg-opacity-90 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                          >
                            عرض الملف
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4 mr-2"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                {/* Show file as link when no video or video is not from YouTube */}
                {(!section.video?.url ||
                  !(
                    section.video.url.includes("youtube.com") ||
                    section.video.url.includes("youtu.be")
                  )) &&
                  section.file?.url && (
                    <div
                      className={`bg-white p-3 rounded-lg border border-gray-100 shadow-xs ${
                        section.video?.url ? "" : "col-span-2"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-gray-500 my-2 ">
                        <GrDocumentPdf className="w-5 h-5" />
                        <span className="text-sm font-medium">ملف</span>
                      </div>
                      <a
                        href={getAssetUrl(section.file.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                      >
                        <GrDocumentPdf className="w-5 h-5 mx-2" />
                        {section.file.title || "عرض الملف"}
                      </a>
                    </div>
                  )}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicLayout;

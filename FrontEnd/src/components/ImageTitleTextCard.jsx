import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import ConfirmationModal from "./UI/ConfirmationModal";
import useAuthenticate from "../utils/useAuthenticate";

// Set app element for accessibility
Modal.setAppElement("#root");

const ImageTitleTextCard = ({
  id = "",
  title,
  text,
  link,
  image,
  imageAlt = "image",
  onDelete,
}) => {
  const navigate = useNavigate();
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const { token, isAdmin } = useAuthenticate();

  const handleDeleteConfirm = () => {
    if (onDelete) {
      onDelete();
    }
    setShowDeleteConfirmation(false);
  };

  return (
    <div className="group flex flex-col h-[350px] w-full bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:transform hover:-translate-y-1 cursor-pointer border border-gray-200 relative">
      {/* Image Container - Fixed Height */}
      <div className="relative h-[200px] w-full overflow-hidden bg-gray-50">
        <img
          className="absolute inset-0 w-full h-full  transition-transform duration-500 group-hover:scale-105"
          src={image}
          alt={imageAlt}
          onError={(e) => {
            e.target.src = "/path/to/default-image.png";
            e.target.className += " object-contain p-4 bg-gray-100";
          }}
        />

        {/* Edit/Delete Buttons - Top Right */}
        {token && isAdmin && (
          <div className="absolute z-50 top-3 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {/* Edit Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/content-management/important-topics/edit/${id}`);
              }}
              className="p-2 bg-blue-500/80 hover:bg-blue-500 hover:scale-105 rounded-full backdrop-blur-sm border border-white/30 transition-colors"
              aria-label="Edit"
              title="تعديل"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>

            {/* Delete Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowDeleteConfirmation(true);
              }}
              className="p-2 bg-red-500/80 hover:bg-red-500 hover:scale-105 rounded-full backdrop-blur-sm border border-white/30 transition-colors"
              aria-label="Delete"
              title="حذف"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Content Container - Fixed Height with Padding */}
      <div className="p-4 flex flex-col h-[150px]">
        {/* Title - Fixed 2 lines max with ellipsis */}
        <h3 className="text-base font-semibold text-[#095EB2] mb-2 text-right line-clamp-2 min-h-[3rem]">
          {title.length > 50 ? `${title.substring(0, 50)}...` : title}
        </h3>

        {/* Text - Fixed 100 characters with ellipsis */}
        <p className="text-gray-600 text-sm text-right">
          {text.length > 75 ? `${text.substring(0, 75)}...` : text}
        </p>
      </div>

      {/* Centered Read More Button */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span
          onClick={(e) => {
            e.stopPropagation();
            navigate(link);
          }}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-white/20 rounded-full backdrop-blur-sm border border-white/30 hover:bg-white/30 transition-colors"
        >
          اقرأ المزيد
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5 mr-1 rtl:rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </span>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        show={showDeleteConfirmation}
        onClose={() => setShowDeleteConfirmation(false)}
        onConfirm={handleDeleteConfirm}
        message="هل أنت متأكد أنك تريد حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء."
      />
    </div>
  );
};

export default ImageTitleTextCard;

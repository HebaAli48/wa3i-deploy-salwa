import React, { useState, useEffect } from "react";
import { translations } from "../utils/localization";
import { eventRegister } from "../apis/eventApi";

const RegisterNowCard = ({
  image,
  text,
  title,
  status,
  onClick,
  date,
  id,
  registeredUsers = [], // Array of user IDs who registered for this event
}) => {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check if user is registered when component mounts or props change
  useEffect(() => {
    const userId = localStorage.getItem("userId");

    setIsRegistered(registeredUsers.includes(userId));
  }, [registeredUsers]);
  useEffect(() => {
    console.log(isRegistered);
    console.log(registeredUsers);
  }, [isRegistered]);

  const handleRegisterClick = async (e) => {
    e.stopPropagation();
    if (isRegistered || isLoading) return;

    setIsLoading(true);
    try {
      const result = await eventRegister(id);
      console.log("Registration successful:", result);
      setIsRegistered(true);
      // In a real app, you might want to update the parent component's state here
      // or use a state management solution to update the registeredUsers array
    } catch (error) {
      console.error("Registration failed:", error);
      // Optionally show error message to user
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      onClick={onClick}
      className="relative w-ful max-w-[400px] mx-2 h-[500px]  rounded-[20px] border border-gray-200 shadow-md overflow-hidden hover:scale-[101%] transition-transform duration-200 cursor-pointer"
    >
      <div className="flex flex-col bg-white h-full">
        {/* Image Section with Overlay */}
        <div className="relative">
          <img
            src={image}
            alt={title}
            className="w-full h-[250px] object-cover"
          />

          {/* Show different overlays based on status and registration */}
          {status !== "registering" ? (
            <div className="absolute bottom-0 left-0 right-0 bg-slate-500/80 text-white py-4 flex justify-center items-center">
              <span className="font-semibold text-sm">{date}</span>
              <span className="font-medium text-sm">
                :{translations.registerStartIn}
              </span>
            </div>
          ) : isRegistered ? (
            <div className="absolute bottom-0 left-0 right-0 bg-green-600/80 text-white py-4 flex justify-center items-center">
              <span className="font-semibold text-sm">
                {/* {translations.registered} */}تم التسجيل
              </span>
            </div>
          ) : (
            <button
              onClick={handleRegisterClick}
              disabled={isLoading}
              className={`absolute bottom-0 left-0 right-0 ${
                isLoading ? "bg-blue-900/80" : "bg-blue-700/80"
              } text-white px-4 py-4 flex justify-center items-center hover:scale-[103%] transition-transform`}
            >
              <span
                className={`font-semibold text-sm ${
                  !isLoading && "animate-bounce"
                }`}
              >
                {isLoading
                  ? translations.registering
                  : translations.registerNow}
              </span>
            </button>
          )}
        </div>

        {/* Description Text */}
        <div className="p-5 bg-white flex-grow h-[150px]">
          <p className="text-right text-[15px] leading-[24px] line-clamp-3 text-gray-700">
            {text}
          </p>
        </div>

        {/* Footer with Title */}
        <div className="bg-secondary p-4 rounded-b-[20px] h-[100px]">
          <p className="text-white text-right text-xl font-bold mb-2">
            {title}
          </p>
          {/* Show registered badge if user is registered */}
          {isRegistered && (
            <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              {/* {translations.registered} */}
              تم التسجيل
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterNowCard;

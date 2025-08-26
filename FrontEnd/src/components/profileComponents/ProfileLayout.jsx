import React, { useState } from "react";
import { Outlet, NavLink, useLocation, useParams } from "react-router-dom";
import useAuthenticate from "../../utils/useAuthenticate";

const ProfileLayout = () => {
  const { id } = useParams();
  const location = useLocation();
  const { isAdmin, isEDITOR } = useAuthenticate();

  const tabs = [
    {
      id: "profile",
      label: "بياناتى",
      path: `/profile/${id}`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
    },
    (!isAdmin || !isEDITOR) && {
      id: "events",
      label: "فعالياتى",
      path: `/profile/${id}/events`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    (!isAdmin || !isEDITOR) && {
      id: "courses",
      label: "كورساتى",
      path: `/profile/${id}/courses`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen pt-10 ">
      {/* Vertical tabs container */}
      {!isAdmin && (
        <div className="w-full md:w-[20vw]   border-gray-200">
          <div className=" sticky top-10 ">
            <nav className="space-y-2 flex flex-col  w-full ">
              {tabs.filter(Boolean).map((tab) => (
                <NavLink
                  key={tab.id}
                  to={tab.path}
                  end={tab.id === "profile"}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600 font-medium"
                        : "text-gray-600 hover:bg-gray-100"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <span>{tab.icon}</span>
                        <span className={isActive ? "font-semibold" : ""}>
                          {tab.label}
                        </span>
                      </div>
                      {isActive && (
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className={`${isAdmin ? "w-full" : "w-full md:w-[80vw]"}`}>
        <div className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="  p-6">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;

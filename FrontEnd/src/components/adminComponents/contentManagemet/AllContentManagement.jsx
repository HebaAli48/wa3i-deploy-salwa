import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AllContentManagement = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeOperation, setActiveOperation] = useState("create");

  // All content types with their icons
  const contentTypes = [
    {
      id: "important-topics",
      label: "مواضيع هامة",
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
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      id: "events",
      label: "الفعاليات",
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
    {
      id: "guidance",
      label: "الدالة الارشادية",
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
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
    },
    {
      id: "interactive-tools",
      label: "أدوات نوعية تفاعلية",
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
            d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
          />
        </svg>
      ),
    },
    {
      id: "training-courses",
      label: "كورسات تدريبية",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
          />
        </svg>
      ),
    },
    {
      id: "safety-guides",
      label: "ادلة واعي للأمان",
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
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      id: "research",
      label: "الدراسات والأبحاث",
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
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
  ];

  // useEffect to read the path and set the active operation
  useEffect(() => {
    // Check if we're returning from a specific operation page
    // Look for operation in location.state (passed when navigating back)
    if (location.state && location.state.operation) {
      setActiveOperation(location.state.operation);
    } else {
      // Parse the current URL to determine if there's a stored operation preference
      const pathParts = location.pathname.split("/");

      // Check if we have a stored preference in localStorage
      const storedOperation = localStorage.getItem("lastContentOperation");

      if (
        storedOperation &&
        ["create", "edit", "activation"].includes(storedOperation)
      ) {
        setActiveOperation(storedOperation);
      } else {
        // Default to 'create' if no preference is found
        setActiveOperation("create");
      }
    }
  }, [location]);

  const handleContentTypeClick = (contentTypeId) => {
    // Store the current operation in localStorage for persistence
    localStorage.setItem("lastContentOperation", activeOperation);

    // Navigate to the full path for the operation
    navigate(`/content-management/${contentTypeId}/${activeOperation}`, {
      state: { fromMainPage: true, operation: activeOperation },
    });
  };

  const handleOperationClick = (operation) => {
    setActiveOperation(operation);
    // Store the selected operation in localStorage
    localStorage.setItem("lastContentOperation", operation);
  };

  const getActionDescription = () => {
    return (
      {
        create: "إضافة محتوى جديد",
        edit: "تعديل المحتوى الحالي",
        activation: "تفعيل أو إيقاف التفعيل",
      }[activeOperation] || "إدارة المحتوى"
    );
  };

  return (
    <div className="flex flex-col h-full ">
      {/* Header Section */}
      <div className="px-6 pt-6 pb-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">نظام إدارة المحتوى</h1>
        <p className="text-sm text-gray-500 mt-1">
          يمكنك إضافة، تعديل أو حذف المحتوى من هنا
        </p>
      </div>

      {/* CRUD Operation Tabs */}
      <div className=" p-10  border-b-2 border-gray-100 bg-gray-50">
        <div className="grid grid-cols-3 gap-4">
          {/* Create Button */}
          <button
            onClick={() => handleOperationClick("create")}
            className={`
        px-4 py-3 rounded-xl transition-all duration-300 
        flex flex-col items-center justify-center
        border-2 hover:shadow-md
        ${
          activeOperation === "create"
            ? "bg-blue-50 border-blue-500 shadow-md"
            : "bg-white border-gray-200 hover:border-blue-300"
        }
      `}
          >
            <div
              className={`
        p-2 mb-2 rounded-full 
        ${
          activeOperation === "create"
            ? "bg-blue-100 text-blue-600"
            : "bg-gray-100 text-gray-600"
        }
      `}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <span
              className={`
        font-medium text-sm
        ${activeOperation === "create" ? "text-blue-700" : "text-gray-700"}
      `}
            >
              إضافة محتوى
            </span>
          </button>

          {/* Edit Button */}
          <button
            onClick={() => handleOperationClick("edit")}
            className={`
        px-4 py-3 rounded-xl transition-all duration-300 
        flex flex-col items-center justify-center
        border-2 hover:shadow-md
        ${
          activeOperation === "edit"
            ? "bg-green-50 border-green-500 shadow-md"
            : "bg-white border-gray-200 hover:border-green-300"
        }
      `}
          >
            <div
              className={`
        p-2 mb-2 rounded-full 
        ${
          activeOperation === "edit"
            ? "bg-green-100 text-green-600"
            : "bg-gray-100 text-gray-600"
        }
      `}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <span
              className={`
        font-medium text-sm
        ${activeOperation === "edit" ? "text-green-700" : "text-gray-700"}
      `}
            >
              تعديل محتوى
            </span>
          </button>

          {/* activation Button */}
          <button
            onClick={() => handleOperationClick("activation")}
            className={`
        px-4 py-3 rounded-xl transition-all duration-300 
        flex flex-col items-center justify-center
        border-2 hover:shadow-md
        ${
          activeOperation === "activation"
            ? "bg-red-50 border-red-500 shadow-md"
            : "bg-white border-gray-200 hover:border-red-300"
        }
      `}
          >
            <div
              className={`
        p-2 mb-2 rounded-full 
        ${
          activeOperation === "activation"
            ? "bg-red-100 text-red-600"
            : "bg-gray-100 text-gray-600"
        }
      `}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </div>
            <span
              className={`
        font-medium text-sm
        ${activeOperation === "activation" ? "text-red-700" : "text-gray-700"}
      `}
            >
              تفعيل أو إيقاف التفعيل{" "}
            </span>
          </button>
        </div>
      </div>

      {/* Content Type Cards Grid */}
      <div className="flex justify-center items-center w-full">
        <div className="p-6 w-4/5">
          <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-6">
            {contentTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => handleContentTypeClick(type.id)}
                className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300 border border-gray-200 hover:border-blue-200"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-3 bg-blue-100 rounded-full mb-4 text-blue-600">
                    {type.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {type.label}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    {getActionDescription()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllContentManagement;

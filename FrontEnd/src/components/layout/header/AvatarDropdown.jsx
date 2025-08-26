import React, { useState, useRef, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { getAssetUrl } from "../../../utils/CommonFunctions";
import { getUserInfo } from "../../../apis/userApi";
import useLogout from "../../../utils/useLogout";
import { userContext } from "../../../utils/ContextApis";
import ChangePasswordLink from "../../profileComponents/changePassword/ChangePasswordLink";
import { translations } from "../../../utils/localization";
import useAuthenticate from "../../../utils/useAuthenticate";

const AvatarDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const logout = useLogout();
  const { user, setUser, userUpdated, setUserUpdated } =
    useContext(userContext);
  const { isAdmin, isEDITOR } = useAuthenticate();

  const userId = localStorage.getItem("userId");

  const fetchUserData = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const response = await getUserInfo(userId);
      setUser(response.data.user);
      setProfilePic(getAssetUrl(response.data.user.profilePic));
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (userUpdated) {
      fetchUserData().then(() => setUserUpdated(false));
    }
  }, [userUpdated]);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    closeDropdown();
    navigate("/");
  };

  // Navigation items configuration
  const baseItems = [
    {
      id: 1,
      name: translations.profile,
      linkTo: `/profile/${user?._id}`,
    },
  ];

  const regularUserItems =
    !isAdmin && !isEDITOR
      ? [
          {
            id: 2,
            name: translations.myEvents,
            linkTo: `/profile/${user?._id}/events`,
          },
          {
            id: 3,
            name: translations.myCourses,
            linkTo: `/profile/${user?._id}/courses`,
          },
        ]
      : [];

  const adminEditorItems =
    isAdmin || isEDITOR
      ? [
          {
            id: 4,
            name: "dashBoard",
            linkTo: "/dashboard",
          },
          {
            id: 5,
            name: "ادارة المحتوى",
            linkTo: "/content-management",
          },
          {
            id: 6,
            name: "ادارة المستخدمين",
            linkTo: "/user-management/activation",
          },
        ]
      : [];

  const navigationItems = [
    ...baseItems,
    ...regularUserItems,
    ...adminEditorItems,
  ];

  if (!user) {
    return (
      <button
        onClick={() => navigate("/login")}
        className={`${
          loading
            ? "bg-gray-200 animate-pulse"
            : "bg-white text-primary font-bold focus:outline-none"
        } relative bottom-1 w-12 h-12 rounded-full`}
      >
        <img
          src="/default-avatar.png"
          alt="Login"
          className="w-full h-full object-cover rounded-full object-center"
        />
      </button>
    );
  }

  return (
    <div className="relative bottom-1" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-primary font-bold focus:outline-none"
        aria-label="User menu"
      >
        <img
          src={profilePic || "/default-avatar.png"}
          alt="User profile"
          className="w-full h-full object-cover rounded-full object-center"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/default-avatar.png";
          }}
        />
      </button>

      {isOpen && (
        <div className="absolute sm:-right-32 right-0 mt-21 w-48 bg-white rounded-md shadow-lg border-2 border-gray-200 py-1 z-50">
          <div className="px-4 py-2 border-b border-gray-200">
            <p className="text-sm text-gray-700">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>

          {/* Navigation Items */}
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                navigate(item.linkTo);
                closeDropdown();
              }}
              className="block w-full text-right px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              {item.name}
            </button>
          ))}

          {/* Change Password Option (if needed) */}
          {/* <ChangePasswordLink
            className="text-primary underline underline-offset-[6px] hover:text-blue-600 transition-colors duration-200"
            title={translations.doUWantChangePW}
          /> */}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="block w-full text-right px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-t border-gray-200"
          >
            {translations.logout}
          </button>
        </div>
      )}
    </div>
  );
};

export default AvatarDropdown;

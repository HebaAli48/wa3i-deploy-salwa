import React, { useState, useEffect, useRef, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams } from "react-router-dom";
import AvatarEditor from "react-avatar-editor";
import {
  editUserInfo,
  getUserInfo,
  userUploadProfilePicture,
} from "../../apis/userApi";
import { targetTypeToArabic, translations } from "../../utils/localization";
import Loading from "../UI/Loading";
import { getAllGovernorates } from "../../apis/governorateApi";
import { getAllTargetGroups } from "../../apis/targetGroupApi";
import { PencilIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import profileSchema from "../../models/profileSchema";
import { baseUrl } from "../../utils/localization";
import { useDispatch, useSelector } from "react-redux";
import Toastify from "../UI/Toastify";
import { getAssetUrl } from "../../utils/CommonFunctions";
import { userContext } from "../../utils/ContextApis";
import ChangePasswordLink from "./changePassword/ChangePasswordLink";
import useAuthenticate from "../../utils/useAuthenticate";

const ProfilePic = ({ profileFile, setProfile }) => {
  const fileInputRef = useRef(null);
  const editorRef = useRef(null);
  const [scale, setScale] = useState(1.2);
  const [isEditing, setIsEditing] = useState(false);
  const [originalImageFile, setOriginalImageFile] = useState(null);
  const [lastSavedScale, setLastSavedScale] = useState(1.2);
  const [position, setPosition] = useState({ x: 0.5, y: 0.5 });
  const [lastSavedPosition, setLastSavedPosition] = useState({
    x: 0.5,
    y: 0.5,
  });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const { userUpdated, setUserUpdated } = useContext(userContext);

  // Helper function to safely get image URL
  const getImageUrl = (file) => {
    if (!file) return null;

    if (typeof file === "string") {
      return file; // Already a URL or data URI
    }

    if (file instanceof Blob || file instanceof File) {
      try {
        return baseUrl.createObjectURL(file);
      } catch (error) {
        console.error("Error creating object URL:", error);
        // Fallback to FileReader if URL.createObjectURL fails
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(file);
        });
      }
    }

    return null;
  };

  // const uploadImageToServer = async (file) => {
  //   setIsUploading(true);
  //   setUploadError(null);

  //   try {
  //     const formData = new FormData();
  //     formData.append("profileImage", file);

  //     // Replace with your actual API endpoint
  //     const response = await fetch("/api/upload-profile-image", {
  //       method: "POST",
  //       body: formData,
  //       // headers will be set automatically for FormData
  //     });

  //     if (!response.ok) {
  //       throw new Error("Failed to upload image");
  //     }

  //     const result = await response.json();
  //     return result; // Assuming the server returns the new image URL
  //   } catch (error) {
  //     console.error("Error uploading image:", error);
  //     setUploadError(error.message);
  //     throw error;
  //   } finally {
  //     setIsUploading(false);
  //   }
  // };

  const handleImageChange = async (e) => {
    e.preventDefault();
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setPreviewUrl(reader.result);
          setOriginalImageFile(file);
          setIsEditing(true); // Go straight to editing mode for new images
          setScale(1.2);
          setLastSavedScale(1.2);
          setPosition({ x: 0.5, y: 0.5 });
          setLastSavedPosition({ x: 0.5, y: 0.5 });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = (e) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  const handleSave = async () => {
    if (!editorRef.current) return;

    try {
      setIsUploading(true);
      setUploadError(null);

      const canvas = editorRef.current.getImageScaledToCanvas();

      canvas.toBlob(async (blob) => {
        try {
          if (!blob) {
            throw new Error("Image blob is null");
          }

          const file = new File([blob], "profile.png", { type: "image/png" });
          const formData = new FormData();
          formData.append("file", file);
          const token = localStorage.getItem("token");
          const userId = localStorage.getItem("userId");

          formData.append("id", userId);

          // console.log("🚀 ~ canvas.toBlob ~ formData:", formData);
          const response = await userUploadProfilePicture(
            userId,
            token,
            formData
          );

          if (response.status === 200) {
            Toastify("success", response.data.message);
            setIsEditing(false);
            setUserUpdated(true);

            // Success - close modal or show success message
          }
        } catch (error) {
          setUploadError("فشل تحميل صورة الملف الشخصي");
          console.error("Upload error:", error);
        } finally {
          setIsUploading(false);
        }
      }, "image/png");
    } catch (error) {
      setUploadError("فشل في معالجة الصورة");
      setIsUploading(false);
      console.error("Image processing error:", error);
    }
  };

  const handleCancel = () => {
    if (originalImageFile) {
      setProfile(originalImageFile);
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(originalImageFile);
    }
    setIsEditing(false);
    setScale(lastSavedScale);
    setPosition(lastSavedPosition);
  };

  const startEditing = (e) => {
    e.preventDefault();
    if (originalImageFile) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(originalImageFile);
    }
    setIsEditing(true);
    setScale(lastSavedScale);
    setPosition(lastSavedPosition);
  };

  const handlePositionChange = (newPosition) => {
    setPosition(newPosition);
  };

  // Determine which image to display
  const displayImage = isEditing
    ? previewUrl
    : previewUrl || (profileFile ? getImageUrl(profileFile) : null);

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center gap-4">
      {uploadError && (
        <div className="w-full p-2 bg-red-100 text-red-700 rounded text-sm">
          Error: {uploadError}
        </div>
      )}

      <div className="w-[250px] h-[250px] relative rounded-full bg-gray-100 shadow-md flex items-center justify-center overflow-hidden group">
        {displayImage && (
          <>
            <AvatarEditor
              ref={editorRef}
              image={displayImage}
              width={300}
              height={300}
              border={0}
              color={[255, 255, 255, 0.6]}
              scale={isEditing ? scale : 1}
              rotate={0}
              borderRadius={150}
              className="rounded-full"
              position={isEditing ? position : { x: 0.5, y: 0.5 }}
              onPositionChange={handlePositionChange}
            />

            {!isEditing && profileFile && (
              <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                <button
                  onClick={handleUploadClick}
                  title="Change"
                  className="bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                      clipRule="evenodd"
                    />
                  </svg>{" "}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {isEditing && (
        <div className="w-full space-y-4 p-4 bg-gray-50 rounded-lg">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-700">
              <span>Zoom: {scale.toFixed(2)}</span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setScale(1.2);
                  setPosition({ x: 0.5, y: 0.5 });
                }}
                className="text-blue-600 hover:text-blue-800"
              >
                Reset
              </button>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="0.01"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleSave}
              type="button"
              disabled={isUploading}
              className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors ${
                isUploading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isUploading ? "Uploading..." : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              disabled={isUploading}
              className={`px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors ${
                isUploading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {!profileFile && !isEditing && (
        <button
          onClick={handleUploadClick}
          type="button"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow-md transition duration-200"
        >
          Upload Profile Picture
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
    </div>
  );
};

const UserProfile = () => {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [showGovDropdown, setShowGovDropdown] = useState(false);
  const [showInterestsDropdown, setShowInterestsDropdown] = useState(false);
  const [availableGovs, setAvailableGovs] = useState([]);
  const [availableInterests, setAvailableInterests] = useState([]);
  const govDropdownRef = useRef(null);
  const interestsDropdownRef = useRef(null);
  const dispatch = useDispatch();
  const { userUpdated, setUserUpdated } = useContext(userContext);
  const { isAdmin, isEDITOR } = useAuthenticate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(profileSchema),
  });

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Fetch user data
        const userResponse = await getUserInfo(id);
        const user = userResponse.data.user;
        // console.log("🚀 ~ fetchInitialData ~ user:", user);

        // Fetch available governments and interests
        const govsResponse = await getAllGovernorates();
        const interestsResponse = await getAllTargetGroups();

        setAvailableGovs(govsResponse.data.governorates);
        setAvailableInterests(interestsResponse.data.targetGroups);

        // Format the data for the form
        const formattedData = {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          mobile: user.mobile,
          nationalId: user.nationalId,
          birthdate: user.birthdate.split("T")[0],
          gender: user.gender,
          governorate: user.gov?._id || user.gov?.id, // Handle both _id and id
          userInterests: user.userInterests?.map((i) => i.id) || [],
        };

        setUserData(user);
        reset(formattedData);

        if (user.profilePic) {
          setProfileImage(getAssetUrl(user.profilePic));
          // setProfileImage(user.profilePic);
        }
      } catch (err) {
        setError("فشل تحميل بيانات المستخدم");
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInitialData();
    }
  }, [id, reset]);
  // useEffect(() => {
  //   console.log(userUpdated);
  // });

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close governorate dropdown if clicked outside
      if (
        govDropdownRef.current &&
        !govDropdownRef.current.contains(event.target)
      ) {
        setShowGovDropdown(false);
      }

      // Close interests dropdown if clicked outside
      if (
        interestsDropdownRef.current &&
        !interestsDropdownRef.current.contains(event.target)
      ) {
        setShowInterestsDropdown(false);
      }
    };

    // Attach event listener
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      // Reset form with current user data when canceling
      reset({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        mobile: userData.mobile,
        nationalId: userData.nationalId,
        birthdate: userData.birthdate.split("T")[0],
        gender: userData.gender,
        governorate: userData.gov?._id || userData.gov?.id,
        userInterests: userData.userInterests?.map((i) => i.id) || [],
      });
    }
  };

  const onSubmit = async (data) => {
    try {
      // console.log("Form Data Submitted:", data);

      // Prepare the updated data
      const updatedData = {
        ...data,
        birthdate: data.birthdate
          ? new Date(data.birthdate).toISOString()
          : null, // Safely handle birthdate
      };
      // console.log("🚀 ~ onSubmit ~ updatedData:", updatedData);

      const response = await editUserInfo(userData.id, updatedData);
      // console.log("Updated user from server:", response.data.updatedUser);
      // console.log("🚀 ~ onSubmit ~ response:", response);
      // console.log(response.data.updatedUser);
      // console.log(userInfo);

      if (response.status === 200) {
        setUserData({ ...response.data.updatedUser });
        // If we get here, the update was successful
        // Show success message
        Toastify("success", response.data.message); // Update local state
        setUserUpdated(true);

        setIsEditing(false);
        setError(null); // Clear any previous errors
      }
    } catch (error) {
      console.error("Update error:", error);

      // Handle different error cases
      const errorMessage =
        error.message ||
        error.response?.data?.message ||
        "فشل تحديث بيانات المستخدم";

      setError(errorMessage);

      // Show error to user
      Toastify("error", errorMessage);
    }
  };

  const handleInterestChange = (interestId) => {
    const currentInterests = watch("userInterests") || [];
    if (currentInterests.includes(interestId)) {
      setValue(
        "userInterests",
        currentInterests.filter((id) => id !== interestId)
      );
    } else {
      setValue("userInterests", [...currentInterests, interestId]);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>;
  }

  if (!userData) {
    return <div className="text-center py-8">لا توجد بيانات للمستخدم</div>;
  }

  return (
    <div className="m-2 p-6 bg-white rounded-lg shadow-md w-full">
      <div className="flex flex-col lg:flex-row  justify-center lg:items-center m-auto">
        {/* Profile Picture Section */}
        <div className="w-full lg:w-2/5  pb-5 lg:pb-0 mb-5 lg:mb-0 border-b-2 lg:border-b-0 border-gray-100 pe-5 flex flex-col justify-center items-center">
          <div className="flex justify-between items-center w-full mb-4">
            <h1 className="text-2xl font-bold text-gray-800">
              مرحباً بك يا {userData.firstName}
            </h1>
          </div>

          <ProfilePic profileFile={profileImage} setProfile={setProfileImage} />

          {/* <ProfilePic
            userProfile={userData?.profilePic}
            profileFile={profileImage}
            setProfile={setProfileImage}
            editable={isEditing}
          /> */}

          {/* Basic Info Section */}
          <div className="mt-4 space-y-4 bg-gray-50 w-full p-4 rounded-lg">
            {/* Government/Location */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium text-gray-700 flex items-center">
                  <MapPinIcon className="h-5 w-5 ml-1 text-gray-500" />
                  المحافظة:
                </label>
              </div>

              {isEditing ? (
                <div ref={govDropdownRef} className="relative">
                  <div className="relative">
                    <input
                      type="text"
                      readOnly
                      value={
                        availableGovs.find(
                          (g) =>
                            g._id === watch("governorate") ||
                            g.id === watch("governorate")
                        )?.name || ""
                      }
                      onClick={() => setShowGovDropdown(!showGovDropdown)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md cursor-pointer pr-10"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                  {showGovDropdown && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none">
                      {availableGovs.map((gov) => (
                        <div
                          key={gov._id || gov.id}
                          onClick={() => {
                            setValue("governorate", gov._id || gov.id);
                            setShowGovDropdown(false);
                          }}
                          className={`px-4 py-2 hover:bg-blue-50 cursor-pointer ${
                            watch("governorate") === (gov._id || gov.id)
                              ? "bg-blue-100"
                              : ""
                          }`}
                        >
                          {gov.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="px-4 py-2 bg-gray-50 rounded-md">
                  {userData.gov?.country.name} - {userData.gov?.name}
                </p>
              )}
            </div>

            {/* Interests Section */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  الاهتمامات
                </label>
              </div>

              {isEditing ? (
                <div ref={interestsDropdownRef} className="relative">
                  {/* Dropdown Trigger */}
                  <div
                    onClick={() =>
                      setShowInterestsDropdown(!showInterestsDropdown)
                    }
                    className={`px-4 py-2 border ${
                      showInterestsDropdown
                        ? "border-blue-500 ring-2 ring-blue-200"
                        : "border-gray-300 hover:border-gray-400"
                    } rounded-md cursor-pointer min-h-10 flex justify-between items-center transition-all duration-150 bg-white`}
                  >
                    {(watch("userInterests") || []).length > 0 ? (
                      <div className="flex flex-wrap gap-2 flex-1">
                        {availableInterests
                          .filter((i) =>
                            (watch("userInterests") || []).includes(i.id)
                          )
                          .map((interest) => (
                            <span
                              key={interest.id}
                              className="px-2.5 py-1 text-xs rounded-full flex items-center"
                              style={{
                                backgroundColor: `${interest.color}20`, // Add opacity
                                color: interest.color,
                                border: `1px solid ${interest.color}`,
                              }}
                            >
                              {targetTypeToArabic[interest.type]}
                            </span>
                          ))}
                      </div>
                    ) : (
                      <span className="text-gray-400 flex-1">
                        اضغط لاختيار الاهتمامات
                      </span>
                    )}
                    <ChevronDownIcon
                      className={`h-5 w-5 text-gray-500 transition-transform ${
                        showInterestsDropdown ? "transform rotate-180" : ""
                      }`}
                    />
                  </div>

                  {/* Dropdown Menu */}
                  {showInterestsDropdown && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 max-h-60 overflow-auto">
                      {availableInterests.map((interest) => (
                        <div
                          key={interest.id}
                          onClick={() => handleInterestChange(interest.id)}
                          className={`px-3 py-2 hover:bg-gray-50 cursor-pointer flex items-center ${
                            (watch("userInterests") || []).includes(interest.id)
                              ? "bg-blue-50"
                              : ""
                          }`}
                        >
                          <div
                            className="h-4 w-4 rounded border flex items-center justify-center mr-3"
                            style={{
                              backgroundColor: (
                                watch("userInterests") || []
                              ).includes(interest.id)
                                ? interest.color
                                : "transparent",
                              borderColor: interest.color,
                            }}
                          >
                            {(watch("userInterests") || []).includes(
                              interest.id
                            ) && (
                              <svg
                                className="h-3 w-3 text-white "
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </div>
                          <span className="flex-1 text-sm px-2">
                            {targetTypeToArabic[interest.type]}
                          </span>
                          {/* <span
                            className="h-3 w-3 rounded-full ml-2"
                            style={{ backgroundColor: interest.color }}
                          /> */}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* View Mode */
                <div className="px-4 py-3 bg-gray-50 rounded-md">
                  {userData.userInterests?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {userData.userInterests.map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-xs font-medium rounded-full flex items-center"
                          style={{
                            backgroundColor: `${interest.color}20`,
                            color: interest.color,
                            border: `1px solid ${interest.color}`,
                          }}
                        >
                          {targetTypeToArabic[interest.type]}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      لا توجد اهتمامات محددة
                    </p>
                  )}
                </div>
              )}
            </div>
            {/* change password  Section */}
            <ChangePasswordLink
              className={
                "text-primary underline underline-offset-[6px] hover:text-blue-600 transition-colors duration-200"
              }
              title={translations.doUWantChangePW}
            />
          </div>
        </div>

        <div className="w-full lg:w-4/5  ps-5 border-r-0 lg:border-r-2 border-gray-100">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 gap-6">
              {/* Other Fields in 2-column grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: "firstName", label: "الاسم الأول", type: "text" },
                  { name: "lastName", label: "الاسم الأخير", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.label}
                    </label>
                    {isEditing ? (
                      <>
                        <input
                          type={field.type}
                          {...register(field.name)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors[field.name] && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors[field.name].message}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="px-4 py-2 bg-gray-50 rounded-md">
                        {field.type === "date"
                          ? new Date(userData[field.name]).toLocaleDateString(
                              "ar-EG"
                            )
                          : userData[field.name]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Email Field - Full width */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  البريد الإلكتروني
                </label>
                {isEditing ? (
                  <>
                    <input
                      type="email"
                      {...register("email")}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="px-4 py-2 bg-gray-50 rounded-md">
                    {userData.email}
                  </p>
                )}
              </div>
              {/* Other Fields in 2-column grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    name: "mobile",
                    label: "رقم الهاتف",
                    type: "text",
                    pattern: "^[0-9]{11}$",
                    title: "يجب أن يتكون رقم الهاتف من 11 رقمًا",
                    maxLength: 11,
                  },
                  {
                    name: "nationalId",
                    label: "الرقم القومي",
                    type: "text",
                    pattern: "^[0-9]{14}$",
                    title: "يجب أن يتكون الرقم القومي من 14 رقمًا",
                    maxLength: 14,
                  },
                  { name: "birthdate", label: "تاريخ الميلاد", type: "date" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.label}
                    </label>
                    {isEditing ? (
                      <>
                        <input
                          type={field.type}
                          {...register(field.name, {
                            required: `${field.label} مطلوب`,
                            pattern: field.pattern
                              ? {
                                  value: new RegExp(field.pattern),
                                  message: field.title,
                                }
                              : undefined,
                            maxLength: field.maxLength
                              ? {
                                  value: field.maxLength,
                                  message: `${field.label} يجب أن يكون ${field.maxLength} أرقام`,
                                }
                              : undefined,
                          })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          maxLength={field.maxLength}
                          inputMode={
                            field.type === "text" ? "numeric" : undefined
                          }
                        />
                        {errors[field.name] && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors[field.name].message}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="px-4 py-2 bg-gray-50 rounded-md">
                        {field.type === "date"
                          ? new Date(userData[field.name]).toLocaleDateString(
                              "ar-EG"
                            )
                          : userData[field.name]}
                      </p>
                    )}
                  </div>
                ))}

                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    النوع
                  </label>
                  {isEditing ? (
                    <>
                      <select
                        {...register("gender", { required: "النوع مطلوب" })}
                        className="w-full px-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">اختر النوع</option>
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                      </select>
                      {errors.gender && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.gender.message}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="px-4 py-2 bg-gray-50 rounded-md">
                      {userData.gender}
                    </p>
                  )}
                </div>
              </div>

              {/* Role (non-editable) */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  الدور
                </label>
                <p className="px-4 py-2 bg-gray-50 rounded-md capitalize">
                  {userData.roleId?.type}
                </p>
              </div>

              {/* Account Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    تاريخ الإنشاء
                  </label>
                  <p className="px-4 py-2 bg-gray-50 rounded-md">
                    {new Date(userData.createdAt).toLocaleString("ar-EG")}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    آخر تحديث
                  </label>
                  <p className="px-4 py-2 bg-gray-50 rounded-md">
                    {new Date(userData.updatedAt).toLocaleString("ar-EG")}
                  </p>
                </div>
              </div>

              {/* Save Button */}
              {!isAdmin && (
                <div className="flex justify-end mt-8 gap-10">
                  <button
                    type="button"
                    onClick={handleEditToggle}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
                  >
                    {isEditing ? (
                      <>
                        <XMarkIcon className="h-5 w-5 ml-1" />
                        إلغاء
                      </>
                    ) : (
                      <>
                        <PencilIcon className="h-5 w-5 ml-1" />
                        تعديل
                      </>
                    )}
                  </button>

                  {isEditing && (
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      حفظ التغييرات
                    </button>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

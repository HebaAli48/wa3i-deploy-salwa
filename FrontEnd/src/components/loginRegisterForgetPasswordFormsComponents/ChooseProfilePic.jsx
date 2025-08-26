// import React, { useState } from "react";
// import ProfilePic from "./ProfilePic";
// import Button from "../Button";

// const ChooseProfilePic = ({ closeModal }) => {
//   const [profile, setProfile] = useState(
//     "https://i.pinimg.com/736x/68/69/7e/68697ed39e4b7df530c3a61c1853b81a.jpg"
//   );
//   const handleCloseModal = () => {
//     closeModal();
//   };
//   return (
//     <>
//       <div className="relative w-[75vw] sm:w-[60vw] lg:w-[45vw] h-[75vh] my-3 max-h-screen overflow-y-auto overflow-x-hidden m-auto">
//         <div className="relative flex flex-col gap-2 items-center  ">
//           {/* <div
//             onClick={closeModal}
//             className="absolute right-5 top-2 cursor-pointer w-8 h-8 flex items-center justify-center text-[30px] hover:bg-secondary hover:text-white text-primary rounded-full p-1 bg-white"
//           >
//             {" "}
//             X{" "}
//           </div> */}
//           <p className="  font-normal text-[34px] text-primary text-center mt-2">
//             أختيار الصورة الشخصية{" "}
//           </p>
//           <div className=" flex flex-col   w-[80%] mx-auto">
//             <ProfilePic profile={profile} setProfile={setProfile} />{" "}
//             <div className="flex flex-col gap-2 w-full">
//               <Button
//                 className={` font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white`}
//               >
//                 حفظ
//               </Button>
//               <Button
//                 onClick={closeModal}
//                 className={` font-bold text-[18px] rounded-3xl py-2 px-10 bg-gray-500 text-white`}
//               >
//                 تخطى
//               </Button>
//             </div>
//           </div>
//           {/* Pass setter function as prop */}{" "}
//         </div>
//       </div>
//     </>
//   );
// };

// export default ChooseProfilePic;

import React, { useState, useRef } from "react";
import AvatarEditor from "react-avatar-editor";
import Button from "../Button";
import { userUploadProfilePicture } from "../../apis/userApi";
import Toastify from "../UI/Toastify";

const ChooseProfilePic = ({ handleIndex, closeModal, userId, token }) => {
  const fileInputRef = useRef(null);
  const editorRef = useRef(null);
  const [scale, setScale] = useState(1.2);
  const [position, setPosition] = useState({ x: 0.5, y: 0.5 });
  const [previewUrl, setPreviewUrl] = useState(
    "https://i.pinimg.com/736x/68/69/7e/68697ed39e4b7df530c3a61c1853b81a.jpg"
  );
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setPreviewUrl(reader.result);
          setIsEditing(true);
          setScale(1.2);
          setPosition({ x: 0.5, y: 0.5 });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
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
          formData.append("id", userId);

          console.log("🚀 ~ canvas.toBlob ~ formData:", formData);
          const response = await userUploadProfilePicture(
            userId,
            token,
            formData
          );

          if (response.status === 200) {
            Toastify("success", response.data.message);

            // Success - close modal or show success message
            closeModal();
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
    // Reset to default image
    setPreviewUrl(
      "https://i.pinimg.com/736x/68/69/7e/68697ed39e4b7df530c3a61c1853b81a.jpg"
    );
    setIsEditing(false);
  };

  const handlePositionChange = (newPosition) => {
    setPosition(newPosition);
  };

  return (
    <div className="relative w-[75vw] sm:w-[60vw] lg:w-[45vw] h-[75vh] my-3 max-h-screen overflow-y-auto overflow-x-hidden m-auto">
      <div className="relative flex flex-col gap-2 items-center">
        <p className="font-normal text-[34px] text-primary text-center mt-2">
          أختيار الصورة الشخصية
        </p>

        <div className="flex flex-col w-[80%] mx-auto items-center gap-4">
          {uploadError && (
            <div className="w-full p-2 bg-red-100 text-red-700 rounded text-sm text-center">
              Error: {uploadError}
            </div>
          )}

          <div className="w-[300px] h-[300px] relative rounded-full bg-gray-100 shadow-md flex items-center justify-center overflow-hidden group">
            <AvatarEditor
              ref={editorRef}
              image={previewUrl}
              width={300}
              height={300}
              border={0}
              color={[255, 255, 255, 0.6]}
              scale={isEditing ? scale : 1}
              rotate={0}
              borderRadius={150}
              position={isEditing ? position : { x: 0.5, y: 0.5 }}
              onPositionChange={handlePositionChange}
            />

            {!isEditing && (
              <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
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
                  </svg>
                </button>
              </div>
            )}
          </div>

          {isEditing && (
            <div className="w-full space-y-4 p-4 bg-gray-50 rounded-lg">
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-700">
                  <span>Zoom: {scale.toFixed(2)}</span>
                  <button
                    onClick={() => {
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
            </div>
          )}

          <div className="flex flex-col gap-2 w-full">
            {isEditing ? (
              <>
                <Button
                  onClick={handleSave}
                  disabled={isUploading}
                  className={`font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white ${
                    isUploading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isUploading ? "جاري الحفظ..." : "حفظ"}
                </Button>
                <Button
                  onClick={handleCancel}
                  className="font-bold text-[18px] rounded-3xl py-2 px-10 bg-gray-500 text-white"
                >
                  إلغاء
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={handleUploadClick}
                  className="font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white"
                >
                  تغيير الصورة
                </Button>
                <Button
                  onClick={closeModal}
                  className="font-bold text-[18px] rounded-3xl py-2 px-10 bg-gray-500 text-white"
                >
                  تخطى
                </Button>
              </>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default ChooseProfilePic;

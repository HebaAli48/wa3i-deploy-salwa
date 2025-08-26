import React, { useRef, useState, useEffect } from "react";
import AvatarEditor from "react-avatar-editor";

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

  // Helper function to safely get image URL
  const getImageUrl = (file) => {
    if (!file) return null;

    if (typeof file === "string") {
      return file; // Already a URL or data URI
    }

    if (file instanceof Blob || file instanceof File) {
      try {
        return URL.createObjectURL(file);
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

  const handleImageChange = (e) => {
    e.preventDefault();
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setPreviewUrl(reader.result);
          setProfile(file);
          setOriginalImageFile(file);
          setIsEditing(false);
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
    if (editorRef.current) {
      const canvas = editorRef.current.getImageScaledToCanvas();
      canvas.toBlob(async (blob) => {
        const file = new File([blob], profileFile?.name || "profile.png", {
          type: "image/png",
        });
        setProfile(file);

        // Use FileReader as a fallback for creating preview URL
        const reader = new FileReader();
        reader.onload = () => {
          setPreviewUrl(reader.result);
        };
        reader.readAsDataURL(blob);

        setLastSavedScale(scale);
        setLastSavedPosition(position);
        setIsEditing(false);
      }, "image/png");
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

  const handleRemove = (e) => {
    e.preventDefault();
    setProfile(null);
    setOriginalImageFile(null);
    setPreviewUrl(null);
    setIsEditing(false);
    setScale(1.2);
    setLastSavedScale(1.2);
    setPosition({ x: 0.5, y: 0.5 });
    setLastSavedPosition({ x: 0.5, y: 0.5 });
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
      <div className="w-[300px] h-[300px] relative rounded-full bg-gray-100 shadow-md flex items-center justify-center overflow-hidden group">
        {displayImage ? (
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
                  onClick={startEditing}
                  title="Zoom"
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
                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                      clipRule="evenodd"
                    />
                    <path d="M11 7a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" />
                  </svg>{" "}
                </button>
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
                <button
                  onClick={handleRemove}
                  title="Remove"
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
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>{" "}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm relative">
            <img
              src="https://i.pinimg.com/736x/68/69/7e/68697ed39e4b7df530c3a61c1853b81a.jpg"
              alt="Selected"
              className="relative w-full h-full object-cover opacity-55"
            />
            <span className="absolute">No Image Selected</span>
          </div>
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
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      )}

      {!profileFile && (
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

export default ProfilePic;

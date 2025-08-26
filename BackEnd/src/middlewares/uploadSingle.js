const multer = require("multer");
const fs = require("fs");
const path = require("path");
const AppError = require("../utils/AppError");
const { deleteFile } = require("../utils/commonUsedFunctions");

// Function to create the multer upload middleware with a dynamic folder
function createUploadMiddleware(folderName, secondFolder = "") {
  // console.log("🚀 ~ createUploadMiddleware ~ secondFolder:", secondFolder);

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      // console.log("🚀 ~ createUploadMiddleware ~ secondFolder:", req.body);
      const basePath = path.join("uploads", folderName);

      const requiredImagePath =
        secondFolder && req.params[secondFolder]
          ? path.join(basePath, req.params[secondFolder])
          : basePath;
      // console.log(
      //   "🚀 ~ createUploadMiddleware ~ requiredImagePath:",
      //   requiredImagePath
      // );

      fs.mkdirSync(requiredImagePath, { recursive: true });
      cb(null, requiredImagePath);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname).toLowerCase();
      const fileName = `${uniqueSuffix}${ext}`;
      cb(null, fileName);
    },
  });

  const upload = multer({
    storage,
    limits: {
      fileSize: 5 * 1024 * 1024, // 5 MB
    },
    fileFilter: function (req, file, cb) {
      if (file.size > 5 * 1024 * 1024) {
        return cb(new AppError("wrong image size", 400), false);
      }
      checkFileType(file, cb);
    },
  }).single("file");

  return (req, res, next) => {
    upload(req, res, (err) => {
      // Construct uploaded file path if it exists
      const uploadedFilePath =
        req.file &&
        path.join(
          __dirname,
          "../../",
          req.file.path // full path from multer
        );

      // If multer error or validation error
      if (err) {
        if (req.file && fs.existsSync(uploadedFilePath)) {
          deleteFile(uploadedFilePath);
        }

        if (err instanceof multer.MulterError) {
          if (
            err.code === "LIMIT_UNEXPECTED_FILE" ||
            err.code === "LIMIT_FILE_SIZE"
          ) {
            return next(new AppError("wrong image size", 400));
          }
        }

        return next(err);
      }

      //   // If no file was uploaded
      //   if (!req.file) {
      //     return next(new AppError("Image file is required", 400));
      //   }

      next();
    });
  };
}

// Function to check the file type
function checkFileType(file, cb) {
  const allowedImageTypes = /jpeg|jpg|png|gif|webp|avif/;
  const isImage = allowedImageTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  if (!isImage) {
    return cb(new AppError("not image", 400), false);
  }
  cb(null, true);
}

// Exported middleware generator
function uploadSingleToFolder(folderName, secondFolder = "") {
  return createUploadMiddleware(folderName, secondFolder);
}

module.exports = {
  uploadSingleToFolder,
};

const multer = require("multer");
const fs = require("fs");
const path = require("path");
const AppError = require("../utils/AppError");
const { deleteFile } = require("../utils/commonUsedFunctions");

// Function to create the multer upload middleware with a dynamic folder
function createUploadMiddleware(folderName, secondFolder, Length) {
  console.log("Creating upload middleware with:", {
    folderName,
    secondFolder,
    Length,
  });

  // Use memory storage instead of disk storage
  const storage = multer.memoryStorage();

  // Create the Multer instance with defined storage and additional limits
  const upload = multer({
    storage: storage,
    limits: {
      fileSize: 1000 * 1024, // 1000 KB limit
    },
    fileFilter: function (req, file, cb) {
      // Check file type
      checkFileType(file, cb);
    },
  }).array("files", Length); // This sets the max number of files

  return (req, res, next) => {
    console.log("Upload middleware executing");
    console.log("Initial req.body:", req.body);

    upload(req, res, (err) => {
      if (err) {
        console.log("Upload error:", err);

        if (err instanceof multer.MulterError) {
          if (err.code === "LIMIT_UNEXPECTED_FILE") {
            return next(new AppError(`Maximum ${Length} files allowed`, 400));
          } else if (err.code === "LIMIT_FILE_SIZE") {
            return next(new AppError("wrong image size", 400));
          } else if (err.code === "LIMIT_FILE_COUNT") {
            return next(new AppError(`Maximum ${Length} files allowed`, 400));
          }
        }
        return next(err);
      }

      console.log(
        "Files uploaded to memory:",
        req.files ? req.files.length : 0
      );
      console.log("Request body after multer:", req.body);

      // Additional check for the number of files
      if (!req.files || req.files.length === 0) {
        return next(new AppError("At least one file is required", 400));
      }

      if (req.files.length > Length) {
        return next(new AppError(`Maximum ${Length} files allowed`, 400));
      }

      // Now save files to disk with proper folder structure
      try {
        const savedFiles = [];

        for (const file of req.files) {
          // Check file size
          if (file.size > 1000 * 1024) {
            return next(new AppError("wrong image size", 400));
          }

          // Build the path
          const basePath = path.join("uploads", folderName);
          let finalPath = basePath;

          // If secondFolder is passed, create nested folder from req.body[secondFolder]
          if (secondFolder && req.body && req.body[secondFolder]) {
            console.log(
              `Using ${secondFolder} from request body:`,
              req.body[secondFolder]
            );
            finalPath = path.join(basePath, req.body[secondFolder]);
          }

          console.log("Final upload path:", finalPath);

          // Create directories recursively if they don't exist
          fs.mkdirSync(finalPath, { recursive: true });

          // Generate a unique filename
          const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1e9);
          const ext = path.extname(file.originalname).toLowerCase();
          const fileName = `${uniqueSuffix}${ext}`;
          const fullPath = path.join(finalPath, fileName);

          // Write the file to disk
          fs.writeFileSync(fullPath, file.buffer);

          // Update file object with path information
          file.filename = fileName;
          file.path = fullPath;
          file.destination = finalPath;

          savedFiles.push(file);
          console.log("File saved:", fullPath);
        }

        // Replace req.files with the saved files info
        req.files = savedFiles;

        next();
      } catch (saveError) {
        console.error("Error saving files:", saveError);
        return next(saveError);
      }
    });
  };
}

// Function to check the file type
function checkFileType(file, cb) {
  // Allowed image filetypes
  const allowedImageTypes = /jpeg|jpg|png|gif|webp|avif/;
  // Check if the uploaded file is an image based on its extension
  const isImage = allowedImageTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (!isImage) {
    // If it's not an image, trigger an error
    return cb(new AppError("not image", 400), false);
  }

  // If it's an image, proceed with accepting the file
  return cb(null, true);
}

// Custom middleware to use the upload middleware with the desired folder
function uploadToFolder(folderName, secondFolder, Length) {
  console.log(
    "🚀 ~ uploadToFolder ~ folderName, secondFolder, Length:",
    folderName,
    secondFolder,
    Length
  );
  return createUploadMiddleware(folderName, secondFolder, Length);
}

// Exporting the function to create the multer upload middleware
module.exports = {
  uploadToFolder,
};

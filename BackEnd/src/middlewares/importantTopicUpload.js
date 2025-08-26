const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto"); // Node's built-in crypto module for better randomness

// Generate a secure random filename
const generateRandomFilename = (bytes = 32) => {
  return crypto.randomBytes(bytes).toString("hex");
};

// Create folders if they don't exist
const ensureDirectoryExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// File type filter (unchanged from your original)
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/svg+xml",
    "image/bmp",
    "image/tiff",
    "image/x-icon",
    "image/vnd.microsoft.icon",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new multer.MulterError(
        "LIMIT_UNEXPECTED_FILE",
        `Unsupported file type: ${file.mimetype}`
      )
    );
  }
};

// Configure storage with improved filename generation
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folder = "uploads/important-topics/";

    if (file.fieldname === "cover[image]") {
      folder += "cover-images";
    } else if (file.fieldname.includes("[image]")) {
      folder += "section-images";
    } else if (file.fieldname.includes("[file]")) {
      folder += "section-files";
    } else {
      folder += "others";
    }

    ensureDirectoryExists(folder);
    cb(null, folder);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const randomName = generateRandomFilename();
    cb(null, `${randomName}${ext}`);
  },
});

// Create the upload middleware
const importantTopicUpload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).any();

// Middleware wrapper with error handling (unchanged)
const handleImportantTopicUpload = (req, res, next) => {
  importantTopicUpload(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        let message = "File upload error";
        switch (err.code) {
          case "LIMIT_FILE_SIZE":
            message = "File too large. Maximum size is 10MB.";
            break;
          case "LIMIT_UNEXPECTED_FILE":
            message = "Invalid file field or type";
            break;
          default:
            message = `Upload error: ${err.message}`;
        }
        return res.status(400).json({ error: message });
      }
      return res.status(500).json({ error: "Server error during file upload" });
    }

    if (req.files) {
      const processedFiles = {};
      req.files.forEach((file) => {
        processedFiles[file.fieldname] = file;
      });
      req.files = processedFiles;
    }

    next();
  });
};

module.exports = handleImportantTopicUpload;

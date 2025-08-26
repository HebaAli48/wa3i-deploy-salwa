const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create folders if they don't exist
const ensureDirectoryExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folder = "";

    if (file.fieldname === "image") {
      folder = "uploads/topics/images";
    } else if (file.fieldname === "file") {
      folder = "uploads/topics/files";
    } else {
      folder = "uploads/topics/others";
    }

    ensureDirectoryExists(folder);
    cb(null, folder);
  },

  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

// File type filter
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    // Image formats
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/svg+xml",
    "image/bmp",
    "image/tiff",
    "image/x-icon",
    "image/vnd.microsoft.icon",

    // Document formats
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
        `${file.fieldname} has unsupported file type: ${file.mimetype}`
      )
    );
  }
};

// Setup multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
}).fields([
  { name: "image", maxCount: 1 },
  { name: "file", maxCount: 1 },
]);

// Combined middleware (upload + error handling)
const uploadImageOrFile = (req, res, next) => {
  upload(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      let message = "";

      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          message = "❌ File too large. Maximum size is 10MB.";
          break;
        case "LIMIT_UNEXPECTED_FILE":
          message = `❌ too many fiels`;
          break;
        default:
          message = "❌ Upload error: " + err.message;
      }

      return res.status(400).json({ error: message });
    } else if (err) {
      return res
        .status(500)
        .json({ error: "❌ Server error during file upload." });
    }

    next(); // All good, proceed to controller
  });
};

module.exports = uploadImageOrFile;

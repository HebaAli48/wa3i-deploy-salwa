const multer = require("multer");
const fs = require("fs").promises;
const path = require("path");
const Event = require("../models/Event");
const AppError = require("../utils/AppError");

// Define storage configuration for multer
const storage = multer.diskStorage({
  destination: async function (req, file, cb) {
    const { id } = req.params;

    const foundEvent = await Event.findById(id);

    if (!foundEvent) {
      return cb(new AppError(`Event ${id} is not found`, 404), false);
    }

    const { Category } = foundEvent;
    try {
      const eventImagePath = `./media/events/${Category}`;
      await fs.mkdir(eventImagePath, { recursive: true });

      cb(null, eventImagePath);
    } catch (error) {
      cb(new AppError("Error in file destination", 500), false);
    }
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, Category + "-" + uniqueSuffix + ".png");
  },
});

// Create the Multer instance with defined storage and additional limits
const uploadaddToEventImages = multer({
  storage: storage,
  limits: {
    fileSize: 15000000, // 150 KB for a 1080x1080 JPG 90
  },
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb); // Invoking a function to check file type
  },
}).array("additionImages");

// Function to check the file type
function checkFileType(file, cb) {
  const allowedImageTypes = /jpeg|jpg|png|gif/;
  const isImage = allowedImageTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (!isImage) {
    cb(new AppError("Only image files are allowed!", 404), false);
  } else {
    cb(null, true);
  }
}

// Exporting the configured Multer instance
module.exports = {
  uploadaddToEventImages,
};

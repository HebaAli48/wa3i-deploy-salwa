const multer = require("multer");
const fs = require("fs");
const path = require("path");
const AppError = require("../utils/AppError");
const importantTopicCategoryValues = ["risks", "safetySkills", "support"];
// Define storage configuration for multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // console.log(req.body);

    // Creating the path where the file will be stored
    const safetyGuidePath = path.join(
      __dirname,
      "..",
      "uploads",
      "safety guides"
    );
    // Create directories recursively if they don't exist
    fs.mkdirSync(safetyGuidePath, { recursive: true });

    // Set the destination path for the file
    cb(null, safetyGuidePath);
  },
  filename: function (req, file, cb) {
    // Get the original filename
    const originalFilename = file.originalname;

    // Extract the file extension
    const fileExtension = originalFilename.split(".").pop();

    // Generate a unique filename for the uploaded file
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    // Set the filename for the uploaded file, preserving the original file extension
    cb(null, "safety_guide" + uniqueSuffix + "." + fileExtension);
  },
});
// Create the Multer instance with defined storage and additional limits
var upload = multer({
  storage: storage,
  limits: {
    // fields: 5,
    // fieldNameSize: 50,
    // fieldSize: 20000, //TODO: Check if this size is enough
    // TODO: Change this line after compression
    fileSize: 15000000, // 150 KB for a 1080x1080 JPG 90
  },
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb); // Invoking a function to check file type
  },
}).single("safetyGuideLogo"); // Allowing multiple files with the field name 'logoImage'

// Function to check the file type
function checkFileType(file, cb) {
  // console.log("inMulter");

  // Allowed image filetypes
  const allowedImageTypes = /jpeg|jpg|png|gif|svg/;

  // Check if the uploaded file is an image based on its extension
  const isImage = allowedImageTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (!isImage) {
    // If it's not an image, trigger an error
    return cb(new AppError("Only image files are allowed!", 404), false);
  }

  // If it's an image, proceed with accepting the file
  return cb(null, true);
}

// Exporting the configured Multer instance
module.exports = {
  upload,
};

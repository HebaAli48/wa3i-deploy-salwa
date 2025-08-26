// //___________________________________images uploads____________________

// // Define storage configuration for multer
// const imageStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     // Creating the path where the file will be stored
//     const awarenessToolImagePath = path.join(
//       __dirname,
//       "..",
//       "uploads",
//       "awareness tools",
//       "images"
//     );
//     // Create directories recursively if they don't exist
//     fs.mkdirSync(awarenessToolImagePath, { recursive: true });

//     // Set the destination path for the file
//     cb(null, awarenessToolImagePath);
//   },
//   filename: function (req, file, cb) {
//     // Get the original filename
//     const originalFilename = file.originalname;

//     // Extract the file extension
//     const fileExtension = originalFilename.split(".").pop();

//     // Generate a unique filename for the uploaded file
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

//     // Set the filename for the uploaded file, preserving the original file extension
//     cb(null, uniqueSuffix + "." + fileExtension);
//   },
// });

// // Create the Multer instance with defined storage and additional limits
// var imageUpload = multer({
//   storage: imageStorage,
//   limits: {
//     // fields: 5,
//     // fieldNameSize: 50,
//     // fieldSize: 20000, //TODO: Check if this size is enough
//     // TODO: Change this line after compression
//     fileSize: 15000000, // 150 KB for a 1080x1080 JPG 90
//   },
//   fileFilter: function (req, file, cb) {
//     checkImageType(file, cb); // Invoking a function to check file type
//   },
// }).single("awarnessImage");

// // Function to check the file type
// function checkImageType(file, cb) {
//   console.log("inMulter image");

//   // Allowed image filetypes
//   const allowedImageTypes = /jpeg|jpg|png|gif/;

//   // Check if the uploaded file is an image based on its extension
//   const isImage = allowedImageTypes.test(
//     path.extname(file.originalname).toLowerCase()
//   );

//   if (!isImage) {
//     // If it's not an image, trigger an error
//     return cb(new AppError("Only image files are allowed!", 404), false);
//   }

//   // If it's an image, proceed with accepting the file
//   return cb(null, true);
// }

// //___________________________________pdfs uploads____________________
// // Define storage configuration for multer

// const pdfStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     // Creating the path where the file will be stored
//     const awarenessToolFilePath = path.join(
//       __dirname,
//       "..",
//       "uploads",
//       "awareness tools",
//       "files"
//     );
//     // Create directories recursively if they don't exist
//     fs.mkdirSync(awarenessToolFilePath, { recursive: true });

//     // Set the destination path for the file
//     cb(null, awarenessToolFilePath);
//   },
//   filename: function (req, file, cb) {
//     // Generate a unique filename for the uploaded file
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

//     // Set the filename for the uploaded file, preserving the original file extension
//     cb(null, uniqueSuffix + ".pdf");
//   },
// });

// // Create the Multer instance with defined storage and additional limits
// var fileUpload = multer({
//   storage: pdfStorage,
//   limits: {
//     // fields: 5,
//     // fieldNameSize: 50,
//     // fieldSize: 20000, //TODO: Check if this size is enough
//     // TODO: Change this line after compression
//     fileSize: 15000000, // 150 KB for a 1080x1080 JPG 90
//   },
//   fileFilter: function (req, file, cb) {
//     checkFileType(file, cb); // Invoking a function to check file type
//   },
// }).single("awarnessFile"); // Allowing multiple files with the field name 'logoImage'

// // Function to check the file type
// function checkFileType(file, cb) {
//   console.log("inMulterpdf");

//   // Allowed pdf filetypes
//   const allowedPdfTypes = /pdf/;

//   // Check if the uploaded file is an image based on its extension
//   const isPdf = allowedPdfTypes.test(
//     path.extname(file.originalname).toLowerCase()
//   );

//   if (!isPdf) {
//     // If it's not an image, trigger an error
//     return cb(new AppError("Only pdf files are allowed!", 404), false);
//   }

//   // If it's an image, proceed with accepting the file
//   return cb(null, true);
// }

// // Exporting the configured Multer instance
// module.exports = {
//   imageUpload,
//   fileUpload,
// };

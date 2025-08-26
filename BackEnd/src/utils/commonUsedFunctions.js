const fs = require("fs");
// delete files
const deleteFile = (filePath) => {
  const fileName = filePath.split("\\").pop();
  fs.unlink(filePath, (err) => {
    if (err) {
      // Handle errors if unable to delete the file
      console.error(`Error deleting file ${filePath}:`, err);
    } else {
      console.log(`File ${fileName} deleted successfully`);
    }
  });
};
// rename files
const renameOrRemoveFile = (originalFile, newFile) => {
  // Use the fs.rename method to rename/move the file
  fs.rename(originalFile, newFile, (err) => {
    // Check if an error occurred during the file movement
    if (err) {
      // If an error occurred, return a custom error using AppError with a status code of 500
      return next(new AppError(`Error moving file: ${err}`, 500));
    } else {
      // If the file is moved successfully, send a 200 OK response
      console.log("File moved successfully");
    }
  });
};
// // remove any special character
// function cleanSpecialCharFromString(value) {
//   console.log("🚀  value:", value);
//   const cleaned = value?.toString().replace(/[^a-zA-Z0-9]/g, " ");
//   console.log("🚀  cleaned:", cleaned);
//   return cleaned;
// }
module.exports = {
  deleteFile,
  renameOrRemoveFile,
  // cleanSpecialCharFromString,
};

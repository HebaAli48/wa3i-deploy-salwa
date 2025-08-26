// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const AppError = require("../utils/AppError");

// const TargetGroup = require("../models/TargetGroup");

// let targetGroups = [];

// TargetGroup.find()
//   .then((groups) => {
//     targetGroups = groups;
//   })
//   .catch((err) => {
//     console.error("Error fetching target groups:", err);
//   });
// const fileStorage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const { targetGroupType } = req.body;

//     const foundTargetGroup = targetGroups.find(
//       (group) => group.id === targetGroupType
//     );

//     if (foundTargetGroup) {
//       req.foundTargetGroup = foundTargetGroup; // Store foundTargetGroup in request object
//       // setting destination of uploading files
//       if (file.fieldname === "guidelineImage") {
//         const guidelinesImagePath = path.join(
//           __dirname,
//           "..",
//           "uploads",
//           "guidelines",
//           "images"
//         );
//         // Create directories recursively if they don't exist
//         fs.mkdirSync(guidelinesImagePath, { recursive: true });

//         // Set the destination path for the file
//         cb(null, guidelinesImagePath);
//       }
//       if (file.fieldname === "guidelineFile") {
//         // Creating the path where the file will be stored
//         const guidelineFilePath = path.join(
//           __dirname,
//           "..",
//           "uploads",
//           "guidelines",
//           "files"
//         );
//         // Create directories recursively if they don't exist
//         fs.mkdirSync(guidelineFilePath, { recursive: true });

//         // Set the destination path for the file
//         cb(null, guidelineFilePath);
//       }
//     } else {
//       cb(new Error("Invalid target group!"), null);
//     }
//   },
//   filename: (req, file, cb) => {
//     // naming file
//     if (file.fieldname === "guidelineImage") {
//       const originalFilename = file.originalname;

//       // Extract the file extension
//       const fileExtension = originalFilename.split(".").pop();

//       // Generate a unique filename for the uploaded file
//       const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

//       // Set the filename for the uploaded file, preserving the original file extension
//       cb(
//         null,
//         "guideline_" +
//           req.body.targetGroupType +
//           "_image_" +
//           uniqueSuffix +
//           "." +
//           fileExtension
//       );
//     }
//     if (file.fieldname === "guidelineFile") {
//       const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

//       // Set the filename for the uploaded file, preserving the original file extension
//       cb(
//         null,
//         "guideline_" +
//           req.body.targetGroupType +
//           "_file_" +
//           uniqueSuffix +
//           ".pdf"
//       );
//     }
//   },
// });

// const fileFilter = (req, file, cb) => {
//   if (file.fieldname === "guidelineFile") {
//     if (file.mimetype === "application/pdf") {
//       // check file type to be pdf
//       cb(null, true);
//     } else {
//       cb(null, false);
//     }
//   }
//   if (file.fieldname === "guidelineImage") {
//     // else uploading image
//     if (
//       file.mimetype === "image/png" ||
//       file.mimetype === "image/jpg" ||
//       file.mimetype === "image/jpeg"
//     ) {
//       // check file type to be png, jpeg, or jpg
//       cb(null, true);
//     } else {
//       cb(null, false); // else fails
//     }
//   }
// };

// // Multer instance for uploading files
// const upload = multer({
//   storage: fileStorage,
//   limits: {
//     fileSize: 15 * 1024 * 1024, // 15 MB limit for file size
//   },
//   fileFilter: fileFilter,
// }).fields([
//   { name: "guidelineImage", maxCount: 1 },
//   { name: "guidelineFile", maxCount: 1 },
// ]);

// module.exports = { upload };
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const AppError = require("../utils/AppError");

const TargetGroup = require("../models/TargetGroup");

let targetGroups = [];

TargetGroup.find()
  .then((groups) => {
    targetGroups = groups;
  })
  .catch((err) => {
    console.error("Error fetching target groups:", err);
  });

const fileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const { targetGroupType } = req.body;

    const foundTargetGroup = targetGroups.find(
      (group) => group.id === targetGroupType
    );

    if (foundTargetGroup) {
      req.foundTargetGroup = foundTargetGroup; // Store foundTargetGroup in request object

      const destinationPath = getDestinationPath(file.fieldname);
      // Create directory if it doesn't exist
      fs.mkdir(destinationPath, { recursive: true }, (err) => {
        if (err) {
          cb(err, null);
        } else {
          cb(null, destinationPath);
        }
      });
    } else {
      cb(new Error("Invalid target group!"), null);
    }
  },
  filename: (req, file, cb) => {
    const { foundTargetGroup } = req;
    if (!foundTargetGroup) {
      cb(new Error("Target group not found!"), null);
      return;
    }

    const originalFilename = file.originalname;
    const fileExtension = originalFilename.split(".").pop();
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    let filenamePrefix = `guideline_${foundTargetGroup._id}`;

    if (file.fieldname === "guidelineImage") {
      cb(null, `${filenamePrefix}_image_${uniqueSuffix}.${fileExtension}`);
    } else if (file.fieldname === "guidelineFile") {
      cb(null, `${filenamePrefix}_file_${uniqueSuffix}.pdf`);
    } else {
      cb(new Error("Invalid file fieldname!"), null);
    }
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "guidelineFile") {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(null, false);
    }
  } else if (file.fieldname === "guidelineImage") {
    if (
      file.mimetype === "image/png" ||
      file.mimetype === "image/jpg" ||
      file.mimetype === "image/jpeg"
    ) {
      cb(null, true);
    } else {
      cb(null, false);
    }
  } else {
    cb(null, false);
  }
};

const getDestinationPath = (fieldname) => {
  if (fieldname === "guidelineImage") {
    return path.join(__dirname, "..", "uploads", "guidelines", "images");
  } else if (fieldname === "guidelineFile") {
    return path.join(__dirname, "..", "uploads", "guidelines", "files");
  } else {
    throw new Error("Invalid file fieldname!");
  }
};

const upload = multer({
  storage: fileStorage,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15 MB limit for file size
  },
  fileFilter: fileFilter,
}).fields([
  { name: "guidelineImage", maxCount: 1 },
  { name: "guidelineFile", maxCount: 1 },
]);

module.exports = { upload };

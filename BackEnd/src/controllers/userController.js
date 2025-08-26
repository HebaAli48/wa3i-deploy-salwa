const User = require("../models/User");
const Role = require("../models/Role");
const Event = require("../models/Event");
const TargetGroup = require("../models/TargetGroup");
const AppError = require("../utils/AppError");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { promisify } = require("util");
const appendFile = promisify(fs.appendFile);
const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);
const { CronJob } = require("cron");
const { deleteFile } = require("../utils/commonUsedFunctions");
const { translations, baseUrl } = require("../utils/localization");

//_________________________________//get user By Id//____________________________//

const getUserById = async (req, res, next) => {
  const { id } = req.params;
  // console.log("🚀 ~ getUserById ~ id:", id);

  const user = await User.findById(id);
  // If user not found, return 404 error
  if (!user) {
    return next(new AppError(translations.userNotFound, 404));
  }
  res.status(200).send({ message: translations.userRetrieved, user });
};
//_________________________________//get all statuses  //_______________________________//

const getAllPossiblesStatuses = async (req, res, next) => {
  const statusenum = User.schema.path("status").enumValues.sort();
  res.status(200).json({
    message: translations.statusesRetrieved,
    statuses: statusenum,
  });
};
//_________________________________//add new user //Register//____________________________//

const register = async (req, res, next) => {
  const {
    firstName,
    lastName,
    mobile,
    nationalId,
    confirmPassword,
    email,
    password,
    birthdate,
    gender,
    userInterests,
    userTargetGroupId,
    governorate,
  } = req.body;

  // Prepare user data without nationalId if empty
  const userData = {
    firstName,
    lastName,
    mobile,
    email,
    password,
    confirmPassword,
    birthdate,
    gender,
    userInterests,
    userTargetGroupId,
    governorate,
  };

  // Only include nationalId if provided
  if (nationalId && nationalId.trim() !== "") {
    userData.nationalId = nationalId;
  }

  // Check for existing user (only check nationalId if provided)
  const queryConditions = [{ email }];
  if (nationalId && nationalId.trim() !== "") {
    queryConditions.push({ nationalId });
  }

  const existingUser = await User.findOne({ $or: queryConditions });

  if (existingUser) {
    const conflictField =
      existingUser.email === email ? "البريد الالكترونى" : "رقم البطاقة";
    return next(new AppError(`${conflictField} ${translations.isExsist}`, 409));
  }

  const role = await Role.findOne({ type: "user" });
  if (!role) {
    throw new AppError("Role with type 'user' not found", 404);
  }

  // Add roleId to user data
  userData.roleId = role._id;

  const createdUser = await User.create(userData);

  const token = jwt.sign({ id: createdUser._id }, process.env.ENCRYPTION_KEY);

  return res.status(201).json({
    message: translations.userCreated,
    user: createdUser,
    token,
  });
};

// const registerUserWithProfilePic = async (req, res, next) => {
//   let userProfilePicPath = null;
//   // console.log("here");

//   try {
//     const {
//       firstName,
//       lastName,
//       mobile,
//       nationalId,
//       confirmPassword,
//       email,
//       password,
//       birthdate,
//       gender,
//       userInterests,
//       // userTargetGroupId,
//       governorate,
//     } = req.body;
//     // console.log(
//     //   "🚀 ~ registerUserWithProfilePic ~ userInterests:",
//     //   userInterests
//     // );

//     // Check for existing user
//     const existingUser = await User.findOne({
//       $or: [{ email }],
//     });
//     // console.log(
//     //   "🚀 ~ registerUserWithProfilePic ~ existingUser:",
//     //   existingUser
//     // );

//     if (existingUser) {
//       const conflictField =
//         existingUser.email === email ? "البريد الالكترونى" : "رقم البطاقة";

//       // If file uploaded, delete it
//       if (req.file) {
//         userProfilePicPath = path.join(
//           "uploads",
//           "profilePics",
//           req.file.filename
//         );
//         deleteFile(userProfilePicPath);
//       }

//       return next(new AppError(`${conflictField} موجود بالفعل`, 409));
//     }

//     // Get the role for user
//     const role = await Role.findOne({ type: "user" });
//     if (!role) {
//       throw new AppError("Role with type 'user' not found", 404);
//     }
//     let createdUser;
//     // Construct profilePic path if file exists
//     if (req.file) {
//       userProfilePicPath = path.join(
//         "uploads",
//         "profilePics",
//         req.file.filename
//       );
//       // Create the user
//       createdUser = await User.create({
//         firstName,
//         lastName,
//         mobile,
//         nationalId,
//         confirmPassword,
//         email,
//         password,
//         birthdate,
//         gender,
//         userInterests,
//         // userTargetGroupId,
//         governorate,
//         profilePic: userProfilePicPath,
//         roleId: role._id,
//       });
//     } else {
//       // Create the user
//       createdUser = await User.create({
//         firstName,
//         lastName,
//         mobile,
//         nationalId,
//         confirmPassword,
//         email,
//         password,
//         birthdate,
//         gender,
//         userInterests,
//         // userTargetGroupId,
//         governorate,
//         roleId: role._id,
//       });
//     }

//     return res.status(201).json({
//       message: "User created successfully!",
//       user: createdUser,
//     });
//   } catch (error) {
//     // Delete the file only if it was uploaded and something failed
//     if (userProfilePicPath) {
//       deleteFile(userProfilePicPath);
//     }
//     return next(error);
//   }
// };

//_________________________________//Login//___________________________________________//

const login = async (req, res, next) => {
  // Extract email and password from request body
  const { email, password } = req.body;
  // console.log("🚀 ~ login ~ req.body:", req.body);

  // Check if the email exists in the database
  const user = await User.findOne({ email: email }).select("+password");

  // If the email does not exist, return a 400 error (Bad Request)
  if (!user) {
    return next(new AppError(translations.invalidUserCredentials, 400));
  }
  // If the user is deactivated
  if (user.status === translations.deactive) {
    return next(new AppError(translations.forbiddenLogin, 403));
  }

  // Check if the provided password matches the stored password
  const isMatch = await user.comparePassword(password);

  // If passwords don't match, return a 400 error (Bad Request)
  if (!isMatch) {
    return next(new AppError(translations.invalidUserCredentials, 400));
  }

  // Create a JWT token containing user ID and role
  const token = jwt.sign(
    { id: user._id, role: user.roleId },
    process.env.ENCRYPTION_KEY
  );

  // Remove password from the user object before sending it in the response
  user.password = undefined;

  // Send a success response with the logged-in user data and token
  res.send({
    // message: `User ${user.firstName} is  successfully logged in!`,
    message: `${translations.loginSuccessfully}${user.firstName} `,
    user,
    token,
  });
};

//_________________________________//Edit User Information//___________________________________________//

const editUserInfo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      mobile,
      email,
      password,
      birthdate,
      gender,
      nationalId,
      userInterests,
      governorate,
    } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return next(new AppError(translations.userNotFound, 404));
    }

    // Prepare update data
    const updateData = {
      firstName,
      lastName,
      mobile,
      email,
      password,
      birthdate,
      gender,
      nationalId,
      userInterests,
      governorate,
    };

    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.status(200).send({
      message: translations.updatedSuccessfully,
      updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

//_________________________________//user change his profile Picture//_______________________________//

const changeUserPic = async (req, res, next) => {
  // get user id from request parameters
  const { id } = req.params;
  // console.log("🚀 ~ changeUserPic ~ id:", id);

  // search for user by id
  const user = await User.findById(id);
  // if user not found, return 404 error
  if (!user) {
    return next(new AppError(translations.userRetrieved, 404));
  }

  // Check if a file was uploaded successfully
  if (req.file) {
    // Construct the absolute path of the uploaded image
    const imagePath = path.join(
      "uploads",
      "profilePics",
      id,
      req.file.filename
    );

    // Update the user's profilePic field with the image path
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { profilePic: imagePath },
      { new: true }
    );

    res.status(200).send({
      message: translations.profilePicChanged,
      updatedUser,
    });
  } else {
    // Delete the file only if it was uploaded and something failed
    const filePath = path.join(
      __dirname,
      "../../",
      "uploads",
      "profilePics",
      id,
      req.file.filename
    );
    deleteFile(filePath);
  }
};

//_________________________________// User change his password//___________________________________________//
const changePassword = async (req, res, next) => {
  // Extract user ID from request parameters
  const { id } = req.params;

  // Find the user by ID and select the password field
  const user = await User.findById(id).select("+password");
  // console.log(user.password);
  // If user not found, return a 404 error
  if (!user) {
    return next(new AppError(translations.userNotFound, 404));
  }

  // Extract current and new passwords from the request body
  let { currentPassword, newPassword, confirmPassword } = req.body;

  // Check if the current password matches the user's stored password
  const isMatch = await user.comparePassword(currentPassword);

  // console.log("isMatch", isMatch);
  // If passwords don't match, return a 400 error (Bad Request)
  if (!isMatch) {
    return next(new AppError(translations.wrongPassword, 400));
  }

  // Check if the new password and confirm password match
  if (newPassword !== confirmPassword) {
    return next(new AppError(translations.passwordMismatch, 403));
  }
  const hashedPass = await bcrypt.hash(newPassword, +process.env.HASHING_COST);
  // console.log("hashedPass", hashedPass);
  // Hash the new password and update it for the user
  const editedUser = await User.findByIdAndUpdate(
    id,
    {
      password: hashedPass,
      resetPasswordIndicator: false,
      $inc: { numberOfResetPassword: 1 }, // Increment the reset counter
    },
    { new: true } // Return the updated document
  );

  // Send a success response after updating the password
  res.status(200).send({ message: translations.passwordUpdatedSuccessfully });
};
//________________________________________ HERE

//_________________________________//Forget password - First: user send email to request for resetting password//___________________________________________//

const userSendResetEmail = async (req, res, next) => {
  console.log("1");
  try {
    const { email } = req.body;
    console.log("🚀 ~ userSendResetEmail ~ req.body:", req.body);
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate a token with a 1-hour expiration
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3m",
    });

    // Create the reset URL with the token
    const resetUrl = `${baseUrl}/reset-password?token=${token}`;
    console.log(resetUrl);

    // Create transporter and send email
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL, // your Gmail account
        pass: process.env.App_PASSWORD, // your Gmail App Password
      },
      tls: {
        // Do not fail on invalid certs
        rejectUnauthorized: false,
      },
    });

    const info = await transporter.sendMail({
      from: {
        name: "noReply-Wa3i.com",
        address: process.env.EMAIL,
      },
      to: user.email,
      subject: "إعادة تعيين كلمة المرور - Wa3i.com",
      text: `لقد طلبت إعادة تعيين كلمة المرور لحسابك على Wa3i.com. اضغط على الرابط التالي لإعادة تعيين كلمة المرور: ${resetUrl}. هذا الرابط صالح لمدة ساعة واحدة فقط. إذا لم تطلب إعادة التعيين، يمكنك تجاهل هذه الرسالة.`,
      html: `
<!DOCTYPE html>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>إعادة تعيين كلمة المرور - Wa3i.com</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body style="margin: 0; padding: 0; font-family: 'Cairo', 'Segoe UI', Tahoma, Arial, sans-serif; background: #f4f6f9; line-height: 1.8; direction: rtl; color: #2d3748;">
  <div style="max-width: 650px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0;">
    
    <!-- Header with Brand Color -->
<div style="background: #095EB2; padding: 50px 40px; text-align: center; position: relative; color: white;">
  <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">طلب إعادة تعيين كلمة المرور</h1>
  <div style="height: 3px; background: linear-gradient(90deg, 
      transparent 0%, 
      white 10%, 
      white 15%, 
      transparent 25%, 
      transparent 30%, 
      white 40%, 
      white 60%, 
      transparent 70%, 
      transparent 75%, 
      white 85%, 
      white 90%, 
      transparent 100%); 
    margin: 20px auto 0; 
    width: 80%;">
  </div>
</div>
    
    <!-- Content Section -->
    <div style="padding: 50px 40px; color: #4a5568; font-size: 17px;">
       
      <!-- Welcome Message -->
      <div style="text-align: center; margin-bottom: 35px;">
       <img src="cid:logo" alt="شعار Wa3i.com" style="max-height: 70px; margin-bottom: 20px;" />

        <h2 style="color: #2d3748; font-size: 22px; font-weight: 600; margin: 0 0 12px;">أهلاً بك في Wa3i.com</h2>
        <p style="margin: 0; line-height: 1.6;">
          لقد تلقينا طلباً لإعادة تعيين كلمة المرور لحسابك.<br>
          اضغط على الزر أدناه لإنشاء كلمة مرور جديدة وآمنة.
        </p>
      </div>
      
      <!-- CTA Button -->
      <div style="text-align: center; margin: 40px 0;">
        <a href="${resetUrl}" 
           style="display: inline-block; background: #095EB2; color: white; text-decoration: none; font-weight: 700; font-size: 18px; padding: 16px 40px; border-radius: 50px; box-shadow: 0 6px 15px rgba(9, 94, 178, 0.3); transition: all 0.3s ease; border: none;">
          إعادة تعيين كلمة المرور
        </a>
      </div>
      
      <!-- Security Info -->
      <div style="background: #FEF7E5; border-right: 5px solid #F6AD55; border-radius: 10px; padding: 20px; margin: 35px 0; font-size: 15px;">
        <div style="display: flex; align-items: center; margin-bottom: 8px;">
          <span style="font-size: 20px; margin-left: 8px;">⏰</span>
          <strong style="color: #C05621; font-size: 20px;">تنبيه هام</strong>
        </div>
        <p style="color: #C05621; margin: 0; line-height: 1.6;">
          هذا الرابط صالح لمدة <strong>ساعة واحدة فقط</strong> من وقت الإرسال.<br>
          سيعمل هذا الرابط مرة واحدة فقط ثم ينطفئ تلقائياً.
        </p>
      </div>
      
      <!-- Security Tips -->
      <div style="background: #f8fafc; border-radius: 10px; padding: 20px; margin: 30px 0; border: 1px solid #e2e8f0; font-size: 14px;">
        <div style="display: flex; align-items: center; margin-bottom: 12px;">
          <span style="font-size: 18px; margin-left: 8px;">🛡️</span>
          <strong style="color: #2d3748; font-size: 18px;">نصائح أمنية</strong>
        </div>
        <ul style="margin: 0; padding-right: 20px; line-height: 1.7;">
          <li style="margin-bottom: 6px;">استخدم كلمة مرور قوية (أرقام، حروف كبيرة، رموز)</li>
          <li style="margin-bottom: 6px;">لا تشارك كلمة المرور مع أي شخص</li>
          <li style="margin-bottom: 0;">سجّل الخروج بعد استخدامك للحساب</li>
        </ul>
      </div>
      
      <!-- Reassurance -->
      <div style="text-align: center; margin-top: 30px; font-size: 15px;">
        <p style="color: #718096; margin: 0; line-height: 1.6;">
          إذا لم تكن أنت من طلب إعادة التعيين، يمكنك تجاهل هذه الرسالة.<br>
          <strong style="color: #2d3748;">ستبقى كلمة المرور الحالية سارية.</strong>
        </p>
      </div>
      
      <!-- Divider -->
      <div style="height: 1px; background: #e2e8f0; margin: 40px 0;"></div>
      
      <!-- Manual Link Fallback -->
      <div style="background: #f0f9ff; border-radius: 10px; padding: 20px; text-align: center; border: 1px dashed #93c5fd;">
        <p style="color: #0369a1; margin: 0 0 10px; font-size: 14px;">إذا لم يعمل الزر، انسخ الرابط التالي:</p>
        <div style="background: white; border-radius: 6px; padding: 12px; word-break: break-all; direction: ltr; text-align: left; font-family: monospace; font-size: 12px; color: #095EB2; border: 1px solid #d1e7ff;">
          ${resetUrl}
        </div>
      </div>
    </div>
    
    <!-- Footer with Brand Color -->
    <div style="background: #095EB2; color: #ffffff; padding: 30px 40px; text-align: center; font-size: 18px;">
      <p style="margin: 0 0 10px;">
      <span>
      - جميع الحقوق محفوظة
      </span>
      <span>
        &copy; ${new Date().getFullYear()} Wa3i.com 
              </span>

      </p>
      <p style="color: #b3d7ff; margin: 15px 0 0; font-size: 11px;">
        هذه رسالة آلية، يُرجى عدم الرد عليها.<br>
        للاستفسارات، تواصل معنا عبر <a href="https://wa3i.com" style="color: #ffffff; text-decoration: underline;">موقعنا الرسمي</a>.
      </p>
    </div>
  </div>

  <!-- Responsive Styles -->
  <style>
    @media only screen and (max-width: 600px) {
      div[style*="max-width: 650px"] { width: 100% !important; margin: 15px auto !important; border-radius: 12px !important; }
      [style*="padding: 50px"] { padding: 30px 20px !important; }
      [style*="font-size: 28px"] { font-size: 24px !important; }
      [style*="font-size: 18px"] { font-size: 16px !important; }
      [style*="padding: 16px 40px"] { padding: 14px 30px !important; }
      [style*="font-size: 17px"] { font-size: 16px !important; }
    }
  </style>
</body>
</html>
`,
      attachments: [
        {
          filename: "logo.png",
          path: "D:/itimern/projects/finalMcit/FullDigitalCitizenship/Wa3i-Portal/BackEnd/src/assets/images/logo.png",
          cid: "logo",
        },
      ],
      replyTo: "noreply@wa3i.com",
    });

    (user.resetPasswordIndicator = true), await user.save();
    console.log("Message sent: %s", info.messageId);
    res
      .status(200)
      .json({ message: translations.resetEmailSucessfulSend, token });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
//_________________________________//Forget password - check for validtiy of link sent//___________________________________________//
const checkValidToken = async (req, res, next) => {
  const { token } = req.body;
  // Verify the token

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    // console.log(user);
    if (user.resetPasswordIndicator === false) {
      return next(new AppError(translations.passwordAlreadyChanged, 409));
    }

    // console.log(decoded);
    // Attach decoded data to request object
    req.decoded = decoded;
    req.token = token;
    next();
  } catch (error) {
    // Token has expired, update resetPasswordIndicator
    const decoded = jwt.decode(token); // Decode the token to get the userId
    const user = await User.findById(decoded.userId);
    // console.log(user);
    if (user) {
      user.resetPasswordIndicator = false;
      await user.save();
    }
    return next(new AppError(translations.mailExpired, 410));
  }
};

//___________________________________________//Forget password - Then user set new password from link sent in email//__________________________________//
const resetUPasswordFromLink = async (req, res, next) => {
  const { token, newPassword, confirmPassword } = req.body;

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.userId);
  if (user.resetPasswordIndicator === false) {
    return next(new AppError(translations.passwordAlreadyChanged, 409));
  }

  // If user not found, return a 404 error
  if (!user) {
    return next(new AppError(`${translations.userNotFound}`, 404));
  }
  // Check if the new password and confirm password match
  if (newPassword !== confirmPassword) {
    return next(new AppError(`${translations.PasswordMismatch}`, 403));
  }

  // Hash the new password and update it for the user
  const hashedPass = await bcrypt.hash(newPassword, +process.env.HASHING_COST);

  const updatedUser = await User.findByIdAndUpdate(
    decoded.userId,
    {
      password: hashedPass,
      resetPasswordIndicator: false,
    },
    { new: true } // Return the updated document
  );
  res
    .status(200)
    .send({ message: `${translations.passwordresetSuccessfully}` });
};

//___________________________________________//User reset password//___________________________________________//
const userResetPassword = async (req, res, next) => {
  const { newPassword, confirmPassword } = req.body;

  // Check if the new password and confirm password match
  if (newPassword !== confirmPassword) {
    return next(new AppError("Password mismatch", 403));
  }

  try {
    // Find the user by ID from the decoded token
    const user = await User.findById(req.decoded.userId);
    // If user not found, return a 404 error
    if (!user) {
      return next(new AppError(translations.userNotFound, 404));
    }
    if (user.resetPasswordIndicator === false) {
      return next(
        new AppError("Password reset token has already been used", 409)
      );
    }
    // Hash the new password and update it for the user
    const hashedPass = await bcrypt.hash(
      newPassword,
      +process.env.HASHING_COST
    );

    const updatedUser = await User.findByIdAndUpdate(
      req.decoded.userId,
      {
        password: hashedPass,
        resetPasswordIndicator: false,
        $inc: { numberOfResetPassword: 1 }, // Increment the reset counter
      },
      { new: true } // Return the updated document
    );
    res.status(200).send({ message: translations.passwordresetSuccessfully });
  } catch (error) {
    return next(new AppError("حدث خطأ , برجاء المحاوله مره أخرى", 400));
  }
};
// ADMIN

//_________________________________//get all users//____________________________//

const getAllUsers = async (req, res, next) => {
  // Extract and validate query parameters
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const search = req.query.search?.trim() || "";
  const role = req.query.role?.trim() || "";
  const status = req.query.status?.trim() || "";
  const gender = req.query.gender?.trim() || "";
  // console.log("🚀 ~ getAllUsers ~ req.query:", req.query);

  const query = {};

  // Search by name or email
  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: "i" } },
      { lastName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  // Filter by role
  if (role) query.roleId = role;

  // Filter by status
  if (status) query.status = status;

  // Filter by gender
  if (gender) query.gender = gender;
  // console.log("🚀 ~ getAllUsers ~ query:", query);

  // Get total count and paginated results
  const [users, totalCount] = await Promise.all([
    User.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select("-password -__v") // Exclude sensitive fields
      .lean(),
    User.countDocuments(query),
  ]);

  const totalPages = Math.ceil(totalCount / limit);
  const currentPage = totalCount > 0 ? Math.min(page, totalPages) : 1;

  res.status(200).send({
    message: translations.usersRetrieved,
    data: {
      users,
      totalCount,
      currentPage,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
      limit,
    },
  });
};
//_________________________________//Edit User Role//___________________________________________//
const adminChangeRole = async (req, res, next) => {
  // Extract user ID from request parameters

  const { id } = req.params;
  // Extract the new role from the request body
  const { roleId } = req.body;
  // If admin, update the role of the specified user
  const editedUser = await User.findByIdAndUpdate(
    id,
    { roleId }, // Set the new role
    { new: true } // Return the updated document
  );

  // Send a success response with the updated user data
  res
    .status(200)
    .send({ message: translations.roleUpdatedSuccessfully, editedUser });
};
//_________________________________//admin change user status//___________________________________________//
const toggleUserStatusById = async (req, res, next) => {
  const { id } = req.params;

  // Find the user by ID
  const user = await User.findById(id);
  // console.log(user);

  // Check if the user exists
  if (!user) {
    return next(new AppError(`${translations.userNotFound} ${id}`, 404));
  }

  // Toggle the status based on the current value
  const newStatus = user.status === translations.active ? "deactive" : "active";

  // Update the status
  user.status = newStatus;
  await user.save();
  // console.log(newStatus);

  // Respond with the updated user
  res.status(200).json({
    message: translations.statusToggledSucessfully, // Make sure this key exists in your translations
    user,
  });
};
//_________________________________// admin change user password//___________________________________________//
const adminChangePassword = async (req, res, next) => {
  // Extract user ID from request parameters
  const { id } = req.params;

  // Find the user by ID and select the password field
  const user = await User.findById(id).select("+password");
  // console.log("🚀 ~ adminChangePassword ~ user:", user);
  // console.log(user.password);
  // If user not found, return a 404 error
  if (!user) {
    return next(new AppError(translations.userNotFound, 404));
  }

  // Extract current and new passwords from the request body
  let { newPassword, confirmPassword } = req.body;
  // console.log(
  //   "🚀 ~ adminChangePassword ~ newPassword, confirmPassword :",
  //   newPassword,
  //   confirmPassword
  // );

  // Check if the new password and confirm password match
  if (newPassword !== confirmPassword) {
    return next(new AppError(translations.passwordMismatch, 403));
  }
  const hashedPass = await bcrypt.hash(newPassword, +process.env.HASHING_COST);
  // console.log("hashedPass", hashedPass);
  // Hash the new password and update it for the user
  const editedUser = await User.findByIdAndUpdate(
    id,
    {
      password: hashedPass,
      resetPasswordIndicator: false,
      $inc: { numberOfResetPassword: 1 }, // Increment the reset counter
    },
    { new: true } // Return the updated document
  );

  // Send a success response after updating the password
  res.status(200).send({ message: translations.passwordUpdatedSuccessfully });
};
module.exports = {
  getUserById,
  getAllPossiblesStatuses,
  register,
  // registerUserWithProfilePic,
  changeUserPic,
  login,
  editUserInfo,
  changePassword,
  userSendResetEmail,
  checkValidToken,
  resetUPasswordFromLink,
  userResetPassword,
  // admin
  getAllUsers,
  adminChangeRole,
  toggleUserStatusById,
  adminChangePassword,
};

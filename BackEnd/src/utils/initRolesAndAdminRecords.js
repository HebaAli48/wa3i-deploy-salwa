const Role = require("../models/Role");
const User = require("../models/User");
const TargetGroup = require("../models/TargetGroup");
const Governorate = require("../models/Governorate");
const ROLES = require("./roles/roles");
const bcrypt = require("bcrypt");

const initializeRolesAndAdmin = async () => {
  try {
    console.log("Starting initialization process...");

    // 1. Initialize Roles
    await initializeRoles();

    // 2. Validate Environment Variables
    validateEnvironmentVariables();

    // 3. Initialize Governorate Reference
    const firstGovernorate = await getFirstGovernorate();

    // 4. Initialize Target Groups
    const targetGroupIds = await getAllTargetGroupIds();

    // 5. Initialize Admin User
    await initializeAdminUser(firstGovernorate, targetGroupIds);

    // 6. Initialize Super Admin User
    await initializeSuperAdminUser(firstGovernorate, targetGroupIds);

    console.log("Initialization process completed successfully");
  } catch (error) {
    console.error("Initialization failed:", {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
    });
    throw error; // Re-throw to ensure process fails visibly
  }
};

// Helper Functions

async function initializeRoles() {
  try {
    const existingRoles = await Role.find({});
    const existingRoleTypes = existingRoles.map((role) => role.type);
    const roleTypes = Object.values(ROLES);
    const missingRoles = roleTypes.filter(
      (role) => !existingRoleTypes.includes(role)
    );

    if (missingRoles.length > 0) {
      const roleDocs = missingRoles.map((role) => ({ type: role }));
      await Role.insertMany(roleDocs);
      console.log(`Inserted missing roles: ${missingRoles.join(", ")}`);
    } else {
      console.log("All roles are already present");
    }
  } catch (error) {
    throw new Error(`Role initialization failed: ${error.message}`);
  }
}

function validateEnvironmentVariables() {
  const requiredVars = [
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD",
    "ADMIN_FIRST_NAME",
    "ADMIN_LAST_NAME",
    "ADMIN_MOBILE",
    "ADMIN_BIRTHDATE",
    "ADMIN_GENDER",
    "SUPER_ADMIN_EMAIL",
    "SUPER_ADMIN_PASSWORD",
    "SUPER_ADMIN_FIRST_NAME",
    "SUPER_ADMIN_LAST_NAME",
    "SUPER_ADMIN_MOBILE",
    "SUPER_ADMIN_BIRTHDATE",
    "SUPER_ADMIN_GENDER",
  ];

  const missingVars = requiredVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(", ")}`
    );
  }

  console.log("All required environment variables are present");
}

async function getFirstGovernorate() {
  const firstGovernorate = await Governorate.findOne({});
  if (!firstGovernorate) {
    throw new Error("No governorates found in the database");
  }
  return firstGovernorate;
}

async function getAllTargetGroupIds() {
  const allTargetGroups = await TargetGroup.find({});
  return allTargetGroups.map((group) => group._id);
}

async function initializeAdminUser(governorate, targetGroupIds) {
  try {
    const existingAdmin = await User.findOne({
      email: process.env.ADMIN_EMAIL.toLowerCase().trim(),
    });

    if (existingAdmin) {
      console.log(
        `Admin user already exists with email: ${existingAdmin.email}`
      );
      return;
    }

    console.log("Admin does not exist, creating now...");
    const adminRole = await Role.findOne({ type: ROLES.ADMIN });
    if (!adminRole) {
      throw new Error("ADMIN role not found");
    }

    const admin = new User({
      firstName: process.env.ADMIN_FIRST_NAME,
      lastName: process.env.ADMIN_LAST_NAME,
      password: process.env.ADMIN_PASSWORD,
      email: process.env.ADMIN_EMAIL.toLowerCase().trim(),
      mobile: process.env.ADMIN_MOBILE,
      birthdate: new Date(process.env.ADMIN_BIRTHDATE),
      gender: process.env.ADMIN_GENDER,
      roleId: adminRole._id,
      nationalId: process.env.ADMIN_NATIONALID || undefined,
      userInterests: targetGroupIds,
      governorate: governorate._id,
    });

    await admin.save();
    console.log("Admin user created successfully");
  } catch (error) {
    throw new Error(`Admin user initialization failed: ${error.message}`);
  }
}

async function initializeSuperAdminUser(governorate, targetGroupIds) {
  try {
    const existingSuperAdmin = await User.findOne({
      email: process.env.SUPER_ADMIN_EMAIL.toLowerCase().trim(),
    });

    if (existingSuperAdmin) {
      console.log(
        `Super Admin already exists with email: ${existingSuperAdmin.email}`
      );
      return;
    }

    console.log("Super Admin does not exist, creating now...");
    const superAdminRole = await Role.findOne({ type: ROLES.SuperAdmin });
    if (!superAdminRole) {
      throw new Error("SUPER ADMIN role not found");
    }

    const superAdmin = new User({
      firstName: process.env.SUPER_ADMIN_FIRST_NAME,
      lastName: process.env.SUPER_ADMIN_LAST_NAME,
      password: process.env.SUPER_ADMIN_PASSWORD,
      email: process.env.SUPER_ADMIN_EMAIL.toLowerCase().trim(),
      mobile: process.env.SUPER_ADMIN_MOBILE,
      birthdate: new Date(process.env.SUPER_ADMIN_BIRTHDATE),
      gender: process.env.SUPER_ADMIN_GENDER,
      roleId: superAdminRole._id,
      userInterests: targetGroupIds,
      governorate: governorate._id,
    });

    await superAdmin.save();
    console.log("Super Admin user created successfully");
  } catch (error) {
    throw new Error(`Super Admin user initialization failed: ${error.message}`);
  }
}

module.exports = initializeRolesAndAdmin;

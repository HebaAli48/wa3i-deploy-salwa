const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const { Schema } = mongoose;
const { targetGroupsValues } = require("../utils/targetGroupsValues");
const { statuses, translations } = require("../utils/localization");
const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
    },
    lastName: {
      type: String,
      required: true,
      minLength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    // mobile: {
    //   type: String,
    //   required: true,
    //   length: 11,
    // },
    // nationalId: {
    //   type: String,
    //   unique: true,
    //   length: 14,
    // },
    mobile: {
      type: String,
      required: true,
      validate: {
        validator: (v) => /^\d{11}$/.test(v),
        message: "Mobile number must contain exactly 11 digits",
      },
    },
    nationalId: {
      type: String,
      unique: true,
      sparse: true,
      validate: {
        validator: (v) => !v || /^\d{14}$/.test(v),
        message: "National ID must contain exactly 14 digits",
      },
      default: undefined, // Important change
    },
    birthdate: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ["ذكر", "أنثى"],
      required: true,
    },
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Roles",
      required: true,
    },
    userInterests: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Target-group",
        required: true,
      },
    ],
    // userTargetGroupId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Target-group",
    //   required: true,
    // },

    profilePic: {
      type: String,
      default:
        "https://i.pinimg.com/736x/68/69/7e/68697ed39e4b7df530c3a61c1853b81a.jpg",
    },
    governorate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Governorate",
      required: true,
    },
    resetPasswordIndicator: {
      type: Boolean,
      default: false,
    },
    numberOfResetPassword: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: statuses,
      default: translations.active,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// And add this pre-save hook
userSchema.pre("save", function (next) {
  if (!this.nationalId || this.nationalId === "") {
    delete this.nationalId; // Remove the field completely
  }
  next();
});
// Unified population function for all query types
function autoPopulateAll(next) {
  this.populate([
    {
      path: "roleId",
      select: "type",
    },
    {
      path: "userInterests",
      select: "type color",
    },
    {
      path: "events",
    },
    {
      path: "gov",
    },
  ]);
  next();
}

// Apply to all relevant query types
userSchema.pre("find", autoPopulateAll);
userSchema.pre("findOne", autoPopulateAll);
userSchema.pre("findById", autoPopulateAll);
userSchema.pre("findOneAndUpdate", autoPopulateAll);

// For findByIdAndUpdate, we need to populate after the update
userSchema.post("findOneAndUpdate", async function (doc, next) {
  if (doc) {
    await doc.populate([
      {
        path: "roleId",
        select: "type",
      },
      {
        path: "userInterests",
        select: "type color",
      },
      {
        path: "events",
      },
      {
        path: "gov",
      },
    ]); // Removed .execPopulate() as it's no longer needed
  }
  next();
});

/************** Virtual Definitions ***********************/

userSchema.virtual("events", {
  ref: "events",
  localField: "_id",
  foreignField: "registeredUsersIds",
});

userSchema.virtual("gov", {
  ref: "governorates",
  localField: "governorate",
  foreignField: "_id",
  justOne: true,
});

/************** Hashing passwords *********************** */
// hashing password before saving the document to the db
userSchema.pre("save", async function () {
  // hashing password only when changed,
  //  because this pre middlware will be executed when updating also.
  if (this.isModified("password")) {
    const hashedPassword = await bcrypt.hash(
      this.password,
      +process.env.HASHING_COST
    );
    this.password = hashedPassword;
    this.confirmPassword = hashedPassword;
  }
  this.email = this.email.toLowerCase();
});

// avoid returning the password in the response
userSchema.post("save", function () {
  this.email = this.email.toLowerCase();
  this.password = undefined;
  this.confirmPassword = undefined;
});

// comparing the stored password with the entered one
userSchema.methods.comparePassword = async function (password) {
  const isMatch = await bcrypt.compare(password, this.password);
  return isMatch;
};

const User = mongoose.model("users", userSchema);
module.exports = User;

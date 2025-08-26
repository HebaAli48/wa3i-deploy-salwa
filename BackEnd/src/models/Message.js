const mongoose = require("mongoose");
const { statuses, translations } = require("../utils/localization");

const messageSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      minLength: 3,
    },
    lastName: {
      type: String,
      minLength: 3,
    },
    email: {
      type: String,
    },
    content: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: statuses,
      default: translations.active,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true, // Automatically manage created_at and updated_at fields
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
// Define a virtual to populate 'gov' field
messageSchema.virtual("user", {
  ref: "users",
  localField: "userId",
  foreignField: "_id",
  justOne: true, // Allow multiple specialties if needed
  // options: { select: "name" }, // Select only the 'name' field from Specialty
});

messageSchema.pre("find", autoPopulateUser);
messageSchema.pre("findOne", autoPopulateUser);
function autoPopulateUser(next) {
  this.populate("user");

  // this.populate("userName");
  next();
}

const Message = mongoose.model("messages", messageSchema);

module.exports = Message;

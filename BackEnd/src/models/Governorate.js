const mongoose = require("mongoose");

const governorateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    countryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
      required: true,
    },
    position: {
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },
  },
  {
    timestamps: true, // Automatically manage created_at and updated_at fields
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
// Define a virtual to populate 'gov' field
governorateSchema.virtual("country", {
  ref: "countries",
  localField: "countryId",
  foreignField: "_id",
  justOne: true, // Allow multiple specialties if needed
  options: { select: "name" }, // Select only the 'name' field from Specialty
});

governorateSchema.pre("find", autoPopulateCountry);
governorateSchema.pre("findOne", autoPopulateCountry);
function autoPopulateCountry(next) {
  this.populate("country");

  // this.populate("userName");
  next();
}
const Governorate = mongoose.model("governorates", governorateSchema);

module.exports = Governorate;

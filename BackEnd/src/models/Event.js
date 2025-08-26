const mongoose = require("mongoose");

const { Schema } = mongoose;
const { targetGroupsValues } = require("../utils/targetGroupsValues");
const { categoryValues } = require("../utils/categoryValues");
const AppError = require("../utils/AppError");

const eventSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 4,
    },

    description: {
      type: String,
      required: true,
      minlength: 8,
    },
    eventAddress: {
      type: String,
      required: true,
      minlength: 3,
    },
    addressGovId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Governorate",
    },

    targetGroupType: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Target-group",
        required: true,
      },
    ],

    registeredUsersIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    category: {
      type: String,
      enum: categoryValues,
      required: true,
    },

    eventImages: {
      type: [String],
    },

    coverImage: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["soon", "registering", "upcoming", "on going", "finished"],
      default: "soon",
    },

    highlight: {
      type: {
        isHighlighted: {
          type: Boolean,
          default: false,
        },
        targetGroups: [
          {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Target-group",
          },
        ],
      },
      default: {
        isHighlighted: false,
        targetGroups: [],
      },
    },

    registerStart_at: { type: String },
    registerEnd_at: { type: String },
    eventStart_at: { type: String },
    eventEnd_at: { type: String },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Middleware function to update event status based on dates
eventSchema.post(["find", "findOne"], async function (docs, next) {
  try {
    const now = new Date();

    // Handle both array (find) and single doc (findOne)
    const documents = Array.isArray(docs) ? docs : [docs];
    if (!documents.length) return next();

    await Promise.all(
      documents.map(async (event) => {
        if (!event) return;

        try {
          // Parse dates - handles both Date objects and string formats
          const parseDate = (dateValue) => {
            if (!dateValue) return null;
            return dateValue instanceof Date ? dateValue : new Date(dateValue);
          };

          const registerStart = parseDate(event.registerStart_at);
          const registerEnd = parseDate(event.registerEnd_at);
          const eventStart = parseDate(event.eventStart_at);
          const eventEnd = parseDate(event.eventEnd_at);

          // Skip if any date is invalid
          if (
            [registerStart, registerEnd, eventStart, eventEnd].some((d) =>
              isNaN(d?.getTime())
            )
          ) {
            console.warn(`Invalid dates in event ${event._id}`);
            return;
          }

          let newStatus;
          if (now < registerStart) {
            newStatus = "soon";
          } else if (now >= registerStart && now < registerEnd) {
            newStatus = "registering";
          } else if (now >= registerEnd && now < eventStart) {
            newStatus = "upcoming";
          } else if (now >= eventStart && now < eventEnd) {
            newStatus = "on going";
          } else {
            newStatus = "finished";
          }
          // console.log("🚀 ~ newStatus:", newStatus);

          // Only update if status changed
          if (event.status !== newStatus) {
            // console.log("here");

            event.status = newStatus;
            await event.save();
          }
        } catch (error) {
          console.error(`Error processing event ${event._id}:`, error);
        }
      })
    );

    next();
  } catch (error) {
    console.error("Error in post-find middleware:", error);
    next(error);
  }
});

eventSchema.virtual("targetGroups", {
  ref: "Target-group",
  localField: "targetGroupType",
  foreignField: "_id",
});

eventSchema.virtual("gov", {
  ref: "governorates",
  localField: "addressGovId",
  foreignField: "_id",
  options: { select: "name" },
});

eventSchema.virtual("highlightedTargetGroups", {
  ref: "Target-group",
  localField: "highlight.targetGroups",
  foreignField: "_id",
});

eventSchema.pre("find", autoPopulateTargetGroups);
eventSchema.pre("findOne", autoPopulateTargetGroups);
function autoPopulateTargetGroups(next) {
  this.populate("targetGroups")
    .populate("gov")
    .populate("highlightedTargetGroups");
  next();
}

const Event = mongoose.model("events", eventSchema);
module.exports = Event;

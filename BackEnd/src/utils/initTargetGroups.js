const TargetGroup = require("../models/TargetGroup");
const { targetGroupsValues } = require("./targetGroupsValues");

const initializeTargetGroup = async () => {
  console.log("Initializing target groups...");
  try {
    // Fetch all existing target groups from the database
    const existingTargetGroups = await TargetGroup.find({});
    const existingTargetGroupTypes = existingTargetGroups.map(
      (group) => group.type
    );

    // Identify new target groups that are not yet in the database
    const newTargetGroups = targetGroupsValues.filter(
      (group) => !existingTargetGroupTypes.includes(group.type)
    );

    if (newTargetGroups.length > 0) {
      // Insert the new target groups into the database
      await TargetGroup.insertMany(newTargetGroups);
      console.log(
        "New target groups added to the database:",
        newTargetGroups.map((g) => g.type)
      );
    } else {
      console.log("No new target groups to add.");
    }
  } catch (err) {
    console.error("Error initializing target groups:", err);
  }
};

module.exports = initializeTargetGroup;

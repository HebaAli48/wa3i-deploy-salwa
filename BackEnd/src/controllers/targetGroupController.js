const TargetGroup = require("../models/TargetGroup");
const Event = require("../models/Event");
const AppError = require("../utils/AppError");

//_________________________________//get all target group //_______________________________//

const getAllTargetGroups = async (req, res, next) => {
  const targetGroups = await TargetGroup.find();
  res
    .status(200)
    .send({ message: `Target groups are sucessfully retrieved`, targetGroups });
};
//_________________________________//get target group by Id //_______________________________//

const getTargetGroupById = async (req, res, next) => {
  // Extract the target group ID from the request parameters
  const { id } = req.params;

  // Fetch the target group by ID using Mongoose's findById method
  const targetGroup = await TargetGroup.findById(id);

  // Check if the target group with the specified ID exists
  if (!targetGroup) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Target group ${id} is not found`, 404));
  }

  // If the target group is found, send a 200 OK response with the target group data
  res.status(200).send({
    message: `Target group ${id} is successfully retrieved`,
    targetGroup,
  });
};

//_________________________________//get Latest events for certain Target group //___________________________________________//

const getLatestTwoEvents = async (req, res, next) => {
  // Extract necessary event information from the request body
  const { targetGroupId } = req.body;

  // Find the latest two events containing the specified target group id in their targetGroupType array
  const latestTwoEvents = await Event.find({
    targetGroupType: { $in: [targetGroupId] },
  })
    .sort({ createdAt: -1 }) // Sort events by created_at in descending order
    .limit(2); // Limit the result to two events

  // Check if there are no events in the required target group
  if (latestTwoEvents.length === 0) {
    return next(new AppError(`There are no events in this target group`, 404));
  }

  res.status(200).send({
    message: `Latest two events for target group ${targetGroupId} are found`,
    latestTwoEvents,
  });
};

//_________________________________//create new target group //_______________________________//

const createNewTargetGroup = async (req, res, next) => {
  // Extract necessary target group information from the request body
  const { type } = req.body;
  // console.log(req.body);

  // Create a new target group
  let createdTargetGroup = await TargetGroup.create({
    type,
  });
  // console.log(createdTargetGroup);

  // Send a success response indicating target group creation
  res.status(201).send({
    message: `Target group created successfully!`,
    createdTargetGroup,
  });
};
//_________________________________//edit target group  by Id //_______________________________//

const editTargetGroupInfo = async (req, res, next) => {
  const { id } = req.params;

  const foundTargetGroup = await TargetGroup.findById(id);

  if (!foundTargetGroup) {
    return next(new AppError(`target group   ${id} is not found`, 404));
  }

  const { type } = req.body.type.trim().toLowerCase();

  const updatedTargetGroup = await TargetGroup.findByIdAndUpdate(
    id,
    {
      type,
    },
    { new: true }
  );

  if (!updatedTargetGroup) {
    return next(new AppError("target group   Not Found", 404));
  }

  res.status(200).send({
    message: "target group   has been updated successfully",
    updatedTargetGroup,
  });
};
//_________________________________//delete target group by Id //_______________________________//

const deleteTargetGroupById = async (req, res, next) => {
  // Extract the target group ID from the request parameters
  const { id } = req.params;

  // Fetch and delete the target group by ID using Mongoose's findByIdAndDelete method
  const deletedTargetGroup = await TargetGroup.findByIdAndDelete(id);

  // Check if the target group with the specified ID exists
  if (!deletedTargetGroup) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Target group  ${id}  is not found`, 404));
  }

  // If the target group is successfully deleted, send a 200 OK response with the deleted target group data
  res.status(200).send({
    message: "Target Group Is Deleted Successfully",
    deletedTargetGroup,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllTargetGroups,
  getTargetGroupById,
  getLatestTwoEvents,
  createNewTargetGroup,
  editTargetGroupInfo,
  deleteTargetGroupById,
};

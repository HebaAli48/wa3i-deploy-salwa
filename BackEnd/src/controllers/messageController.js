const Message = require("../models/Message");
const AppError = require("../utils/AppError");
const { translations } = require("../utils/localization");
const verifyToken = require("../utils/verifyToken");

//_________________________________//get all message //_______________________________//

const getAllmessages = async (req, res, next) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.status(200).send({
    message: translations.msgsRetrievedSucessfully,

    messages,
  });
};
//_________________________________//get message by Id //_______________________________//

const getMessageById = async (req, res, next) => {
  // Extract the message ID from the request parameters
  const { id } = req.params;

  // Fetch the message by ID using Mongoose's findById method
  const foundMsg = await Message.findById(id);

  // Check if the message with the specified ID exists
  if (!foundMsg) {
    // If not found, send a 404 Not Found response
    return next(new AppError(translations.msgNotFound, 404));
  }

  // If the message is found, send a 200 OK response with the message data
  res.status(200).send({
    message: translations.msgRetrievedSucessfully,

    foundMsg,
  });
};

//_________________________________//create new message //_______________________________//

const createNewMessage = async (req, res, next) => {
  const { firstName, lastName, email, content } = req.body;
  let newMessageData = {
    content,
  };

  if (req.user) {
    // ✅ Logged in user – use their userId
    newMessageData.userId = req.user._id;
  } else {
    // ✅ Guest user – require name and email
    newMessageData.firstName = firstName;
    newMessageData.lastName = lastName;
    newMessageData.email = email;
  }

  // console.log("📝 Creating message with data:", newMessageData);

  const createdMessage = await Message.create(newMessageData);

  res.status(201).send({
    message: translations.msgsCreatedSucessfully,
    createdMessage,
  });
};

//_________________________________//toggle between activation  by Id //_______________________________//

const toggleMessageStatusById = async (req, res, next) => {
  const { id } = req.params;

  // Find the foundMsg by ID
  const foundMsg = await Message.findById(id);
  // console.log(foundMsg);

  // Check if the foundMsg exists
  if (!foundMsg) {
    return next(new AppError(`${translations.msgNotFound} ${id}`, 404));
  }

  // Toggle the status based on the current value
  const newStatus = (foundMsg.status = translations.active
    ? "deactive"
    : "active");

  // Update the status
  foundMsg.status = newStatus;
  await foundMsg.save();
  // console.log(newStatus);

  // Respond with the updated foundMsg
  res.status(200).json({
    message: translations.statusToggledSucessfully,

    foundMsg,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllmessages,
  getMessageById,
  createNewMessage,
  toggleMessageStatusById,
};

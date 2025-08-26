// const roles = [
//   "add topics",
//   "edit topics",
//   "remove topics",

//   "show messages",
//   "delete messages",

//   "show reports", //Admin

//   "show all user", //Admin

//   "show certain user", //Admin and user
//   "remove user", //Admin
//   "change role", //Admin

//   "upload profile pic", //any expect guest
//   "change passwords", //any expect guest

//   "create events",
//   "edit events",
//   "delete events",
//   "show course",
// ];
const ROLES = {
  SuperAdmin: "super_admin",
  ADMIN: "admin",
  EDITOR: "editor",
  MONITOR: "monitor",
  TRAINER: "trainer",
  TRAINEE: "trainee",
  USER: "user",
};

module.exports = ROLES;

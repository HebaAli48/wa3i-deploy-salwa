const targetGroupsValues = [
  { type: "parents", color: "#DB7575" },
  { type: "childern", color: "#78D5D7" },
  { type: "youth", color: "#64508C" },
  { type: "women", color: "#C63030" },
  { type: "teachers", color: "#C1A633" },
  { type: "elderly", color: "#07A0A0" },
];
// Extract just the type values for enum validation
const targetGroupTypes = targetGroupsValues.map((group) => group.type);
const targetGroupColors = targetGroupsValues.map((group) => group.color);

module.exports = {
  targetGroupsValues,
  targetGroupTypes,
  targetGroupColors,
};

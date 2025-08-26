import React from "react";

const InfoCard = ({
  icon: Icon,
  title,
  children,
  gradient = "from-blue-50 to-blue-100",
  borderColor = "border-blue-100",
}) => (
  <div
    className={`w-full bg-gradient-to-br ${gradient} p-5 rounded-xl shadow-sm border ${borderColor} transition-all duration-300 hover:shadow-md`}
  >
    <div className="flex items-center mb-3">
      <Icon className="h-6 w-6 text-blue-600 ml-2" />
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    </div>
    {children}
  </div>
);

export default InfoCard;

import React from "react";

const NotificationToast = ({ msg, className }) => {
  return (
    <div className="flex items-center space-x-2">
      <span className={`${className}`}>{msg} </span>
    </div>
  );
};

export default NotificationToast;

import React from "react";
import ShowUserProfile from "../../../components/adminComponents/userManagement/ShowUserProfile";

const ShowProfile = ({ userData, onUserUpdate }) => {
  return <ShowUserProfile userData={userData} onUserUpdate={onUserUpdate} />;
};

export default ShowProfile;

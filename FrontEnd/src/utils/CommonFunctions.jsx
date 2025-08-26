import { baseUrl } from "./localization";

export const getAssetUrl = (profilePic) => {
  if (/^https?:\/\//.test(profilePic) || /^data:image\//.test(profilePic)) {
    return profilePic;
  }
  return `${baseUrl}/${profilePic}`;
};

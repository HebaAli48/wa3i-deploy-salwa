import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Modal from "react-modal";
import resetPasswordSchema from "../../../models/ResetPasswordSchema";
import ConfirmationModal from "../../UI/ConfirmationModal";
import { userContext } from "../../../utils/ContextApis";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { userChangePassword } from "../../../apis/userApi";
import Toastify from "../../UI/Toastify";
import { object, string, ref } from "yup";
import { translations } from "../../../utils/localization";

// Update the schema to include currentPassword
const passwordSchema = resetPasswordSchema.shape({
  currentPassword: string().required(translations.CurrentPasswordRequired),
});

const ChangePasswordModal = ({ isOpen, onRequestClose }) => {
  const { user } = useContext(userContext);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(passwordSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await userChangePassword(user.id, {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      Toastify("success", response.data.message);
      reset();
      onRequestClose();
    } catch (error) {
      console.error("Error changing password:", error);
      Toastify("error", error.response?.data?.message || "حدث خطأ ما");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    // If confirmation modal is open, close just that first
    if (showConfirmation) {
      setShowConfirmation(false);
      return;
    }

    // Otherwise, reset form and close main modal
    reset();
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    onRequestClose();
  };
  const handleLocalSubmit = (data) => {
    setShowConfirmation(true);
  };

  const handleConfirmation = () => {
    handleSubmit(onSubmit)();
    setShowConfirmation(false);
  };

  const togglePasswordVisibility = (field) => {
    switch (field) {
      case "current":
        setShowCurrentPassword(!showCurrentPassword);
        break;
      case "new":
        setShowNewPassword(!showNewPassword);
        break;
      case "confirm":
        setShowConfirmPassword(!showConfirmPassword);
        break;
      default:
        break;
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={handleCloseModal}
        contentLabel={translations.changePassword}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md mx-auto my-10 overflow-hidden"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        // Add these props to allow multiple modals
        ariaHideApp={false}
        shouldCloseOnOverlayClick={true}
      >
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
            {translations.changePassword}{" "}
          </h2>

          <form onSubmit={handleSubmit(handleLocalSubmit)}>
            <div className="mb-4">
              <label
                htmlFor="currentPassword"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {translations.CurrentPassword}
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("current")}
                  className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  disabled={isSubmitting}
                >
                  {showCurrentPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  id="currentPassword"
                  {...register("currentPassword")}
                  className={`w-full px-4 py-2 border rounded-md ${
                    errors.currentPassword
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  } focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-white pl-10`}
                  placeholder={translations.enterCurrentPassword}
                  disabled={isSubmitting}
                />
              </div>
              {errors.currentPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.currentPassword.message}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="newPassword"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {translations.newPassword}
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("new")}
                  className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  disabled={isSubmitting}
                >
                  {showNewPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
                <input
                  type={showNewPassword ? "text" : "password"}
                  id="newPassword"
                  {...register("newPassword")}
                  className={`w-full px-4 py-2 border rounded-md ${
                    errors.newPassword
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  } focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-white pl-10`}
                  placeholder={translations.enterNewPassword}
                  disabled={isSubmitting}
                />
              </div>
              {errors.newPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {translations.confirmPassword}{" "}
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("confirm")}
                  className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  disabled={isSubmitting}
                >
                  {showConfirmPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  {...register("confirmPassword")}
                  className={`w-full px-4 py-2 border rounded-md ${
                    errors.confirmPassword
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  } focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-white pl-10`}
                  placeholder={translations.enterNewPassword}
                  disabled={isSubmitting}
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 dark:border-gray-600"
                disabled={isSubmitting}
              >
                {translations.cancel}
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? translations.changing
                  : translations.changePassword}
              </button>
            </div>
          </form>
        </div>
      </Modal>

      <ConfirmationModal
        show={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        onConfirm={handleConfirmation}
        message={translations.areUSureChangePW}
        // Add these props to allow multiple modals
        ariaHideApp={false}
        shouldCloseOnOverlayClick={false}
      />
    </>
  );
};

export default ChangePasswordModal;

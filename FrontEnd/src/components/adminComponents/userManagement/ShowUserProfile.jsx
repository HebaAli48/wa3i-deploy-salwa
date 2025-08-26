import React, { useState, useContext, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  MapPinIcon,
  IdentificationIcon,
  CalendarIcon,
  PhoneIcon,
  AtSymbolIcon,
  LockClosedIcon,
  CheckBadgeIcon,
  UserCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  KeyIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";
import { targetTypeToArabic } from "../../../utils/localization";
import { getAssetUrl } from "../../../utils/CommonFunctions";
import { formatDateOnly } from "../../../utils/DateFormate";
import {
  adminChangeUserPassword,
  adminChangeUserStatus,
  adminChangeUserRole,
} from "../../../apis/userApi";
import { getAllRoles } from "../../../apis/roleApi";
import Toastify from "../../UI/Toastify";
import resetPasswordSchema from "../../../models/ResetPasswordSchema";
import CustomDropdown from "./../../UI/CustomDropdown";
import InfoCard from "./InfoCard";
import ActionButton from "./ActionButton";
import InputField from "./InputField";
import ActionModal from "./ActionModal";

const ShowProfile = ({ userData, onUserUpdate }) => {
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showRoleChangeModal, setShowRoleChangeModal] = useState(false);
  const [confirmationAction, setConfirmationAction] = useState(null);
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(userData?.roleId?._id || "");
  const [loading, setLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPasswordForm,
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onChange",
  });

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoading(true);
        const response = await getAllRoles();
        setRoles(response.data.roles || []);
      } catch (error) {
        console.error("Error fetching roles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, []);

  const personalInfoFields = [
    {
      name: "firstName",
      label: "الاسم الأول",
      value: userData.firstName || "غير متوفر",
      icon: UserCircleIcon,
    },
    {
      name: "lastName",
      label: "الاسم الأخير",
      value: userData.lastName || "غير متوفر",
      icon: UserCircleIcon,
    },
    {
      name: "mobile",
      label: "رقم الهاتف",
      value: userData.mobile || "غير متوفر",
      icon: PhoneIcon,
    },
    {
      name: "nationalId",
      label: "الرقم القومي",
      value: userData.nationalId || "غير متوفر",
      icon: IdentificationIcon,
    },
    {
      name: "birthdate",
      label: "تاريخ الميلاد",
      value: userData.birthdate
        ? new Date(userData.birthdate).toLocaleDateString("ar-EG")
        : "غير متوفر",
      icon: CalendarIcon,
    },
    {
      name: "gender",
      label: "النوع",
      value: userData.gender || "غير متوفر",
      icon: UserCircleIcon,
    },
  ];

  const location = userData?.gov
    ? `${userData.gov.country?.name || "غير محدد"} - ${
        userData.gov.name || "غير محدد"
      }`
    : "غير محدد";

  const handleSubmitPasswordChange = async (data) => {
    try {
      setLoading(true);
      await adminChangeUserPassword(userData._id, data);
      setShowChangePasswordModal(false);
      resetPasswordForm();
      Toastify("success", "تم تغيير كلمة المرور بنجاح");
    } catch (error) {
      console.error("Error changing password:", error);
      Toastify("error", "فشل تغيير كلمة المرور. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = () => {
    setConfirmationAction("toggleStatus");
    setShowConfirmation(true);
  };

  const handleRoleChange = () => {
    if (!selectedRole) {
      Toastify("warning", "يرجى اختيار دور أولاً");
      return;
    }
    setConfirmationAction("changeRole");
    setShowConfirmation(true);
  };

  const confirmAction = async () => {
    try {
      setLoading(true);
      if (confirmationAction === "toggleStatus") {
        const response = await adminChangeUserStatus(userData._id);
        if (response.status === 200) {
          const updatedUser = {
            ...userData,
            status: userData.status === "active" ? "inactive" : "active",
          };
          onUserUpdate(updatedUser);
          Toastify("success", response.data.message);
        }
      } else if (confirmationAction === "changeRole") {
        const response = await adminChangeUserRole(userData._id, selectedRole);
        if (response.status === 200) {
          const roleObj = roles.find((r) => r._id === selectedRole);
          const updatedUser = {
            ...userData,
            roleId: roleObj,
          };
          onUserUpdate(updatedUser);
          Toastify("success", response.data.message);
          setShowRoleChangeModal(false);
        }
      }
      setShowConfirmation(false);
    } catch (error) {
      console.error(`Error ${confirmationAction}:`, error);
      Toastify(
        "error",
        `فشل في ${
          confirmationAction === "toggleStatus"
            ? "تغيير حالة الحساب"
            : "تغيير الدور"
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  if (!userData) {
    return (
      <div className="mx-auto my-8 p-8 bg-white rounded-xl shadow-lg max-w-md text-center">
        <div className="text-6xl mb-4">😕</div>
        <p className="text-red-600 font-semibold text-lg">
          لا توجد بيانات مستخدم متاحة
        </p>
        <p className="text-gray-500 mt-2">
          يرجى التحقق من صحة البيانات والمحاولة مرة أخرى
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto my-8 p-8 bg-white rounded-2xl shadow-xl max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        <div className="w-full lg:w-1/3 space-y-4 h-full flex flex-col">
          <div className="flex flex-col items-center">
            <div className="relative group w-56 h-56 rounded-full bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center overflow-hidden border-8 border-white shadow-2xl">
              {userData?.profilePic && (
                <img
                  src={getAssetUrl(userData.profilePic)}
                  alt={`${userData.firstName || ""} ${userData.lastName || ""}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 "
                />
              )}
            </div>
          </div>

          <InfoCard
            icon={IdentificationIcon}
            title="الدور الوظيفي"
            gradient="from-green-50 to-emerald-100"
            borderColor="border-green-200"
          >
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <p className="text-lg font-semibold text-green-700">
                {userData?.roleId?.type || "غير محدد"}
              </p>
            </div>
          </InfoCard>

          <InfoCard icon={MapPinIcon} title="الموقع الجغرافي">
            <p className="text-gray-700 bg-white p-4 rounded-lg shadow-sm">
              {location}
            </p>
          </InfoCard>

          <InfoCard
            icon={UserCircleIcon}
            title="الاهتمامات"
            gradient="from-purple-50 to-pink-100"
            borderColor="border-purple-200"
          >
            {userData?.userInterests?.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {userData.userInterests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 hover:scale-105"
                    style={{
                      backgroundColor: `${interest.color}20`,
                      color: interest.color,
                      border: `2px solid ${interest.color}`,
                    }}
                  >
                    {targetTypeToArabic[interest.type] || interest.type}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4 bg-white rounded-lg">
                لا توجد اهتمامات محددة
              </p>
            )}
          </InfoCard>

          <div className="space-y-3 mt-auto">
            <ActionButton
              variant={userData.status === "active" ? "danger" : "success"}
              onClick={handleToggleStatus}
              fullWidth
              icon={
                userData.status === "active" ? LockClosedIcon : CheckBadgeIcon
              }
            >
              {userData.status === "active" ? "تعطيل الحساب" : "تفعيل الحساب"}
            </ActionButton>

            <ActionButton
              variant="primary"
              onClick={() => setShowRoleChangeModal(true)}
              fullWidth
              icon={UserCircleIcon}
            >
              تغيير الدور
            </ActionButton>

            <ActionButton
              variant="warning"
              onClick={() => setShowChangePasswordModal(true)}
              fullWidth
              icon={LockClosedIcon}
            >
              تغيير كلمة المرور
            </ActionButton>
          </div>
        </div>

        <div className="w-full lg:w-2/3 space-y-10 h-full">
          <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-blue-200 flex items-center">
              <UserCircleIcon className="h-8 w-8 text-blue-600 ml-2" />
              المعلومات الشخصية
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {personalInfoFields.map((field) => {
                const Icon = field.icon;
                return (
                  <div
                    key={field.name}
                    className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center mb-2">
                      <Icon className="h-5 w-5 text-blue-500 ml-2" />
                      <label className="text-sm font-semibold text-gray-600">
                        {field.label}
                      </label>
                    </div>
                    <p className="text-lg text-gray-800 font-medium">
                      {field.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-blue-200 flex items-center">
              <AtSymbolIcon className="h-8 w-8 text-blue-600 ml-2" />
              معلومات الحساب
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <AtSymbolIcon className="h-5 w-5 text-blue-500 ml-2" />
                  <label className="text-sm font-semibold text-gray-600">
                    البريد الإلكتروني
                  </label>
                </div>
                <p className="text-lg text-gray-800 font-medium">
                  {userData.email || "غير متوفر"}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <div
                    className={`h-3 w-3 rounded-full ml-2 ${
                      userData?.status === "active"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  />
                  <label className="text-sm font-semibold text-gray-600">
                    حالة الحساب
                  </label>
                </div>
                <p
                  className={`text-lg font-bold ${
                    userData?.status === "active"
                      ? "text-green-700"
                      : "text-red-700"
                  }`}
                >
                  {userData?.status === "active" ? "نشط" : "غير نشط"}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <CalendarIcon className="h-5 w-5 text-blue-500 ml-2" />
                  <label className="text-sm font-semibold text-gray-600">
                    تاريخ الإنشاء
                  </label>
                </div>
                <p className="text-lg text-gray-800 font-medium">
                  {userData?.createdAt
                    ? formatDateOnly(userData.createdAt)
                    : "غير متوفر"}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <CalendarIcon className="h-5 w-5 text-blue-500 ml-2" />
                  <label className="text-sm font-semibold text-gray-600">
                    آخر تحديث
                  </label>
                </div>
                <p className="text-lg text-gray-800 font-medium">
                  {userData?.updatedAt
                    ? formatDateOnly(userData.updatedAt)
                    : "غير متوفر"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ActionModal
        isOpen={showChangePasswordModal}
        onRequestClose={() => {
          setShowChangePasswordModal(false);
          resetPasswordForm();
          setShowNewPassword(false);
          setShowConfirmPassword(false);
        }}
        title={
          <div className="flex items-center gap-2">
            <KeyIcon className="h-6 w-6 text-white" />
            <span>تغيير كلمة المرور</span>
          </div>
        }
      >
        <form onSubmit={handlePasswordSubmit(handleSubmitPasswordChange)}>
          <div className="space-y-6">
            {/* New Password Field with Toggle */}
            <div className="relative">
              <InputField
                label="كلمة المرور الجديدة"
                name="newPassword"
                type={showNewPassword ? "text" : "password"}
                register={register("newPassword")}
                error={passwordErrors.newPassword?.message}
                placeholder="أدخل كلمة المرور الجديدة"
              />
              <button
                type="button"
                className="absolute left-3 top-11 text-gray-500"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? (
                  <EyeSlashIcon className="h-5 w-5" />
                ) : (
                  <EyeIcon className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Confirm Password Field with Toggle */}
            <div className="relative">
              <InputField
                label="تأكيد كلمة المرور"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                register={register("confirmPassword")}
                error={passwordErrors.confirmPassword?.message}
                placeholder="أعد إدخال كلمة المرور"
              />
              <button
                type="button"
                className="absolute left-3 top-11 text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeSlashIcon className="h-5 w-5" />
                ) : (
                  <EyeIcon className="h-5 w-5" />
                )}
              </button>
            </div>

            <div className="flex gap-4 pt-4 justify-center">
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setShowChangePasswordModal(false);
                  resetPasswordForm();
                  setShowNewPassword(false);
                  setShowConfirmPassword(false);
                }}
                className="w-auto px-6"
                icon={XCircleIcon}
                type="button"
              >
                إلغاء
              </ActionButton>
              <ActionButton
                variant="primary"
                className="w-auto px-6"
                disabled={loading}
                icon={CheckBadgeIcon}
                type="submit"
              >
                {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
              </ActionButton>
            </div>
          </div>
        </form>
      </ActionModal>

      <ActionModal
        isOpen={showRoleChangeModal}
        onRequestClose={() => setShowRoleChangeModal(false)}
        title={
          <div className="flex items-center gap-2">
            <UserCircleIcon className="h-6 w-6 text-white" />
            <span>تغيير دور المستخدم</span>
          </div>
        }
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              اختر الدور الجديد
            </label>

            <CustomDropdown
              options={[
                ...roles.map((role) => ({
                  value: role._id,
                  label: role.type,
                })),
              ]}
              value={selectedRole}
              onChange={setSelectedRole}
              placeholder={selectedRole}
              className="w-full"
            />
          </div>

          <div className="flex gap-4 pt-4 justify-center">
            <ActionButton
              variant="secondary"
              onClick={() => setShowRoleChangeModal(false)}
              className="w-auto px-6"
              icon={XCircleIcon}
            >
              إلغاء
            </ActionButton>
            <ActionButton
              variant="primary"
              onClick={handleRoleChange}
              className="w-auto px-6"
              disabled={loading || !selectedRole}
              icon={ArrowPathIcon}
            >
              {loading ? "جاري التغيير..." : "تغيير الدور"}
            </ActionButton>
          </div>
        </div>
      </ActionModal>

      <ActionModal
        isOpen={showConfirmation}
        onRequestClose={() => setShowConfirmation(false)}
        title={
          <div className="flex items-center gap-2">
            <ExclamationTriangleIcon className="h-6 w-6 text-white" />
            <span>تأكيد الإجراء</span>
          </div>
        }
      >
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              {confirmationAction === "toggleStatus" ? (
                userData.status === "active" ? (
                  <LockClosedIcon className="h-12 w-12 text-red-500" />
                ) : (
                  <CheckBadgeIcon className="h-12 w-12 text-green-500" />
                )
              ) : (
                <UserCircleIcon className="h-12 w-12 text-blue-500" />
              )}
            </div>
            <p className="text-lg text-gray-700">
              {confirmationAction === "toggleStatus"
                ? `هل أنت متأكد أنك تريد ${
                    userData.status === "active" ? "تعطيل" : "تفعيل"
                  } هذا الحساب؟`
                : "هل أنت متأكد أنك تريد تغيير دور هذا المستخدم؟"}
            </p>
          </div>

          <div className="flex gap-4 pt-4 justify-center">
            <ActionButton
              variant="secondary"
              onClick={() => setShowConfirmation(false)}
              className="w-auto px-6"
              icon={XCircleIcon}
            >
              إلغاء
            </ActionButton>
            <ActionButton
              variant={
                confirmationAction === "toggleStatus" &&
                userData.status === "active"
                  ? "danger"
                  : "success"
              }
              onClick={confirmAction}
              className="w-auto px-6"
              disabled={loading}
              icon={CheckBadgeIcon}
            >
              {loading ? "جاري التنفيذ..." : "تأكيد الإجراء"}
            </ActionButton>
          </div>
        </div>
      </ActionModal>
    </div>
  );
};

export default ShowProfile;

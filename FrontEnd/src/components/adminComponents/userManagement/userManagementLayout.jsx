import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../../store/slices/loadingSlice";
import Toastify from "../../UI/Toastify";
import ConfirmationModal from "../../UI/ConfirmationModal";
import { getAllUsers, getAllUserStatuses } from "../../../apis/userApi";
import { getAllRoles } from "../../../apis/roleApi";
import ShowProfile from "../../../pages/admin/userManagement/ShowProfile";
import Modal from "react-modal";
import CustomDropdown from "../../UI/CustomDropdown";
import Loading from "../../UI/Loading";
import {
  LockClosedIcon,
  CheckBadgeIcon,
  KeyIcon,
  UserCircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";

import {
  adminChangeUserPassword,
  adminChangeUserStatus,
  adminChangeUserRole,
} from "../../../apis/userApi";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import resetPasswordSchema from "../../../models/ResetPasswordSchema";

Modal.setAppElement("#root");

const UserManagementLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [roles, setRoles] = useState([]);
  const [userStatuses, setUserStatuses] = useState([]);

  const roleColors = {
    admin: "purple-600",
    monitor: "red-500",
    editor: "green-500",
    trainer: "orange-500",
    trainee: "yellow-400",
    user: "blue-500",
  };
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState({
    role: "",
    status: "",
    gender: "",
  });

  // Modal states
  const [showStatusConfirmation, setShowStatusConfirmation] = useState(false);
  const [showRoleConfirmation, setShowRoleConfirmation] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [activeOperation, setActiveOperation] = useState("activation");
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);

  const isLoading = useSelector((state) => state.loading.isLoading);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const itemsPerPage = 10;
  // React Hook Form for password reset
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });

  const userOperations = [
    {
      id: "activation",
      label: "تفعيل المستخدمين",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      color: "green",
    },
    {
      id: "roles",
      label: "إدارة الصلاحيات",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      color: "purple",
    },
    {
      id: "password",
      label: "كلمة المرور",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
      color: "red",
    },
  ];

  useEffect(() => {
    const fetchRolesAndStatuses = async () => {
      try {
        dispatch(setLoading(true));
        const rolesResponse = await getAllRoles();
        setRoles(rolesResponse.data.roles || []);

        const statusesResponse = await getAllUserStatuses();
        setUserStatuses(statusesResponse.data.statuses || []);
      } catch (error) {
        console.error("Error fetching roles or statuses:", error);
        Toastify("error", "حدث خطأ أثناء جلب بيانات الصلاحيات أو الحالات");
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchRolesAndStatuses();
  }, [dispatch]);

  useEffect(() => {
    const pathParts = location.pathname.split("/");
    const operation = pathParts[pathParts.length - 1];
    if (userOperations.some((op) => op.id === operation)) {
      setActiveOperation(operation);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchInput]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, filters.role, filters.status, filters.gender]);

  const fetchUsers = useCallback(
    async (page = currentPage) => {
      dispatch(setLoading(true));
      try {
        const params = {
          page,
          limit: itemsPerPage,
        };

        if (debouncedSearch.trim()) {
          params.search = debouncedSearch.trim();
        }

        if (filters.role) {
          params.role = filters.role;
        }

        if (filters.status) {
          params.status = filters.status;
        }

        if (filters.gender) {
          params.gender = filters.gender;
        }

        const response = await getAllUsers(params);
        const responseData = response?.data || response;

        if (responseData) {
          setUsers(responseData.data.users || []);
          setTotalPages(responseData.data.totalPages || 1);
          setTotalCount(responseData.data.totalCount || 0);

          if (
            responseData.data.totalPages > 0 &&
            page > responseData.data.totalPages
          ) {
            setCurrentPage(1);
            await fetchUsers(1);
          }
        } else {
          setUsers([]);
          setTotalPages(1);
          setTotalCount(0);
        }
      } catch (err) {
        console.error("Error fetching users:", err);
        Toastify("error", "حدث خطأ أثناء جلب بيانات المستخدمين");
        setUsers([]);
        setTotalPages(1);
        setTotalCount(0);
      } finally {
        dispatch(setLoading(false));
      }
    },
    [currentPage, itemsPerPage, debouncedSearch, filters, dispatch]
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleToggleStatus = (userId) => {
    const user = users.find((u) => u._id === userId);
    setSelectedUser(user);
    setShowStatusConfirmation(true);
  };

  const confirmStatusChange = async () => {
    if (!selectedUser) return;

    try {
      dispatch(setLoading(true));
      const response = await adminChangeUserStatus(selectedUser._id);

      setUsers(
        users.map((u) =>
          u._id === selectedUser._id
            ? { ...u, status: u.status === "active" ? "inactive" : "active" }
            : u
        )
      );

      if (selectedProfile && selectedProfile._id === selectedUser._id) {
        setSelectedProfile({
          ...selectedProfile,
          status: selectedProfile.status === "active" ? "inactive" : "active",
        });
      }

      Toastify("success", response.data.message);
    } catch (error) {
      console.error("Error toggling user status:", error);
      Toastify("error", "حدث خطأ أثناء تحديث حالة المستخدم");
    } finally {
      dispatch(setLoading(false));
      setShowStatusConfirmation(false);
      setSelectedUser(null);
    }
  };

  const handleRoleChange = (userId, newRole) => {
    const user = users.find((u) => u._id === userId);
    setSelectedUser(user);
    setNewRole(newRole);
    setShowRoleConfirmation(true);
  };

  const confirmRoleChange = async () => {
    if (!selectedUser || !newRole) return;

    try {
      dispatch(setLoading(true));
      await adminChangeUserRole(selectedUser._id, newRole);

      const roleObj = roles.find((r) => r._id === newRole);

      setUsers(
        users.map((user) =>
          user._id === selectedUser._id ? { ...user, roleId: roleObj } : user
        )
      );

      if (selectedProfile && selectedProfile._id === selectedUser._id) {
        setSelectedProfile({
          ...selectedProfile,
          roleId: roleObj,
        });
      }

      Toastify("success", "تم تحديث صلاحية المستخدم بنجاح");
    } catch (error) {
      console.error("Error changing user role:", error);
      Toastify("error", "حدث خطأ أثناء تحديث صلاحية المستخدم");
    } finally {
      dispatch(setLoading(false));
      setShowRoleConfirmation(false);
      setSelectedUser(null);
      setNewRole("");
    }
  };

  const handleShowProfile = (user) => {
    setSelectedProfile(user);
    setShowProfileModal(true);
  };

  const handlePasswordResetClick = (userId) => {
    const user = users.find((u) => u._id === userId);
    setSelectedUser(user);
    setShowPasswordModal(true);
  };

  const submitPasswordReset = async (data) => {
    if (!selectedUser) return;

    try {
      dispatch(setLoading(true));
      await adminChangeUserPassword(selectedUser._id, data);

      Toastify("success", "تم إعادة تعيين كلمة المرور بنجاح");
      setShowPasswordModal(false);
      reset();
    } catch (error) {
      console.error("Error resetting password:", error);
      Toastify("error", "حدث خطأ أثناء إعادة تعيين كلمة المرور");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleClearAll = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setFilters({ role: "", status: "", gender: "" });
    setCurrentPage(1);
  };

  const clearFilter = (filterName) => {
    if (filterName === "search") {
      setSearchInput("");
      setDebouncedSearch("");
    } else {
      setFilters((prev) => ({ ...prev, [filterName]: "" }));
    }
  };

  const handleCardChange = (operationId) => {
    navigate(`/user-management/${operationId}`);
    setFilters({
      role: "",
      status: "",
      gender: "",
    });
    setSearchInput("");
    setDebouncedSearch("");
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      setCurrentPage(newPage);
    }
  };

  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pageNumbers = getPageNumbers();

    return (
      <div className="flex flex-wrap justify-center items-center mt-6 gap-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          السابق
        </button>

        {pageNumbers.map((page, index) =>
          page === "..." ? (
            <span key={`dots-${index}`} className="px-2 py-2 text-gray-500">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-3 py-2 rounded-md min-w-[40px] text-sm ${
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          التالي
        </button>
      </div>
    );
  };

  const hasActiveFilters =
    searchInput || filters.role || filters.status || filters.gender;

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      width: "80%",
      maxWidth: "900px",
      maxHeight: "90vh",
      overflow: "auto",
      padding: "0",
      border: "none",
      borderRadius: "0.5rem",
      boxShadow:
        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    },
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      zIndex: 1000,
    },
  };

  return (
    <div className="flex flex-col h-full" dir="rtl">
      <div className="px-6 pt-6 pb-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">
          نظام إدارة المستخدمين
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          يمكنك عرض، تفعيل أو تغيير صلاحيات المستخدمين من هنا
        </p>
      </div>

      <div className="p-6 border-b-2 border-gray-100 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {userOperations.map((operation) => (
            <div
              key={operation.id}
              onClick={() => handleCardChange(operation.id)}
              className={`bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300 border ${
                activeOperation === operation.id
                  ? operation.color === "green"
                    ? "border-green-500"
                    : operation.color === "purple"
                    ? "border-purple-500"
                    : operation.color === "red"
                    ? "border-red-500"
                    : "border-blue-500"
                  : "border-gray-200 hover:border-blue-200"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className={`p-3 rounded-full mb-4 ${
                    activeOperation === operation.id
                      ? operation.color === "green"
                        ? "bg-green-100 text-green-600"
                        : operation.color === "purple"
                        ? "bg-purple-100 text-purple-600"
                        : operation.color === "red"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {operation.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {operation.label}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-6 bg-gray-50">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-2">
            {userOperations.find((op) => op.id === activeOperation)?.label ||
              "إدارة المستخدمين"}
          </h2>

          <div className="mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="ابحث بالاسم أو البريد الإلكتروني..."
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  value={searchInput}
                  onChange={handleSearchChange}
                />
              </div>

              <CustomDropdown
                options={[
                  { value: "", label: "جميع الصلاحيات" },
                  ...roles.map((role) => ({
                    value: role._id,
                    label: role.type,
                  })),
                ]}
                value={filters.role}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, role: value }))
                }
                placeholder="جميع الصلاحيات"
                className="w-full"
              />

              <CustomDropdown
                options={[
                  { value: "", label: "جميع الحالات" },
                  ...userStatuses.map((status) => ({
                    value: status,
                    label: status === "active" ? "نشط" : "غير نشط",
                  })),
                ]}
                value={filters.status}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, status: value }))
                }
                placeholder="جميع الحالات"
                className="w-full"
              />
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-gray-600">الفلاتر النشطة:</span>

                {searchInput && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    البحث: "{searchInput}"
                    <button
                      onClick={() => clearFilter("search")}
                      className="mr-1 hover:text-blue-600"
                    >
                      <FiX size={14} />
                    </button>
                  </span>
                )}

                {filters.role && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {roles.find((r) => r._id === filters.role)?.type ||
                      filters.role}
                    <button
                      onClick={() => clearFilter("role")}
                      className="mr-1 hover:text-green-600"
                    >
                      <FiX size={14} />
                    </button>
                  </span>
                )}

                {filters.status && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {filters.status === "active" ? "نشط" : "غير نشط"}
                    <button
                      onClick={() => clearFilter("status")}
                      className="mr-1 hover:text-purple-600"
                    >
                      <FiX size={14} />
                    </button>
                  </span>
                )}

                <button
                  onClick={handleClearAll}
                  className="text-xs text-red-600 hover:text-red-800 underline"
                >
                  مسح جميع الفلاتر
                </button>
              </div>
            )}
          </div>

          {isLoading && <Loading />}

          {!isLoading && (
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الاسم
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      البريد الإلكتروني
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الصلاحية
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الحالة
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.length > 0 ? (
                    users.map((user) => (
                      <tr
                        key={user._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td
                          className="px-6 py-4 text-sm font-medium text-gray-900 hover:scale-x-[102%] hover:cursor-pointer"
                          onClick={() => handleShowProfile(user)}
                        >
                          {user.firstName} {user.lastName}
                        </td>
                        <td
                          className="px-6 py-4 text-sm text-gray-500 hover:scale-x-[102%] hover:cursor-pointer"
                          onClick={() => handleShowProfile(user)}
                        >
                          {user.email}
                        </td>
                        <td
                          className="px-6 py-4 text-sm hover:cursor-pointer"
                          onClick={() => handleShowProfile(user)}
                        >
                          <span
                            className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full text-${
                              roleColors[user?.roleId?.type]
                            }`}
                          >
                            {user?.roleId?.type}
                          </span>
                        </td>
                        <td
                          className="px-6 py-4 text-sm hover:cursor-pointer"
                          onClick={() => handleShowProfile(user)}
                        >
                          <span
                            className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {user.status === "active" ? "نشط" : "غير نشط"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-3 space-x-reverse">
                            {activeOperation === "activation" && (
                              <button
                                onClick={() => handleToggleStatus(user._id)}
                                className={`inline-flex items-center px-3 py-1 rounded-md text-sm font-medium ${
                                  user.status === "active"
                                    ? "bg-red-100 text-red-800 hover:bg-red-200"
                                    : "bg-green-100 text-green-800 hover:bg-green-200"
                                }`}
                                title={
                                  user.status === "active"
                                    ? "إيقاف التفعيل"
                                    : "تفعيل"
                                }
                              >
                                {user.status === "active" ? (
                                  <>
                                    <LockClosedIcon className="h-4 w-4 ml-1" />
                                    تعطيل
                                  </>
                                ) : (
                                  <>
                                    <CheckBadgeIcon className="h-4 w-4 ml-1" />
                                    تفعيل
                                  </>
                                )}
                              </button>
                            )}

                            {activeOperation === "roles" && (
                              <CustomDropdown
                                options={roles.map((role) => ({
                                  value: role._id,
                                  label: role.type,
                                }))}
                                value={user.roleId?._id}
                                onChange={(value) =>
                                  handleRoleChange(user._id, value)
                                }
                                className="w-40"
                              />
                            )}

                            {activeOperation === "password" && (
                              <button
                                onClick={() =>
                                  handlePasswordResetClick(user._id)
                                }
                                className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                                title="إعادة تعيين كلمة المرور"
                              >
                                <KeyIcon className="h-4 w-4 ml-1" />
                                إعادة تعيين
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-6 py-12 text-center text-sm text-gray-500"
                      >
                        <div className="flex flex-col items-center">
                          <FiSearch size={48} className="text-gray-300 mb-4" />
                          <p className="text-lg font-medium text-gray-900 mb-2">
                            لا توجد نتائج
                          </p>
                          <p className="text-gray-500">
                            {hasActiveFilters
                              ? "لا توجد مستخدمين تطابق معايير البحث الحالية"
                              : "لا توجد مستخدمين متاحة"}
                          </p>
                          {hasActiveFilters && (
                            <button
                              onClick={handleClearAll}
                              className="mt-3 text-blue-600 hover:text-blue-800 underline"
                            >
                              مسح جميع الفلاتر
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {!isLoading && users.length > 0 && renderPagination()}

          {!isLoading && users.length > 0 && (
            <div className="mt-4 text-center text-sm text-gray-600">
              عرض {(currentPage - 1) * itemsPerPage + 1} إلى{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} من {totalCount}{" "}
              نتيجة
            </div>
          )}
        </div>
      </div>

      {/* Profile Modal */}
      <Modal
        isOpen={showProfileModal}
        onRequestClose={() => setShowProfileModal(false)}
        style={customStyles}
        contentLabel="User Profile"
      >
        <div className="p-4">
          <div className="flex justify-end items-center mb-4">
            <button
              onClick={() => setShowProfileModal(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <FiX size={24} />
            </button>
          </div>
          {selectedProfile && (
            <ShowProfile
              userData={selectedProfile}
              onUserUpdate={(updatedUser) => {
                setUsers(
                  users.map((u) =>
                    u._id === updatedUser._id ? updatedUser : u
                  )
                );
                setSelectedProfile(updatedUser);
              }}
            />
          )}
        </div>
      </Modal>

      {/* Status Change Confirmation Modal */}
      <ConfirmationModal
        show={showStatusConfirmation}
        onClose={() => {
          setShowStatusConfirmation(false);
          setSelectedUser(null);
        }}
        onConfirm={confirmStatusChange}
        message={`هل أنت متأكد من تغيير حالة هذا المستخدم إلى ${
          selectedUser?.status === "active" ? "غير نشط" : "نشط"
        }؟`}
      />

      {/* Role Change Confirmation Modal */}
      <ConfirmationModal
        show={showRoleConfirmation}
        onClose={() => {
          setShowRoleConfirmation(false);
          setSelectedUser(null);
          setNewRole("");
        }}
        onConfirm={confirmRoleChange}
        message={`هل أنت متأكد من تغيير دور هذا المستخدم إلى ${
          roles.find((r) => r._id === newRole)?.type || newRole
        }؟`}
      />

      {/* Password Reset Modal */}
      <Modal
        isOpen={showPasswordModal}
        onRequestClose={() => {
          setShowPasswordModal(false);
          reset();
          setShowNewPassword(false);
          setShowConfirmPassword(false);
        }}
        style={customStyles}
        contentLabel="Reset Password"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              إعادة تعيين كلمة المرور
            </h2>
            <button
              onClick={() => {
                setShowPasswordModal(false);
                reset();
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <FiX size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit(submitPasswordReset)}>
            <div className="space-y-4">
              {/* New Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  كلمة المرور الجديدة
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    {...register("newPassword")}
                    className={`w-full px-4 py-2 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.newPassword ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="أدخل كلمة المرور الجديدة"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.newPassword && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  تأكيد كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    {...register("confirmPassword")}
                    className={`w-full px-4 py-2 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.confirmPassword
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="أعد إدخال كلمة المرور"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordModal(false);
                    reset();
                    setShowNewPassword(false);
                    setShowConfirmPassword(false);
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  disabled={isLoading}
                >
                  {isLoading ? "جاري الحفظ..." : "حفظ التغييرات"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default UserManagementLayout;

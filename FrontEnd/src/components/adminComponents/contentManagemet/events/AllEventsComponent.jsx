import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiArrowLeft,
  FiEdit2,
  FiTrash2,
  FiSearch,
  FiX,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";
import { toggleImportantTopicStatusById } from "../../../../apis/importantTopicApi";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../../../store/slices/loadingSlice";
import Toastify from "../../../UI/Toastify";
import { formatDateOnly } from "../../../../utils/DateFormate";
import {
  eventCategoryValues,
  statusesToArabic,
} from "../../../../utils/localization";
import ConfirmationModal from "../../../UI/ConfirmationModal";
import {
  getAllEventPossibleCategories,
  getAllEventssStatuses,
  getAllPaginatedFilteredEvents,
} from "../../../../apis/eventApi";
const statusColors = {
  soon: "bg-blue-100 text-blue-800",
  registering: "bg-green-100 text-green-800",
  upcoming: "bg-purple-100 text-purple-800",
  "on going": "bg-yellow-100 text-yellow-800",
  finished: "bg-gray-100 text-gray-800",
};
const AllEventsComponent = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [events, setEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    status: "",
  });
  const [categories, setCategories] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const isLoading = useSelector((state) => state.loading.isLoading);
  const itemsPerPage = 10;

  // Fetch initial data (categories and statuses)
  useEffect(() => {
    const fetchInitialData = async () => {
      dispatch(setLoading(true));
      try {
        const [categoriesResponse, statusesResponse] = await Promise.all([
          getAllEventPossibleCategories(),
          getAllEventssStatuses(),
        ]);
        // console.log(
        //   "🚀 ~ fetchInitialData ~ statusesResponse:",
        //   statusesResponse.data.statuses
        // );

        setCategories(categoriesResponse.data.categories || []);
        setStatuses(statusesResponse.data.statuses || []);
      } catch (err) {
        console.error("Error fetching initial data:", err);
        Toastify("error", "حدث خطأ أثناء جلب البيانات الأولية");
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchInitialData();
  }, [dispatch]);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchInput]);

  // Reset to first page when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, filters.category, filters.status]);
  // useEffect(() => {
  //   console.log("🚀 ~ AllEventsComponent ~ searchInput:", searchInput);
  //   console.log("🚀 ~ AllEventsComponent ~ debouncedSearch:", debouncedSearch);

  //   console.log("🚀 ~ AllEventsComponent ~ filters:", filters);
  // }, [filters, searchInput, debouncedSearch]);

  // Fetch data function
  const fetchEvents = useCallback(
    async (page = currentPage) => {
      dispatch(setLoading(true));
      try {
        // Build query parameters
        const params = {
          page,
          limit: itemsPerPage,
        };

        // Add search parameter if exists
        if (debouncedSearch.trim()) {
          params.search = debouncedSearch.trim();
        }

        // Add category filter if exists
        if (filters.category) {
          params.category = filters.category;
        }

        // Add status filter if exists
        if (filters.status) {
          params.status = filters.status;
        }

        const response = await getAllPaginatedFilteredEvents(params);
        const responseData = response?.data || response;

        if (responseData) {
          const events = responseData.events || responseData.data?.events || [];
          const totalCount =
            responseData.totalCount || responseData.data?.totalCount || 0;
          const totalPages =
            responseData.totalPages || responseData.data?.totalPages || 1;

          setEvents(events);
          setTotalPages(totalPages);
          setTotalCount(totalCount);

          // Ensure current page is valid
          if (totalPages > 0 && page > totalPages) {
            setCurrentPage(1);
            await fetchEvents(1);
          }
        } else {
          setEvents([]);
          setTotalPages(1);
          setTotalCount(0);
        }
      } catch (err) {
        console.error("Error fetching important events:", err);
        Toastify("error", "حدث خطأ أثناء جلب البيانات");
        setEvents([]);
        setTotalPages(1);
        setTotalCount(0);
      } finally {
        dispatch(setLoading(false));
      }
    },
    [currentPage, itemsPerPage, debouncedSearch, filters, dispatch]
  );

  // Handle toggle status
  const handleToggleStatus = async (id) => {
    const event = events.find((t) => t._id === id);
    setSelectedEvent(event);
    setShowConfirmation(true);
  };

  const handleConfirmToggle = async () => {
    if (!selectedEvent) return;

    dispatch(setLoading(true));
    try {
      const response = await toggleImportantTopicStatusById(selectedEvent._id);

      // Update local state
      setEvents((prevTopics) =>
        prevTopics.map((topic) =>
          topic._id === selectedEvent._id
            ? {
                ...topic,
                status: topic.status === "active" ? "inactive" : "active",
              }
            : topic
        )
      );

      console.log(
        "🚀 ~ handleConfirmToggle ~  response.data.message:",
        response
      );
      if (response.status >= 200 && response.status < 300) {
        Toastify(
          "success",
          response.data.message || "تم تحديث حالة الموضوع بنجاح"
        );
      }
    } catch (error) {
      console.error("Error toggling topic status:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "حدث خطأ أثناء تحديث حالة الموضوع";
      s("error", errorMessage);
    } finally {
      dispatch(setLoading(false));
      setShowConfirmation(false);
      setSelectedEvent(null);
    }
  };

  // Re-fetch when dependencies change
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Clear all filters and search
  const handleClearAll = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setFilters({ category: "", status: "" });
    setCurrentPage(1);
  };

  // Clear individual filter
  const clearFilter = (filterName) => {
    if (filterName === "search") {
      setSearchInput("");
      setDebouncedSearch("");
    } else {
      setFilters((prev) => ({ ...prev, [filterName]: "" }));
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      setCurrentPage(newPage);
      fetchEvents(newPage);
    }
  };

  // Generate page numbers for pagination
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

  // Render pagination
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

  // Check if any filters are active
  const hasActiveFilters = searchInput || filters.category || filters.status;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                الفعاليات{" "}
              </h1>
              <p className="text-sm text-gray-600">
                إجمالي النتائج: {totalCount}
              </p>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-blue-50"
            >
              <span className="font-medium mr-2">رجوع</span>
              <FiArrowLeft size={18} />
            </button>
          </div>

          {/* Search & Filters */}
          <div className="mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search Input */}
              <div className="md:col-span-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="ابحث في العنوان أو الوصف..."
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  value={searchInput}
                  onChange={handleSearchChange}
                />
              </div>

              {/* Category Filter */}
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="px-8 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-colors"
              >
                <option value="">جميع التصنيفات</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {eventCategoryValues[item]}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="px-8  py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-colors"
              >
                <option value="">جميع الحالات</option>
                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {statusesToArabic[item]}
                  </option>
                ))}
              </select>
            </div>

            {/* Active Filters Display */}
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

                {filters.category && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {eventCategoryValues[filters.category] || filters.category}
                    <button
                      onClick={() => clearFilter("category")}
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

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="mr-3 text-gray-600">جاري التحميل...</span>
            </div>
          )}

          {/* Table */}
          {!isLoading && (
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      العنوان
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      التصنيف
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الحالة
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      تاريخ الإنشاء
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {events.length > 0 ? (
                    events.map((event) => (
                      <tr
                        key={event._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 max-w-xs truncate">
                          {event.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {eventCategoryValues[event.category]}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span
                            className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              event.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {statusesToArabic[event.status]}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDateOnly(event.createdAt)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-3 space-x-reverse">
                            {location.pathname.includes("/edit") ? (
                              <button
                                onClick={() =>
                                  navigate(
                                    `/content-management/events/edit/${event._id}`
                                  )
                                }
                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                                title="تعديل"
                              >
                                <FiEdit2 size={16} />
                              </button>
                            ) : (
                              <button
                                onClick={() => handleToggleStatus(event._id)}
                                className={`p-1 rounded transition-colors ${
                                  event.status === "active"
                                    ? "text-green-600 hover:text-green-900 hover:bg-green-50"
                                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                                }`}
                                title={
                                  event.status === "active"
                                    ? "إلغاء التفعيل"
                                    : "تفعيل"
                                }
                              >
                                {event.status === "active" ? (
                                  <FiToggleRight size={24} />
                                ) : (
                                  <FiToggleLeft size={24} />
                                )}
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
                              ? "لا توجد مواضيع تطابق معايير البحث الحالية"
                              : "لا توجد مواضيع متاحة"}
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

          {/* Pagination */}
          {!isLoading && events.length > 0 && renderPagination()}

          {/* Results Info */}
          {!isLoading && events.length > 0 && (
            <div className="mt-4 text-center text-sm text-gray-600">
              عرض {(currentPage - 1) * itemsPerPage + 1} إلى{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} من {totalCount}{" "}
              نتيجة
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        show={showConfirmation}
        onClose={() => {
          setShowConfirmation(false);
          setSelectedEvent(null);
        }}
        onConfirm={handleConfirmToggle}
        message={`هل أنت متأكد من تغيير حالة هذا الموضوع إلى ${
          selectedEvent?.status === "active" ? "غير نشط" : "نشط"
        }؟`}
      />
    </div>
  );
};

export default AllEventsComponent;

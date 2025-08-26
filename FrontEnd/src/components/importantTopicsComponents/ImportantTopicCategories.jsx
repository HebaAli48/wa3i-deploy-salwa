import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Ellipse from "../../assets/images/Ellipse.png";
import EllipseHeader from "../EllipseHeader";
import Button from "../Button";
import ImageTitleTextCard from "../ImageTitleTextCard";
import { setLoading } from "../../store/slices/loadingSlice";
import Toastify from "../UI/Toastify";
import {
  getAllImportantTopicsByCategory,
  toggleImportantTopicStatusById,
} from "../../apis/importantTopicApi";
import { getAssetUrl } from "../../utils/CommonFunctions";
import { FiTrash2, FiArchive, FiMoreHorizontal } from "react-icons/fi";

const ImportantTopicCategories = () => {
  const [importantTopics, setImportantTopics] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentList, setCurrentList] = useState(
    parseInt(searchParams.get("category")) || 1
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const isLoading = useSelector((state) => state.loading.isLoading);
  const dispatch = useDispatch();

  const ITEMS_PER_PAGE = 4;

  const getCategoryName = (index) => {
    switch (index) {
      case 3:
        return "Support";
      case 2:
        return "Safety Skills";
      default:
        return "Risks";
    }
  };

  const handleClick = (index) => {
    setCurrentList(index);
    setSearchParams({ category: index });
    // Reset pagination when category changes
    setCurrentPage(1);
    setImportantTopics([]);
    setHasNextPage(false);
  };

  const toggleTopicStatus = async (topicId) => {
    dispatch(setLoading(true));
    try {
      const response = await toggleImportantTopicStatusById(topicId);

      if (response.status >= 200 && response.status < 300) {
        Toastify(
          "success",
          response.data.message || "تم تحديث حالة الموضوع بنجاح"
        );

        setImportantTopics((prevTopics) =>
          prevTopics
            .map((topic) =>
              topic._id === topicId
                ? {
                    ...topic,
                    status: topic.status === "active" ? "inactive" : "active",
                  }
                : topic
            )
            // Remove if it is now inactive (delete action)
            .filter((topic) => topic.status === "active")
        );
      } else {
        Toastify(
          "error",
          response.data.message || "حدث خطأ أثناء تحديث حالة الموضوع"
        );
      }
    } catch (error) {
      console.error("Error toggling topic status:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "حدث خطأ أثناء تحديث حالة الموضوع";
      Toastify("error", errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const fetchImportantTopics = async (page = 1, isLoadMore = false) => {
    if (isLoadMore) {
      setIsLoadingMore(true);
    } else {
      dispatch(setLoading(true));
    }

    try {
      const response = await getAllImportantTopicsByCategory({
        category: getCategoryName(currentList),
        page,
        limit: ITEMS_PER_PAGE,
      });
      console.log("🚀 ~ fetchImportantTopics ~ response:", response);

      const newTopics = response.data.importantTopics || [];
      const totalCount = response.data.totalCount || 0;

      if (isLoadMore) {
        setImportantTopics((prevTopics) => [...prevTopics, ...newTopics]);
      } else {
        setImportantTopics(newTopics);
      }

      // Check if there are more pages
      const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
      setHasNextPage(page < totalPages);
    } catch (err) {
      console.error("Error fetching important topics:", err);
      Toastify("error", "حدث خطأ أثناء جلب البيانات");
    } finally {
      if (isLoadMore) {
        setIsLoadingMore(false);
      } else {
        dispatch(setLoading(false));
      }
    }
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchImportantTopics(nextPage, true);
  };

  useEffect(() => {
    fetchImportantTopics(1, false);
    setCurrentPage(1);
  }, [currentList]);

  return (
    <div className="container mx-auto px-4 py-8">
      <EllipseHeader title="مواضيع هامة" ellipse={Ellipse} />

      <div className="flex flex-col items-center gap-y-8 mt-8 mb-12">
        {/* Category Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-14 w-full max-w-4xl mx-auto justify-center">
          {[1, 2, 3].map((buttonIndex) => (
            <Button
              key={buttonIndex}
              className={`px-6 py-3 text-sm md:text-lg rounded-full font-bold transition-all duration-300 ${
                currentList === buttonIndex
                  ? "bg-[#095EB2] text-white shadow-lg"
                  : "bg-white text-[#095EB2] border-2 border-[#095EB2] hover:bg-[#095EB2] hover:bg-opacity-10"
              }`}
              onClick={() => handleClick(buttonIndex)}
            >
              {
                ["المخاطر الألكترونية", "مهارات الحماية", "الدعم و المساندة"][
                  buttonIndex - 1
                ]
              }
            </Button>
          ))}
        </div>

        {/* Topics Grid */}
        <div className="w-full">
          {importantTopics.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-4/5 mx-auto px-4">
                {importantTopics.map((item) => (
                  <ImageTitleTextCard
                    key={item._id}
                    id={item._id}
                    image={getAssetUrl(item.cover?.image)}
                    imageAlt={item.cover?.title || item.title}
                    title={item.title}
                    text={item.description}
                    link={`/important-topics/${item._id}?category=${currentList}`}
                    onDelete={() => toggleTopicStatus(item._id)}
                    deleteIcon={
                      item.status === "active" ? <FiTrash2 /> : <FiArchive />
                    }
                    deleteTooltip={
                      item.status === "active"
                        ? "حذف الموضوع"
                        : "استعادة الموضوع"
                    }
                    showDelete={true}
                  />
                ))}
              </div>

              {/* Load More Button */}
              {hasNextPage && (
                <div className="flex justify-center mt-8">
                  <button
                    onClick={handleLoadMore}
                    disabled={isLoadingMore}
                    className={`
    group relative px-2 py-2 text-lg rounded-full font-medium
    transition-all duration-200 flex items-center justify-center gap-3
    ${
      isLoadingMore
        ? "bg-gray-100 text-gray-500 cursor-progress border border-gray-200"
        : "bg-gradient-to-r from-[#095EB2] to-[#0a7bd6] text-white hover:from-[#0a4d8f] hover:to-[#095EB2] shadow-sm hover:shadow-md"
    }
    hover:scale-[1.015] active:scale-[0.985]
    min-w-[200px]
    overflow-hidden
  `}
                    aria-busy={isLoadingMore}
                  >
                    {/* Animated background for active state */}
                    {!isLoadingMore && (
                      <span className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-300" />
                    )}

                    {isLoadingMore ? (
                      <>
                        <svg
                          className="animate-spin h-5 w-5 text-[#095EB2]"
                          viewBox="0 0 24 24"
                        >
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 2a10 10 0 0110 10h-2a8 8 0 00-8-8V2z"
                          />
                        </svg>
                        <span className="font-sans">جاري التحميل...</span>
                      </>
                    ) : (
                      <>
                        <span className="font-sans">تحميل المزيد</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12 text-gray-500 text-lg">
              {!isLoading && "لا توجد مواضيع متاحة في هذه الفئة"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImportantTopicCategories;

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import RegisterNowCard from "../../components/RegisterNowCard";
import DotCarousel from "../UI/DotCarousel";
import { getAllEventsAccordingToStatus } from "../../apis/eventApi";
import { setLoading } from "../../store/slices/loadingSlice";
import Loading from "../UI/Loading";
import { baseUrl } from "../../utils/localization";
import defaultImage from "../../assets/images/deafult.png";
import ActivitiesPopUp from "../LatestNewsPopUp";
import EventCarousel from "./EventCarousel";
import { formatAllDate } from "../../utils/DateFormate";
import { translations } from "../../utils/localization";
import NotFoundData from "../UI/NotFoundData";

const AllEventsSliderSec2 = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.loading.isLoading);
  const [newEvents, setNewEvents] = useState([]);
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      dispatch(setLoading(true));
      try {
        const response = await getAllEventsAccordingToStatus({
          statuses: ["registering", "soon"],
        });
        setNewEvents(response.data.events);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchEvents();
  }, [dispatch]);

  const openPopup = (event) => {
    setSelectedEvent(event);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
    setSelectedEvent(null);
  };

  if (isLoading) return <Loading />;

  return (
    <>
      <div className="mx-auto bg-[#F2F7FB] pt-10 pb-6">
        <p className="text-center text-primary font-extrabold text-3xl pb-10 flex justify-center">
          {translations.currentEvent}{" "}
        </p>
        {newEvents.length > 0 ? (
          <>
            <EventCarousel
              items={newEvents.map((event) => (
                <RegisterNowCard
                  key={event._id}
                  id={event._id}
                  onClick={() => openPopup(event)}
                  title={event.title}
                  image={
                    event.coverImage
                      ? `${baseUrl}/${event.coverImage}`
                      : defaultImage
                  }
                  text={event.description}
                  status={event.status}
                  registeredUsers={event.registeredUsersIds}
                  date={formatAllDate(event.registerStart_at)}
                />
              ))}
              color="bg-[#2EE5C2] outline outline-2 outline-[#2EE5C2]"
            />
            <ActivitiesPopUp
              onClose={closePopup}
              onOpen={isPopupOpen}
              event={selectedEvent}
            />
          </>
        ) : (
          <NotFoundData data="فعاليات" />
        )}
      </div>
    </>
  );
};

export default AllEventsSliderSec2;

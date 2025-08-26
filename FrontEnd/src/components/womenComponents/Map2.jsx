import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const Map2 = () => {
  // Define different icons for different statuses
  const iconUrls = {
    يعمل: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
    "لا يعمل":
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
    "قيد الانتظار":
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png",
  };

  const defaultIcon = L.icon({
    iconUrl:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  const enlargedIcon = L.icon({
    iconUrl:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [45, 61],
    iconAnchor: [17, 51],
    popupAnchor: [1, -34],
    shadowSize: [51, 51],
  });

  const getStatusIcon = (status) => {
    return L.icon({
      iconUrl:
        iconUrls[status] ||
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });
  };

  const locations = [
    {
      name: "الشرقية",
      position: [30.5917, 31.5097],
      hospitals: [
        {
          name: "مستشفى جامعة الزقازيق",
          position: [30.5872, 31.4823],
          status: "يعمل",
        },
        {
          name: "م.الزقازيق العام",
          position: [30.5885, 31.4788],
          status: "يعمل",
        },
        {
          name: "م. ديرب نجم المركزي",
          position: [30.7214, 31.4465],
          status: "يعمل",
        },
      ],
    },
    {
      name: "القاهرة",
      position: [30.0444, 31.2357],
      hospitals: [
        {
          name: "مستشفى الدمرداش",
          position: [30.0626, 31.2752],
          status: "لا يعمل",
        },
        {
          name: "مستشفى الدمرداش ـ جامعة عين شمس",
          position: [30.0742, 31.2769],
          status: "قيد الانتظار",
        },
        {
          name: "مستشفى القصؤ العيني",
          position: [30.0311, 31.2348],
          status: "يعمل",
        },
        {
          name: "معهد ناصر",
          position: [30.0721, 31.2465],
          status: "يعمل",
        },
        {
          name: "كلىة طب قصر العيني",
          position: [30.0263, 31.2321],
          status: "قيد الانتظار",
        },
        {
          name: "مستشفى الحوض المرصود",
          position: [30.0444, 31.2357], // Placeholder coordinates
          status: "قيد الانتظار",
        },
        {
          name: "مستشفى أم المصريين العام",
          position: [30.0405, 31.2195], // Placeholder coordinates
          status: "يعمل",
        },
      ],
    },
    {
      name: "سوهاج",
      position: [26.5591, 31.6954],
      hospitals: [
        {
          name: "مستشفى سوهاج الجامعى",
          position: [26.5582, 31.6948],
          status: "يعمل",
        },
        {
          name: "مستشفى القلب الجامعي (الأورمان)",
          position: [26.5587, 31.6933],
          status: "لا يعمل",
        },
      ],
    },
    {
      name: "الاسكندرية",
      position: [31.2156, 29.9553],
      hospitals: [
        {
          name: "جامعة الاسكندرية ـ مستشفى الاطفال الجامعى",
          position: [31.2076, 29.9245],
          status: "يعمل",
        },
        {
          name: "مستشفى سموحة الجامعى",
          position: [31.2076, 29.9445], // Placeholder coordinates
          status: "يعمل",
        },
      ],
    },
    {
      name: "أسوان",
      position: [24.0889, 32.8998],
      hospitals: [
        {
          name: "المستشفي الجامعي بأسوان",
          position: [24.0934, 32.9047],
          status: "لا يعمل",
        },
      ],
    },
    {
      name: "المنوفية",
      position: [30.4625, 30.9301],
      hospitals: [
        {
          name: "مستشفى المنوفيه الجامعى",
          position: [30.4616, 30.9298],
          status: "يعمل",
        },
      ],
    },
    {
      name: "كفر الشيخ",
      position: [31.1115, 30.9418],
      hospitals: [
        {
          name: "المستشفى الجامعى بكفر الشيخ",
          position: [31.1105, 30.9433],
          status: "لا يعمل",
        },
        {
          name: "م. حميات كفر الشيخ",
          position: [31.111, 30.9428],
          status: "يعمل",
        },
        {
          name: "م. كفر الشيخ العام",
          position: [31.11, 30.9438],
          status: "يعمل",
        },
      ],
    },
    {
      name: "العجمى",
      position: [31.1972, 29.9177],
      hospitals: [
        {
          name: "مستشفى العجمى",
          position: [31.1963, 29.9181],
          status: "يعمل",
        },
      ],
    },
    {
      name: "المنيا",
      position: [28.0871, 30.7618],
      hospitals: [
        {
          name: "مستشفى المنيا الجامعى",
          position: [28.0873, 30.7638],
          status: "قيد الانتظار",
        },
      ],
    },
    {
      name: "بنها",
      position: [30.4621, 31.1841],
      hospitals: [
        {
          name: "مستشفى بنها الجامعى",
          position: [30.4641, 31.1823],
          status: "لا يعمل",
        },
        {
          name: "م. حميات بنها",
          position: [30.4645, 31.182],
          status: "يعمل",
        },
      ],
    },
    {
      name: "طنطا",
      position: [30.7889, 31.0004],
      hospitals: [
        {
          name: "مستشفى جامعة طنطا التعليمى",
          position: [30.793, 30.9994],
          status: "لا يعمل",
        },
        {
          name: "م.صدر طنطا",
          position: [30.79, 31.0],
          status: "يعمل",
        },
      ],
    },
    // Add other governorates and their hospitals here
  ];

  const [selectedStatus, setSelectedStatus] = useState("الكل");
  const [visibleHospitals, setVisibleHospitals] = useState([]);
  const [activeGovernorate, setActiveGovernorate] = useState(null);

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setVisibleHospitals([]);
    setActiveGovernorate(null);
  };

  const getStatusCounts = () => {
    const counts = {};
    locations.forEach((location) => {
      location.hospitals.forEach((hospital) => {
        counts[hospital.status] = counts[hospital.status]
          ? counts[hospital.status] + 1
          : 1;
      });
    });
    return counts;
  };

  const egyptBounds = [
    [22.0, 25.0], // South-West corner
    [31.5, 35.0], // North-East corner
  ];

  const copyToClipboard = (position) => {
    const url = `https://www.google.com/maps?q=${position[0]},${position[1]}`;
    navigator.clipboard.writeText(url).then(() => {
      alert("تم نسخ الموقع إلى الحافظة");
    });
  };

  const handleGovernorateClick = (location) => {
    if (activeGovernorate === location.name) {
      setActiveGovernorate(null);
      setVisibleHospitals([]);
    } else {
      setActiveGovernorate(location.name);
      setVisibleHospitals(location.hospitals);
    }
  };

  const filteredHospitals = locations.flatMap((location) =>
    location.hospitals.filter(
      (hospital) =>
        selectedStatus === "الكل" || hospital.status === selectedStatus
    )
  );

  return (
    <div>
      <div className="flex flex-col my-5">
        {["الكل", "يعمل", "لا يعمل", "قيد الانتظار"].map((status) => (
          <label
            key={status}
            style={{
              marginRight: "20px",
              color: selectedStatus === status ? "inherit" : "#888",
            }}
          >
            <input
              type="radio"
              name="statusFilter"
              checked={selectedStatus === status}
              onChange={() => handleStatusChange(status)}
            />
            <span style={{ marginLeft: "5px" }}>
              {status} ({getStatusCounts()[status] || 0})
            </span>
          </label>
        ))}
      </div>
      <div>
        <MapContainer
          center={[30.033, 31.233]}
          zoom={6}
          style={{ height: "100vh", width: "100%" }}
          maxBounds={egyptBounds}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {selectedStatus === "الكل" &&
            locations.map((location, idx) => (
              <Marker
                key={idx}
                position={location.position}
                icon={
                  activeGovernorate === location.name
                    ? enlargedIcon
                    : defaultIcon
                }
                eventHandlers={{
                  click: () => handleGovernorateClick(location),
                }}
              >
                <Popup>{location.name}</Popup>
              </Marker>
            ))}
          {visibleHospitals
            .filter(
              (hospital) =>
                selectedStatus === "الكل" || hospital.status === selectedStatus
            )
            .map((hospital, idx) => (
              <Marker
                key={idx}
                position={hospital.position}
                icon={getStatusIcon(hospital.status)}
              >
                <Popup>
                  <div>
                    <h3>
                      {hospital.name} - {hospital.status}
                    </h3>
                    <button onClick={() => copyToClipboard(hospital.position)}>
                      نسخ الموقع
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          {selectedStatus !== "الكل" &&
            filteredHospitals.map((hospital, idx) => (
              <Marker
                key={idx}
                position={hospital.position}
                icon={getStatusIcon(hospital.status)}
              >
                <Popup>
                  <div>
                    <h3>
                      {hospital.name} - {hospital.status}
                    </h3>
                    <button onClick={() => copyToClipboard(hospital.position)}>
                      نسخ الموقع
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Map2;

const Governorate = require("../models/Governorate");
const Country = require("../models/Country");

const locations = [
  { name: "القاهرة", position: { latitude: 30.0444, longitude: 31.2357 } },
  { name: "الإسكندرية", position: { latitude: 31.2001, longitude: 29.9187 } },
  { name: "الإسماعيلية", position: { latitude: 30.5898, longitude: 32.2653 } },
  { name: "أسوان", position: { latitude: 24.0889, longitude: 32.8998 } },
  { name: "أسيوط", position: { latitude: 27.1828, longitude: 31.1526 } },
  { name: "الأقصر", position: { latitude: 25.6872, longitude: 32.6396 } },
  { name: "البحر الأحمر", position: { latitude: 26.5851, longitude: 33.8309 } },
  { name: "البحيرة", position: { latitude: 30.464, longitude: 31.1842 } },
  { name: "بني سويف", position: { latitude: 29.0737, longitude: 31.1209 } },
  { name: "بور سعيد", position: { latitude: 31.2565, longitude: 32.2841 } },
  { name: "جنوب سيناء", position: { latitude: 29.4912, longitude: 34.8854 } },
  { name: "الجيزة", position: { latitude: 30.0131, longitude: 31.2089 } },
  { name: "الدقهلية", position: { latitude: 31.1344, longitude: 31.7354 } },
  { name: "دمياط", position: { latitude: 31.4193, longitude: 31.8133 } },
  { name: "سوهاج", position: { latitude: 26.5569, longitude: 31.6948 } },
  { name: "السويس", position: { latitude: 29.9737, longitude: 32.5263 } },
  { name: "الشرقية", position: { latitude: 30.5917, longitude: 31.5097 } },
  { name: "الغربية", position: { latitude: 30.8048, longitude: 30.5176 } },
  { name: "الفيوم", position: { latitude: 29.3084, longitude: 30.8428 } },
  { name: "القليوبية", position: { latitude: 30.2871, longitude: 31.156 } },
  { name: "قنا", position: { latitude: 25.6872, longitude: 32.6396 } },
  { name: "كفر الشيخ", position: { latitude: 31.1093, longitude: 30.9367 } },
  { name: "شمال سيناء", position: { latitude: 30.3955, longitude: 33.6176 } },
  { name: "مطروح", position: { latitude: 31.0232, longitude: 27.2136 } },
  { name: "المنوفية", position: { latitude: 30.5252, longitude: 31.1737 } },
  { name: "المنيا", position: { latitude: 28.0853, longitude: 30.7506 } },
  {
    name: "الوادي الجديد",
    position: { latitude: 25.2585, longitude: 30.5719 },
  },
];

const country = "مصر";

const initializeGovernorates = async () => {
  try {
    const existingCountry = await Country.findOne({ name: country });

    if (!existingCountry) {
      const egypt = await Country.create({ name: country });

      const governorates = locations.map((location) => ({
        name: location.name,
        position: {
          latitude: location.position.latitude,
          longitude: location.position.longitude,
        },
        countryId: egypt._id,
      }));

      await Governorate.insertMany(governorates);
      console.log("Governorates for Egypt initialized successfully.");
    } else {
      console.log(
        "Egypt already exists in the database. Checking for missing governorates..."
      );

      const existingGovernorates = await Governorate.find({
        countryId: existingCountry._id,
      });
      const existingGovernorateNames = existingGovernorates.map(
        (gov) => gov.name
      );

      const newGovernorates = locations
        .filter((location) => !existingGovernorateNames.includes(location.name))
        .map((location) => ({
          name: location.name,
          position: {
            latitude: location.position.latitude,
            longitude: location.position.longitude,
          },
          countryId: existingCountry._id,
        }));

      if (newGovernorates.length > 0) {
        await Governorate.insertMany(newGovernorates);
        console.log("Missing governorates added successfully.");
      } else {
        console.log("All governorates already exist.");
      }
    }
  } catch (err) {
    console.error("Error initializing governorates:", err);
  }
};

module.exports = initializeGovernorates;

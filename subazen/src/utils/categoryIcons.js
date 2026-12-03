import {
  FaBolt, FaHome, FaTshirt, FaMobileAlt, FaCouch, FaPrint, FaBook, FaDumbbell,
  FaSpa, FaSnowflake, FaCamera, FaLaptop, FaGamepad, FaPuzzlePiece,
  FaShoppingBasket, FaUtensils, FaCar, FaHeartbeat, FaLightbulb, FaWrench,
  FaShoppingBag,
} from "react-icons/fa";

export const categoryIconDefaults = {
  electronics: "FaBolt", appliances: "FaHome", fashion: "FaTshirt", men: "FaTshirt", women: "FaTshirt",
  mobiles: "FaMobileAlt", phone: "FaMobileAlt", home: "FaHome", furniture: "FaCouch", printing: "FaPrint",
  books: "FaBook", sports: "FaDumbbell", "sports books & more": "FaBook", beauty: "FaSpa", refrigerator: "FaSnowflake",
  "air conditioners": "FaSnowflake", camera: "FaCamera", computers: "FaLaptop", "computers & accessories": "FaLaptop",
  gaming: "FaGamepad", toys: "FaPuzzlePiece", grocery: "FaShoppingBasket", food: "FaUtensils", automotive: "FaCar",
  "auto accessories": "FaCar", health: "FaHeartbeat", kitchen: "FaUtensils", lighting: "FaLightbulb", tools: "FaWrench",
};

const builtInIcons = {
  FaBolt, FaHome, FaTshirt, FaMobileAlt, FaCouch, FaPrint, FaBook, FaDumbbell,
  FaSpa, FaSnowflake, FaCamera, FaLaptop, FaGamepad, FaPuzzlePiece,
  FaShoppingBasket, FaUtensils, FaCar, FaHeartbeat, FaLightbulb, FaWrench, FaShoppingBag,
};

const iconPackLoaders = {
  Fa: () => import("react-icons/fa"),
  Md: () => import("react-icons/md"),
  Bs: () => import("react-icons/bs"),
  Io: () => import("react-icons/io5"),
  Tb: () => import("react-icons/tb"),
  Lu: () => import("react-icons/lu"),
};

export const loadCategoryIcons = async (categories = []) => {
  const customKeys = [...new Set(categories.map((category) => String(category?.iconKey || "")).filter((key) => key && !builtInIcons[key]))];
  const packNames = [...new Set(customKeys.map((key) => key.match(/^(Fa|Md|Bs|Io|Tb|Lu)/)?.[0]).filter(Boolean))];
  const packs = await Promise.all(packNames.map(async (name) => [name, await iconPackLoaders[name]() ]));
  const customIcons = {};
  customKeys.forEach((key) => {
    const prefix = key.match(/^(Fa|Md|Bs|Io|Tb|Lu)/)?.[0];
    const icon = packs.find(([name]) => name === prefix)?.[1]?.[key];
    if (icon) customIcons[key] = icon;
  });
  return customIcons;
};

export const getCategoryIcon = (category = {}, customIcons = {}) => {
  const key = category.iconKey || categoryIconDefaults[String(category.name || "").trim().toLowerCase()] || "FaShoppingBag";
  return customIcons[key] || builtInIcons[key] || FaShoppingBag;
};

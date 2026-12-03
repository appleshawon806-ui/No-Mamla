/** Add / Edit Vehicle Modal for My Garage — A–Z BD Brand/Model Dropdown & BRTA Metro Registration Builder. */

import { api } from "../api.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";
import { showToast } from "./navbar.js";

const COLOR_PRESETS = [
  { hex: "#047857", name: "Emerald Green" },
  { hex: "#1d4ed8", name: "Racing Blue" },
  { hex: "#dc2626", name: "Crimson Red" },
  { hex: "#0f172a", name: "Obsidian Black" },
  { hex: "#e2e8f0", name: "Pearl Silver" },
  { hex: "#d97706", name: "Sunset Amber" },
];

// A–Z Bangladesh-approved Motorcycles & Cars (with common models & CC)
const BD_APPROVED_VEHICLES = [
  // Motorcycles (A–Z)
  { kind: "motorcycle", brand: "Aprilia", models: [{ name: "GPR 150", cc: 150 }, { name: "SR 150", cc: 150 }, { name: "Tuono 150", cc: 150 }] },
  { kind: "motorcycle", brand: "Atlas Zongshen", models: [{ name: "ZS 125", cc: 125 }, { name: "ZS 150", cc: 150 }] },
  { kind: "motorcycle", brand: "Bajaj", models: [{ name: "Pulsar 150", cc: 150 }, { name: "Pulsar N160", cc: 160 }, { name: "Pulsar NS160", cc: 160 }, { name: "Discover 125", cc: 125 }, { name: "Discover 110", cc: 110 }, { name: "Platina 100", cc: 100 }, { name: "CT 100", cc: 100 }, { name: "Avenger 160", cc: 160 }] },
  { kind: "motorcycle", brand: "Benelli", models: [{ name: "TNT 150i", cc: 150 }, { name: "165S", cc: 165 }] },
  { kind: "motorcycle", brand: "BMW Motorrad", models: [{ name: "G 310 R", cc: 313 }, { name: "G 310 GS", cc: 313 }] },
  { kind: "motorcycle", brand: "CFMoto", models: [{ name: "150NK", cc: 150 }, { name: "250NK", cc: 249 }, { name: "300SR", cc: 298 }] },
  { kind: "motorcycle", brand: "Dayun", models: [{ name: "DY 100", cc: 100 }, { name: "Defender 150", cc: 150 }] },
  { kind: "motorcycle", brand: "Ducati", models: [{ name: "Scrambler", cc: 350 }] },
  { kind: "motorcycle", brand: "GPX", models: [{ name: "Demon GR165R", cc: 165 }, { name: "Raptor 165", cc: 165 }] },
  { kind: "motorcycle", brand: "Haojue", models: [{ name: "DR 160", cc: 162 }, { name: "KA 135", cc: 135 }, { name: "TR 150", cc: 150 }] },
  { kind: "motorcycle", brand: "Hero", models: [{ name: "Splendor Plus", cc: 100 }, { name: "iSmart 110", cc: 110 }, { name: "Passion XPro", cc: 110 }, { name: "Glamour 125", cc: 125 }, { name: "Ignitor 125", cc: 125 }, { name: "Hunk 150R", cc: 150 }, { name: "Thriller 160R", cc: 163 }, { name: "Pleasure Plus", cc: 110 }] },
  { kind: "motorcycle", brand: "Honda", models: [{ name: "CB Hornet 160R", cc: 162 }, { name: "X-Blade 160", cc: 162 }, { name: "SP 125", cc: 125 }, { name: "CB Shine 125", cc: 125 }, { name: "Livo 110", cc: 110 }, { name: "Dream 110", cc: 110 }, { name: "CBR 150R", cc: 150 }, { name: "CB150R ExMotion", cc: 150 }, { name: "Dio", cc: 110 }] },
  { kind: "motorcycle", brand: "Husqvarna", models: [{ name: "Vitpilen 250", cc: 249 }, { name: "Svartpilen 250", cc: 249 }] },
  { kind: "motorcycle", brand: "Kawasaki", models: [{ name: "Ninja 125", cc: 125 }, { name: "KLX 150", cc: 150 }] },
  { kind: "motorcycle", brand: "Keeway", models: [{ name: "RKS 150", cc: 150 }, { name: "K-Light 125", cc: 125 }] },
  { kind: "motorcycle", brand: "KTM", models: [{ name: "Duke 125", cc: 125 }, { name: "RC 125", cc: 125 }, { name: "Duke 250", cc: 249 }] },
  { kind: "motorcycle", brand: "Lifan", models: [{ name: "KPR 150", cc: 150 }, { name: "KPR 165R", cc: 165 }, { name: "KPT 150", cc: 150 }, { name: "KP 165", cc: 165 }] },
  { kind: "motorcycle", brand: "Mahindra", models: [{ name: "Centuro", cc: 110 }, { name: "Gusto", cc: 110 }] },
  { kind: "motorcycle", brand: "Roadmaster", models: [{ name: "Rapido 165", cc: 165 }, { name: "Prime 100", cc: 100 }, { name: "Velocity 100", cc: 100 }] },
  { kind: "motorcycle", brand: "Royal Enfield", models: [{ name: "Classic 350", cc: 349 }, { name: "Hunter 350", cc: 349 }, { name: "Meteor 350", cc: 349 }, { name: "Bullet 350", cc: 349 }] },
  { kind: "motorcycle", brand: "Runner", models: [{ name: "Bolt 165R", cc: 165 }, { name: "Knight Rider", cc: 150 }, { name: "Turbo 125", cc: 125 }, { name: "AD 80S", cc: 80 }, { name: "Skooty 110", cc: 110 }] },
  { kind: "motorcycle", brand: "Suzuki", models: [{ name: "Gixxer", cc: 155 }, { name: "Gixxer SF", cc: 155 }, { name: "Gixxer 250", cc: 249 }, { name: "GSX-R150", cc: 150 }, { name: "Intruder 150", cc: 155 }, { name: "Hayate EP", cc: 110 }, { name: "Access 125", cc: 125 }, { name: "Burgman Street", cc: 125 }] },
  { kind: "motorcycle", brand: "Sym", models: [{ name: "NH-X 150", cc: 150 }, { name: "Jet 14", cc: 125 }] },
  { kind: "motorcycle", brand: "Taro", models: [{ name: "GP1 V4", cc: 155 }, { name: "GP2", cc: 155 }] },
  { kind: "motorcycle", brand: "TVS", models: [{ name: "Apache RTR 160 4V", cc: 160 }, { name: "Apache RTR 160 2V", cc: 160 }, { name: "Raider 125", cc: 125 }, { name: "Stryker 125", cc: 125 }, { name: "Metro Plus 110", cc: 110 }, { name: "Ntorq 125", cc: 125 }] },
  { kind: "motorcycle", brand: "Vespa", models: [{ name: "VXL 125", cc: 125 }, { name: "SXL 125", cc: 125 }] },
  { kind: "motorcycle", brand: "Walton", models: [{ name: "Takyon 125", cc: 125 }, { name: "Cruise 100", cc: 100 }] },
  { kind: "motorcycle", brand: "Yamaha", models: [{ name: "R15 V4", cc: 155 }, { name: "R15M", cc: 155 }, { name: "FZ-S V3", cc: 149 }, { name: "FZ-S V2", cc: 149 }, { name: "FZ-X", cc: 149 }, { name: "MT-15", cc: 155 }, { name: "Saluto 125", cc: 125 }, { name: "Ray ZR 125", cc: 125 }] },
  { kind: "motorcycle", brand: "Zontes", models: [{ name: "155 U1", cc: 155 }, { name: "ZT155-G1", cc: 155 }] },

  // Cars (A–Z)
  { kind: "car", brand: "Audi", models: [{ name: "A4", cc: 1984 }, { name: "A6", cc: 1984 }, { name: "Q5", cc: 1984 }] },
  { kind: "car", brand: "BMW", models: [{ name: "3 Series", cc: 1998 }, { name: "5 Series", cc: 1998 }, { name: "X1", cc: 1499 }, { name: "X5", cc: 2998 }] },
  { kind: "car", brand: "BYD", models: [{ name: "Atto 3", cc: 1500 }, { name: "Seal", cc: 1500 }, { name: "Dolphin", cc: 1500 }] },
  { kind: "car", brand: "Chery", models: [{ name: "Tiggo 4 Pro", cc: 1498 }, { name: "Tiggo 8 Pro", cc: 1598 }] },
  { kind: "car", brand: "Chevrolet", models: [{ name: "Spark", cc: 995 }, { name: "Cruze", cc: 1598 }] },
  { kind: "car", brand: "Daihatsu", models: [{ name: "Mira", cc: 660 }, { name: "Rocky", cc: 998 }, { name: "Terios", cc: 1495 }] },
  { kind: "car", brand: "DFSK", models: [{ name: "Glory 580", cc: 1498 }, { name: "Glory 500", cc: 1498 }] },
  { kind: "car", brand: "Ford", models: [{ name: "EcoSport", cc: 1496 }, { name: "Ranger", cc: 2198 }] },
  { kind: "car", brand: "Great Wall / Haval", models: [{ name: "Haval Jolion", cc: 1497 }, { name: "Haval H6", cc: 1497 }] },
  { kind: "car", brand: "Honda", models: [{ name: "Civic", cc: 1500 }, { name: "Grace", cc: 1496 }, { name: "Vezel", cc: 1496 }, { name: "City", cc: 1498 }, { name: "CR-V", cc: 1498 }, { name: "Accord", cc: 1498 }, { name: "Fit", cc: 1496 }] },
  { kind: "car", brand: "Hyundai", models: [{ name: "Tucson", cc: 1999 }, { name: "Creta", cc: 1497 }, { name: "Sonata", cc: 1999 }, { name: "Elantra", cc: 1591 }, { name: "Santa Fe", cc: 2359 }, { name: "H-1", cc: 2497 }] },
  { kind: "car", brand: "Isuzu", models: [{ name: "D-Max", cc: 1898 }, { name: "MU-X", cc: 1898 }] },
  { kind: "car", brand: "Jaguar", models: [{ name: "XF", cc: 1997 }, { name: "F-PACE", cc: 1997 }] },
  { kind: "car", brand: "Jeep", models: [{ name: "Wrangler", cc: 1998 }, { name: "Compass", cc: 1368 }] },
  { kind: "car", brand: "Kia", models: [{ name: "Sportage", cc: 1999 }, { name: "Seltos", cc: 1497 }, { name: "Cerato", cc: 1591 }] },
  { kind: "car", brand: "Land Rover", models: [{ name: "Range Rover Evoque", cc: 1997 }, { name: "Discovery Sport", cc: 1997 }] },
  { kind: "car", brand: "Lexus", models: [{ name: "NX 300h", cc: 2494 }, { name: "RX 350", cc: 3456 }] },
  { kind: "car", brand: "Mahindra", models: [{ name: "Scorpio", cc: 2179 }, { name: "XUV500", cc: 2179 }] },
  { kind: "car", brand: "Mazda", models: [{ name: "Axela", cc: 1496 }, { name: "Atenza", cc: 1997 }, { name: "CX-5", cc: 1997 }] },
  { kind: "car", brand: "Mercedes-Benz", models: [{ name: "C-Class", cc: 1496 }, { name: "E-Class", cc: 1991 }, { name: "GLC", cc: 1991 }] },
  { kind: "car", brand: "MG", models: [{ name: "MG ZS", cc: 1498 }, { name: "MG HS", cc: 1490 }, { name: "MG 5", cc: 1498 }] },
  { kind: "car", brand: "Mitsubishi", models: [{ name: "Outlander", cc: 1998 }, { name: "Pajero Sport", cc: 2442 }, { name: "Xpander", cc: 1499 }, { name: "Lancer EX", cc: 1499 }, { name: "L200", cc: 2442 }] },
  { kind: "car", brand: "Nissan", models: [{ name: "X-Trail", cc: 1997 }, { name: "Bluebird Sylphy", cc: 1798 }, { name: "Sunny", cc: 1498 }, { name: "Patrol", cc: 3954 }, { name: "Navara", cc: 2488 }] },
  { kind: "car", brand: "Porsche", models: [{ name: "Macan", cc: 1984 }, { name: "Cayenne", cc: 2995 }] },
  { kind: "car", brand: "Proton", models: [{ name: "X70", cc: 1477 }, { name: "X50", cc: 1477 }, { name: "Saga", cc: 1332 }] },
  { kind: "car", brand: "Renault", models: [{ name: "Kwid", cc: 999 }, { name: "Duster", cc: 1498 }] },
  { kind: "car", brand: "Subaru", models: [{ name: "Forester", cc: 1995 }, { name: "XV", cc: 1995 }] },
  { kind: "car", brand: "Suzuki / Maruti", models: [{ name: "Swift", cc: 1197 }, { name: "Ertiga", cc: 1462 }, { name: "Ciaz", cc: 1462 }, { name: "WagonR", cc: 998 }, { name: "Alto", cc: 796 }, { name: "Jimny", cc: 1462 }] },
  { kind: "car", brand: "Tata", models: [{ name: "Nexon", cc: 1199 }, { name: "Tiago", cc: 1199 }] },
  { kind: "car", brand: "Tesla", models: [{ name: "Model 3", cc: 1500 }, { name: "Model Y", cc: 1500 }] },
  { kind: "car", brand: "Toyota", models: [{ name: "Corolla Axio", cc: 1500 }, { name: "Allion", cc: 1500 }, { name: "Premio", cc: 1500 }, { name: "Noah", cc: 1986 }, { name: "Hiace", cc: 2694 }, { name: "Harrier", cc: 1998 }, { name: "Land Cruiser Prado", cc: 2693 }, { name: "Aqua", cc: 1496 }, { name: "Corolla Fielder", cc: 1500 }, { name: "Probox", cc: 1496 }, { name: "Yaris", cc: 1496 }, { name: "Camry", cc: 2487 }, { name: "C-HR", cc: 1797 }, { name: "RAV4", cc: 1986 }] },
  { kind: "car", brand: "Volkswagen", models: [{ name: "Golf", cc: 1395 }, { name: "Tiguan", cc: 1984 }] },
  { kind: "car", brand: "Volvo", models: [{ name: "XC40", cc: 1969 }, { name: "XC60", cc: 1969 }] },
];

// All BRTA Metropolitan Zones (11) & All 64 District Circles in Bangladesh
const BRTA_METRO_ZONES = [
  { bn: "ঢাকা মেট্রো", en: "DHAKA METRO" },
  { bn: "চট্টগ্রাম মেট্রো", en: "CHATTO METRO" },
  { bn: "খুলনা মেট্রো", en: "KHULNA METRO" },
  { bn: "রাজশাহী মেট্রো", en: "RAJSHAHI METRO" },
  { bn: "সিলেট মেট্রো", en: "SYLHET METRO" },
  { bn: "বরিশাল মেট্রো", en: "BARISHAL METRO" },
  { bn: "রংপুর মেট্রো", en: "RANGPUR METRO" },
  { bn: "গাজীপুর মেট্রো", en: "GAZIPUR METRO" },
  { bn: "নারায়ণগঞ্জ মেট্রো", en: "NARAYANGANJ METRO" },
  { bn: "কুমিল্লা মেট্রো", en: "CUMILLA METRO" },
  { bn: "ময়মনসিংহ মেট্রো", en: "MYMENSINGH METRO" },
];

const BRTA_DISTRICTS = [
  { bn: "ঢাকা", en: "DHAKA" }, { bn: "গাজীপুর", en: "GAZIPUR" }, { bn: "নারায়ণগঞ্জ", en: "NARAYANGANJ" },
  { bn: "নরসিংদী", en: "NARSINGDI" }, { bn: "মানিকগঞ্জ", en: "MANIKGANJ" }, { bn: "মুন্সিগঞ্জ", en: "MUNSHIGANJ" },
  { bn: "টাঙ্গাইল", en: "TANGAIL" }, { bn: "কিশোরগঞ্জ", en: "KISHOREGANJ" }, { bn: "ফরিদপুর", en: "FARIDPUR" },
  { bn: "গোপালগঞ্জ", en: "GOPALGANJ" }, { bn: "মাদারীপুর", en: "MADARIPUR" }, { bn: "রাজবাড়ী", en: "RAJBARI" },
  { bn: "শরীয়তপুর", en: "SHARIATPUR" }, { bn: "চট্টগ্রাম", en: "CHATTOGRAM" }, { bn: "কক্সবাজার", en: "COXS BAZAR" },
  { bn: "কুমিল্লা", en: "CUMILLA" }, { bn: "ব্রাহ্মণবাড়িয়া", en: "BRAHMANBARIA" }, { bn: "চাঁদপুর", en: "CHANDPUR" },
  { bn: "ফেনী", en: "FENI" }, { bn: "নোয়াখালী", en: "NOAKHALI" }, { bn: "লক্ষ্মীপুর", en: "LAKSHMIPUR" },
  { bn: "খাগড়াছড়ি", en: "KHAGRACHARI" }, { bn: "রাঙ্গামাটি", en: "RANGAMATI" }, { bn: "বান্দরবান", en: "BANDARBAN" },
  { bn: "সিলেট", en: "SYLHET" }, { bn: "সুনামগঞ্জ", en: "SUNAMGANJ" }, { bn: "মৌলভীবাজার", en: "MOULVIBAZAR" },
  { bn: "হবিগঞ্জ", en: "HABIGANJ" }, { bn: "রাজশাহী", en: "RAJSHAHI" }, { bn: "বগুড়া", en: "BOGURA" },
  { bn: "পাবনা", en: "PABNA" }, { bn: "সিরাজগঞ্জ", en: "SIRAJGANJ" }, { bn: "নাটোর", en: "NATORE" },
  { bn: "নওগাঁ", en: "NAOGAON" }, { bn: "চাঁপাইনবাবগঞ্জ", en: "CHAPAINAWABGANJ" }, { bn: "জয়পুরহাট", en: "JOYPURHAT" },
  { bn: "খুলনা", en: "KHULNA" }, { bn: "যশোর", en: "JASHORE" }, { bn: "সাতক্ষীরা", en: "SATKHIRA" },
  { bn: "বাগেরহাট", en: "BAGERHAT" }, { bn: "কুষ্টিয়া", en: "KUSHTIA" }, { bn: "ঝিনাইদহ", en: "JHENAIDAH" },
  { bn: "মাগুরা", en: "MAGURA" }, { bn: "নড়াইল", en: "NARAIL" }, { bn: "চুয়াডাঙ্গা", en: "CHUADANGA" },
  { bn: "মেহেরপুর", en: "MEHERPUR" }, { bn: "বরিশাল", en: "BARISHAL" }, { bn: "ভোলা", en: "BHOLA" },
  { bn: "পটুয়াখালী", en: "PATUAKHALI" }, { bn: "বরগুনা", en: "BARGUNA" }, { bn: "ঝালকাঠি", en: "JHALOKATHI" },
  { bn: "পিরোজপুর", en: "PIROJPUR" }, { bn: "রংপুর", en: "RANGPUR" }, { bn: "দিনাজপুর", en: "DINAJPUR" },
  { bn: "নীলফামারী", en: "NILPHAMARI" }, { bn: "কুড়িগ্রাম", en: "KURIGRAM" }, { bn: "লালমনিরহাট", en: "LALMONIRHAT" },
  { bn: "গাইবান্ধা", en: "GAIBANDHA" }, { bn: "ঠাকুরগাঁও", en: "THAKURGAON" }, { bn: "পঞ্চগড়", en: "PANCHAGARH" },
  { bn: "ময়মনসিংহ", en: "MYMENSINGH" }, { bn: "জামালপুর", en: "JAMALPUR" }, { bn: "শেরপুর", en: "SHERPUR" },
  { bn: "নেত্রকোণা", en: "NETROKONA" },
];

// BRTA Vehicle Class Letters: Separate Series for Bike vs Car
const BIKE_SERIES_LETTERS = [
  { bn: "ল", en: "LA", labelBn: "ল (৮১–১৫০+ সিসি / সাধারণ বাইক)", labelEn: "LA (Motorcycle)" },
  { bn: "হ", en: "HA", labelBn: "হ (১০০ সিসি ও হালকা বাইক)", labelEn: "HA (Light Bike)" },
  { bn: "এ", en: "A", labelBn: "এ (অতিরিক্ত বাইক সিরিজ)", labelEn: "A (Bike Series)" },
  { bn: "ক", en: "KA", labelBn: "ক (পুরাতন / বিশেষ বাইক সিরিজ)", labelEn: "KA (Special Bike)" },
  { bn: "স", en: "SA", labelBn: "স (স্কুটার ও বাইক)", labelEn: "SA (Scooter/Bike)" },
  { bn: "ব", en: "BA", labelBn: "ব (মোটরসাইকেল সিরিজ)", labelEn: "BA (Bike Series)" },
];

const CAR_SERIES_LETTERS = [
  { bn: "গ", en: "GA", labelBn: "গ (প্রাইভেট কার — প্রচলিত)", labelEn: "GA (Private Car)" },
  { bn: "খ", en: "KHA", labelBn: "খ (প্রাইভেট কার — ১৫০০+ সিসি)", labelEn: "KHA (Sedan/Car)" },
  { bn: "ক", en: "KA", labelBn: "ক (ছোট কার / সেডান)", labelEn: "KA (Small Car)" },
  { bn: "ঘ", en: "GHA", labelBn: "ঘ (জিপ / এসইউভি)", labelEn: "GHA (Jeep/SUV)" },
  { bn: "চ", en: "CHA", labelBn: "চ (মাইক্রোবাস)", labelEn: "CHA (Microbus)" },
  { bn: "ভ", en: "BHA", labelBn: "ভ (ব্যক্তিগত জিপ/গাড়ি)", labelEn: "BHA (Jeep/Car)" },
  { bn: "ম", en: "MA", labelBn: "ম (পিকআপ / ভ্যান)", labelEn: "MA (Pickup/Van)" },
  { bn: "ন", en: "NA", labelBn: "ন (ডেলিভারি / হালকা গাড়ি)", labelEn: "NA (Light Vehicle)" },
  { bn: "ছ", en: "CHHA", labelBn: "ছ (মিনি গাড়ি / ভাড়াচালিত)", labelEn: "CHHA (Car/Rental)" },
  { bn: "জ", en: "JA", labelBn: "জ (হালকা যাত্রীবাহী গাড়ি)", labelEn: "JA (Passenger Car)" },
  { bn: "ব", en: "BA", labelBn: "ব (বাস / মিনিবাস)", labelEn: "BA (Bus)" },
  { bn: "ট", en: "TA", labelBn: "ট (ট্রাক / কার্গো)", labelEn: "TA (Truck)" },
  { bn: "ড", en: "DA", labelBn: "ড (মাঝারি ট্রাক)", labelEn: "DA (Medium Truck)" },
  { bn: "থ", en: "THA", labelBn: "থ (থ্রি-হুইলার / বিশেষ)", labelEn: "THA (Three-Wheeler)" },
];

function mapBanglaInitialToLatin(q) {
  const ch = q.trim()[0];
  const map = { "এ": "a", "অ": "a", "ব": "b", "ভ": "b", "স": "s", "শ": "s", "ড": "d", "দ": "d", "ফ": "f", "গ": "g", "হ": "h", "জ": "j", "ক": "k", "ল": "l", "ম": "m", "ন": "n", "প": "p", "র": "r", "ট": "t", "ত": "t", "ই": "y", "জ": "z" };
  return map[ch] || "";
}

function escAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export function closeVehicleModal() {
  const root = document.getElementById("vehicle-modal-root");
  if (root) root.innerHTML = "";
}

export function openVehicleModal(existingVehicle = null, onSaved = () => {}) {
  const root = document.getElementById("vehicle-modal-root");
  if (!root) return;

  const isBn = state.lang === "bn";
  const isEdit = !!existingVehicle;
  let selectedKind = existingVehicle?.vehicleKind || "motorcycle";
  let selectedColor = existingVehicle?.color || "#047857";
  let selectedColorName = existingVehicle?.colorName || "Emerald Green";
  const initialDocExpiry =
    existingVehicle?.documentExpiryDates?.tax_token ||
    existingVehicle?.documentExpiryDates?.primary_expiry ||
    "";
  const initialMaintNotes = existingVehicle?.maintenanceNotes || "";

  root.innerHTML = `
    <div class="modal-backdrop" id="vehicle-modal-backdrop" role="dialog" aria-modal="true" aria-label="${isEdit ? t("editVehicleTitle") : t("addVehicleTitle")}">
      <div class="modal-panel">
        <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
          <strong>${isEdit ? t("editVehicleTitle") : t("addVehicleTitle")}</strong>
          <button type="button" class="icon-btn" id="close-vehicle-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
        </div>

        <form id="vehicle-form" class="modal-body" style="display:flex;flex-direction:column;gap:0.9rem;">
          <div class="form-grid">
            <div class="form-field">
              <label for="veh-kind">${t("vehTypeLabel")}</label>
              <select id="veh-kind">
                <option value="motorcycle" ${selectedKind === "motorcycle" ? "selected" : ""}>${t("vehTypeBike")}</option>
                <option value="car" ${selectedKind === "car" ? "selected" : ""}>${t("vehTypeCar")}</option>
              </select>
            </div>
            <div class="form-field">
              <label for="veh-year">${t("vehYearLabel")}</label>
              <input id="veh-year" type="number" min="1960" max="2030" required value="${existingVehicle?.year || 2024}" />
            </div>

            <!-- A–Z Searchable Brand Autocomplete Dropdown -->
            <div class="form-field veh-autocomplete-wrap">
              <label for="veh-brand">${t("vehBrandLabel")} (A–Z)</label>
              <input
                id="veh-brand"
                autocomplete="off"
                required
                value="${escAttr(existingVehicle?.brand || "")}"
                placeholder="${isBn ? "যেমন: A লিখলে Aprilia, B লিখলে Bajaj/BMW..." : "Type A–Z (e.g., H for Honda/Hero, T for Toyota/TVS)"}"
              />
              <div class="veh-autocomplete-list" id="veh-brand-dropdown" style="display:none;"></div>
            </div>

            <!-- Model Autocomplete Dropdown -->
            <div class="form-field veh-autocomplete-wrap">
              <label for="veh-model">${t("vehModelLabel")}</label>
              <input
                id="veh-model"
                autocomplete="off"
                required
                value="${escAttr(existingVehicle?.model || "")}"
                placeholder="${isBn ? "মডেল লিখুন বা ড্রপডাউন থেকে বাছুন" : "Select or type model (e.g., R15 V4 / Corolla Axio)"}"
              />
              <div class="veh-autocomplete-list" id="veh-model-dropdown" style="display:none;"></div>
            </div>

            <div class="form-field">
              <label for="veh-cc">${t("vehCcLabel")}</label>
              <input id="veh-cc" type="number" min="40" max="8000" value="${existingVehicle?.engineCc || ""}" placeholder="155 / 1500" />
            </div>
            <div class="form-field">
              <label for="veh-doc-expiry">${isBn ? "কাগজের মেয়াদ (ট্যাক্স / ফিটনেস)" : "Document Expiry (Tax / Fitness)"}</label>
              <input id="veh-doc-expiry" type="date" value="${initialDocExpiry}" />
            </div>
          </div>

          <!-- Structured BRTA Registration Builder (All Metro + 64 Districts + Separate Bike & Car Series) -->
          <div class="brta-reg-builder">
            <div style="font-size:0.82rem;font-weight:700;color:var(--text-primary);margin-bottom:0.5rem;">
              ${isBn ? "বিআরটিএ রেজিস্ট্রেশন নম্বর (বাংলাদেশের সকল মেট্রো ও সার্কেল)" : "BRTA Registration Number Builder (All BD Metros & Circles)"}
            </div>

            <div class="form-grid" style="margin-bottom:0.6rem;">
              <div class="form-field">
                <label for="veh-reg-metro">${isBn ? "মেট্রো / জেলা সার্কেল বাছুন" : "Metro / District Circle"}</label>
                <select id="veh-reg-metro">
                  <optgroup label="${isBn ? "সকল মেট্রোপলিটন এলাকা (১১টি)" : "All Metropolitan Zones (11)"}">
                    ${BRTA_METRO_ZONES.map((z) => `<option value="${isBn ? z.bn : z.en}">${z.bn} (${z.en})</option>`).join("")}
                  </optgroup>
                  <optgroup label="${isBn ? "বাংলাদেশের সকল জেলা সার্কেল (৬৪টি)" : "All 64 District Circles"}">
                    ${BRTA_DISTRICTS.map((d) => `<option value="${isBn ? d.bn : d.en}">${d.bn} (${d.en})</option>`).join("")}
                  </optgroup>
                </select>
              </div>
              <div class="form-field">
                <label for="veh-reg-serial">${isBn ? "নম্বর সিরিজ (৬ সংখ্যা, যেমন: 54-2281)" : "Plate Digits (Max 6 digits, e.g., 54-2281)"}</label>
                <input id="veh-reg-serial" type="tel" inputmode="numeric" maxlength="7" placeholder="54-2281" value="" />
              </div>
            </div>

            <!-- Two Separate Series Dropdowns: Bike vs Car -->
            <div class="brta-series-dual-grid">
              <div class="brta-series-box ${selectedKind === "motorcycle" ? "active-series" : ""}" id="series-box-bike">
                <label for="veh-reg-letter-bike">
                  ${icon("bike", 14)} ${isBn ? "বাইকের সিরিজ (Motorcycle)" : "Bike Series"}
                </label>
                <select id="veh-reg-letter-bike">
                  ${BIKE_SERIES_LETTERS.map((l) => `<option value="${isBn ? l.bn : l.en}">${l.labelBn}</option>`).join("")}
                </select>
              </div>

              <div class="brta-series-box ${selectedKind === "car" ? "active-series" : ""}" id="series-box-car">
                <label for="veh-reg-letter-car">
                  ${icon("car", 14)} ${isBn ? "গাড়ির সিরিজ (Car/SUV/Bus)" : "Car Series"}
                </label>
                <select id="veh-reg-letter-car">
                  ${CAR_SERIES_LETTERS.map((l) => `<option value="${isBn ? l.bn : l.en}">${l.labelBn}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="form-field" style="margin-top:0.55rem;">
              <label for="veh-reg">${t("vehRegLabel")}</label>
              <input id="veh-reg" readonly value="${escAttr(existingVehicle?.registrationNumber || "")}" placeholder="${isBn ? "উপরে মেট্রো, সিরিজ ও ৬ সংখ্যা দিলে স্বয়ংক্রিয়ভাবে তৈরি হবে" : "Auto-composed from Metro + Series + 6 digits above"}" />
            </div>
          </div>

          <div class="form-field">
            <label for="veh-maint-notes">${isBn ? "রক্ষণাবেক্ষণ নোট (ঐচ্ছিক)" : "Maintenance Notes"}</label>
            <input id="veh-maint-notes" value="${escAttr(initialMaintNotes)}" placeholder="${isBn ? "যেমন: ৪,৫০০ কিমিতে ইঞ্জিন অয়েল সার্ভিসিং" : "e.g., Next engine oil service at 5,000 km"}" />
          </div>

          <div>
            <label style="font-size:0.82rem;font-weight:600;color:var(--text-secondary);display:block;margin-bottom:0.45rem;">
              ${t("vehColorLabel")}: <strong id="veh-color-name-label">${selectedColorName}</strong>
            </label>
            <div class="color-swatch-row" id="veh-color-swatches">
              ${COLOR_PRESETS.map(
                (c) => `
                  <button type="button" class="color-swatch-btn ${c.hex.toLowerCase() === selectedColor.toLowerCase() ? "active" : ""}"
                    data-hex="${c.hex}" data-cname="${c.name}" style="background:${c.hex};" title="${c.name}"></button>
                `
              ).join("")}
              <input type="color" id="veh-custom-color" value="${selectedColor}" aria-label="${t("vehColorLabel")}"
                style="width:32px;height:28px;border:none;background:transparent;cursor:pointer;" />
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:0.5rem;padding-top:0.5rem;border-top:1px solid var(--border-color);">
            <button type="button" class="btn btn-secondary" id="cancel-vehicle-btn">${t("cancelEditBtn")}</button>
            <button type="submit" class="btn btn-primary">${icon("check", 16)} ${t("saveVehicleBtn")}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const kindSelect = document.getElementById("veh-kind");
  const brandInput = document.getElementById("veh-brand");
  const brandDrop = document.getElementById("veh-brand-dropdown");
  const modelInput = document.getElementById("veh-model");
  const modelDrop = document.getElementById("veh-model-dropdown");
  const ccInput = document.getElementById("veh-cc");

  const metroSelect = document.getElementById("veh-reg-metro");
  const bikeLetterSelect = document.getElementById("veh-reg-letter-bike");
  const carLetterSelect = document.getElementById("veh-reg-letter-car");
  const serialInput = document.getElementById("veh-reg-serial");
  const regInput = document.getElementById("veh-reg");
  const bikeBox = document.getElementById("series-box-bike");
  const carBox = document.getElementById("series-box-car");

  function syncActiveSeriesHighlight() {
    const isBike = kindSelect.value !== "car";
    bikeBox?.classList.toggle("active-series", isBike);
    carBox?.classList.toggle("active-series", !isBike);
  }

  function composeRegistration(forceWrite = true) {
    const metro = metroSelect.value;
    const isBike = kindSelect.value !== "car";
    const letter = isBike ? bikeLetterSelect.value : carLetterSelect.value;
    const serial = serialInput.value.trim();
    if (!forceWrite && !serial) return;
    regInput.value = serial ? `${metro}-${letter}-${serial}` : `${metro}-${letter}-`;
  }

  // Deduplicated sorted brand list respecting current vehicle kind preference first
  function getFilteredBrandEntries(query) {
    const rawQ = (query || "").trim().toLowerCase();
    const mappedBn = rawQ ? mapBanglaInitialToLatin(rawQ) : "";
    const curKind = kindSelect.value;

    // Group unique brands with matching kind priority
    const matched = BD_APPROVED_VEHICLES.filter((entry) => {
      const bLower = entry.brand.toLowerCase();
      if (!rawQ) return entry.kind === curKind;
      if (bLower.includes(rawQ)) return true;
      if (mappedBn && bLower.startsWith(mappedBn)) return true;
      return entry.models.some((m) => m.name.toLowerCase().includes(rawQ));
    });

    // Prioritize startsWith matches and active vehicle type
    return matched.sort((a, b) => {
      const aKind = a.kind === curKind ? 0 : 1;
      const bKind = b.kind === curKind ? 0 : 1;
      const aStart = rawQ && a.brand.toLowerCase().startsWith(rawQ) ? 0 : 1;
      const bStart = rawQ && b.brand.toLowerCase().startsWith(rawQ) ? 0 : 1;
      return aStart - bStart || aKind - bKind || a.brand.localeCompare(b.brand);
    });
  }

  function renderBrandDropdown(query) {
    const hits = getFilteredBrandEntries(query).slice(0, 14);
    if (!hits.length) {
      brandDrop.style.display = "none";
      return;
    }
    brandDrop.innerHTML = hits
      .map(
        (item, idx) => `
      <button type="button" class="veh-autocomplete-item" data-brand-pick="${idx}">
        <span class="veh-ac-main">${item.brand}</span>
        <span class="veh-ac-badge ${item.kind === "car" ? "teal" : ""}">${item.kind === "car" ? t("vehTypeCar") : t("vehTypeBike")}</span>
      </button>`
      )
      .join("");
    brandDrop.style.display = "flex";

    brandDrop.querySelectorAll("[data-brand-pick]").forEach((btn) => {
      btn.addEventListener("mousedown", (ev) => {
        ev.preventDefault();
        const picked = hits[Number(btn.getAttribute("data-brand-pick"))];
        if (!picked) return;
        brandInput.value = picked.brand;
        kindSelect.value = picked.kind;
        syncActiveSeriesHighlight();
        brandDrop.style.display = "none";
        modelInput.focus();
        renderModelDropdown("");
      });
    });
  }

  function renderModelDropdown(query) {
    const bVal = brandInput.value.trim().toLowerCase();
    const curKind = kindSelect.value;
    const rawQ = (query || "").trim().toLowerCase();

    let candidates = [];
    const exactBrands = BD_APPROVED_VEHICLES.filter((e) => e.brand.toLowerCase() === bVal);
    const pool = exactBrands.length
      ? exactBrands
      : BD_APPROVED_VEHICLES.filter((e) => e.kind === curKind);

    for (const entry of pool) {
      for (const m of entry.models) {
        if (!rawQ || m.name.toLowerCase().includes(rawQ) || entry.brand.toLowerCase().includes(rawQ)) {
          candidates.push({ brand: entry.brand, kind: entry.kind, name: m.name, cc: m.cc });
        }
      }
    }

    candidates = candidates
      .sort((a, b) => {
        const aStart = rawQ && a.name.toLowerCase().startsWith(rawQ) ? 0 : 1;
        const bStart = rawQ && b.name.toLowerCase().startsWith(rawQ) ? 0 : 1;
        return aStart - bStart || a.name.localeCompare(b.name);
      })
      .slice(0, 14);

    if (!candidates.length) {
      modelDrop.style.display = "none";
      return;
    }

    modelDrop.innerHTML = candidates
      .map(
        (m, idx) => `
      <button type="button" class="veh-autocomplete-item" data-model-pick="${idx}">
        <span class="veh-ac-main">${m.name}</span>
        <span class="veh-ac-meta">${m.brand} • ${m.cc} CC</span>
      </button>`
      )
      .join("");
    modelDrop.style.display = "flex";

    modelDrop.querySelectorAll("[data-model-pick]").forEach((btn) => {
      btn.addEventListener("mousedown", (ev) => {
        ev.preventDefault();
        const m = candidates[Number(btn.getAttribute("data-model-pick"))];
        if (!m) return;
        modelInput.value = m.name;
        if (!brandInput.value.trim()) brandInput.value = m.brand;
        kindSelect.value = m.kind;
        syncActiveSeriesHighlight();
        if (!ccInput.value.trim() && m.cc) ccInput.value = String(m.cc);
        modelDrop.style.display = "none";
      });
    });
  }

  // Brand & Model Autocomplete listeners
  brandInput?.addEventListener("focus", () => renderBrandDropdown(brandInput.value));
  brandInput?.addEventListener("input", () => renderBrandDropdown(brandInput.value));
  brandInput?.addEventListener("blur", () => setTimeout(() => { brandDrop.style.display = "none"; }, 160));

  modelInput?.addEventListener("focus", () => renderModelDropdown(modelInput.value));
  modelInput?.addEventListener("input", () => renderModelDropdown(modelInput.value));
  modelInput?.addEventListener("blur", () => setTimeout(() => { modelDrop.style.display = "none"; }, 160));

  // Vehicle Kind + BRTA Registration Builder listeners
  kindSelect?.addEventListener("change", () => {
    syncActiveSeriesHighlight();
    if (serialInput.value.trim()) composeRegistration(true);
  });

  metroSelect?.addEventListener("change", () => composeRegistration(true));
  serialInput?.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length === 1 && !/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  });
  serialInput?.addEventListener("beforeinput", (e) => {
    if (e.data && /[^0-9]/.test(e.data)) {
      e.preventDefault();
    }
  });
  serialInput?.addEventListener("input", () => {
    const digits = serialInput.value.replace(/\D/g, "").slice(0, 6);
    serialInput.value = digits.length > 2 ? `${digits.slice(0, 2)}-${digits.slice(2, 6)}` : digits;
    composeRegistration(true);
  });

  bikeLetterSelect?.addEventListener("change", () => {
    kindSelect.value = "motorcycle";
    syncActiveSeriesHighlight();
    composeRegistration(true);
  });

  carLetterSelect?.addEventListener("change", () => {
    kindSelect.value = "car";
    syncActiveSeriesHighlight();
    composeRegistration(true);
  });

  // Close handlers
  document.getElementById("close-vehicle-modal")?.addEventListener("click", closeVehicleModal);
  document.getElementById("cancel-vehicle-btn")?.addEventListener("click", closeVehicleModal);
  document.getElementById("vehicle-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "vehicle-modal-backdrop") closeVehicleModal();
  });

  // Color picker handlers
  root.querySelectorAll("[data-hex]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-hex]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedColor = btn.getAttribute("data-hex");
      selectedColorName = btn.getAttribute("data-cname");
      document.getElementById("veh-custom-color").value = selectedColor;
      document.getElementById("veh-color-name-label").textContent = selectedColorName;
    });
  });

  document.getElementById("veh-custom-color")?.addEventListener("input", (e) => {
    selectedColor = e.target.value;
    selectedColorName = e.target.value.toUpperCase();
    document.getElementById("veh-color-name-label").textContent = selectedColorName;
    root.querySelectorAll("[data-hex]").forEach((b) => b.classList.remove("active"));
  });

  // Submit handler
  document.getElementById("vehicle-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ccRaw = ccInput.value.trim();
    const docExpiryVal = document.getElementById("veh-doc-expiry")?.value.trim() || "";
    const maintNotesVal = document.getElementById("veh-maint-notes")?.value.trim() || "";
    const payload = {
      vehicleKind: kindSelect.value,
      brand: brandInput.value.trim(),
      model: modelInput.value.trim(),
      year: Number(document.getElementById("veh-year").value),
      color: selectedColor,
      colorName: selectedColorName,
      engineCc: ccRaw ? Number(ccRaw) : null,
      registrationNumber: regInput.value.trim(),
      documentExpiryDates: docExpiryVal ? { tax_token: docExpiryVal, primary_expiry: docExpiryVal } : {},
      maintenanceNotes: maintNotesVal,
    };
    try {
      const saved = isEdit
        ? await api.updateVehicle(existingVehicle.id, payload)
        : await api.createVehicle(payload);
      closeVehicleModal();
      showToast(t("vehicleSavedToast"));
      onSaved(saved);
    } catch (err) {
      showToast(err.message || t("errorLoad"));
    }
  });
}

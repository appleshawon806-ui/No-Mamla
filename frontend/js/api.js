/** API Client for PathSathi BD Backend with offline cache support. */

import { APP_CONFIG } from "./config.js";
import { loadOfflineSnapshot, markSyncedNow, saveOfflineSnapshot, state } from "./state.js";
import {
  sbActivateVehicle,
  sbCreateMapAlert,
  sbCreateUniChatMessage,
  sbCreateVehicle,
  sbDeleteMapAlert,
  sbDeleteUniChatMessage,
  sbDeleteVehicle,
  sbGetLegalUpdates,
  sbGetMapAlerts,
  sbGetTrafficLaws,
  sbGetUniChatMessages,
  sbGetVehicles,
  sbReactUniChatMessage,
  sbUpdateVehicle,
} from "./supabaseClient.js";

const FALLBACK_LICENSE_LAWS = [
  {
    id: "sb-lic-no-dl-sec66",
    vehicleType: "license",
    category: "driving_license",
    categoryLabelBn: "ড্রাইভিং লাইসেন্স",
    categoryLabelEn: "Driving License Compliance",
    sectionNumber: "Section 66",
    titleBn: "বৈধ ড্রাইভিং লাইসেন্স ছাড়া মোটরযান চালানো",
    titleEn: "Driving a motor vehicle without a valid BRTA Driving License",
    descriptionBn: "চালকের কাছে যানবাহনের শ্রেণি অনুযায়ী বৈধ স্মার্ট কার্ড লাইসেন্স বা বিআরটিএ ই-ড্রাইভিং লাইসেন্স থাকা বাধ্যতামূলক।",
    descriptionEn: "Drivers must carry a physical Smart Card DL or verified BRTA e-DL (BSP QR) matching the vehicle class.",
    fineAmountBdt: 25000,
    penaltyBn: "সর্বোচ্চ ২৫,০০০ টাকা জরিমানা এবং/অথবা ৬ মাস পর্যন্ত কারাদণ্ড",
    penaltyEn: "Up to BDT 25,000 fine and/or up to 6 months imprisonment",
    ruleKind: "enacted_law",
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-01",
    sourceName: "Road Transport Act, 2018 (Bangladesh)",
    sourceUrl: "https://brta.gov.bd/",
  },
  {
    id: "sb-lic-learner-rtr2022",
    vehicleType: "license",
    category: "learner_permit",
    categoryLabelBn: "লার্নার ও বয়সসীমা",
    categoryLabelEn: "Learner Permit & Age Eligibility",
    sectionNumber: "Rule 10–14 (RTR 2022)",
    titleBn: "\"L\" চিহ্ন বা প্রশিক্ষিত চালক ছাড়া লার্নার লাইসেন্সে যান চালানো",
    titleEn: "Misusing Learner Permit without 'L' plate or accompanied licensed driver",
    descriptionBn: "শিক্ষানবিশ লাইসেন্সের মেয়াদ ৬ মাস; গাড়ির সামনে ও পেছনে লাল \"L\" চিহ্ন প্রদর্শন এবং যাত্রী বহন না করার শর্ত প্রযোজ্য।",
    descriptionEn: "Learner permits are valid for 6 months (age 18+ non-pro, 21+ pro) solely for practice with clear 'L' signage.",
    fineAmountBdt: 5000,
    penaltyBn: "সর্বোচ্চ ৫,০০০ টাকা জরিমানা ও লার্নার বাতিলের ঝুঁকি",
    penaltyEn: "Up to BDT 5,000 fine + learner permit cancellation risk",
    ruleKind: "enacted_law",
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-01",
    sourceName: "Road Transport Rules, 2022 (BRTA)",
    sourceUrl: "https://brta.gov.bd/",
  },
  {
    id: "sb-lic-demerit-sec68",
    vehicleType: "license",
    category: "demerit_system",
    categoryLabelBn: "১২-পয়েন্ট ডিমেরিট বিধি",
    categoryLabelEn: "12-Point License Demerit System",
    sectionNumber: "Section 68 / RTR 2022",
    titleBn: "একাধিক ট্রাফিক অপরাধে লাইসেন্সের ১২ পয়েন্ট কর্তন ও স্থগিতাদেশ",
    titleEn: "Accumulating 12 demerit point deductions from repeat traffic violations",
    descriptionBn: "প্রতিটি লাইসেন্সে ১২টি ক্রেডিট পয়েন্ট থাকে। বারবার আইন ভঙ্গে সব পয়েন্ট শেষ হলে বিআরটিএ লাইসেন্স স্থগিত করে।",
    descriptionEn: "Every Bangladesh driving license carries 12 credit points. Repeated violations reaching 0 trigger suspension.",
    fineAmountBdt: 10000,
    penaltyBn: "অপরাধভেদে ১–২ পয়েন্ট কর্তন; ১২ পয়েন্ট শেষ হলে লাইসেন্স স্থগিত বা বাতিল",
    penaltyEn: "Point deductions per offense; 0 remaining points suspends/revokes DL",
    ruleKind: "enacted_law",
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-01",
    sourceName: "Road Transport Act, 2018 (Bangladesh)",
    sourceUrl: "https://brta.gov.bd/",
  },
];

const GUIDE_SEARCH_ITEMS = [
  {
    id: "guide-license",
    route: "#license",
    type: "license",
    titleBn: "ড্রাইভিং লাইসেন্স গাইড (লার্নার ও স্মার্ট কার্ড)",
    titleEn: "Driving License Guide (Learner & Smart Card DL)",
    descBn: "১৮/২১ বছর বয়সসীমা, অষ্টম শ্রেণি পাস, BSP অনলাইন আবেদন ও ১২-পয়েন্ট ডিমেরিট সিস্টেম।",
    descEn: "Age 18/21 eligibility, Class 8 requirement, BSP online workflow & 12-point demerit rules.",
  },
  {
    id: "guide-docs",
    route: "#documents",
    type: "documents",
    titleBn: "গাড়ির কাগজপত্র ও মেয়াদ চেকলিস্ট",
    titleEn: "Vehicle Documents & Expiry Guide",
    descBn: "রেজিস্ট্রেশন (ব্লু বুক), ট্যাক্স টোকেন, ফিটনেস (প্রাইভেট কার) ও রুট পারমিটের পার্থক্য।",
    descEn: "Blue Book, Tax Token, Fitness Certificate (Private Car vs Motorcycle) & Route Permit rules.",
  },
  {
    id: "guide-penalties",
    route: "#penalties",
    type: "penalties",
    titleBn: "ট্রাফিক আইন লঙ্ঘন ও জরিমানার তালিকা",
    titleEn: "Traffic Violations, Fines & Penalties Matrix",
    descBn: "ধারা ৬৬ (২৫ হাজার), ধারা ৭২ (৫০ হাজার), ধারা ৭৬ (ট্যাক্স টোকেন ১০ হাজার), ধারা ৯২ (হেলমেট ১০ হাজার)।",
    descEn: "Sec 66 (BDT 25k), Sec 72 (BDT 50k), Sec 76 (Tax Token 10k), Sec 92 (Helmet 10k).",
  },
];

const FALLBACK_VERIFIED_UPDATES = [
  {
    id: "upd-speed-2024",
    titleBn: "মোটরযানের গতিসীমা নির্দেশিকা, ২০২৪ জারি",
    titleEn: "Motor Vehicle Speed Limit Guidelines, 2024 Issued",
    summaryBn: "এক্সপ্রেসওয়েতে প্রাইভেট কার ৮০ ও মোটরসাইকেল ৬০ কিমি/ঘণ্টা এবং শহরে কার ৪০ ও বাইক ৩০ কিমি/ঘণ্টা।",
    summaryEn: "Caps expressway speed at 80 km/h (cars) and 60 km/h (motorcycles); city limits 40 km/h (cars) and 30 km/h (motorcycles).",
    fullDetailsBn: "সড়ক পরিবহন আইন, ২০১৮ ধারা ৪৪ এবং বিধিমালা ২০২২ বিধি ১২৫(৪) অনুযায়ী সড়কভেদে নির্ধারিত সর্বোচ্চ গতিসীমা।",
    fullDetailsEn: "Issued under Section 44 of RTA 2018 and Rule 125(4) of RTR 2022 establishing road-specific speed limits.",
    category: "traffic_regulation",
    categoryLabelBn: "নতুন ট্রাফিক বিধিমালা",
    categoryLabelEn: "New Traffic Regulations",
    ruleNature: "published_rules",
    publicationDate: "2024-05-08",
    effectiveDate: "2024-05-08",
    lastVerifiedAt: "2026-12-01",
    verificationStatus: "verified",
    sourceName: "Bangladesh Road Transport Authority (BRTA)",
    sourceUrl: "https://brta.gov.bd/",
  },
  {
    id: "upd-rtr-2022",
    titleBn: "সড়ক পরিবহন বিধিমালা, ২০২২ গেজেট আকারে কার্যকর",
    titleEn: "Road Transport Rules, 2022 Enforced via Gazette",
    summaryBn: "শিক্ষানবিশ লাইসেন্সের মেয়াদ (৬ মাস), বয়সসীমা (১৮/২১), নম্বর প্লেট ও ১২-পয়েন্ট ডিমেরিট বিধি।",
    summaryEn: "Operationalizes 6-month learner permit, 18/21 age rules, number plate specs, and 12-point demerits.",
    fullDetailsBn: "সড়ক পরিবহন ও মহাসড়ক বিভাগ (RTHD) কর্তৃক এস.আর.ও নং ৩৮৮-আইন/২০২২-এর মাধ্যমে প্রকাশিত।",
    fullDetailsEn: "Published by Road Transport and Highways Division (RTHD) via S.R.O. No. 388-Law/2022.",
    category: "legal_update",
    categoryLabelBn: "সড়ক পরিবহন আইন আপডেট",
    categoryLabelEn: "Road Transport Legal Updates",
    ruleNature: "published_rules",
    publicationDate: "2022-12-27",
    effectiveDate: "2022-12-27",
    lastVerifiedAt: "2026-12-01",
    verificationStatus: "verified",
    sourceName: "Road Transport and Highways Division (RTHD)",
    sourceUrl: "https://rthd.gov.bd/pages/laws",
  },
  {
    id: "upd-insurance-sec60",
    titleBn: "মোটরযান বীমা (ধারা ৬০) সংক্রান্ত প্রস্তাবিত সংশোধনী নোট",
    titleEn: "Draft Amendment Note: Motor Vehicle Insurance (Section 60)",
    summaryBn: "খসড়া সংশোধনীতে ধারা ৬০ অনুযায়ী বীমা বিধান পুনরায় বাধ্যতামূলক করার প্রস্তাব রয়েছে (চূড়ান্ত গেজেট নয়)।",
    summaryEn: "Draft amendment proposes reinstating mandatory vehicle insurance under Sec 60 (pending final Gazette).",
    fullDetailsBn: "এটি প্রস্তাবিত সংশোধনী নোট হিসেবে চিহ্নিত—সর্বশেষ সরকারি গেজেট যাচাই করে সিদ্ধান্ত নিন।",
    fullDetailsEn: "Marked as Proposed Amendment — verify latest Bangladesh Gazette status before relying on draft terms.",
    category: "legal_update",
    categoryLabelBn: "সড়ক পরিবহন আইন আপডেট",
    categoryLabelEn: "Road Transport Legal Updates",
    ruleNature: "proposed_amendment",
    publicationDate: "2024-03-20",
    effectiveDate: "Pending Gazette / Draft",
    lastVerifiedAt: "2026-12-01",
    verificationStatus: "amendment_note",
    sourceName: "Road Transport and Highways Division (RTHD)",
    sourceUrl: "https://rthd.gov.bd/pages/laws",
  },
];

async function request(path, options = {}) {
  const bases = [APP_CONFIG.apiBase, APP_CONFIG.fallbackApiBase]
    .filter(Boolean)
    .map((b) => String(b).replace(/\/+$/, ""));
  let lastError = null;

  for (const base of bases) {
    try {
      const res = await fetch(`${base}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.detail || `HTTP ${res.status}`);
      }
      if (res.status === 204) return null;
      const data = await res.json();
      state.isOnline = true;
      state.isOfflineCache = false;
      markSyncedNow();
      return data;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function cachedGet(cacheKey, path) {
  try {
    const data = await request(path);
    saveOfflineSnapshot(cacheKey, data);
    return data;
  } catch (err) {
    const snap = loadOfflineSnapshot(cacheKey);
    if (snap) {
      state.isOfflineCache = true;
      state.cacheTimestamp = snap.cachedAt;
      return snap.data;
    }
    throw err;
  }
}

export const api = {
  getLaws: async (params = {}) => {
    if (params.vehicleType === "license") {
      try {
        const sbLicenseLaws = await sbGetTrafficLaws("license");
        if (sbLicenseLaws.length) {
          saveOfflineSnapshot("laws:license", sbLicenseLaws);
          markSyncedNow();
          return sbLicenseLaws;
        }
      } catch {
        // Fallback below
      }
      return loadOfflineSnapshot("laws:license")?.data || FALLBACK_LICENSE_LAWS;
    }

    const qs = new URLSearchParams();
    if (params.vehicleType) qs.set("vehicleType", params.vehicleType);
    if (params.category) qs.set("category", params.category);
    if (params.ruleKind) qs.set("ruleKind", params.ruleKind);
    if (params.q) qs.set("q", params.q);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";

    let sbLaws = [];
    try {
      sbLaws = await sbGetTrafficLaws(params.vehicleType || "");
      if (sbLaws.length) {
        markSyncedNow();
      }
    } catch {
      sbLaws = [];
    }

    let localLaws = [];
    try {
      localLaws = await cachedGet(`laws:${suffix}`, `/laws${suffix}`);
    } catch {
      localLaws = [];
    }

    if (sbLaws.length) {
      const seenIds = new Set(sbLaws.map((x) => x.id));
      const merged = [...sbLaws, ...localLaws.filter((x) => !seenIds.has(x.id))];
      const qLower = (params.q || "").trim().toLowerCase();
      return merged.filter((l) => {
        if (params.category && l.category !== params.category) return false;
        if (params.ruleKind && l.ruleKind !== params.ruleKind) return false;
        if (qLower) {
          const hay = `${l.titleBn} ${l.titleEn} ${l.sectionNumber} ${l.descriptionBn} ${l.descriptionEn}`.toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });
    }
    return localLaws;
  },
  getCategories: (vehicleType) => {
    const suffix = vehicleType ? `?vehicleType=${encodeURIComponent(vehicleType)}` : "";
    return cachedGet(`cats:${suffix}`, `/laws/categories${suffix}`);
  },
  getSigns: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set("category", params.category);
    if (params.q) qs.set("q", params.q);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return cachedGet(`signs:${suffix}`, `/signs${suffix}`);
  },
  getEmergencyContacts: () => cachedGet("emergency:all", "/emergency"),
  createEmergencyContact: (payload) =>
    request("/emergency", { method: "POST", body: JSON.stringify(payload) }),
  updateEmergencyContact: (id, payload) =>
    request(`/emergency/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteEmergencyContact: (id) =>
    request(`/emergency/${encodeURIComponent(id)}`, { method: "DELETE" }),
  getUpdates: async (params = {}) => {
    const filterRows = (rows) =>
      (rows || []).filter((u) => {
        if (params.category && u.category !== params.category) return false;
        if (params.ruleNature && u.ruleNature !== params.ruleNature) return false;
        if (params.q) {
          const ql = params.q.trim().toLowerCase();
          if (!`${u.titleBn} ${u.titleEn} ${u.summaryBn} ${u.summaryEn}`.toLowerCase().includes(ql)) {
            return false;
          }
        }
        return true;
      });

    const qs = new URLSearchParams();
    if (params.category) qs.set("category", params.category);
    if (params.ruleNature) qs.set("ruleNature", params.ruleNature);
    if (params.q) qs.set("q", params.q);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";

    try {
      const liveRows = await cachedGet(`updates:${suffix}`, `/updates${suffix}`);
      if (Array.isArray(liveRows) && liveRows.length) {
        return liveRows;
      }
    } catch {
      // Fall back to Supabase / offline snapshot
    }

    try {
      const sbRows = await sbGetLegalUpdates();
      if (sbRows.length) {
        saveOfflineSnapshot("updates:supabase", sbRows);
        markSyncedNow();
        return filterRows(sbRows);
      }
    } catch {
      // Fall back to local snapshot / static fallback
    }

    return loadOfflineSnapshot(`updates:${suffix}`)?.data || loadOfflineSnapshot("updates:supabase")?.data || FALLBACK_VERIFIED_UPDATES;
  },
  refreshUpdates: async () => {
    const res = await request("/updates/refresh", { method: "POST" });
    return res;
  },
  searchGlobal: async (q, vehicleType = "") => {
    const term = (q || "").trim();
    const lower = term.toLowerCase();
    let res = { query: term, totalResults: 0, laws: [], signs: [], emergency: [], vehicles: [], updates: [] };

    try {
      const qs = new URLSearchParams({ q: term });
      if (vehicleType && !["guides", "documents", "maintenance", "saved"].includes(vehicleType)) {
        qs.set("vehicleType", vehicleType);
      }
      res = await request(`/search?${qs.toString()}`);
    } catch {
      const cachedLaws = loadOfflineSnapshot("laws:")?.data || [];
      const cachedSigns = loadOfflineSnapshot("signs:")?.data || [];
      const cachedEmg = loadOfflineSnapshot("emergency:all")?.data || [];
      const cachedUpd = loadOfflineSnapshot("updates:")?.data || FALLBACK_VERIFIED_UPDATES;
      state.isOfflineCache = true;
      res.laws = cachedLaws.filter((l) =>
        !lower || `${l.titleBn} ${l.titleEn} ${l.descriptionBn} ${l.descriptionEn} ${l.sectionNumber} ${l.penaltyBn} ${l.penaltyEn}`.toLowerCase().includes(lower)
      );
      res.signs = cachedSigns.filter((s) =>
        !lower || `${s.code} ${s.titleBn} ${s.titleEn} ${s.purposeBn} ${s.purposeEn}`.toLowerCase().includes(lower)
      );
      res.emergency = cachedEmg.filter((e) =>
        !lower || `${e.nameBn} ${e.nameEn} ${e.phone} ${e.descriptionBn} ${e.descriptionEn}`.toLowerCase().includes(lower)
      );
      res.updates = cachedUpd.filter((u) =>
        !lower || `${u.titleBn} ${u.titleEn} ${u.summaryBn} ${u.summaryEn}`.toLowerCase().includes(lower)
      );
    }

    if (!Array.isArray(res.vehicles) || (res.vehicles.length === 0 && readLocalVehicles().length > 0)) {
      const matched = readLocalVehicles().filter((v) =>
        !lower || `${v.brand} ${v.model} ${v.year} ${v.colorName} ${v.registrationNumber}`.toLowerCase().includes(lower)
      );
      if (matched.length && (!vehicleType || vehicleType === "all" || vehicleType === "vehicles")) {
        res.vehicles = matched;
      }
    }

    if (!Array.isArray(res.updates)) res.updates = [];

    // Local Guides, Tracked Documents, Maintenance & Bookmarks
    const guides = (!vehicleType || vehicleType === "all" || vehicleType === "guides")
      ? GUIDE_SEARCH_ITEMS.filter((g) =>
          !lower || `${g.titleBn} ${g.titleEn} ${g.descBn} ${g.descEn}`.toLowerCase().includes(lower)
        )
      : [];

    const trackedDocs = (!vehicleType || vehicleType === "all" || vehicleType === "documents")
      ? (state.trackedDocuments || []).filter((d) =>
          !lower || `${d.name} ${d.category} ${d.notes || ""}`.toLowerCase().includes(lower)
        )
      : [];

    const maintenance = (!vehicleType || vehicleType === "all" || vehicleType === "maintenance")
      ? (state.maintenanceRecords || []).filter((m) =>
          !lower || `${m.category} ${m.description || ""} ${m.notes || ""}`.toLowerCase().includes(lower)
        )
      : [];

    const savedBookmarkIds = new Set(state.bookmarks || []);
    const savedLaws = (res.laws || []).filter((l) => savedBookmarkIds.has(l.id));

    res.guides = guides;
    res.trackedDocs = trackedDocs;
    res.maintenance = maintenance;
    res.savedLaws = savedLaws;
    res.totalResults =
      (res.laws?.length || 0) +
      (res.signs?.length || 0) +
      (res.emergency?.length || 0) +
      (res.vehicles?.length || 0) +
      (res.updates?.length || 0) +
      guides.length +
      trackedDocs.length +
      maintenance.length;

    return res;
  },
  getOfficialSources: () => cachedGet("meta:sources", "/meta/sources"),
  getHealth: () => cachedGet("meta:health", "/health"),
  getVehicles: async () => {
    try {
      const sbList = await sbGetVehicles();
      writeLocalVehicles(sbList);
      markSyncedNow();
      return sbList;
    } catch {
      try {
        const list = await request("/vehicles");
        writeLocalVehicles(list);
        return list;
      } catch {
        return readLocalVehicles();
      }
    }
  },
  createVehicle: async (payload) => {
    try {
      const created = await sbCreateVehicle(payload);
      const list = readLocalVehicles().map((v) => ({ ...v, isActive: false }));
      writeLocalVehicles([created, ...list]);
      markSyncedNow();
      return created;
    } catch {
      try {
        const created = await request("/vehicles", { method: "POST", body: JSON.stringify(payload) });
        const list = readLocalVehicles().map((v) => ({ ...v, isActive: false }));
        writeLocalVehicles([created, ...list]);
        return created;
      } catch {
        const now = new Date().toISOString();
        const created = {
          ...payload,
          id: `local-${Date.now().toString(36)}`,
          isActive: true,
          createdAt: now,
          updatedAt: now,
        };
        const list = readLocalVehicles().map((v) => ({ ...v, isActive: false }));
        writeLocalVehicles([created, ...list]);
        return created;
      }
    }
  },
  updateVehicle: async (id, payload) => {
    try {
      const updated = await sbUpdateVehicle(id, payload);
      writeLocalVehicles(readLocalVehicles().map((v) => (v.id === id ? updated : v)));
      markSyncedNow();
      return updated;
    } catch {
      try {
        const updated = await request(`/vehicles/${encodeURIComponent(id)}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        writeLocalVehicles(readLocalVehicles().map((v) => (v.id === id ? updated : v)));
        return updated;
      } catch {
        const now = new Date().toISOString();
        let updated = null;
        const next = readLocalVehicles().map((v) => {
          if (v.id === id) {
            updated = { ...v, ...payload, updatedAt: now };
            return updated;
          }
          return v;
        });
        writeLocalVehicles(next);
        return updated || { ...payload, id, isActive: true, createdAt: now, updatedAt: now };
      }
    }
  },
  activateVehicle: async (id) => {
    try {
      const act = await sbActivateVehicle(id);
      writeLocalVehicles(readLocalVehicles().map((v) => ({ ...v, isActive: v.id === id })));
      markSyncedNow();
      return act;
    } catch {
      try {
        const act = await request(`/vehicles/${encodeURIComponent(id)}/activate`, { method: "POST" });
        writeLocalVehicles(readLocalVehicles().map((v) => ({ ...v, isActive: v.id === id })));
        return act;
      } catch {
        let act = null;
        const next = readLocalVehicles().map((v) => {
          const isA = v.id === id;
          if (isA) act = { ...v, isActive: true };
          return { ...v, isActive: isA };
        });
        writeLocalVehicles(next);
        return act;
      }
    }
  },
  deleteVehicle: async (id) => {
    try {
      await sbDeleteVehicle(id);
      markSyncedNow();
    } catch {
      try {
        await request(`/vehicles/${encodeURIComponent(id)}`, { method: "DELETE" });
      } catch {
        // Fallback to local garage removal
      }
    }
    const filtered = readLocalVehicles().filter((v) => v.id !== id);
    if (filtered.length && !filtered.some((v) => v.isActive)) {
      filtered[0].isActive = true;
    }
    writeLocalVehicles(filtered);
    return null;
  },
  getMapAlerts: async () => {
    try {
      const list = await sbGetMapAlerts();
      if (list.length) {
        saveOfflineSnapshot("map_alerts", list);
        markSyncedNow();
        return list;
      }
    } catch {
      // Fallback below
    }
    return null;
  },
  createMapAlert: async ({ type, lat, lon }) => {
    try {
      const created = await sbCreateMapAlert({ type, lat, lon });
      markSyncedNow();
      return created;
    } catch {
      return null;
    }
  },
  deleteMapAlert: async (id) => {
    try {
      await sbDeleteMapAlert(id);
      markSyncedNow();
    } catch {
      // Fallback handled locally
    }
  },
  getUniChatMessages: async () => {
    try {
      const rows = await sbGetUniChatMessages();
      if (Array.isArray(rows)) {
        saveOfflineSnapshot("unichat:messages", rows);
        markSyncedNow();
        return rows;
      }
    } catch {
      // Fallback to FastAPI backend
    }
    try {
      const list = await request("/unichat");
      saveOfflineSnapshot("unichat:messages", list);
      return list;
    } catch {
      return loadOfflineSnapshot("unichat:messages")?.data || [];
    }
  },
  sendUniChatMessage: async (payload) => {
    try {
      const created = await sbCreateUniChatMessage(payload);
      markSyncedNow();
      return created;
    } catch {
      try {
        return await request("/unichat", { method: "POST", body: JSON.stringify(payload) });
      } catch {
        const localMsg = {
          id: `uc-local-${Date.now().toString(36)}`,
          senderName: payload.senderName || "PathSathi Rider",
          senderCity: payload.senderCity || "Dhaka",
          senderAvatar: payload.senderAvatar || "",
          message: payload.message || "",
          imageData: payload.imageData || "",
          replyToId: payload.replyToId || "",
          replyToSender: payload.replyToSender || "",
          replyToText: payload.replyToText || "",
          reactions: {},
          createdAt: new Date().toISOString(),
        };
        const existing = loadOfflineSnapshot("unichat:messages")?.data || [];
        saveOfflineSnapshot("unichat:messages", [...existing, localMsg]);
        return localMsg;
      }
    }
  },
  reactUniChatMessage: async (id, emoji, userName, nextReactions) => {
    try {
      const updated = await sbReactUniChatMessage(id, nextReactions);
      markSyncedNow();
      return updated;
    } catch {
      try {
        return await request(`/unichat/${encodeURIComponent(id)}/react`, {
          method: "POST",
          body: JSON.stringify({ emoji, userName }),
        });
      } catch {
        const existing = loadOfflineSnapshot("unichat:messages")?.data || [];
        saveOfflineSnapshot(
          "unichat:messages",
          existing.map((m) => (m.id === id ? { ...m, reactions: nextReactions } : m))
        );
        return { id, reactions: nextReactions };
      }
    }
  },
  deleteUniChatMessage: async (id) => {
    try {
      await sbDeleteUniChatMessage(id);
      markSyncedNow();
    } catch {
      try {
        await request(`/unichat/${encodeURIComponent(id)}`, { method: "DELETE" });
      } catch {
        // Fallback to local snapshot removal
      }
    }
    const existing = loadOfflineSnapshot("unichat:messages")?.data || [];
    saveOfflineSnapshot(
      "unichat:messages",
      existing.filter((m) => m.id !== id)
    );
    return null;
  },
};

function readLocalVehicles() {
  try {
    const raw = localStorage.getItem("pathsathi_garage_vehicles");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalVehicles(list) {
  try {
    localStorage.setItem("pathsathi_garage_vehicles", JSON.stringify(list || []));
  } catch {
    // Ignore storage quota errors
  }
}

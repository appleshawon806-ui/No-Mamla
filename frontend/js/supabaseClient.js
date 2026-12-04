/**
 * Reusable Supabase Client & Normalized Data Helpers for নো মামলা (No Mamla)
 * Uses vendored @supabase/supabase-js SDK (window.supabase) + .env / APP_CONFIG credentials.
 */

import { APP_CONFIG } from "./config.js";

const SUPABASE_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_SUPABASE_URL) ||
  APP_CONFIG.supabase?.url ||
  "https://cjburztjmykvbqrmfcbu.supabase.co";

const SUPABASE_ANON_KEY =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_SUPABASE_ANON_KEY) ||
  APP_CONFIG.supabase?.anonKey ||
  "sb_publishable_xC-d3MehAvFJ8iJS_Ey7Ig_XjXHeh57";

const sdk = typeof window !== "undefined" ? window.supabase : null;
let supabaseCooldownUntil = 0;

function timedFetch(input, init = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 1400);
  if (init.signal) {
    init.signal.addEventListener("abort", () => ctrl.abort(), { once: true });
  }
  return fetch(input, { ...init, signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

export const supabase =
  sdk && typeof sdk.createClient === "function" && SUPABASE_URL && SUPABASE_ANON_KEY
    ? sdk.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
        global: { fetch: timedFetch },
      })
    : null;

async function withTimeout(promise, ms = 1400) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("Offline");
  }
  if (Date.now() < supabaseCooldownUntil) {
    throw new Error("Supabase cooldown active");
  }
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error("Supabase timeout")), ms)),
    ]);
  } catch (err) {
    supabaseCooldownUntil = Date.now() + 15000;
    throw err;
  }
}

function formatBdtBn(num) {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const formatted = Number(num || 0).toLocaleString("en-US");
  return formatted.replace(/\d/g, (d) => digits[Number(d)]);
}

function mapVehicleRowToApp(row) {
  let docDates = {};
  if (typeof row.document_expiry_dates === "string") {
    try {
      docDates = JSON.parse(row.document_expiry_dates);
    } catch {
      docDates = { note: row.document_expiry_dates };
    }
  } else if (row.document_expiry_dates && typeof row.document_expiry_dates === "object") {
    docDates = row.document_expiry_dates;
  }

  return {
    id: String(row.id),
    vehicleKind: row.type === "car" ? "car" : "motorcycle",
    brand: row.brand,
    model: row.model,
    year: Number(row.year || 2024),
    color: row.color || "#10B981",
    colorName: row.color_name || "Emerald Green",
    engineCc: row.engine_cc ?? null,
    registrationNumber: row.registration_number || "",
    documentExpiryDates: docDates,
    maintenanceNotes: row.maintenance_notes || "",
    isActive: Boolean(row.is_active),
    createdAt: row.created_at || new Date().toISOString(),
    updatedAt: row.updated_at || new Date().toISOString(),
  };
}

function mapAppVehicleToRow(payload) {
  const docDates =
    payload.documentExpiryDates && typeof payload.documentExpiryDates === "object"
      ? payload.documentExpiryDates
      : payload.documentExpiryDate
      ? { primary_expiry: payload.documentExpiryDate }
      : {};

  return {
    brand: payload.brand,
    model: payload.model,
    type: payload.vehicleKind === "car" ? "car" : "motorcycle",
    year: Number(payload.year || 2024),
    color: payload.color || "#10B981",
    color_name: payload.colorName || "Emerald Green",
    engine_cc: payload.engineCc ?? null,
    registration_number: payload.registrationNumber || "",
    document_expiry_dates: docDates,
    maintenance_notes: payload.maintenanceNotes || "",
  };
}

function mapLawRowToApp(row) {
  const vType =
    row.category === "car" ? "car" : row.category === "license" ? "license" : "motorcycle";
  const fineNum = Number(row.fine_amount_bdt || 0);
  const fineEn = row.penalty_text_en || (fineNum ? `Up to BDT ${fineNum.toLocaleString("en-US")}` : "See BRTA Rules");
  const fineBn = row.penalty_text_bn || (fineNum ? `সর্বোচ্চ ${formatBdtBn(fineNum)} টাকা জরিমানা` : "বিআরটিএ বিধি প্রযোজ্য");

  return {
    id: String(row.id),
    vehicleType: vType,
    category: row.sub_category || row.category,
    categoryLabelBn: row.sub_category_bn || "ট্রাফিক আইন",
    categoryLabelEn: row.sub_category_en || "Traffic Law",
    sectionNumber: row.section_number || "RTA 2018",
    titleBn: row.offense_title_bn || row.offense_title,
    titleEn: row.offense_title,
    descriptionBn: row.details_bn || row.details,
    descriptionEn: row.details,
    fineAmountBdt: fineNum,
    penaltyBn: fineBn,
    penaltyEn: fineEn,
    ruleKind: row.rule_kind || "enacted_law",
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-01",
    sourceName: row.source_name || "Road Transport Act, 2018 (BRTA)",
    sourceUrl: row.source_url || "https://brta.gov.bd/",
    sourceType: "supabase",
  };
}

function mapUpdateRowToApp(row) {
  return {
    id: String(row.id),
    titleBn: row.title_bn || row.title,
    titleEn: row.title,
    summaryBn: row.summary_bn || row.summary,
    summaryEn: row.summary,
    fullDetailsBn: row.full_details_bn || row.full_details || row.summary_bn || row.summary,
    fullDetailsEn: row.full_details || row.summary,
    category: row.category || "legal_update",
    categoryLabelBn: row.badge_bn || row.badge || "আইনি আপডেট",
    categoryLabelEn: row.badge || "Legal Update",
    ruleNature: row.rule_nature || "published_rules",
    publicationDate: row.publication_date || "2026-12-01",
    effectiveDate: row.effective_date || "2026-12-01",
    lastVerifiedAt: row.last_verified_at || "2026-12-01",
    verificationStatus: row.verification_status || "verified",
    sourceName: row.source_name || "Bangladesh Road Transport Authority (BRTA)",
    sourceUrl: row.source_url || "https://brta.gov.bd/",
  };
}

export async function sbGetVehicles() {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { data, error } = await withTimeout(
    supabase.from("vehicles").select("*").order("created_at", { ascending: false })
  );
  if (error) throw error;
  return (data || []).map(mapVehicleRowToApp);
}

export async function sbCreateVehicle(payload) {
  if (!supabase) throw new Error("Supabase client not initialized");
  await withTimeout(supabase.from("vehicles").update({ is_active: false }).neq("id", "00000000-0000-0000-0000-000000000000"));
  const rowPayload = { ...mapAppVehicleToRow(payload), is_active: true };
  const { data, error } = await withTimeout(
    supabase.from("vehicles").insert(rowPayload).select().single()
  );
  if (error) throw error;
  return mapVehicleRowToApp(data);
}

export async function sbUpdateVehicle(id, payload) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const rowPayload = { ...mapAppVehicleToRow(payload), updated_at: new Date().toISOString() };
  const { data, error } = await withTimeout(
    supabase.from("vehicles").update(rowPayload).eq("id", id).select().single()
  );
  if (error) throw error;
  return mapVehicleRowToApp(data);
}

export async function sbActivateVehicle(id) {
  if (!supabase) throw new Error("Supabase client not initialized");
  await withTimeout(supabase.from("vehicles").update({ is_active: false }).neq("id", id));
  const { data, error } = await withTimeout(
    supabase.from("vehicles").update({ is_active: true }).eq("id", id).select().single()
  );
  if (error) throw error;
  return mapVehicleRowToApp(data);
}

export async function sbDeleteVehicle(id) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { error } = await withTimeout(supabase.from("vehicles").delete().eq("id", id));
  if (error) throw error;
  return null;
}

export async function sbGetTrafficLaws(vehicleType = "") {
  if (!supabase) throw new Error("Supabase client not initialized");
  let query = supabase.from("traffic_laws").select("*").order("created_at", { ascending: true });
  if (vehicleType === "motorcycle" || vehicleType === "bike") {
    query = query.eq("category", "bike");
  } else if (vehicleType === "car") {
    query = query.eq("category", "car");
  } else if (vehicleType === "license") {
    query = query.eq("category", "license");
  }
  const { data, error } = await withTimeout(query);
  if (error) throw error;
  return (data || []).map(mapLawRowToApp);
}

export async function sbGetLegalUpdates() {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { data, error } = await withTimeout(
    supabase.from("legal_updates").select("*").order("publication_date", { ascending: false })
  );
  if (error) throw error;
  return (data || []).map(mapUpdateRowToApp);
}

export async function sbGetMapAlerts() {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { data, error } = await withTimeout(
    supabase.from("map_alerts").select("*").order("created_at", { ascending: false }).limit(50)
  );
  if (error) throw error;
  return (data || []).map((row) => ({
    id: String(row.id),
    type: row.alert_type === "Police Checkpost" ? "police" : "jam",
    alertType: row.alert_type,
    lat: Number(row.latitude),
    lon: Number(row.longitude),
    createdAt: row.created_at
      ? new Date(row.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "Live",
  }));
}

export async function sbCreateMapAlert({ type, lat, lon }) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const alertType = type === "police" ? "Police Checkpost" : "Traffic Jam";
  const { data, error } = await withTimeout(
    supabase
      .from("map_alerts")
      .insert({ alert_type: alertType, latitude: Number(lat), longitude: Number(lon) })
      .select()
      .single()
  );
  if (error) throw error;
  return {
    id: String(data.id),
    type: data.alert_type === "Police Checkpost" ? "police" : "jam",
    alertType: data.alert_type,
    lat: Number(data.latitude),
    lon: Number(data.longitude),
    createdAt: data.created_at
      ? new Date(data.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "Live",
  };
}

export async function sbDeleteMapAlert(id) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { error } = await withTimeout(supabase.from("map_alerts").delete().eq("id", id));
  if (error) throw error;
  return null;
}

function mapUniChatRowToApp(row) {
  return {
    id: String(row.id),
    senderName: row.sender_name || "PathSathi Rider",
    senderCity: row.sender_city || "Dhaka",
    senderAvatar: row.sender_avatar || "",
    message: row.message || "",
    imageData: row.image_data || "",
    replyToId: row.reply_to_id || "",
    replyToSender: row.reply_to_sender || "",
    replyToText: row.reply_to_text || "",
    reactions: row.reactions && typeof row.reactions === "object" ? row.reactions : {},
    createdAt: row.created_at || new Date().toISOString(),
  };
}

export async function sbGetUniChatMessages() {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { data, error } = await withTimeout(
    supabase.from("unichat_messages").select("*").order("created_at", { ascending: false }).limit(100)
  );
  if (error) throw error;
  return (data || []).reverse().map(mapUniChatRowToApp);
}

export async function sbCreateUniChatMessage({
  senderName,
  senderCity,
  senderAvatar,
  message,
  imageData,
  replyToId,
  replyToSender,
  replyToText,
}) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { data, error } = await withTimeout(
    supabase
      .from("unichat_messages")
      .insert({
        sender_name: senderName || "PathSathi Rider",
        sender_city: senderCity || "Dhaka",
        sender_avatar: senderAvatar || "",
        message: message || "",
        image_data: imageData || "",
        reply_to_id: replyToId || "",
        reply_to_sender: replyToSender || "",
        reply_to_text: replyToText || "",
        reactions: {},
      })
      .select()
      .single()
  );
  if (error) throw error;
  return mapUniChatRowToApp(data);
}

export async function sbReactUniChatMessage(id, nextReactions) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { data, error } = await withTimeout(
    supabase
      .from("unichat_messages")
      .update({ reactions: nextReactions || {} })
      .eq("id", id)
      .select()
      .single()
  );
  if (error) throw error;
  return mapUniChatRowToApp(data);
}

export async function sbDeleteUniChatMessage(id) {
  if (!supabase) throw new Error("Supabase client not initialized");
  const { error } = await withTimeout(supabase.from("unichat_messages").delete().eq("id", id));
  if (error) throw error;
  return null;
}

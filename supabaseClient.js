/**
 * Root-level Supabase Client Helper (re-exporting & mirroring frontend/js/supabaseClient.js)
 * Can be imported directly in Node/ESM or bundled workflows.
 */

export {
  supabase,
  sbGetVehicles,
  sbCreateVehicle,
  sbUpdateVehicle,
  sbActivateVehicle,
  sbDeleteVehicle,
  sbGetTrafficLaws,
  sbGetLegalUpdates,
  sbGetMapAlerts,
  sbCreateMapAlert,
  sbDeleteMapAlert,
  sbGetUniChatMessages,
  sbCreateUniChatMessage,
  sbReactUniChatMessage,
  sbDeleteUniChatMessage,
} from "./frontend/js/supabaseClient.js";

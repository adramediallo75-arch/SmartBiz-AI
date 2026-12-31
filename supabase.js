// SMARTBIZ AI - CONFIGURATION SUPABASE
// Connexion à deux projets simultanément

// ===================================
// 1. ANCIEN PROJET
// ===================================

const OLD_SUPABASE_URL =
    "https://fcxsvmijejcqmdwocyuh.supabase.co";

const OLD_SUPABASE_KEY =
    "sb_publishable_ZRUXo1PdMyp09uMjhEwl6w_Wbu-CGR2";

// ===================================
// 2. NOUVEAU PROJET
// ===================================

const NEW_SUPABASE_URL =
    "https://udhdqlhxzniqjgkqfwwm.supabase.co";

const NEW_SUPABASE_KEY =
    "REMPLACER_PAR_LA_CLE_PUBLIQUE_DU_NOUVEAU_PROJET";

// ===================================
// 3. CRÉATION DES DEUX CONNEXIONS
// ===================================

const oldSupabaseClient = supabase.createClient(
    OLD_SUPABASE_URL,
    OLD_SUPABASE_KEY
);

const newSupabaseClient = supabase.createClient(
    NEW_SUPABASE_URL,
    NEW_SUPABASE_KEY
);

// ===================================
// 4. CONNEXION PRINCIPALE
// ===================================

// On conserve l'ancien projet comme connexion
// principale pour ne pas perturber les fonctions existantes.

const supabaseClient = oldSupabaseClient;

console.log("SMARTBIZ AI : deux projets Supabase configurés.");

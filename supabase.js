// SMARTBIZ AI - CONFIGURATION SUPABASE
// Deux projets connectés simultanément

(function () {

    // ===================================
    // 1. ANCIEN PROJET
    // ===================================

    const OLD_SUPABASE_URL =
        "https://fcxsvmijejcqmdwocyuh.supabase.co";

    // Conserve ici ta clé publishable actuelle de l'ancien projet.
    const OLD_SUPABASE_KEY = "COLLER_L_ANCIENNE_CLE_PUBLISHABLE";


    // ===================================
    // 2. NOUVEAU PROJET
    // ===================================

    const NEW_SUPABASE_URL =
        "https://udhdqlhxzniqjgkqfwwm.supabase.co";

    // Colle ici la clé publishable du nouveau projet.
    const NEW_SUPABASE_KEY =
        "COLLER_LA_NOUVELLE_CLE_PUBLISHABLE";


    // ===================================
    // 3. VÉRIFICATION DE SUPABASE
    // ===================================

    if (!window.supabase) {
        console.error("La bibliothèque Supabase n'est pas chargée.");
        return;
    }

    // ===================================
    // 4. CRÉATION DES CONNEXIONS
    // ===================================

    const oldClient = window.supabase.createClient(
        OLD_SUPABASE_URL,
        OLD_SUPABASE_KEY
    );

    const newClient = window.supabase.createClient(
        NEW_SUPABASE_URL,
        NEW_SUPABASE_KEY,
        {
            auth: {
                persistSession: false,
                autoRefreshToken: false,
                detectSessionInUrl: false
            }
        }
    );

    // ===================================
    // 5. EXPOSITION DES CLIENTS
    // ===================================

    window.oldSupabaseClient = oldClient;
    window.newSupabaseClient = newClient;

    // Ancien projet conservé comme connexion principale.
    window.supabaseClient = oldClient;

    console.log("SMARTBIZ AI : ancien projet connecté.");
    console.log("SMARTBIZ AI : nouveau projet configuré.");

})();

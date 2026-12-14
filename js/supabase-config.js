
// =====================================================
// DVTI DIGITAL 2.0
// Prefeitura Municipal de Nova Lima
// SEMAD | Divisao Municipal de Transportes
// 002 - Configuracao de conexao com Supabase
// =====================================================

const SUPABASE_URL =
    "https://exisvjzbjaeeftpicgov.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_OHgbaB_wzfwRLlgULe5W4A_4KOA--13";

// =====================================================
// INICIALIZACAO DO CLIENTE SUPABASE
// =====================================================

const supabaseClient = window.supabase.createClient(

    SUPABASE_URL,

    SUPABASE_PUBLISHABLE_KEY,

    {
        auth: {

            autoRefreshToken: true,

            persistSession: true,

            detectSessionInUrl: true

        },

        db: {

            schema: "public"

        }
    }

);

window.supabaseClient = supabaseClient;

console.info("DVTI Digital - Cliente Supabase iniciado.");

// =====================================================
// FIM DA CONFIGURACAO
// =====================================================

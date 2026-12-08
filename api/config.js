// api/config.js
// Mengirimkan konfigurasi publik Supabase & status kesiapan Xendit dari Environment Variables Vercel.
// Catatan Keamanan: TIDAK PERNAH mengirimkan Secret Key (SUPABASE_SERVICE_ROLE_KEY / XENDIT_SECRET_KEY) ke browser!

module.exports = async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json');

    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
    const xenditConfigured = Boolean((process.env.XENDIT_SECRET_KEY || '').trim());
    const xenditMode = (process.env.XENDIT_SECRET_KEY || '').startsWith('xnd_production_')
        ? 'production'
        : (xenditConfigured ? 'sandbox' : 'unconfigured');

    const brevoReady = Boolean((process.env.BREVO_API_KEY || '').trim() && (process.env.BREVO_SENDER_EMAIL || process.env.EMAIL_FROM || '').trim());
    const resendReady = Boolean((process.env.RESEND_API_KEY || '').trim());
    const emailProvider = brevoReady ? 'brevo' : (resendReady ? 'resend' : 'none');

    return res.status(200).json({
        supabaseUrl,
        supabaseAnonKey,
        supabaseConfigured: Boolean(supabaseUrl && supabaseAnonKey),
        xenditConfigured,
        xenditMode,
        emailConfigured: brevoReady || resendReady,
        emailProvider
    });
};

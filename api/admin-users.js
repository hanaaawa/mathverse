// api/admin-users.js
// Endpoint bagi Portal Admin untuk membaca daftar siswa terdaftar & transaksi dari database Supabase,
// serta mengubah status langganan siswa (Free <-> Premium).

async function supabaseAdminFetch(path, options) {
    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!supabaseUrl || !serviceKey) {
        return null;
    }

    const headers = {
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        ...(options && options.headers ? options.headers : {})
    };
    if (!serviceKey.startsWith('sb_secret_')) {
        headers['Authorization'] = `Bearer ${serviceKey}`;
    }

    return await fetch(`${supabaseUrl}${path}`, {
        ...options,
        headers
    });
}

module.exports = async function handler(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');

    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!supabaseUrl || !serviceKey) {
        return res.status(200).json({ configured: false, users: [], transactions: [] });
    }

    try {
        if (req.method === 'GET') {
            const [profilesResp, txResp] = await Promise.all([
                supabaseAdminFetch('/rest/v1/profiles?select=*&order=created_at.desc&limit=100', { method: 'GET' }),
                supabaseAdminFetch('/rest/v1/transactions?select=*&order=created_at.desc&limit=50', { method: 'GET' })
            ]);

            const users = profilesResp && profilesResp.ok ? await profilesResp.json() : [];
            const transactions = txResp && txResp.ok ? await txResp.json() : [];

            return res.status(200).json({ configured: true, users, transactions });
        }

        if (req.method === 'POST') {
            const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
            const { userId, plan } = body;
            if (!userId || !['free', 'premium'].includes(plan)) {
                return res.status(400).json({ error: 'Invalid userId or plan' });
            }

            const premiumUntil = plan === 'premium'
                ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
                : null;

            const patchResp = await supabaseAdminFetch(
                `/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`,
                {
                    method: 'PATCH',
                    body: JSON.stringify({
                        plan,
                        premium_until: premiumUntil,
                        updated_at: new Date().toISOString()
                    })
                }
            );

            if (!patchResp || !patchResp.ok) {
                return res.status(500).json({ error: 'Gagal update status paket di database.' });
            }

            return res.status(200).json({ ok: true, userId, plan });
        }

        return res.status(405).json({ error: 'Method not allowed' });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

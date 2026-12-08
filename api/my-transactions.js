// api/my-transactions.js
// Mengambil riwayat transaksi Xendit milik siswa yang sedang login secara real-time dari Supabase
// agar siswa dapat langsung melihat perubahan status transaksi PENDING -> PAID setelah Webhook Xendit masuk.

async function verifySupabaseUser(accessToken) {
    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
    if (!supabaseUrl || !supabaseAnonKey) return null;

    const resp = await fetch(`${supabaseUrl}/auth/v1/user`, {
        method: 'GET',
        headers: {
            'apikey': supabaseAnonKey,
            'Authorization': `Bearer ${accessToken}`
        }
    });
    if (!resp.ok) return null;
    return await resp.json();
}

module.exports = async function handler(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
        return res.status(401).json({ error: 'UNAUTHORIZED' });
    }

    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!supabaseUrl || !serviceKey) {
        return res.status(200).json({ configured: false, transactions: [] });
    }

    try {
        const user = await verifySupabaseUser(token);
        if (!user || !user.id) {
            return res.status(401).json({ error: 'INVALID_SESSION' });
        }

        const headers = {
            'apikey': serviceKey,
            'Content-Type': 'application/json'
        };
        if (!serviceKey.startsWith('sb_secret_')) {
            headers['Authorization'] = `Bearer ${serviceKey}`;
        }

        const txResp = await fetch(
            `${supabaseUrl}/rest/v1/transactions?user_id=eq.${encodeURIComponent(user.id)}&order=created_at.desc&limit=20`,
            { method: 'GET', headers }
        );

        const transactions = txResp && txResp.ok ? await txResp.json() : [];
        return res.status(200).json({ configured: true, transactions });
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Failed to load transactions' });
    }
};

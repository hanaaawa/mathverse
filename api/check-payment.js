// api/check-payment.js
// Memeriksa status pembayaran langsung ke API Xendit saat user kembali dari halaman pembayaran,
// sekaligus menyinkronkan status PREMIUM ke database Supabase secara instan.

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

async function supabaseAdminFetch(path, options) {
    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!supabaseUrl || !serviceKey) return null;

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

    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const xenditSecretKey = (process.env.XENDIT_SECRET_KEY || '').trim();
    if (!xenditSecretKey) {
        return res.status(503).json({ error: 'XENDIT_NOT_CONFIGURED' });
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
        return res.status(401).json({ error: 'UNAUTHORIZED' });
    }

    const externalId = (req.query && req.query.external_id ? req.query.external_id : '').toString().trim();
    if (!externalId) {
        return res.status(400).json({ error: 'Missing external_id' });
    }

    try {
        const user = await verifySupabaseUser(token);
        if (!user || !user.id) {
            return res.status(401).json({ error: 'INVALID_SESSION' });
        }

        // Cek langsung status invoice ke server Xendit
        const xenditAuth = Buffer.from(`${xenditSecretKey}:`).toString('base64');
        const xenditResp = await fetch(
            `https://api.xendit.co/v2/invoices?external_id=${encodeURIComponent(externalId)}`,
            {
                method: 'GET',
                headers: { 'Authorization': `Basic ${xenditAuth}` }
            }
        );

        const invoices = await xenditResp.json();
        if (!xenditResp.ok || !Array.isArray(invoices) || invoices.length === 0) {
            return res.status(404).json({ error: 'INVOICE_NOT_FOUND' });
        }

        const inv = invoices[0];
        const status = (inv.status || 'PENDING').toUpperCase();
        const paymentMethod = inv.payment_method || '';
        const paymentChannel = inv.payment_channel || '';
        const paidAt = inv.paid_at || null;

        // Pastikan email invoice sesuai dengan akun yang sedang login
        if (inv.payer_email && user.email && inv.payer_email.toLowerCase() !== user.email.toLowerCase()) {
            return res.status(403).json({ error: 'FORBIDDEN' });
        }

        if (status === 'PAID' || status === 'SETTLED') {
            const premiumUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

            // Update tabel transactions
            await supabaseAdminFetch(
                `/rest/v1/transactions?external_id=eq.${encodeURIComponent(externalId)}`,
                {
                    method: 'PATCH',
                    body: JSON.stringify({
                        status: status,
                        payment_method: paymentMethod,
                        payment_channel: paymentChannel,
                        paid_at: paidAt || new Date().toISOString()
                    })
                }
            );

            // Aktifkan status Premium di tabel profiles user
            await supabaseAdminFetch(
                `/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}`,
                {
                    method: 'PATCH',
                    body: JSON.stringify({
                        plan: 'premium',
                        premium_until: premiumUntil,
                        updated_at: new Date().toISOString()
                    })
                }
            );
        }

        return res.status(200).json({
            external_id: inv.external_id,
            xendit_invoice_id: inv.id,
            status: status,
            amount: inv.amount,
            payment_method: paymentMethod,
            payment_channel: paymentChannel,
            paid_at: paidAt,
            invoice_url: inv.invoice_url
        });
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Check payment error' });
    }
};

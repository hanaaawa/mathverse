// api/xendit-webhook.js
// Webhook resmi dari Xendit untuk menerima notifikasi pembayaran LUNAS secara otomatis (real-time)

async function supabaseAdminFetch(path, options) {
    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!supabaseUrl || !serviceKey) {
        throw new Error('SUPABASE_SERVICE_ROLE_KEY belum diatur.');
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

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // Verifikasi X-CALLBACK-TOKEN resmi dari Dashboard Xendit
    const expectedToken = (process.env.XENDIT_WEBHOOK_TOKEN || '').trim();
    const receivedToken = (req.headers['x-callback-token'] || '').toString().trim();

    if (expectedToken && receivedToken !== expectedToken) {
        return res.status(401).json({ error: 'Invalid x-callback-token' });
    }

    try {
        const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
        const externalId = payload.external_id;
        const status = (payload.status || '').toUpperCase();
        const paymentMethod = payload.payment_method || '';
        const paymentChannel = payload.payment_channel || '';
        const paidAt = payload.paid_at || new Date().toISOString();

        if (!externalId) {
            return res.status(400).json({ error: 'Missing external_id' });
        }

        // 1. Update status transaksi di tabel transactions
        const updateTxResp = await supabaseAdminFetch(
            `/rest/v1/transactions?external_id=eq.${encodeURIComponent(externalId)}`,
            {
                method: 'PATCH',
                headers: { 'Prefer': 'return=representation' },
                body: JSON.stringify({
                    status: status,
                    payment_method: paymentMethod,
                    payment_channel: paymentChannel,
                    paid_at: (status === 'PAID' || status === 'SETTLED') ? paidAt : null
                })
            }
        );

        const updatedRows = updateTxResp.ok ? await updateTxResp.json() : [];
        const txRow = Array.isArray(updatedRows) && updatedRows.length > 0 ? updatedRows[0] : null;

        // 2. Jika LUNAS (PAID / SETTLED), aktifkan paket PREMIUM di tabel profiles selama 30 hari
        if (status === 'PAID' || status === 'SETTLED') {
            const premiumUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

            if (txRow && txRow.user_id) {
                await supabaseAdminFetch(
                    `/rest/v1/profiles?id=eq.${encodeURIComponent(txRow.user_id)}`,
                    {
                        method: 'PATCH',
                        body: JSON.stringify({
                            plan: 'premium',
                            premium_until: premiumUntil,
                            updated_at: new Date().toISOString()
                        })
                    }
                );
            } else if (payload.payer_email) {
                await supabaseAdminFetch(
                    `/rest/v1/profiles?email=eq.${encodeURIComponent(payload.payer_email)}`,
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
        }

        return res.status(200).json({ received: true, external_id: externalId, status });
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Webhook processing error' });
    }
};

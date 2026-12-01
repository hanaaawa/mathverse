// api/create-xendit-invoice.js
// Membuat Invoice Pembayaran Sungguhan di Xendit (mendukung QRIS, E-Wallet OVO/DANA/ShopeePay/LinkAja, Transfer Bank VA, & Kartu)

function getOrigin(req) {
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'mathverse-src.vercel.app';
    return `${proto}://${host}`;
}

async function verifySupabaseUser(accessToken) {
    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
    if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('SUPABASE_NOT_CONFIGURED');
    }

    const resp = await fetch(`${supabaseUrl}/auth/v1/user`, {
        method: 'GET',
        headers: {
            'apikey': supabaseAnonKey,
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!resp.ok) {
        return null;
    }
    return await resp.json();
}

async function saveTransactionToSupabase(txData) {
    const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!supabaseUrl || !serviceKey) return;

    const headers = {
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
    };
    if (!serviceKey.startsWith('sb_secret_')) {
        headers['Authorization'] = `Bearer ${serviceKey}`;
    }

    await fetch(`${supabaseUrl}/rest/v1/transactions`, {
        method: 'POST',
        headers,
        body: JSON.stringify(txData)
    });
}

module.exports = async function handler(req, res) {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const xenditSecretKey = (process.env.XENDIT_SECRET_KEY || '').trim();
    if (!xenditSecretKey) {
        return res.status(503).json({
            error: 'XENDIT_NOT_CONFIGURED',
            message: 'XENDIT_SECRET_KEY belum diatur di Vercel Environment Variables.'
        });
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
        return res.status(401).json({
            error: 'UNAUTHORIZED',
            message: 'Silakan masuk (login) terlebih dahulu sebelum melakukan pembayaran.'
        });
    }

    try {
        const user = await verifySupabaseUser(token);
        if (!user || !user.id) {
            return res.status(401).json({
                error: 'INVALID_SESSION',
                message: 'Sesi login tidak valid atau sudah berakhir. Silakan masuk kembali.'
            });
        }

        const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
        const studentName = (body.studentName || (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || user.email.split('@')[0]).toString().slice(0, 80);
        const amount = 50000;
        const externalId = `MV-${user.id.slice(0, 8).toUpperCase()}-${Date.now()}`;
        const origin = getOrigin(req);

        const xenditAuth = Buffer.from(`${xenditSecretKey}:`).toString('base64');

        // Membuat Invoice Xendit sungguhan.
        // Tidak mengunci array payment_methods agar SEMUA metode yang aktif di dashboard Xendit
        // (QRIS, E-Wallet OVO/DANA/ShopeePay/LinkAja/AstraPay, Transfer Bank VA BCA/BRI/BNI/Mandiri/Permata) otomatis tampil.
        const invoicePayload = {
            external_id: externalId,
            amount: amount,
            currency: 'IDR',
            payer_email: user.email,
            description: `Langganan Mathverse Premium (1 Bulan) - ${studentName}`,
            invoice_duration: 86400,
            customer: {
                given_names: studentName,
                email: user.email
            },
            success_redirect_url: `${origin}/?payment=success&external_id=${encodeURIComponent(externalId)}`,
            failure_redirect_url: `${origin}/?payment=failed&external_id=${encodeURIComponent(externalId)}`,
            items: [
                {
                    name: 'Paket Mathverse Premium (1 Bulan)',
                    quantity: 1,
                    price: amount,
                    category: 'Education'
                }
            ]
        };

        const xenditResp = await fetch('https://api.xendit.co/v2/invoices', {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${xenditAuth}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(invoicePayload)
        });

        const xenditData = await xenditResp.json();
        if (!xenditResp.ok) {
            return res.status(xenditResp.status).json({
                error: xenditData.error_code || 'XENDIT_ERROR',
                message: xenditData.message || 'Gagal membuat tagihan pembayaran Xendit.'
            });
        }

        // Simpan catatan transaksi berstatus PENDING ke database Supabase
        await saveTransactionToSupabase({
            external_id: externalId,
            xendit_invoice_id: xenditData.id,
            user_id: user.id,
            email: user.email,
            student_name: studentName,
            amount: amount,
            status: xenditData.status || 'PENDING',
            invoice_url: xenditData.invoice_url
        });

        return res.status(200).json({
            external_id: externalId,
            xendit_invoice_id: xenditData.id,
            invoice_url: xenditData.invoice_url,
            amount: xenditData.amount,
            expiry_date: xenditData.expiry_date,
            status: xenditData.status
        });
    } catch (err) {
        return res.status(500).json({
            error: 'SERVER_ERROR',
            message: err.message || 'Terjadi kesalahan pada server pembayaran.'
        });
    }
};

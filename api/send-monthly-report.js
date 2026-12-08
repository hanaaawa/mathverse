// api/send-monthly-report.js
// Mengirim Email Laporan Progres Belajar Bulanan Siswa ke Email Orang Tua / Peserta
// Mendukung 2 provider email sungguhan (gratis, tanpa library tambahan):
//   1. Brevo API  -> isi env var BREVO_API_KEY & BREVO_SENDER_EMAIL (bisa pakai Gmail sendiri!)
//   2. Resend API -> isi env var RESEND_API_KEY (& opsional RESEND_FROM_EMAIL)
// Jika env var belum diisi, mengembalikan status preview + link mailto agar tetap bisa demo presentasi!

function getFacilitatorByGrade(grade) {
    if (grade === 'Kelas 4 SD') return 'Kak Mourin Aulia Renata (Fasilitator Kelas 4 SD)';
    if (grade === 'Kelas 6 SD') return 'Kak Rifalsya Dwi Putra S (Fasilitator Kelas 6 SD)';
    return 'Kak Farhana Wahidiyah (Fasilitator Kelas 5 SD)';
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function buildMonthlyReportHtml(student, period, customNote) {
    const name = escapeHtml(student.name || 'Siswa Mathverse');
    const grade = escapeHtml(student.grade || 'Kelas 5 SD');
    const xp = Number(student.xp || 0);
    const streak = Number(student.streak || 1);
    const planLabel = (student.plan === 'premium') ? 'Mathverse Premium ⭐' : 'Mathverse Free';
    const facilitator = escapeHtml(getFacilitatorByGrade(student.grade));
    const safePeriod = escapeHtml(period || 'Bulan Ini');
    const noteText = escapeHtml(
        customNote ||
        `Ananda ${student.name || 'Siswa'} menunjukkan semangat belajar yang sangat baik pada periode ${period || 'bulan ini'}. Terus pertahankan streak harian dan latihan soal di Mathverse agar makin mahir berhitung!`
    );

    return `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Laporan Progres Bulanan Mathverse</title></head>
<body style="margin:0; padding:24px; background:#F8F7FC; font-family:Arial,Helvetica,sans-serif; color:#18181B;">
  <div style="max-width:600px; margin:0 auto; background:#FFFFFF; border-radius:20px; overflow:hidden; border:1px solid #E4E4E7;">
    <div style="background:linear-gradient(135deg,#6344E8 0%,#4F32C8 100%); padding:26px 28px; color:#FFFFFF;">
      <div style="display:inline-block; background:#FFCE47; color:#18181B; font-weight:800; font-size:11px; padding:4px 12px; border-radius:99px; margin-bottom:10px;">
        LAPORAN PROGRES BULANAN · ${safePeriod.toUpperCase()}
      </div>
      <h1 style="margin:0; font-size:22px; font-weight:800;">Mathverse EdTech 📊</h1>
      <p style="margin:6px 0 0 0; font-size:13px; color:#E0E7FF;">Laporan Perkembangan Belajar Matematika Siswa SD</p>
    </div>

    <div style="padding:26px 28px; font-size:14px; line-height:1.65;">
      <p style="margin-top:0;">Yth. Orang Tua / Wali dari <strong>${name}</strong>,</p>
      <p>Berikut adalah rangkuman perkembangan belajar ananda <strong>${name}</strong> (<strong>${grade}</strong> · Paket <strong>${planLabel}</strong>) selama periode <strong>${safePeriod}</strong> di platform Mathverse:</p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0; border-collapse:separate; border-spacing:10px 0;">
        <tr>
          <td width="50%" style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:12px; padding:14px; text-align:center;">
            <div style="font-size:11px; color:#6D28D9; font-weight:700; text-transform:uppercase;">Total XP Belajar</div>
            <div style="font-size:24px; font-weight:800; color:#6344E8; margin-top:4px;">⚡ ${xp} XP</div>
          </td>
          <td width="50%" style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:12px; padding:14px; text-align:center;">
            <div style="font-size:11px; color:#B45309; font-weight:700; text-transform:uppercase;">Streak Disiplin</div>
            <div style="font-size:24px; font-weight:800; color:#D97706; margin-top:4px;">🔥 ${streak} Hari</div>
          </td>
        </tr>
      </table>

      <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:12px; padding:16px; margin:18px 0;">
        <div style="font-size:12px; font-weight:800; color:#065F46; margin-bottom:4px;">Catatan Fasilitator (${facilitator}):</div>
        <p style="margin:0; font-size:13px; color:#047857;">${noteText}</p>
      </div>

      <p style="font-size:12.5px; color:#52525B; margin-bottom:0;">
        Ajak ananda untuk terus melanjutkan latihan kuis interaktif dan sesi Live Class di <a href="https://mathverse-src.vercel.app" style="color:#6344E8; font-weight:700;">mathverse-src.vercel.app</a>.
      </p>
    </div>

    <div style="background:#F4F4F5; padding:14px 28px; text-align:center; font-size:11.5px; color:#71717A;">
      Dikirim otomatis oleh Super Admin Mathverse · Periode ${safePeriod}
    </div>
  </div>
</body>
</html>`;
}

async function sendViaBrevo({ toEmail, toName, subject, htmlContent, apiKey, senderEmail, senderName }) {
    const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
            'api-key': apiKey,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            sender: { name: senderName, email: senderEmail },
            to: [{ email: toEmail, name: toName }],
            subject,
            htmlContent
        })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
        throw new Error(data.message || data.code || `Brevo HTTP ${resp.status}`);
    }
    return { provider: 'brevo', messageId: data.messageId || null };
}

async function sendViaResend({ toEmail, subject, htmlContent, apiKey, fromEmail }) {
    const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            subject,
            html: htmlContent
        })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
        throw new Error(data.message || data.name || `Resend HTTP ${resp.status}`);
    }
    return { provider: 'resend', messageId: data.id || null };
}

module.exports = async function handler(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const brevoKey = (process.env.BREVO_API_KEY || '').trim();
    const brevoSender = (process.env.BREVO_SENDER_EMAIL || process.env.EMAIL_FROM || '').trim();
    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    const resendFrom = (process.env.RESEND_FROM_EMAIL || 'Mathverse EdTech <onboarding@resend.dev>').trim();

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const period = (body.period || 'Desember 2026').toString().trim();
    const customNote = (body.customNote || '').toString().trim();
    const recipients = Array.isArray(body.students) ? body.students : (body.student ? [body.student] : []);

    if (recipients.length === 0) {
        return res.status(400).json({ error: 'Daftar peserta tujuan email kosong.' });
    }

    const validRecipients = recipients.filter(s => s && s.email && s.email.includes('@'));
    if (validRecipients.length === 0) {
        return res.status(400).json({ error: 'Tidak ada alamat email peserta yang valid.' });
    }

    const activeProvider = (brevoKey && brevoSender) ? 'brevo' : (resendKey ? 'resend' : 'none');

    if (activeProvider === 'none') {
        return res.status(200).json({
            configured: false,
            provider: 'none',
            period,
            sentCount: 0,
            totalCount: validRecipients.length,
            message: 'Email server (BREVO_API_KEY atau RESEND_API_KEY) belum diatur di Vercel Environment Variables. Gunakan tombol "Buka di Gmail" atau tambahkan API Key gratis di Vercel untuk kirim otomatis!'
        });
    }

    const results = [];
    for (const student of validRecipients) {
        const subject = `📊 Laporan Progres Belajar Mathverse — ${student.name || 'Siswa'} (${period})`;
        const htmlContent = buildMonthlyReportHtml(student, period, customNote);
        try {
            let info;
            if (activeProvider === 'brevo') {
                info = await sendViaBrevo({
                    toEmail: student.email,
                    toName: student.name || 'Orang Tua Siswa',
                    subject,
                    htmlContent,
                    apiKey: brevoKey,
                    senderEmail: brevoSender,
                    senderName: 'Mathverse EdTech'
                });
            } else {
                info = await sendViaResend({
                    toEmail: student.email,
                    subject,
                    htmlContent,
                    apiKey: resendKey,
                    fromEmail: resendFrom
                });
            }
            results.push({ email: student.email, name: student.name, ok: true, provider: info.provider, messageId: info.messageId });
        } catch (err) {
            results.push({ email: student.email, name: student.name, ok: false, error: err.message || 'Gagal kirim email' });
        }
    }

    const sentCount = results.filter(r => r.ok).length;
    return res.status(200).json({
        configured: true,
        provider: activeProvider,
        period,
        sentCount,
        totalCount: validRecipients.length,
        results
    });
};

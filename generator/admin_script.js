// generator/admin_script.js
// Logika JavaScript Khusus untuk Halaman Admin & Fasilitator (admin.html)
module.exports = `
<script>
/* =========================================================================
   DATABASE SIMULASI & STATE KHUSUS PANEL ADMIN & FASILITATOR
   ========================================================================= */
const staffState = {
    currentStaffRole: 'admin',
    staffLoginRole: 'admin',

    // 1. Data Orang Tua (Untuk Laporan Bulanan dari Admin)
    parents: [
        {
            id: 'p-1',
            name: 'Bunda Sinta Dewi',
            email: 'sinta.dewi@gmail.com',
            childUsername: 'alya_math',
            lastReportSent: '30 Nov 2026'
        },
        {
            id: 'p-2',
            name: 'Ayah Hendra Wijaya',
            email: 'hendra.wijaya@gmail.com',
            childUsername: 'dimas_b',
            lastReportSent: '28 Nov 2026'
        },
        {
            id: 'p-3',
            name: 'Ibu Ratih Pratiwi',
            email: 'ratih.pratiwi@yahoo.com',
            childUsername: 'siti_n',
            lastReportSent: '25 Nov 2026'
        }
    ],

    // 2. Data Siswa
    children: [
        {
            id: 's-1',
            parentId: 'p-1',
            name: 'Alya Putri',
            username: 'alya_math',
            grade: 'Kelas 5 SD',
            plan: 'free',
            xp: 340,
            streak: 5,
            liveAttended: 1,
            modulesDone: 3
        },
        {
            id: 's-2',
            parentId: 'p-2',
            name: 'Dimas Bagus',
            username: 'dimas_b',
            grade: 'Kelas 5 SD',
            plan: 'premium',
            xp: 510,
            streak: 8,
            liveAttended: 2,
            modulesDone: 5
        },
        {
            id: 's-3',
            parentId: 'p-3',
            name: 'Siti Nurhaliza',
            username: 'siti_n',
            grade: 'Kelas 5 SD',
            plan: 'free',
            xp: 290,
            streak: 3,
            liveAttended: 0,
            modulesDone: 2
        }
    ],

    // 3. Data Jadwal Live Class (Dibuat & Diatur oleh Admin)
    liveSessions: [
        {
            id: 'sess-1',
            topic: 'Kupas Tuntas Soal Cerita KPK & FPB',
            grade: 'Kelas 5 SD',
            date: 'Sabtu, 05 Des 2026',
            time: '09.00 - 10.15 WIB',
            host: 'Ibu Ratna Sari, S.Pd.',
            zoomUrl: 'https://zoom.us/j/88392019485',
            youtubeUrl: 'https://youtu.be/mathverse-kpk-fpb',
            status: 'Siap Mengajar',
            videoVerified: true
        },
        {
            id: 'sess-2',
            topic: 'Operasi Hitung Pecahan Campuran',
            grade: 'Kelas 5 SD',
            date: 'Sabtu, 12 Des 2026',
            time: '09.00 - 10.15 WIB',
            host: 'Ibu Ratna Sari, S.Pd.',
            zoomUrl: '',
            youtubeUrl: '',
            status: 'Belum Ada Link',
            videoVerified: false
        }
    ],

    // 4. Data Pendaftaran Fasilitator (Untuk Approval Admin)
    facilitators: [
        {
            id: 'f-1',
            name: 'Ibu Ratna Sari, S.Pd.',
            email: 'ratna.sari@mathverse.id',
            grade: 'Kelas 5 SD',
            status: 'Aktif',
            docs: 'Sertifikat Pendidik Matematika SD'
        },
        {
            id: 'f-2',
            name: 'Pak Budi Santoso, S.Pd.',
            email: 'budi.santoso@mathverse.id',
            grade: 'Kelas 4 SD',
            status: 'Aktif',
            docs: 'Ijazah Pendidikan Guru SD'
        },
        {
            id: 'f-3',
            name: 'Ibu Rina Anggraini, S.Pd.',
            email: 'rina.anggraini@mathverse.id',
            grade: 'Kelas 6 SD',
            status: 'Menunggu Persetujuan',
            docs: 'Berkas Portofolio Mengajar'
        }
    ]
};

/* =========================================================================
   ROUTING STAFF / ADMIN
   ========================================================================= */
const STAFF_VIEWS = ['view-staff-login', 'view-admin', 'view-guru'];

function switchStaffRole(targetRole) {
    STAFF_VIEWS.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.remove('hidden');
            el.style.display = 'none';
        }
    });

    let targetElId = 'view-staff-login';
    if (targetRole === 'admin') targetElId = 'view-admin';
    else if (targetRole === 'guru' || targetRole === 'fasilitator') targetElId = 'view-guru';

    const targetEl = document.getElementById(targetElId);
    if (targetEl) {
        targetEl.classList.remove('hidden');
        targetEl.style.display = 'block';
    }

    staffState.currentStaffRole = targetRole;
    refreshStaffUI();
    window.scrollTo(0, 0);
}

function logoutToLogin() {
    showToast("Berhasil keluar dari portal staf.");
    switchStaffRole('login');
}

function switchRole(role) {
    if (role === 'login' || role === 'logout') {
        logoutToLogin();
    } else if (role === 'admin') {
        switchStaffRole('admin');
    } else if (role === 'guru') {
        switchStaffRole('guru');
    }
}

/* =========================================================================
   PILIH PERAN LOGIN STAF (SUPER ADMIN / FASILITATOR)
   ========================================================================= */
function setStaffLoginRole(role) {
    staffState.staffLoginRole = role;

    const btnAdmin = document.getElementById('staff-tab-admin');
    const btnGuru = document.getElementById('staff-tab-guru');
    const lbl = document.getElementById('lbl-staff-identifier');
    const inp = document.getElementById('staff-login-identifier');
    const passInp = document.getElementById('staff-login-password');
    const head = document.getElementById('staff-login-heading');
    const sub = document.getElementById('staff-login-subheading');
    const submitBtn = document.getElementById('btn-staff-login-submit');

    if (role === 'admin') {
        if (btnAdmin) {
            btnAdmin.style.background = 'var(--primary)';
            btnAdmin.style.color = '#FFFFFF';
            btnAdmin.style.borderColor = 'var(--primary)';
        }
        if (btnGuru) {
            btnGuru.style.background = 'transparent';
            btnGuru.style.color = 'var(--text-muted)';
            btnGuru.style.borderColor = 'var(--primary-border)';
        }
        if (lbl) lbl.textContent = 'Email Kedinasan Administrator';
        if (inp) {
            inp.value = 'admin@mathverse.id';
            inp.placeholder = 'admin@mathverse.id';
        }
        if (passInp) passInp.value = 'admin123';
        if (head) head.textContent = 'Super Administrator';
        if (sub) sub.textContent = 'Akses penuh pengelolaan jadwal live class, approval guru, verifikasi video, dan laporan bulanan orang tua.';
        if (submitBtn) submitBtn.textContent = 'Masuk ke Panel Super Admin ↗';
    } else {
        if (btnGuru) {
            btnGuru.style.background = 'var(--primary)';
            btnGuru.style.color = '#FFFFFF';
            btnGuru.style.borderColor = 'var(--primary)';
        }
        if (btnAdmin) {
            btnAdmin.style.background = 'transparent';
            btnAdmin.style.color = 'var(--text-muted)';
            btnAdmin.style.borderColor = 'var(--primary-border)';
        }
        if (lbl) lbl.textContent = 'Email Kedinasan Fasilitator';
        if (inp) {
            inp.value = 'ratna.sari@mathverse.id';
            inp.placeholder = 'ratna.sari@mathverse.id';
        }
        if (passInp) passInp.value = 'fasilitator123';
        if (head) head.textContent = 'Portal Fasilitator Guru';
        if (sub) sub.textContent = 'Eksekusi link Zoom sesi & YouTube Private yang ditugaskan oleh Admin serta monitoring progress siswa.';
        if (submitBtn) submitBtn.textContent = 'Masuk ke Portal Fasilitator ↗';
    }
}

function handleStaffLoginSubmit(e) {
    if (e) e.preventDefault();
    if (staffState.staffLoginRole === 'admin') {
        showToast("✓ Akses Super Administrator Mathverse Terbuka!");
        switchStaffRole('admin');
    } else {
        showToast("✓ Selamat datang kembali, Ibu Ratna Sari (Fasilitator)!");
        switchStaffRole('guru');
    }
}

/* =========================================================================
   SUB-NAVIGASI TAB ADMIN & GURU
   ========================================================================= */
function switchAdminTab(tabId) {
    const tabs = ['jadwal', 'approval', 'video', 'premium', 'laporan'];
    tabs.forEach(t => {
        const pageEl = document.getElementById('apage-' + t);
        const navEl = document.getElementById('anav-' + t);
        if (pageEl) {
            pageEl.classList.remove('hidden');
            pageEl.style.display = 'none';
        }
        if (navEl) navEl.classList.remove('active');
    });

    const activePage = document.getElementById('apage-' + tabId);
    const activeNav = document.getElementById('anav-' + tabId);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.style.display = 'block';
    }
    if (activeNav) activeNav.classList.add('active');

    window.scrollTo(0, 0);
}

function switchGuruTab(tabId) {
    const tabs = ['jadwal', 'siswa'];
    tabs.forEach(t => {
        const pageEl = document.getElementById('gpage-' + t);
        const navEl = document.getElementById('gnav-' + t);
        if (pageEl) {
            pageEl.classList.remove('hidden');
            pageEl.style.display = 'none';
        }
        if (navEl) navEl.classList.remove('active');
    });

    const activePage = document.getElementById('gpage-' + tabId);
    const activeNav = document.getElementById('gnav-' + tabId);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.style.display = 'block';
    }
    if (activeNav) activeNav.classList.add('active');
}

/* =========================================================================
   ACTION HANDLERS: ADMIN
   ========================================================================= */
function handleAdminCreateSchedule(e) {
    if (e) e.preventDefault();
    const topic = document.getElementById('adm-sched-topic').value.trim();
    const gradeVal = document.getElementById('adm-sched-grade').value;
    const host = document.getElementById('adm-sched-host').value;
    const date = document.getElementById('adm-sched-date').value.trim();
    const time = document.getElementById('adm-sched-time').value.trim();

    const newSess = {
        id: 'sess-' + (staffState.liveSessions.length + 1),
        topic: topic,
        grade: 'Kelas ' + gradeVal + ' SD',
        date: date,
        time: time,
        host: host,
        zoomUrl: '',
        youtubeUrl: '',
        status: 'Belum Ada Link',
        videoVerified: false
    };

    staffState.liveSessions.push(newSess);
    document.getElementById('form-admin-create-schedule').reset();

    showToast("✓ Jadwal Live Class berhasil diterbitkan untuk " + host + "!");
    refreshStaffUI();
}

function handleAdminApproveFacilitator(facId) {
    const f = staffState.facilitators.find(fac => fac.id === facId);
    if (f) {
        f.status = 'Aktif';
        showToast("✓ Pendaftaran Fasilitator " + f.name + " disetujui!");
        refreshStaffUI();
    }
}

function handleAdminRejectFacilitator(facId) {
    const f = staffState.facilitators.find(fac => fac.id === facId);
    if (f) {
        f.status = 'Ditolak';
        showToast("Pendaftaran Fasilitator " + f.name + " ditolak.");
        refreshStaffUI();
    }
}

function handleAdminVerifyVideo(sessId) {
    const sess = staffState.liveSessions.find(s => s.id === sessId);
    if (sess) {
        sess.videoVerified = true;
        showToast("✓ Video YouTube berhasil diverifikasi & ter-publish ke Siswa Premium!");
        refreshStaffUI();
    }
}

function handleAdminTogglePremium(studentId) {
    const s = staffState.children.find(c => c.id === studentId);
    if (s) {
        s.plan = (s.plan === 'premium') ? 'free' : 'premium';
        showToast("Status langganan " + s.name + " diubah: " + s.plan.toUpperCase());
        refreshStaffUI();
    }
}

/* =========================================================================
   ACTION HANDLERS: FASILITATOR
   ========================================================================= */
function handleSaveFacilitatorLinks(sessId) {
    const zoomInp = document.getElementById('fac-zoom-' + sessId);
    const ytInp = document.getElementById('fac-yt-' + sessId);

    const zoomVal = zoomInp ? zoomInp.value.trim() : '';
    const ytVal = ytInp ? ytInp.value.trim() : '';

    if (!zoomVal) {
        showToast("⚠️ Mohon isi tautan Zoom Sesi terlebih dahulu.");
        return;
    }

    const sess = staffState.liveSessions.find(s => s.id === sessId);
    if (sess) {
        sess.zoomUrl = zoomVal;
        sess.youtubeUrl = ytVal;
        sess.status = 'Siap Mengajar';
        sess.videoVerified = false;
    }

    showToast("✓ Link Zoom & YouTube berhasil disimpan! Status: Siap Mengajar.");
    refreshStaffUI();
}

/* =========================================================================
   UI RENDER ENGINE STAFF / ADMIN
   ========================================================================= */
function refreshStaffUI() {
    renderAdminUI();
    renderGuruUI();
    renderAdminParentReports();
}

function renderAdminUI() {
    // 1. Jadwal Table
    const schedTbody = document.getElementById('admin-schedules-tbody');
    if (schedTbody) {
        let html = '';
        staffState.liveSessions.forEach(sess => {
            const isReady = (sess.status === 'Siap Mengajar');
            html += \`
                <tr>
                    <td><strong>\${sess.date}</strong><br><span style="font-size:11px; color:var(--text-muted);">\${sess.time}</span></td>
                    <td><strong>\${sess.topic}</strong><br><span style="font-size:11px; color:var(--primary);">\${sess.grade}</span></td>
                    <td>\${sess.host}</td>
                    <td>\${sess.zoomUrl ? '<span style=\"color:#10B981;\">✓ Ada Zoom</span>' : '<span style=\"color:#EF4444;\">Belum diisi</span>'}</td>
                    <td>\${sess.youtubeUrl ? '<span style=\"color:#10B981;\">✓ Ada Video</span>' : '<span style=\"color:var(--text-muted);\">-</span>'}</td>
                    <td><span class="badge-pill \${isReady ? 'badge-success' : 'badge-danger'}">\${sess.status}</span></td>
                    <td>
                        <button type="button" onclick="showToast('Detail sesi: \${sess.topic}')" class="btn btn-outline" style="padding:4px 8px; font-size:11px;">Kelola</button>
                    </td>
                </tr>
            \`;
        });
        schedTbody.innerHTML = html;
    }

    // 2. Facilitator Approval Table
    const facTbody = document.getElementById('admin-facilitator-approval-tbody');
    if (facTbody) {
        let html = '';
        staffState.facilitators.forEach(f => {
            const isPending = (f.status === 'Menunggu Persetujuan');
            html += \`
                <tr>
                    <td><strong>\${f.name}</strong></td>
                    <td><code>\${f.email}</code></td>
                    <td>\${f.grade}</td>
                    <td>
                        <span class="badge-pill \${f.status === 'Aktif' ? 'badge-success' : (isPending ? 'badge-yellow' : 'badge-danger')}">
                            \${f.status}
                        </span>
                    </td>
                    <td style="font-size:12px; color:var(--text-muted);">\${f.docs}</td>
                    <td>
                        \${isPending ? \`
                            <button type="button" onclick="handleAdminApproveFacilitator('\${f.id}')" class="btn btn-primary" style="padding:3px 8px; font-size:11px;">Setujui</button>
                            <button type="button" onclick="handleAdminRejectFacilitator('\${f.id}')" class="btn btn-outline" style="padding:3px 8px; font-size:11px; color:#EF4444;">Tolak</button>
                        \` : \`
                            <span style="font-size:11px; color:var(--text-muted);">Selesai</span>
                        \`}
                    </td>
                </tr>
            \`;
        });
        facTbody.innerHTML = html;
    }

    // 3. Video Verification Table
    const vidTbody = document.getElementById('admin-video-verification-tbody');
    if (vidTbody) {
        let html = '';
        staffState.liveSessions.forEach(sess => {
            if (sess.youtubeUrl) {
                html += \`
                    <tr>
                        <td><strong>\${sess.topic}</strong></td>
                        <td>\${sess.host}</td>
                        <td><a href="\${sess.youtubeUrl}" target="_blank" style="color:var(--primary); font-family:monospace; font-size:11.5px;">\${sess.youtubeUrl}</a></td>
                        <td>
                            <span class="badge-pill \${sess.videoVerified ? 'badge-success' : 'badge-yellow'}">
                                \${sess.videoVerified ? 'Terverifikasi &amp; Published' : 'Menunggu Verifikasi'}
                            </span>
                        </td>
                        <td>
                            \${!sess.videoVerified ? \`
                                <button type="button" onclick="handleAdminVerifyVideo('\${sess.id}')" class="btn btn-primary" style="padding:4px 10px; font-size:11px;">
                                    Verifikasi &amp; Publish ke Siswa →
                                </button>
                            \` : \`
                                <span style="font-size:11.5px; color:#10B981; font-weight:700;">✓ Tayang di Siswa Premium</span>
                            \`}
                        </td>
                    </tr>
                \`;
            }
        });
        vidTbody.innerHTML = html || '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Belum ada video yang diserahkan fasilitator.</td></tr>';
    }

    // 4. Premium Management Table
    const premTbody = document.getElementById('admin-premium-management-tbody');
    if (premTbody) {
        let html = '';
        staffState.children.forEach(c => {
            const isPrem = (c.plan === 'premium');
            const parent = staffState.parents.find(p => p.id === c.parentId) || staffState.parents[0];
            html += \`
                <tr>
                    <td><strong>\${c.name}</strong> (\${c.grade})</td>
                    <td><code style="background:#F4F4F5; padding:2px 6px; border-radius:4px;">\${c.username}</code></td>
                    <td>\${parent.email}</td>
                    <td>
                        <span class="badge-pill \${isPrem ? 'badge-purple-soft' : 'badge-yellow'}">
                            \${c.plan.toUpperCase()} \${isPrem ? '(Rp 50.000)' : ''}
                        </span>
                    </td>
                    <td>\${isPrem ? '<span style=\"color:#10B981; font-weight:700;\">✓ Terbuka</span>' : '<span style=\"color:var(--text-muted);\">🔒 Terkunci</span>'}</td>
                    <td>
                        <button type="button" onclick="handleAdminTogglePremium('\${c.id}')" class="btn btn-outline" style="padding:4px 10px; font-size:11px;">
                            \${isPrem ? 'Ubah ke Free' : 'Aktifkan Premium ⭐'}
                        </button>
                    </td>
                </tr>
            \`;
        });
        premTbody.innerHTML = html;
    }
}

function renderAdminParentReports() {
    const tbody = document.getElementById('admin-parent-reports-tbody');
    if (!tbody) return;
    let html = '';
    staffState.parents.forEach(p => {
        const child = staffState.children.find(c => c.parentId === p.id || c.username === p.childUsername) || staffState.children[0];
        const isPrem = (child.plan === 'premium');
        html += \`
            <tr>
                <td><strong>\${p.name}</strong></td>
                <td>
                    <span style="color:var(--primary); font-weight:700;">\${p.email}</span>
                    <span class="badge-pill badge-purple-soft" style="font-size:9.5px; margin-left:4px;">✉️ Penerima Laporan</span>
                </td>
                <td><strong>\${child.name}</strong></td>
                <td>\${child.grade}</td>
                <td>
                    <strong>\${child.xp} XP</strong> &nbsp;·&nbsp; Streak \${child.streak} Hari
                </td>
                <td>
                    <span class="badge-pill \${isPrem ? 'badge-purple-soft' : 'badge-yellow'}">
                        \${child.plan.toUpperCase()}
                    </span>
                </td>
                <td>
                    <button type="button" onclick="openEmailReportModal('\${p.id}')" class="btn btn-primary" style="padding:4px 10px; font-size:11px;">
                        📧 Kirim Laporan Bulanan
                    </button>
                </td>
            </tr>
        \`;
    });
    tbody.innerHTML = html;
}

function renderGuruUI() {
    const container = document.getElementById('guru-schedule-cards-container');
    if (container) {
        let html = '';
        staffState.liveSessions.forEach(sess => {
            const isReady = (sess.status === 'Siap Mengajar');
            html += \`
                <div class="mv-card" style="padding: 22px; border: 1.5px solid \${isReady ? '#BBF7D0' : 'var(--primary-border)'};">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
                        <div>
                            <span class="badge-pill \${isReady ? 'badge-success' : 'badge-danger'}" style="margin-bottom:6px;">
                                \${isReady ? '✓ Siap Mengajar' : '⚠️ Belum Ada Link'}
                            </span>
                            <h3 style="font-size: 17px; font-weight: 800; margin-bottom: 2px;">\${sess.topic}</h3>
                            <div style="font-size: 12px; color: var(--text-muted);">
                                📅 <strong>\${sess.date}</strong> &nbsp;·&nbsp; ⏰ <strong>\${sess.time}</strong> &nbsp;·&nbsp; \${sess.grade}
                            </div>
                        </div>
                        <div style="font-size: 11px; color: var(--text-muted);">
                            Diterbitkan oleh: <strong>Admin Mathverse</strong>
                        </div>
                    </div>

                    <div class="grid-2" style="gap:12px; margin-bottom:14px;">
                        <div>
                            <label class="form-label" style="font-size:11.5px;">a. Input Link Zoom Pertemuan</label>
                            <input type="text" id="fac-zoom-\${sess.id}" class="form-input pill-input" style="font-size:12px; font-family:monospace;" placeholder="contoh: https://zoom.us/j/88392019485" value="\${sess.zoomUrl}">
                        </div>
                        <div>
                            <label class="form-label" style="font-size:11.5px;">b. Input Link Video YouTube Private</label>
                            <input type="text" id="fac-yt-\${sess.id}" class="form-input pill-input" style="font-size:12px; font-family:monospace;" placeholder="contoh: https://youtu.be/mathverse-kpk-fpb" value="\${sess.youtubeUrl}">
                        </div>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #F4F4F5; padding-top:12px;">
                        <span style="font-size:11.5px; color:var(--text-muted);">
                            Status Verifikasi Video oleh Admin: <strong>\${sess.videoVerified ? 'Sudah Terverifikasi ✓' : 'Menunggu Verifikasi'}</strong>
                        </span>
                        <button type="button" onclick="handleSaveFacilitatorLinks('\${sess.id}')" class="btn btn-primary" style="padding: 7px 18px; font-size: 12px;">
                            Simpan Link &amp; Ubah Status →
                        </button>
                    </div>
                </div>
            \`;
        });
        container.innerHTML = html;
    }

    const tbody = document.getElementById('guru-students-tbody');
    if (tbody) {
        let html = '';
        staffState.children.forEach(c => {
            const isPrem = (c.plan === 'premium');
            html += \`
                <tr>
                    <td><strong>\${c.name}</strong></td>
                    <td><code style="background:#F4F4F5; padding:2px 6px; border-radius:4px;">\${c.username}</code></td>
                    <td><span class="badge-pill \${isPrem ? 'badge-purple-soft' : 'badge-yellow'}">\${c.plan.toUpperCase()}</span></td>
                    <td><strong>\${c.xp} XP</strong></td>
                    <td>🔥 \${c.streak} Hari</td>
                    <td>\${c.liveAttended} Sesi Hadir</td>
                    <td>
                        <button type="button" onclick="showToast('Catatan belajar terkirim untuk \${c.name}')" class="btn btn-outline" style="padding:4px 10px; font-size:11px;">
                            Beri Catatan ✉️
                        </button>
                    </td>
                </tr>
            \`;
        });
        tbody.innerHTML = html;
    }
}

/* =========================================================================
   MODAL UTILITIES
   ========================================================================= */
function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
}

function openEmailReportModal(parentId) {
    const parent = staffState.parents.find(p => p.id === parentId) || staffState.parents[0];
    const child = staffState.children.find(c => c.parentId === parent.id || c.username === parent.childUsername) || staffState.children[0];

    const parentTarget = document.getElementById('email-preview-parent-target');
    const previewXp = document.getElementById('email-preview-xp');
    const previewPlan = document.getElementById('email-preview-plan');

    if (parentTarget) parentTarget.textContent = parent.email;
    if (previewXp) previewXp.textContent = child.xp + " XP (Streak " + child.streak + " hari)";
    if (previewPlan) previewPlan.textContent = (child.plan === 'premium') ? 'Paket Premium (Rp 50.000)' : 'Paket Free';

    const m = document.getElementById('modal-email-report');
    if (m) m.style.display = 'flex';
}

function handleSendAllReports() {
    showToast("✉️ Berhasil mengirimkan laporan perkembangan belajar ke seluruh email orang tua terdaftar!");
}

function togglePassVisibility(inputId, btnId) {
    const inp = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if (!inp) return;
    if (inp.type === 'password') {
        inp.type = 'text';
        if (btn) btn.textContent = 'Sembunyikan';
    } else {
        inp.type = 'password';
        if (btn) btn.textContent = 'Tampilkan';
    }
}

function showToast(msg) {
    let toast = document.getElementById('mv-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'mv-toast';
        toast.className = 'toast-banner';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.display = 'flex';
    toast.style.opacity = '1';

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => { toast.style.display = 'none'; }, 300);
    }, 3500);
}

// Inisialisasi awal saat halaman dimuat
window.addEventListener('DOMContentLoaded', () => {
    setStaffLoginRole('admin');
    const hash = window.location.hash.toLowerCase();
    if (hash.includes('admin')) {
        switchStaffRole('admin');
    } else if (hash.includes('guru') || hash.includes('fasilitator')) {
        switchStaffRole('guru');
    } else {
        switchStaffRole('login');
    }
});
</script>
`;

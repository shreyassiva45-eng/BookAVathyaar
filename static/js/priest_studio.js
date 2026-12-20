/* ==========================================================================
   BookAVathyaar — Acharya (Priest) Partner Dashboard & Panchangam Engine
   - Persisted Online/Available Toggle & Muhurtham Slot Manager
   - Tabbed Booking Filters + Sankalpa Teleprompter
   - Dhan & Dakshina Ledger (Puja + Conveyance + Assistant Split + CSV Export)
   - Live Daily Muhurtham / Rahu Kalam / Yamagandam / Gulikai Guard
   ========================================================================== */

(function () {
    // Traditional South Indian weekday Rahu Kalam, Yamagandam, Gulikai & Abhijit Muhurtham
    const DAILY_MUHURTHAM = [
        { day: 'Sunday (Bhanu Vasara)', rahu: '4:30 PM – 6:00 PM', yama: '12:00 PM – 1:30 PM', gulikai: '3:00 PM – 4:30 PM', abhijit: '11:48 AM – 12:36 PM', shubha: '6:00 AM – 9:00 AM' },
        { day: 'Monday (Indu Vasara)', rahu: '7:30 AM – 9:00 AM', yama: '10:30 AM – 12:00 PM', gulikai: '1:30 PM – 3:00 PM', abhijit: '11:48 AM – 12:36 PM', shubha: '9:00 AM – 10:30 AM' },
        { day: 'Tuesday (Bhauma Vasara)', rahu: '3:00 PM – 4:30 PM', yama: '9:00 AM – 10:30 AM', gulikai: '12:00 PM – 1:30 PM', abhijit: '11:48 AM – 12:36 PM', shubha: '6:00 AM – 8:30 AM' },
        { day: 'Wednesday (Saumya Vasara)', rahu: '12:00 PM – 1:30 PM', yama: '7:30 AM – 9:00 AM', gulikai: '10:30 AM – 12:00 PM', abhijit: '11:48 AM – 12:36 PM', shubha: '9:00 AM – 11:30 AM' },
        { day: 'Thursday (Guru Vasara)', rahu: '1:30 PM – 3:00 PM', yama: '6:00 AM – 7:30 AM', gulikai: '9:00 AM – 10:30 AM', abhijit: '11:48 AM – 12:36 PM', shubha: '7:30 AM – 11:30 AM' },
        { day: 'Friday (Bhrigu Vasara)', rahu: '10:30 AM – 12:00 PM', yama: '3:00 PM – 4:30 PM', gulikai: '7:30 AM – 9:00 AM', abhijit: '11:48 AM – 12:36 PM', shubha: '6:00 AM – 10:15 AM' },
        { day: 'Saturday (Sthira Vasara)', rahu: '9:00 AM – 10:30 AM', yama: '1:30 PM – 3:00 PM', gulikai: '6:00 AM – 7:30 AM', abhijit: '11:48 AM – 12:36 PM', shubha: '10:45 AM – 1:00 PM' }
    ];

    window.renderMuhurthamBanner = function (containerId) {
        const el = document.getElementById(containerId);
        if (!el) return;
        const info = DAILY_MUHURTHAM[new Date().getDay()];
        el.innerHTML = `
            <div class="muhurtham-grid">
                <div class="muhurtham-pill is-good">
                    <span class="muhurtham-lbl">✨ Abhijit Muhurtham (Best)</span>
                    <strong>${info.abhijit}</strong>
                </div>
                <div class="muhurtham-pill is-good">
                    <span class="muhurtham-lbl">🌅 Shubha Morning Window</span>
                    <strong>${info.shubha}</strong>
                </div>
                <div class="muhurtham-pill is-warn">
                    <span class="muhurtham-lbl">⚠️ Rahu Kalam (Avoid)</span>
                    <strong>${info.rahu}</strong>
                </div>
                <div class="muhurtham-pill is-warn">
                    <span class="muhurtham-lbl">⏳ Yamagandam · Gulikai</span>
                    <strong>${info.yama} · ${info.gulikai}</strong>
                </div>
            </div>
        `;
    };

    // --- Live Availability Toggle (Persisted to Flask/SQLite) ---
    window.togglePriestAvailability = function (checkbox) {
        const isAvailable = checkbox.checked;
        fetch('/priest/toggle_availability', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_available: isAvailable })
        })
            .then(r => r.json())
            .then(data => {
                if (data.status === 'success') {
                    const pill = document.getElementById('priest-online-pill');
                    const statusText = document.getElementById('priest-avail-text');
                    const subText = document.getElementById('priest-avail-sub');
                    if (pill) {
                        pill.textContent = data.is_available ? '● Online · Bookable' : '○ Offline · Paused';
                        pill.className = 'online-status-pill ' + (data.is_available ? 'is-online' : 'is-offline');
                    }
                    if (statusText) {
                        statusText.textContent = data.is_available ? 'Available for Devotees' : 'Temporarily Unavailable';
                        statusText.style.color = data.is_available ? 'var(--success)' : 'var(--danger)';
                    }
                    if (subText) {
                        subText.textContent = data.is_available
                            ? '✓ Devotees can discover and book rituals with you right now.'
                            : 'Paused from new instant bookings until you switch back online.';
                    }
                    if (window.showTempleToast) {
                        window.showTempleToast(data.is_available ? 'You are now Online & visible to devotees!' : 'Visibility paused (Offline mode).');
                    }
                }
            })
            .catch(() => {
                checkbox.checked = !isAvailable;
            });
    };

    // --- Main Partner Workspace Tabs ---
    window.switchPartnerTab = function (panelId, btn) {
        document.querySelectorAll('.partner-tab-panel').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.partner-tab-btn').forEach(b => b.classList.remove('active'));
        const panel = document.getElementById(panelId);
        if (panel) panel.classList.add('active');
        if (btn) btn.classList.add('active');
    };

    // --- Booking Filter Pills (All / Pending / Confirmed / Completed / Cancelled) ---
    window.filterPriestBookings = function (filterType, btn) {
        document.querySelectorAll('.booking-filter-pill').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');

        const query = (document.getElementById('priest-booking-search')?.value || '').trim().toLowerCase();
        const cards = document.querySelectorAll('.priest-booking-item');
        let visibleCount = 0;

        cards.forEach(card => {
            const status = card.dataset.filterStatus || '';
            const text = (card.dataset.searchText || '').toLowerCase();
            const matchesStatus = filterType === 'all' || status === filterType;
            const matchesQuery = !query || text.includes(query);
            const show = matchesStatus && matchesQuery;
            card.style.display = show ? 'block' : 'none';
            if (show) visibleCount++;
        });

        const emptyEl = document.getElementById('priest-bookings-empty');
        if (emptyEl) emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    };

    // --- Sankalpa Teleprompter Modal for Any Booking ---
    window.openSankalpaTeleprompter = function (devoteeName, ritual, gotra, sutra, veda, dateStr) {
        const modal = document.getElementById('sankalpa-teleprompter-modal');
        const body = document.getElementById('teleprompter-body');
        if (!modal || !body) return;

        const g = gotra || 'Gotra (confirm with host)';
        const s = sutra || 'Sutra (confirm with host)';
        const v = veda || 'Veda';
        const info = DAILY_MUHURTHAM[new Date().getDay()];

        body.innerHTML = `
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                <span class="badge badge-gold">🕯️ ${ritual}</span>
                <span class="badge badge-confirmed">👤 ${devoteeName}</span>
                <span class="badge badge-awaiting">📅 ${dateStr}</span>
            </div>
            <div class="script-block" style="background:#FFF8EB; border-left:4px solid var(--primary);">
                <div class="script-block-label">Yajamana Sankalpa Details</div>
                <div style="font-size:1.05rem; line-height:1.8; color:var(--maroon-deep);">
                    <strong>Gotra:</strong> ${g} &nbsp;&bull;&nbsp; <strong>Sutra:</strong> ${s} &nbsp;&bull;&nbsp; <strong>Veda:</strong> ${v}<br>
                    <strong>Yajamana Sharmaanamam:</strong> ${devoteeName}
                </div>
            </div>
            <div class="script-block">
                <div class="script-block-label">Recitation Prompt (Devanagari)</div>
                <div class="script-devanagari" style="font-size:1.12rem; line-height:1.8; color:var(--maroon-deep);">
                    ममोपात्त समस्त दुरितक्षय द्वारा श्री परमेश्वर प्रीत्यर्थम् —<br>
                    <strong>${g}</strong> गोत्रोद्भवस्य <strong>${devoteeName}</strong> शर्मणः सहकुटुम्बस्य क्षेम-स्थैर्य-आयुर्-आरोग्य-ऐश्वर्याभिवृद्ध्यर्थं <strong>${ritual}</strong> कर्म करिष्ये ॥
                </div>
            </div>
            <div style="font-size:0.84rem; color:var(--text-muted); padding:0.7rem 0.9rem; background:#FFFFFF; border:1px solid rgba(212,175,55,0.4); border-radius:12px;">
                ⏳ Today's ${info.day} · Avoid Rahu Kalam (${info.rahu}) · Abhijit Muhurtham (${info.abhijit})
            </div>
        `;
        modal.classList.add('active');
    };

    // --- Save Muhurtham Slots & Conveyance Fee ---
    window.savePriestSlots = function () {
        const checked = Array.from(document.querySelectorAll('input[name="priest_slot"]:checked')).map(el => el.value);
        const convVal = Number(document.getElementById('priest-conveyance-input')?.value || 300);

        fetch('/priest/update_slots', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slots: checked, conveyance_fee: convVal })
        })
            .then(r => r.json())
            .then(data => {
                if (data.status === 'success' && window.showTempleToast) {
                    window.showTempleToast(`Saved ${data.slots.length} Muhurtham slots & ₹${data.conveyance_fee} conveyance allowance!`);
                }
            });
    };

    // --- Export Dakshina / Dhan Statement to CSV ---
    window.exportDhanStatementCsv = function () {
        const rows = [['Booking Date', 'Devotee', 'Ritual', 'Status', 'Puja Dakshina (INR)', 'Conveyance (INR)', 'Total (INR)']];
        document.querySelectorAll('.dhan-ledger-row').forEach(tr => {
            rows.push([
                tr.dataset.date || '',
                tr.dataset.devotee || '',
                tr.dataset.ritual || '',
                tr.dataset.status || '',
                tr.dataset.puja || '0',
                tr.dataset.travel || '0',
                tr.dataset.total || '0'
            ]);
        });
        const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'BookAVathyaar-Dakshina-Statement.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        if (window.showTempleToast) window.showTempleToast('Dakshina Statement CSV downloaded!');
    };

    // --- Live Ritual Stage Broadcast for Guests ---
    const BROADCAST_STAGES = [
        'Achamanam & Pranayamam',
        'Maha Sankalpam',
        'Vighneshwara (Ganapathi) Pooja',
        'Kalasha Avahanam',
        'Shodashopachara Archana',
        'Naivedyam & Maha Mangala Harathi',
        'Mantra Pushpam & Ashirvadam'
    ];
    let broadcastIdx = 0;

    window.advancePriestBroadcast = function (delta) {
        broadcastIdx = (broadcastIdx + delta + BROADCAST_STAGES.length) % BROADCAST_STAGES.length;
        const lbl = document.getElementById('priest-broadcast-stage');
        if (lbl) lbl.textContent = `Stage ${broadcastIdx + 1}/7 · ${BROADCAST_STAGES[broadcastIdx]}`;
        if (window.showTempleToast) {
            window.showTempleToast(`Live Guest Screen updated: ${BROADCAST_STAGES[broadcastIdx]}`);
        }
    };

    document.addEventListener('DOMContentLoaded', function () {
        window.renderMuhurthamBanner('priest-muhurtham-banner');
        window.renderMuhurthamBanner('devotee-muhurtham-banner');
    });
})();

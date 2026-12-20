/* ==========================================================================
   BookAVathyaar — Interactive 108-Bead Digital Japa Mala + Custom Mantras
   - Pure SVG 108-bead visual with Meru bead & Rudraksha/Tulasi themes
   - Custom Mantras CRUD (persisted in localStorage) + 1-Tap Presets
   - Adjustable Target Count (11 / 21 / 54 / 108 / 1008)
   - Guided Auto-Chant Pacer + Web Audio Tanpura Shruti Drone & Temple Bells
   - Daily Sadhana Streak & Per-Mantra Lifetime Analytics + Focus Mode
   ========================================================================== */

(function () {
    const VISUAL_BEADS = 108;
    const STORAGE_KEY = 'bav_japa_mala_state_v2';
    const CUSTOM_STORAGE_KEY = 'bav_custom_mantras_v1';

    const BUILTIN_MANTRAS = {
        gayatri: {
            title: 'Gayatri Mantra',
            deity: 'Savitru Devata · Rig Veda 3.62.10 · Rishi Vishwamitra',
            devanagari: 'ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
            tamil: 'ஓம் பூர்புவஸ்ஸுவ: ।\nதத்ஸவிதுர்வரேண்யம் பர்கோ தேவஸ்ய தீமஹி ।\nதியோ யோ ந: ப்ரசோதயாத் ॥',
            english: 'Om Bhur Bhuvah Svah\nTat Savitur Varenyam Bhargo Devasya Dhimahi\nDhiyo Yo Nah Prachodayat',
            summary: 'We meditate upon the supreme, radiant spiritual effulgence of the Divine Creator Savitru; may that illuminating grace inspire and awaken our intellect.',
            words: [
                { word: 'Om (ॐ)', meaning: 'Primordial sacred vibration of the universe' },
                { word: 'Bhur Bhuvah Svah', meaning: 'Earth, vital atmosphere, and celestial realms' },
                { word: 'Tat Savitur', meaning: 'That supreme radiant source (Savitru)' },
                { word: 'Varenyam', meaning: 'Most adorable, supreme, worthy of reverence' },
                { word: 'Bhargo Devasya', meaning: 'Lustrous spiritual splendor of the Divine' },
                { word: 'Dhimahi', meaning: 'We deeply contemplate and meditate upon' },
                { word: 'Dhiyo Yo Nah', meaning: 'Our intellect and discerning wisdom' },
                { word: 'Prachodayat', meaning: 'May He illuminate, inspire, and guide' }
            ]
        },
        mrityunjaya: {
            title: 'Maha Mrityunjaya Mantra',
            deity: 'Lord Tryambaka Shiva · Rig Veda 7.59.12 · Rishi Vasishtha',
            devanagari: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥',
            tamil: 'ஓம் த்ர்யம்பகம் யஜாமஹே ஸுகந்திம் புஷ்டிவர்த்தனம் ।\nஉர்வாருகமிவ பந்தனான் ம்ருத்யோர் முக்ஷீய மாம்ருதாத் ॥',
            english: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam\nUrvarukamiva Bandhanan Mrityor Mukshiya Maamritat',
            summary: 'We worship the fragrant, three-eyed Lord Shiva who nourishes all beings; may He liberate us from fear and mortality effortlessly, just as a ripe fruit separates from its vine.',
            words: [
                { word: 'Tryambakam', meaning: 'The Three-Eyed One (Lord Shiva)' },
                { word: 'Yajamahe', meaning: 'We worship, honor, and adore' },
                { word: 'Sugandhim', meaning: 'Fragrant with divine grace and auspiciousness' },
                { word: 'Pushtivardhanam', meaning: 'Nourisher of vitality and spiritual fullness' },
                { word: 'Urvarukamiva', meaning: 'Like a ripened fruit from its stem' },
                { word: 'Bandhanan', meaning: 'From bondage and earthly attachment' },
                { word: 'Mrityor Mukshiya', meaning: 'Liberate us from death and fear' },
                { word: 'Maamritat', meaning: 'Never separating us from immortality' }
            ]
        },
        narayanaya: {
            title: 'Om Namo Narayanaya',
            deity: 'Ashtakshari Maha Mantra · Sriman Narayana',
            devanagari: 'ॐ नमो नारायणाय ॥',
            tamil: 'ஓம் நமோ நாராயணாய ॥',
            english: 'Om Namo Narayanaya',
            summary: 'I bow in complete surrender and devotion to Lord Narayana, the eternal refuge and indwelling soul of all beings.',
            words: [
                { word: 'Om (ॐ)', meaning: 'Pranava — union of the Supreme, Grace, and Soul' },
                { word: 'Namah (नमः)', meaning: 'Humble salutation and ego-less surrender' },
                { word: 'Nara', meaning: 'All living beings and eternal cosmic waters' },
                { word: 'Ayanaya', meaning: 'To the supreme resting place and sustainer' }
            ]
        },
        shivaya: {
            title: 'Om Namah Shivaya',
            deity: 'Panchakshari Maha Mantra · Sri Rudram (Yajur Veda)',
            devanagari: 'ॐ नमः शिवाय ॥',
            tamil: 'ஓம் நம: சிவாய ॥',
            english: 'Om Namah Shivaya',
            summary: 'Salutations to Lord Shiva, the Auspicious One who embodies pure consciousness, inner stillness, and the five sacred elements.',
            words: [
                { word: 'Om (ॐ)', meaning: 'Cosmic sound of pure awareness' },
                { word: 'Na · Ma · Shi · Va · Ya', meaning: 'Five sacred syllables of the five elements' },
                { word: 'Namah', meaning: 'Reverent bowing in inner stillness' },
                { word: 'Shivaya', meaning: 'To the Auspicious Supreme Reality' }
            ]
        },
        lalitha: {
            title: 'Lalitha Sahasranamam',
            deity: 'Sri Lalitha Tripurasundari · Brahmanda Purana',
            devanagari: 'ॐ श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी ।\nचिदग्निकुण्डसम्भूता देवकार्यसमुद्यता ॥',
            tamil: 'ஓம் ஸ்ரீமாதா ஸ்ரீமஹாராஜ்ஞீ ஸ்ரீமத்ஸிம்ஹாஸனேஶ்வரீ ।\nசிதக்னிகுண்டஸம்பூதா தேவகார்யஸமுத்யதா ॥',
            english: 'Om Sri Mata Sri Maharajni Srimat Simhasaneshwari\nChidagni Kunda Sambhuta Deva Karya Samudyata',
            summary: 'Salutations to the Auspicious Mother, Supreme Empress seated on the throne of consciousness, who arose from the sacred fire of pure awareness.',
            words: [
                { word: 'Sri Mata', meaning: 'The Auspicious Universal Mother' },
                { word: 'Sri Maharajni', meaning: 'The Supreme Sovereign Empress' },
                { word: 'Srimat Simhasaneshwari', meaning: 'Queen enthroned upon the Lion-Seat of Dharma' },
                { word: 'Chidagni Kunda Sambhuta', meaning: 'Born from the altar of pure consciousness' },
                { word: 'Deva Karya Samudyata', meaning: 'Ever ready to protect Dharma and uplift devotees' }
            ]
        }
    };

    const CUSTOM_PRESETS = {
        ganapathi: {
            title: 'Om Gam Ganapataye Namaha',
            deity: 'Lord Maha Ganapathi · Moola Mantra',
            english: 'Om Gam Ganapataye Namaha',
            devanagari: 'ॐ गं गणपतये नमः ॥',
            tamil: 'ஓம் கம் கணபதயே நம: ॥',
            summary: 'Salutations to Lord Ganesha, remover of obstacles and bestower of wisdom and auspicious beginnings.',
            target: 108
        },
        murugan: {
            title: 'Om Saravana Bhava',
            deity: 'Lord Subramanya / Murugan · Shadakshara Mantra',
            english: 'Om Saravana Bhava',
            devanagari: 'ॐ शरवणभव ॥',
            tamil: 'ஓம் சரவணபவ ॥',
            summary: 'Sacred six-syllable mantra invoking Lord Kartikeya for courage, clarity, and protection.',
            target: 108
        },
        hanuman: {
            title: 'Om Sri Hanumate Namaha',
            deity: 'Sri Anjaneya Swamy · Courage & Devotion',
            english: 'Om Sri Hanumate Namaha',
            devanagari: 'ॐ श्री हनुमते नमः ॥',
            tamil: 'ஓம் ஸ்ரீ ஹனுமதே நம: ॥',
            summary: 'Humble salutations to Lord Hanuman for fearless strength, selfless devotion, and victory over adversity.',
            target: 108
        },
        rama: {
            title: 'Sri Rama Jaya Rama',
            deity: 'Sri Rama Taraka Mantra · 13-Syllable Chant',
            english: 'Sri Rama Jaya Rama Jaya Jaya Rama',
            devanagari: 'श्री राम जय राम जय जय राम ॥',
            tamil: 'ஸ்ரீ ராம ஜய ராம ஜய ஜய ராம ॥',
            summary: 'Victory to Lord Sri Rama, embodiment of Dharma, serenity, and liberating grace.',
            target: 108
        }
    };

    let customMantras = {};
    let state = {
        count: 0,
        rounds: 0,
        totalChants: 0,
        targetCount: 108,
        mantraKey: 'gayatri',
        beadStyle: 'rudraksha',
        soundEnabled: true,
        streakDays: 0,
        lastChantDate: '',
        todayDate: '',
        todayCount: 0,
        perMantraCounts: {}
    };

    let audioCtx = null;
    let droneNodes = null;
    let droneActive = false;
    let pacerTimer = null;
    let pacerMs = 3500;
    let focusMode = false;

    function getTodayISO() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getYesterdayISO() {
        const d = new Date(Date.now() - 86400000);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getAllMantras() {
        return Object.assign({}, BUILTIN_MANTRAS, customMantras);
    }

    function loadState() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('bav_japa_mala_state_v1');
            if (saved) state = Object.assign(state, JSON.parse(saved));
        } catch (_) {}
        try {
            const savedCustom = localStorage.getItem(CUSTOM_STORAGE_KEY);
            if (savedCustom) customMantras = JSON.parse(savedCustom) || {};
        } catch (_) {
            customMantras = {};
        }

        const today = getTodayISO();
        if (state.todayDate !== today) {
            state.todayDate = today;
            state.todayCount = 0;
        }
        if (!getAllMantras()[state.mantraKey]) {
            state.mantraKey = 'gayatri';
        }
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customMantras));
        } catch (_) {}
    }

    function ensureAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) audioCtx = new AudioContextClass();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function playBeadSound() {
        if (!state.soundEnabled) return;
        const ctx = ensureAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(state.beadStyle === 'rudraksha' ? 320 : 410, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.065);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);

        const clickOsc = ctx.createOscillator();
        const clickGain = ctx.createGain();
        clickOsc.type = 'sine';
        clickOsc.frequency.setValueAtTime(860, now);
        clickOsc.frequency.exponentialRampToValueAtTime(340, now + 0.025);
        clickGain.gain.setValueAtTime(0.08, now);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        clickOsc.connect(clickGain);
        clickGain.connect(ctx.destination);
        clickOsc.start(now);
        clickOsc.stop(now + 0.035);
    }

    function playTempleBell(isGrand) {
        if (!state.soundEnabled) return;
        const ctx = ensureAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const baseFreq = isGrand ? 528 : 660;
        const duration = isGrand ? 2.4 : 1.4;
        const partials = [
            { mult: 1.0, amp: 0.24 },
            { mult: 2.02, amp: 0.12 },
            { mult: 2.76, amp: 0.08 },
            { mult: 4.12, amp: 0.04 }
        ];

        partials.forEach(p => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(baseFreq * p.mult, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(p.amp, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0008, now + duration / Math.sqrt(p.mult));
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + duration);
        });
    }

    window.toggleMalaDrone = function () {
        const btn = document.getElementById('mala-drone-btn');
        if (droneActive) {
            droneActive = false;
            if (droneNodes && audioCtx) {
                const now = audioCtx.currentTime;
                droneNodes.gain.gain.cancelScheduledValues(now);
                droneNodes.gain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
                const old = droneNodes;
                droneNodes = null;
                setTimeout(() => old.oscs.forEach(o => { try { o.stop(); } catch (_) {} }), 400);
            }
            if (btn) btn.textContent = '🎻 Shruti: OFF';
            return;
        }

        const ctx = ensureAudioContext();
        if (!ctx) return;
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.8);
        masterGain.connect(ctx.destination);

        const oscs = [138.59, 207.65, 277.18].map((f, i) => {
            const osc = ctx.createOscillator();
            const flt = ctx.createBiquadFilter();
            osc.type = i === 1 ? 'triangle' : 'sine';
            osc.frequency.value = f;
            flt.type = 'lowpass';
            flt.frequency.value = 600;
            osc.connect(flt);
            flt.connect(masterGain);
            osc.start();
            return osc;
        });

        droneNodes = { oscs, gain: masterGain };
        droneActive = true;
        if (btn) btn.textContent = '🎻 Shruti: ON';
    };

    function populateMantraSelect() {
        const sel = document.getElementById('japa-mantra-select');
        if (!sel) return;
        sel.innerHTML = '';

        const builtInGroup = document.createElement('optgroup');
        builtInGroup.label = '🪔 Sacred Vedic Mantras';
        Object.keys(BUILTIN_MANTRAS).forEach(key => {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = BUILTIN_MANTRAS[key].title;
            builtInGroup.appendChild(opt);
        });
        sel.appendChild(builtInGroup);

        const customKeys = Object.keys(customMantras);
        if (customKeys.length > 0) {
            const customGroup = document.createElement('optgroup');
            customGroup.label = '✨ Your Custom Mantras';
            customKeys.forEach(key => {
                const opt = document.createElement('option');
                opt.value = key;
                opt.textContent = '★ ' + customMantras[key].title;
                customGroup.appendChild(opt);
            });
            sel.appendChild(customGroup);
        }

        sel.value = state.mantraKey;
    }

    function renderMalaSvg() {
        const svg = document.getElementById('japa-mala-svg');
        if (!svg) return;

        const cx = 180;
        const cy = 205;
        const rx = 142;
        const ry = 148;
        const isRudraksha = state.beadStyle === 'rudraksha';
        const target = Math.max(1, Number(state.targetCount) || 108);

        const beadBase = isRudraksha ? '#7A3E1D' : '#D9B382';
        const beadStroke = isRudraksha ? '#4A1F0B' : '#9C7544';
        const beadDone = isRudraksha ? '#D4AF37' : '#FF8C1A';
        const beadDoneStroke = '#FFF2B2';

        const startAngle = -Math.PI / 2 + 0.11;
        const totalArc = Math.PI * 2 - 0.22;

        const progressRatio = Math.min(1, state.count / target);
        const litVisualCount = Math.round(progressRatio * VISUAL_BEADS);

        let beadsMarkup = '';
        let activeHalo = '';

        for (let i = 0; i < VISUAL_BEADS; i++) {
            const fraction = i / (VISUAL_BEADS - 1);
            const angle = startAngle + fraction * totalArc;
            const x = cx + Math.cos(angle) * rx;
            const y = cy + Math.sin(angle) * ry;

            const isCompleted = i < litVisualCount;
            const isActive = (litVisualCount > 0 && i === litVisualCount - 1) || (litVisualCount === 0 && i === 0);
            const r = isActive ? 5.6 : (i % 27 === 26 ? 4.4 : 3.4);

            const fill = isActive ? '#F4C430' : (isCompleted ? beadDone : beadBase);
            const stroke = isActive ? '#FFFDF7' : (isCompleted ? beadDoneStroke : beadStroke);

            if (isActive) {
                activeHalo = `
                    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="url(#activeBeadGlow)" opacity="0.9"/>
                    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8.5" fill="none" stroke="#F4C430" stroke-width="1.4" opacity="0.85"/>
                `;
            }

            beadsMarkup += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isActive ? 1.5 : 0.7}"/>`;
        }

        const innerR = 96;
        const circumference = 2 * Math.PI * innerR;
        const dashOffset = circumference * (1 - progressRatio);

        svg.innerHTML = `
            <defs>
                <radialGradient id="meruGold" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#FFF8D0"/>
                    <stop offset="50%" stop-color="#F4C430"/>
                    <stop offset="100%" stop-color="#B07A12"/>
                </radialGradient>
                <radialGradient id="activeBeadGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#FFF8C4" stop-opacity="0.95"/>
                    <stop offset="55%" stop-color="#FF6B00" stop-opacity="0.45"/>
                    <stop offset="100%" stop-color="#FF6B00" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(212,175,55,0.45)" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="rgba(255,253,247,0.03)" stroke="rgba(212,175,55,0.18)" stroke-width="4"/>
            <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="none" stroke="#F4C430" stroke-width="4" stroke-linecap="round"
                stroke-dasharray="${circumference.toFixed(1)}"
                stroke-dashoffset="${dashOffset.toFixed(1)}"
                transform="rotate(-90 ${cx} ${cy})"
                style="transition: stroke-dashoffset 0.25s ease;"/>

            ${beadsMarkup}
            ${activeHalo}

            <g aria-label="Meru Head Bead">
                <path d="M180 12 L171 38 L189 38 Z" fill="#C62828" stroke="#F4C430" stroke-width="1"/>
                <line x1="180" y1="12" x2="180" y2="38" stroke="#F4C430" stroke-width="1.2"/>
                <circle cx="180" cy="48" r="12.5" fill="url(#meruGold)" stroke="#FFFDF7" stroke-width="1.8"/>
                <circle cx="180" cy="48" r="4" fill="#4A0E0E" opacity="0.5"/>
                <text x="180" y="29" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF8D0" font-family="Cinzel, serif">MERU</text>
            </g>
        `;
    }

    function updateCountersUI() {
        const target = Math.max(1, Number(state.targetCount) || 108);
        const countEl = document.getElementById('mala-count-big');
        const subEl = document.getElementById('mala-count-sub');
        const roundsEl = document.getElementById('mala-rounds-val');
        const remEl = document.getElementById('mala-remaining-val');
        const totalEl = document.getElementById('mala-total-val');
        const badgeEl = document.getElementById('japa-progress-badge');
        const streakEl = document.getElementById('japa-streak-val');
        const todayEl = document.getElementById('japa-today-val');
        const customCntEl = document.getElementById('japa-custom-count-val');
        const targetLblEl = document.getElementById('japa-target-label');
        const lifetimeEl = document.getElementById('japa-mantra-lifetime');

        if (countEl) countEl.textContent = state.count;
        if (subEl) subEl.textContent = `of ${target} beads`;
        if (roundsEl) roundsEl.textContent = state.rounds;
        if (remEl) remEl.textContent = Math.max(0, target - state.count);
        if (totalEl) totalEl.textContent = state.totalChants;
        if (badgeEl) badgeEl.textContent = `${state.count} / ${target} · Round ${state.rounds + 1}`;
        if (streakEl) streakEl.textContent = `${state.streakDays} ${state.streakDays === 1 ? 'Day' : 'Days'}`;
        if (todayEl) todayEl.textContent = state.todayCount;
        if (customCntEl) customCntEl.textContent = Object.keys(customMantras).length;
        if (targetLblEl) targetLblEl.textContent = `${target} Beads`;

        const mantraChants = (state.perMantraCounts && state.perMantraCounts[state.mantraKey]) || 0;
        if (lifetimeEl) lifetimeEl.textContent = `${mantraChants} chants on this mantra`;

        document.querySelectorAll('.target-btn').forEach(btn => {
            btn.classList.toggle('active', Number(btn.dataset.target) === target);
        });
    }

    function renderMantraDetails() {
        const all = getAllMantras();
        const data = all[state.mantraKey] || BUILTIN_MANTRAS.gayatri;
        const isCustom = !!customMantras[state.mantraKey];

        const customBar = document.getElementById('custom-mantra-actions');
        if (customBar) customBar.style.display = isCustom ? 'flex' : 'none';

        const titleEl = document.getElementById('japa-mantra-title');
        const deityEl = document.getElementById('japa-mantra-deity');
        const devEl = document.getElementById('japa-script-devanagari');
        const tamEl = document.getElementById('japa-script-tamil');
        const engEl = document.getElementById('japa-script-english');
        const devBlock = document.getElementById('japa-block-devanagari');
        const tamBlock = document.getElementById('japa-block-tamil');
        const sumEl = document.getElementById('japa-mantra-summary');
        const wordsEl = document.getElementById('japa-word-meanings');

        if (titleEl) titleEl.textContent = data.title;
        if (deityEl) deityEl.textContent = data.deity || 'Personal Sadhana Mantra';

        if (devBlock) devBlock.style.display = data.devanagari ? 'block' : 'none';
        if (devEl) devEl.innerText = data.devanagari || '';

        if (tamBlock) tamBlock.style.display = data.tamil ? 'block' : 'none';
        if (tamEl) tamEl.innerText = data.tamil || '';

        if (engEl) engEl.innerText = data.english || '';
        if (sumEl) sumEl.textContent = data.summary || 'Chant calmly with steady breath and heartfelt devotion.';

        if (wordsEl) {
            if (Array.isArray(data.words) && data.words.length > 0) {
                wordsEl.innerHTML = data.words.map(w => `
                    <div class="word-meaning-item">
                        <strong>${w.word}</strong>
                        <span>${w.meaning}</span>
                    </div>
                `).join('');
            } else {
                wordsEl.innerHTML = '';
            }
        }
        updateCountersUI();
    }

    function recordDailyStreak() {
        const today = getTodayISO();
        if (state.todayDate !== today) {
            state.todayDate = today;
            state.todayCount = 0;
        }
        state.todayCount += 1;

        if (state.lastChantDate !== today) {
            if (state.lastChantDate === getYesterdayISO()) {
                state.streakDays = (state.streakDays || 0) + 1;
            } else if (!state.lastChantDate) {
                state.streakDays = 1;
            } else {
                state.streakDays = 1;
            }
            state.lastChantDate = today;
        }
    }

    window.advanceJapaBead = function () {
        const target = Math.max(1, Number(state.targetCount) || 108);
        state.totalChants += 1;
        state.count += 1;
        state.perMantraCounts = state.perMantraCounts || {};
        state.perMantraCounts[state.mantraKey] = (state.perMantraCounts[state.mantraKey] || 0) + 1;
        recordDailyStreak();

        const wrap = document.getElementById('mala-svg-wrap');
        if (wrap) {
            wrap.classList.remove('bead-bounce');
            void wrap.offsetWidth;
            wrap.classList.add('bead-bounce');
        }
        if (navigator.vibrate) {
            navigator.vibrate(state.count === target ? [25, 40, 45] : 14);
        }

        const quarter = Math.max(1, Math.floor(target / 4));

        if (state.count >= target) {
            state.rounds += 1;
            playTempleBell(true);
            renderMalaSvg();
            updateCountersUI();
            if (window.showTempleToast) {
                window.showTempleToast(`🙏 Sacred Mala Round ${state.rounds} Complete (${target}/${target})! Touching Meru Bead.`);
            }
            setTimeout(() => {
                state.count = 0;
                saveState();
                renderMalaSvg();
                updateCountersUI();
            }, 900);
        } else {
            if (target >= 21 && state.count % quarter === 0) {
                playTempleBell(false);
            } else {
                playBeadSound();
            }
            saveState();
            renderMalaSvg();
            updateCountersUI();
        }
    };

    window.resetCurrentMala = function () {
        state.count = 0;
        saveState();
        renderMalaSvg();
        updateCountersUI();
        if (window.showTempleToast) window.showTempleToast('Current round reset to 0.');
    };

    window.setJapaTarget = function (count) {
        state.targetCount = Number(count) || 108;
        if (state.count >= state.targetCount) state.count = 0;
        saveState();
        renderMalaSvg();
        updateCountersUI();
    };

    window.selectJapaMantra = function (key) {
        const all = getAllMantras();
        if (!all[key]) return;
        state.mantraKey = key;
        if (customMantras[key] && customMantras[key].target) {
            state.targetCount = Number(customMantras[key].target) || 108;
        }
        saveState();
        renderMantraDetails();
        renderMalaSvg();
    };

    window.setBeadStyle = function (styleName) {
        state.beadStyle = styleName;
        const rudBtn = document.getElementById('bead-rudraksha-btn');
        const tulBtn = document.getElementById('bead-tulasi-btn');
        if (rudBtn) rudBtn.classList.toggle('active', styleName === 'rudraksha');
        if (tulBtn) tulBtn.classList.toggle('active', styleName === 'tulasi');
        saveState();
        renderMalaSvg();
    };

    window.toggleMalaSound = function () {
        state.soundEnabled = !state.soundEnabled;
        const btn = document.getElementById('mala-sound-btn');
        if (btn) btn.textContent = state.soundEnabled ? '🔔 Sound: ON' : '🔕 Sound: OFF';
        saveState();
    };

    // --- Auto-Chant Guided Pacer ---
    window.toggleAutoPacer = function () {
        const btn = document.getElementById('mala-pacer-btn');
        if (pacerTimer) {
            clearInterval(pacerTimer);
            pacerTimer = null;
            if (btn) btn.textContent = '▶ Auto-Pacer';
            return;
        }
        window.advanceJapaBead();
        pacerTimer = setInterval(window.advanceJapaBead, pacerMs);
        if (btn) btn.textContent = '⏸ Stop Pacer';
    };

    window.updateAutoPacerSpeed = function (ms) {
        pacerMs = Number(ms) || 3500;
        if (pacerTimer) {
            clearInterval(pacerTimer);
            pacerTimer = setInterval(window.advanceJapaBead, pacerMs);
        }
    };

    // --- Focus Sanctum Mode ---
    window.toggleJapaFocusMode = function () {
        focusMode = !focusMode;
        const panel = document.getElementById('japa-mantra-panel');
        const layout = document.getElementById('japa-main-layout');
        const btn = document.getElementById('japa-focus-btn');
        if (panel) panel.style.display = focusMode ? 'none' : 'block';
        if (layout) layout.style.gridTemplateColumns = focusMode ? 'minmax(290px, 520px)' : '';
        if (layout) layout.style.justifyContent = focusMode ? 'center' : '';
        if (btn) btn.textContent = focusMode ? '📖 Show Mantra Panel' : '🪷 Focus Mode';
    };

    // --- Custom Mantras CRUD ---
    window.openCustomMantraModal = function (editKey) {
        const modal = document.getElementById('custom-mantra-modal');
        const titleHeading = document.getElementById('custom-mantra-modal-title');
        const editInput = document.getElementById('cm-edit-id');
        if (!modal) return;

        if (editKey && customMantras[editKey]) {
            const m = customMantras[editKey];
            editInput.value = editKey;
            titleHeading.textContent = '✏️ Edit Custom Mantra';
            document.getElementById('cm-title').value = m.title || '';
            document.getElementById('cm-deity').value = m.deity || '';
            document.getElementById('cm-english').value = m.english || '';
            document.getElementById('cm-devanagari').value = m.devanagari || '';
            document.getElementById('cm-tamil').value = m.tamil || '';
            document.getElementById('cm-meaning').value = m.summary || '';
            document.getElementById('cm-target').value = String(m.target || 108);
        } else {
            editInput.value = '';
            titleHeading.textContent = '✨ Add Custom Mantra to Japa Mala';
            document.getElementById('custom-mantra-form').reset();
            document.getElementById('cm-target').value = '108';
        }
        modal.classList.add('active');
    };

    window.closeCustomMantraModal = function () {
        const modal = document.getElementById('custom-mantra-modal');
        if (modal) modal.classList.remove('active');
    };

    window.fillCustomPreset = function (presetKey) {
        const p = CUSTOM_PRESETS[presetKey];
        if (!p) return;
        document.getElementById('cm-title').value = p.title;
        document.getElementById('cm-deity').value = p.deity;
        document.getElementById('cm-english').value = p.english;
        document.getElementById('cm-devanagari').value = p.devanagari;
        document.getElementById('cm-tamil').value = p.tamil;
        document.getElementById('cm-meaning').value = p.summary;
        document.getElementById('cm-target').value = String(p.target || 108);
    };

    window.saveCustomMantra = function (e) {
        e.preventDefault();
        const editId = document.getElementById('cm-edit-id').value.trim();
        const title = document.getElementById('cm-title').value.trim();
        const deity = document.getElementById('cm-deity').value.trim() || 'Personal Sadhana';
        const english = document.getElementById('cm-english').value.trim();
        const devanagari = document.getElementById('cm-devanagari').value.trim();
        const tamil = document.getElementById('cm-tamil').value.trim();
        const summary = document.getElementById('cm-meaning').value.trim() || 'Personal sacred chant for peace, focus, and spiritual upliftment.';
        const target = Number(document.getElementById('cm-target').value) || 108;

        if (!title || !english) return;

        const key = editId || ('custom_' + Date.now());
        customMantras[key] = { title, deity, english, devanagari, tamil, summary, target, words: [] };
        state.mantraKey = key;
        state.targetCount = target;
        state.count = 0;

        saveState();
        populateMantraSelect();
        renderMantraDetails();
        renderMalaSvg();
        window.closeCustomMantraModal();

        if (window.showTempleToast) {
            window.showTempleToast(`✨ Custom mantra "${title}" saved and loaded on your Mala!`);
        }
    };

    window.editActiveCustomMantra = function () {
        if (customMantras[state.mantraKey]) {
            window.openCustomMantraModal(state.mantraKey);
        }
    };

    window.deleteActiveCustomMantra = function () {
        if (!customMantras[state.mantraKey]) return;
        const name = customMantras[state.mantraKey].title;
        if (!confirm(`Delete custom mantra "${name}"?`)) return;
        delete customMantras[state.mantraKey];
        state.mantraKey = 'gayatri';
        state.count = 0;
        saveState();
        populateMantraSelect();
        renderMantraDetails();
        renderMalaSvg();
        if (window.showTempleToast) window.showTempleToast(`Deleted custom mantra "${name}".`);
    };

    document.addEventListener('DOMContentLoaded', function () {
        loadState();
        populateMantraSelect();
        renderMantraDetails();
        window.setBeadStyle(state.beadStyle);

        const soundBtn = document.getElementById('mala-sound-btn');
        if (soundBtn) soundBtn.textContent = state.soundEnabled ? '🔔 Sound: ON' : '🔕 Sound: OFF';

        updateCountersUI();

        const wrap = document.getElementById('mala-svg-wrap');
        if (wrap) wrap.addEventListener('click', window.advanceJapaBead);

        document.addEventListener('keydown', function (e) {
            if (e.code !== 'Space') return;
            const modalOpen = document.querySelector('.modal-overlay.active');
            if (modalOpen) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
            e.preventDefault();
            window.advanceJapaBead();
        });
    });

    window.addEventListener('beforeunload', function () {
        if (pacerTimer) clearInterval(pacerTimer);
    });
})();

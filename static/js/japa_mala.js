/* ==========================================================================
   BookAVathyaar — Interactive 108-Bead Digital Japa Mala
   Pure SVG 108-bead visual + Web Audio API wooden bead & temple bell synthesis
   ========================================================================== */

(function () {
    const TOTAL_BEADS = 108;
    const STORAGE_KEY = 'bav_japa_mala_state_v1';

    const MANTRAS = {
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
                { word: 'Urvarukamiva', meaning: 'Like a ripened melon/cucumber from its stem' },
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
                { word: 'Namah (नमः)', meaning: 'Humble salutation and ego-less surrender ("not mine")' },
                { word: 'Nara', meaning: 'All living beings and eternal cosmic waters' },
                { word: 'Ayanaya', meaning: 'To the supreme resting place, goal, and sustainer' }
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
                { word: 'Na · Ma · Shi · Va · Ya', meaning: 'Five sacred syllables representing Earth, Water, Fire, Air, Space' },
                { word: 'Namah', meaning: 'Reverent bowing in inner stillness' },
                { word: 'Shivaya', meaning: 'To the Auspicious, Benevolent Supreme Reality' }
            ]
        },
        lalitha: {
            title: 'Lalitha Sahasranamam',
            deity: 'Sri Lalitha Tripurasundari · Brahmanda Purana',
            devanagari: 'ॐ श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी ।\nचिदग्निकुण्डसम्भूता देवकार्यसमुद्यता ॥',
            tamil: 'ஓம் ஸ்ரீமாதா ஸ்ரீமஹாராஜ்ஞீ ஸ்ரீமத்ஸிம்ஹாஸனேஶ்வரீ ।\nசிதக்னிகுண்டஸம்பூதா தேவகார்யஸமுத்யதா ॥',
            english: 'Om Sri Mata Sri Maharajni Srimat Simhasaneshwari\nChidagni Kunda Sambhuta Deva Karya Samudyata',
            summary: 'Salutations to the Auspicious Mother, Supreme Empress seated on the throne of consciousness, who arose from the sacred fire of pure awareness to fulfill the divine cosmic purpose.',
            words: [
                { word: 'Sri Mata', meaning: 'The Auspicious Universal Mother' },
                { word: 'Sri Maharajni', meaning: 'The Supreme Sovereign Empress of the cosmos' },
                { word: 'Srimat Simhasaneshwari', meaning: 'Queen enthroned upon the Lion-Seat of Dharma' },
                { word: 'Chidagni Kunda Sambhuta', meaning: 'Born from the altar of pure consciousness fire' },
                { word: 'Deva Karya Samudyata', meaning: 'Ever ready to protect Dharma and uplift devotees' }
            ]
        }
    };

    let state = {
        count: 0,
        rounds: 0,
        totalChants: 0,
        mantraKey: 'gayatri',
        beadStyle: 'rudraksha',
        soundEnabled: true
    };

    let audioCtx = null;

    function loadState() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                state = Object.assign(state, JSON.parse(saved));
            }
        } catch (_) {}
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
    }

    function ensureAudioContext() {
        if (!state.soundEnabled) return null;
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                audioCtx = new AudioContextClass();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    // Synthesize soothing wooden bead click using Web Audio API
    function playBeadSound() {
        const ctx = ensureAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;

        // Warm hollow woody tone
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

        // Soft wood-grain click harmonic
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

    // Synthesize temple brass bell chime for 27th / 108th milestones
    function playTempleBell(isGrand) {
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

    // Render 108-bead circular/teardrop sacred mala SVG with Meru head bead at top
    function renderMalaSvg() {
        const svg = document.getElementById('japa-mala-svg');
        if (!svg) return;

        const cx = 180;
        const cy = 205;
        const rx = 142;
        const ry = 148;
        const isRudraksha = state.beadStyle === 'rudraksha';

        const beadBase = isRudraksha ? '#7A3E1D' : '#D9B382';
        const beadStroke = isRudraksha ? '#4A1F0B' : '#9C7544';
        const beadDone = isRudraksha ? '#D4AF37' : '#FF8C1A';
        const beadDoneStroke = '#FFF2B2';

        // We place 108 beads clockwise around the loop starting right after the top Meru bead
        // Small gap at top (-90 deg) reserved for the Meru bead
        const startAngle = -Math.PI / 2 + 0.11;
        const totalArc = Math.PI * 2 - 0.22;

        let beadsMarkup = '';
        let activeHalo = '';

        for (let i = 0; i < TOTAL_BEADS; i++) {
            const fraction = i / (TOTAL_BEADS - 1);
            const angle = startAngle + fraction * totalArc;
            const x = cx + Math.cos(angle) * rx;
            const y = cy + Math.sin(angle) * ry;

            const isCompleted = i < state.count;
            const isActive = (state.count > 0 && i === state.count - 1) || (state.count === 0 && i === 0);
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

        const progressRatio = state.count / TOTAL_BEADS;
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

            <!-- Sacred Silk Thread Loop -->
            <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(212,175,55,0.45)" stroke-width="2"/>

            <!-- Inner Progress Ring -->
            <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="rgba(255,253,247,0.03)" stroke="rgba(212,175,55,0.18)" stroke-width="4"/>
            <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="none" stroke="#F4C430" stroke-width="4" stroke-linecap="round"
                stroke-dasharray="${circumference.toFixed(1)}"
                stroke-dashoffset="${dashOffset.toFixed(1)}"
                transform="rotate(-90 ${cx} ${cy})"
                style="transition: stroke-dashoffset 0.25s ease;"/>

            <!-- 108 Beads -->
            ${beadsMarkup}
            ${activeHalo}

            <!-- Meru (Head) Bead & Sacred Crimson-Gold Tassel at Top -->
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
        const countEl = document.getElementById('mala-count-big');
        const roundsEl = document.getElementById('mala-rounds-val');
        const remEl = document.getElementById('mala-remaining-val');
        const totalEl = document.getElementById('mala-total-val');
        const badgeEl = document.getElementById('japa-progress-badge');

        if (countEl) countEl.textContent = state.count;
        if (roundsEl) roundsEl.textContent = state.rounds;
        if (remEl) remEl.textContent = TOTAL_BEADS - state.count;
        if (totalEl) totalEl.textContent = state.totalChants;
        if (badgeEl) badgeEl.textContent = `${state.count} / 108 · Round ${state.rounds + 1}`;
    }

    function renderMantraDetails() {
        const data = MANTRAS[state.mantraKey] || MANTRAS.gayatri;
        const sel = document.getElementById('japa-mantra-select');
        if (sel) sel.value = state.mantraKey;

        const titleEl = document.getElementById('japa-mantra-title');
        const deityEl = document.getElementById('japa-mantra-deity');
        const devEl = document.getElementById('japa-script-devanagari');
        const tamEl = document.getElementById('japa-script-tamil');
        const engEl = document.getElementById('japa-script-english');
        const sumEl = document.getElementById('japa-mantra-summary');
        const wordsEl = document.getElementById('japa-word-meanings');

        if (titleEl) titleEl.textContent = data.title;
        if (deityEl) deityEl.textContent = data.deity;
        if (devEl) devEl.innerText = data.devanagari;
        if (tamEl) tamEl.innerText = data.tamil;
        if (engEl) engEl.innerText = data.english;
        if (sumEl) sumEl.textContent = data.summary;

        if (wordsEl) {
            wordsEl.innerHTML = data.words.map(w => `
                <div class="word-meaning-item">
                    <strong>${w.word}</strong>
                    <span>${w.meaning}</span>
                </div>
            `).join('');
        }
    }

    window.advanceJapaBead = function () {
        state.totalChants += 1;
        state.count += 1;

        // Subtle tactile animation + mobile vibration
        const wrap = document.getElementById('mala-svg-wrap');
        if (wrap) {
            wrap.classList.remove('bead-bounce');
            void wrap.offsetWidth;
            wrap.classList.add('bead-bounce');
        }
        if (navigator.vibrate) {
            navigator.vibrate(state.count === TOTAL_BEADS ? [25, 40, 45] : 14);
        }

        if (state.count >= TOTAL_BEADS) {
            state.rounds += 1;
            playTempleBell(true);
            renderMalaSvg();
            updateCountersUI();
            if (window.showTempleToast) {
                window.showTempleToast(`🙏 Sacred Mala Round ${state.rounds} Complete (108/108)! Touching Meru Bead.`);
            }
            // Reset bead count smoothly to 0 on next beat while keeping 108 visible briefly
            setTimeout(() => {
                state.count = 0;
                saveState();
                renderMalaSvg();
                updateCountersUI();
            }, 900);
        } else {
            if (state.count % 27 === 0) {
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
        if (window.showTempleToast) window.showTempleToast('Current Mala reset to 0 / 108.');
    };

    window.selectJapaMantra = function (key) {
        if (!MANTRAS[key]) return;
        state.mantraKey = key;
        saveState();
        renderMantraDetails();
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

    document.addEventListener('DOMContentLoaded', function () {
        loadState();
        renderMantraDetails();
        window.setBeadStyle(state.beadStyle);

        const soundBtn = document.getElementById('mala-sound-btn');
        if (soundBtn) soundBtn.textContent = state.soundEnabled ? '🔔 Sound: ON' : '🔕 Sound: OFF';

        updateCountersUI();

        const wrap = document.getElementById('mala-svg-wrap');
        if (wrap) {
            wrap.addEventListener('click', window.advanceJapaBead);
        }

        // Spacebar chanting support (ignoring form inputs)
        document.addEventListener('keydown', function (e) {
            if (e.code !== 'Space') return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
            e.preventDefault();
            window.advanceJapaBead();
        });
    });
})();

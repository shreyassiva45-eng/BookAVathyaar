/* ==========================================================================
   BookAVathyaar — Pooja Mantras Audio & Video Tutorial Studio
   - Audio Chant Mode: Golden Canvas Waveform + Web Audio Shruti Drone + Auto-Highlighting Steps
   - Video Tutorial Mode: Interactive Animated Kalasha Setup & Vedic Mudra Guides
   ========================================================================== */

(function () {
    const POOJA_STUDIOS = {
        'Yajur Veda Yajnopaveetha Dharanam': {
            subtitle: 'Krishna Yajur Veda · Apastamba / Bodhayana Sutra · Sacred Thread Renewal',
            steps: [
                {
                    step: 'Step 1 · Achamanam (Purification)',
                    action: 'Sit facing East on a darbha mat. Sip three small spoonfuls of water from the Panchapatram using the Udharini.',
                    sa: 'ॐ अच्युताय नमः । ॐ अनन्ताय नमः । ॐ गोविन्दाय नमः ॥',
                    ta: 'ஓம் அச்சுதாய நம: । ஓம் அனந்தாய நம: । ஓம் கோவிந்தாய நம: ॥',
                    en: 'Om Achyutaya Namah · Om Anantaya Namah · Om Govindaya Namah'
                },
                {
                    step: 'Step 2 · Shuklaambaradharam & Pranayamam',
                    action: 'Gently tap temples in Vighneshwara Dhyanam, hold Pavithram, and perform calm Pranayamam.',
                    sa: 'शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम् । प्रसन्नवदनं ध्यायेत् सर्वविघ्नोपशान्तये ॥',
                    ta: 'சுக்லாம்பரதரம் விஷ்ணும் சசிவர்ணம் சதுர்புஜம் । ப்ரஸன்னவதனம் த்யாயேத் ஸர்வ விக்னோபசாந்தயே ॥',
                    en: 'Shuklambaradharam Vishnum Shashivarnam Chaturbhujam | Prasannavadanam Dhyayet Sarva Vighnopashantaye'
                },
                {
                    step: 'Step 3 · Yajnopaveetha Dharanam Sankalpam',
                    action: 'Place right palm over left palm on right thigh and recite the Sankalpam for wearing the new sacred thread.',
                    sa: 'ममोपात्त समस्त दुरितक्षय द्वारा श्री परमेश्वर प्रीत्यर्थं श्रौत स्मार्त विहित सदाचार नित्यकर्मानुष्ठान योग्यता सिद्ध्यर्थं ब्रह्मतेजोऽभिवृद्ध्यर्थं यज्ञोपवीत धारणं करिष्ये ॥',
                    ta: 'மமோபாத்த ஸமஸ்த துரிதக்ஷய த்வாரா ஸ்ரீ பரமேஶ்வர ப்ரீத்யர்த்தம் ச்ரௌத ஸ்மார்த்த விஹித நித்யகர்மானுஷ்டான யோக்யதா ஸித்யர்த்தம் யக்ஞோபவீத தாரணம் கரிஷ்யே ॥',
                    en: 'Mamopatta samasta duritakshaya dvara Sri Parameshwara preetyartham — Shrauta Smarta vihita nityakarmanushthana yogyata siddhyartham Yajnopaveetha Dharanam karishye.'
                },
                {
                    step: 'Step 4 · Wearing the New Yajnopaveetham',
                    action: 'Hold the Brahma Granthi knot upward facing the Sun; wear the new thread over the left shoulder and under the right arm.',
                    sa: 'यज्ञोपवीतं परमं पवित्रं प्रजापतेर्यत्सहजं पुरस्तात् । आयुष्यमग्र्यं प्रतिमुञ्च शुभ्रं यज्ञोपवीतं बलमस्तु तेजः ॥',
                    ta: 'யக்ஞோபவீதம் பரமம் பவித்ரம் ப்ரஜாபதேர் யத்ஸஹஜம் புரஸ்தாத் । ஆயுஷ்யமக்ர்யம் ப்ரதிமுஞ்ச சுப்ரம் யக்ஞோபவீதம் பலமஸ்து தேஜ: ॥',
                    en: 'Yajnopaveetam Paramam Pavitram Prajapater Yat Sahajam Purastat | Ayushyam Agryam Pratimuncha Shubhram Yajnopaveetam Balamastu Tejah'
                },
                {
                    step: 'Step 5 · Jeerna Yajnopaveetha Visarjanam',
                    action: 'Perform Achamanam, chant 10 Gayatri Mantras, then remove the old worn thread downward and place it respectfully in clean water or beneath a tree.',
                    sa: 'उपवीतं भिन्नतन्तुं जीर्णं कश्मलदूषितम् । विसृजामि पुनर्वर्चो दीर्घायुर्बलमस्तु मे ॥',
                    ta: 'உபவீதம் பின்னதந்தும் ஜீர்ணம் கஶ்மலதூஷிதம் । விஸ்ருஜாமி புனர்வர்சோ தீர்க்காயுர்பலமஸ்து மே ॥',
                    en: 'Upaveetam Bhinnatantum Jeernam Kashmala Dushitam | Visrijami Punarvarcho Deerghayur Balamastu Me'
                }
            ]
        },
        'Ganapathi Pooja': {
            subtitle: 'Sri Maha Ganapathi Shodashopachara · Auspicious Beginning for Every Ritual',
            steps: [
                {
                    step: 'Step 1 · Haridra (Turmeric) Ganapathi Dhyanam',
                    action: 'Shape a small cone of moist turmeric paste, place kumkum dot on it, and rest it on betel leaves.',
                    sa: 'गणानां त्वा गणपतिं हवामहे कविं कवीनामुपमश्रवस्तमम् । ज्येष्ठराजं ब्रह्मणां ब्रह्मणस्पत आ नः शृण्वन्नूतिभिः सीद सादनम् ॥',
                    ta: 'கணானாம் த்வா கணபதிம் ஹவாமஹே கவிம் கவீனாம் உபமச்ரவஸ்தமம் । ஜ்யேஷ்டராஜம் ப்ரஹ்மணாம் ப்ரஹ்மணஸ்பத ஆ ந: ஶ்ருண்வன்னூதிபி: ஸீத ஸாதனம் ॥',
                    en: 'Gananam Tva Ganapatim Havamahe Kavim Kavinam Upamashravastamam | Jyeshtharajam Brahmanam Brahmanaspata Aa Nah Shrinvannutibhih Seeda Sadanam'
                },
                {
                    step: 'Step 2 · Avahanam & Asanam',
                    action: 'Offer flowers and Akshata at the base of Lord Ganapathi with Avahani and Sthapani mudras.',
                    sa: 'अस्मिन् हरिद्राबिम्बे श्री महागणपतिं ध्यायामि आवाहयामि । नवरत्न खचित सिंहासनं समर्पयामि ॥',
                    ta: 'அஸ்மின் ஹரித்ரா பிம்பே ஸ்ரீ மஹாகணபதிம் த்யாயாமி ஆவாஹயாமி । நவரத்ன கசித ஸிம்ஹாஸனம் ஸமர்ப்பயாமி ॥',
                    en: 'Asmin Haridra Bimbe Sri Maha Ganapatim Dhyayami Avahayami | Navaratna Khachita Simhasanam Samarpayami'
                },
                {
                    step: 'Step 3 · Durva (Arugampul) & Pushpa Archana',
                    action: 'Offer fresh green Durva grass blades and hibiscus/red flowers while chanting the 12 sacred names.',
                    sa: 'ॐ सुमुखाय नमः । ॐ एकदन्ताय नमः । ॐ कपिलाय नमः । ॐ गजकर्णकाय नमः । ॐ लम्बोदराय नमः । ॐ विकटाय नमः ॥',
                    ta: 'ஓம் ஸுமுகாய நம: । ஓம் ஏகதந்தாய நம: । ஓம் கபிலாய நம: । ஓம் கஜகர்ணகாய நம: । ஓம் லம்போதராய நம: । ஓம் விகடாய நம: ॥',
                    en: 'Om Sumukhaya Namah · Om Ekadantaya Namah · Om Kapilaya Namah · Om Gajakarnakaya Namah · Om Lambodaraya Namah'
                },
                {
                    step: 'Step 4 · Modaka / Jaggery Naivedyam & Harathi',
                    action: 'Sprinkle water clockwise around jaggery/fruits, offer with Dhenu Mudra, and wave lit camphor in three circles.',
                    sa: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
                    ta: 'வக்ரதுண்ட மஹாகாய ஸூர்யகோடி ஸமப்ரப । நிர்விக்னம் குரு மே தேவ ஸர்வகார்யேஷு ஸர்வதா ॥',
                    en: 'Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada'
                }
            ]
        },
        'Sathyanarayana Swamy Pooja': {
            subtitle: 'Pournami / Ekadashi Vratham · Invocation of Sri Sathyanarayana with Sapad Prasad',
            steps: [
                {
                    step: 'Step 1 · Kalasha Pratishtha & Varuna Avahanam',
                    action: 'Place rice on a banana leaf, position the copper Kalasha with mango leaves and coconut, and invoke sacred rivers.',
                    sa: 'गङ्गे च यमुने चैव गोदावरि सरस्वति । नर्मदे सिन्धु कावेरि जलेऽस्मिन् सन्निधिं कुरु ॥',
                    ta: 'கங்கே ச யமுனே சைவ கோதாவரி ஸரஸ்வதி । நர்மதே ஸிந்து காவேரி ஜலேஸ்மின் ஸந்நிதிம் குரு ॥',
                    en: 'Gange Cha Yamune Chaiva Godavari Saraswati | Narmade Sindhu Kaveri Jalesmin Sannidhim Kuru'
                },
                {
                    step: 'Step 2 · Sri Sathyanarayana Dhyanam',
                    action: 'Offer fresh Tulasi leaves to the Kalasha / Shaligramam while meditating on the serene four-armed Lord.',
                    sa: 'ध्यायेत् सत्यं गुणातीतं गुणत्रय समन्वितम् । लोकनाथं त्रिलोकेशं कौस्तुभाभरणं हरिम् ॥',
                    ta: 'த்யாயேத் ஸத்யம் குணாதீதம் குணத்ரய ஸமன்விதம் । லோகநாதம் த்ரிலோகேஶம் கௌஸ்துபாபரணம் ஹரிம் ॥',
                    en: 'Dhyayet Satyam Gunatitam Gunatraya Samanvitam | Lokanatham Trilokesham Kaustubhabharanam Harim'
                },
                {
                    step: 'Step 3 · Panchamritam & Sapad Naivedyam',
                    action: 'Offer warm Sapad (rava kesari/halwa with banana and ghee) and Panchamritam with Tulasi leaves.',
                    sa: 'श्री सत्यनारायण स्वामिने नमः । सपाद भक्ष्यं पञ्चामृतं कदलीफलं च निवेदयामि ॥',
                    ta: 'ஸ்ரீ ஸத்யநாராயண ஸ்வாமினே நம: । ஸபாத பக்ஷ்யம் பஞ்சாம்ருதம் கதலீபலம் ச நிவேதயாமி ॥',
                    en: 'Sri Sathyanarayana Swamine Namah | Sapada Bhakshyam Panchamritam Kadaliphalam Cha Nivedayami'
                },
                {
                    step: 'Step 4 · Mangala Harathi & Kshama Prarthana',
                    action: 'Perform camphor harathi, ring the temple bell, and seek forgiveness for any unintentional omissions.',
                    sa: 'कायेन वाचा मनसेन्द्रियैर्वा बुद्ध्यात्मना वा प्रकृतेः स्वभावात् । करोमि यद्यत् सकलं परस्मै नारायणायेति समर्पयामि ॥',
                    ta: 'காயேன வாசா மனஸேந்த்ரியைர்வா புத்யாத்மனா வா ப்ரக்ருதே: ஸ்வபாவாத் । கரோமி யத்யத் ஸகலம் பரஸ்மை நாராயணாயேதி ஸமர்ப்பயாமி ॥',
                    en: 'Kayena Vacha Manasendriyairva Buddhyatmana Va Prakriteh Svabhavat | Karomi Yadyat Sakalam Parasmai Narayanayeti Samarpayami'
                }
            ]
        },
        'Rudrabhishekam': {
            subtitle: 'Krishna Yajur Veda · Sri Rudram (Namakam & Chamakam) · Bilva & Abhishekam',
            steps: [
                {
                    step: 'Step 1 · Sri Rudra Dhyanam',
                    action: 'Apply sacred Vibhuti (Bhasma), offer Bilva (Vilva) leaves, and contemplate Lord Shiva.',
                    sa: 'आपाताळनभःस्थलान्तभुवनब्रह्माण्डमाविस्फुरत् ज्योतिः स्फाटिकलिङ्गमौलिविलसत्पूर्णेन्दुवान्तामृतैः ॥',
                    ta: 'ஆபாதாள நபஸ்தலாந்த புவன ப்ரஹ்மாண்ட மாவிஸ்புரத் ஜ்யோதி: ஸ்பாடிகலிங்க மௌலி விலஸத் பூர்ணேந்து வாந்தாம்ருதை: ॥',
                    en: 'Apatala Nabhahsthalanta Bhuvana Brahmanda Mavisphurat | Jyotih Sphatika Linga Mauli Vilasat Purnendu Vantamritaih'
                },
                {
                    step: 'Step 2 · Namakam Opening (First Anuvaka)',
                    action: 'Pour steady stream of cow milk / pure water over the Shiva Lingam while chanting Sri Rudram.',
                    sa: 'ॐ नमो भगवते रुद्राय । नमस्ते रुद्र मन्यव उतोत इषवे नमः । नमस्ते अस्तु धन्वने बाहुभ्यामुत ते नमः ॥',
                    ta: 'ஓம் நமோ பகவதே ருத்ராய । நமஸ்தே ருத்ர மன்யவ உதோத இஷவே நம: । நமஸ்தே அஸ்து தன்வனே பாஹுப்யாமுத தே நம: ॥',
                    en: 'Om Namo Bhagavate Rudraya | Namaste Rudra Manyava Utota Ishave Namah | Namaste Astu Dhanvane Bahubhyamuta Te Namah'
                },
                {
                    step: 'Step 3 · Bilvashtakam & Bilva Archana',
                    action: 'Offer tri-foliate Bilva leaves with the smooth side touching the Lingam.',
                    sa: 'त्रिदळं त्रिगुणाकारं त्रिनेत्रं च त्रियायुधम् । त्रिजन्मपापसंहारं एकबिल्वं शिवार्पणम् ॥',
                    ta: 'த்ரிதளம் த்ரிகுணாகாரம் த்ரிநேத்ரம் ச த்ரியாயுதம் । த்ரிஜன்ம பாப ஸம்ஹாரம் ஏகபில்வம் சிவார்ப்பணம் ॥',
                    en: 'Tridalam Trigunakaram Trinetram Cha Triyayudham | Trijanma Papasamharam Ekabilvam Shivarpanam'
                }
            ]
        }
    };

    // Interactive Video Tutorial Lessons (Kalasha Setup & Vedic Mudras)
    const TUTORIAL_LESSONS = {
        kalasha: {
            title: 'Sacred Kalasha Setup (Kalasha Sthapana)',
            badge: 'Step-by-Step Visual Tutorial · 5 Stages',
            stages: [
                {
                    label: '1. Rice Peetam & Base',
                    desc: 'Spread a clean banana leaf or brass tray with raw rice (Pacharisi) and draw an auspicious Ashtadala (8-petal lotus) with turmeric.',
                    tip: 'Place the base facing East or North on a wooden palagai (peetam).'
                },
                {
                    label: '2. Copper/Brass Kalasha + Thread',
                    desc: 'Wrap raw cotton thread (Nool) criss-cross around the clean copper vessel, apply sandalwood paste & kumkum dots in four directions.',
                    tip: 'Fill 3/4th with pure water, a pinch of turmeric, cardamom, and pachai karpooram.'
                },
                {
                    label: '3. Five Fresh Mango Leaves (Maavilai)',
                    desc: 'Arrange 5 or 7 fresh green mango leaves evenly around the neck of the Kalasha with tips pointing outward and stems dipped in water.',
                    tip: 'Mango leaves symbolize vitality, abundance, and divine welcome.'
                },
                {
                    label: '4. Turmeric Coconut & Kudumi',
                    desc: 'Anoint a husked coconut with turmeric paste and a kumkum tilakam. Place it atop the mango leaves with the tuft (Kudumi) pointing upward.',
                    tip: 'Add a folded yellow/white Kalasha Vastram and fresh jasmine/marigold garland.'
                },
                {
                    label: '5. Sapta Nadi & Deity Avahanam',
                    desc: 'Touch the Kalasha gently with flowers using Avahani Mudra while chanting "Gange Cha Yamune Chaiva" to invoke the sacred rivers and Deity.',
                    tip: 'Once invoked, treat the Kalasha with the same reverence as a temple sanctum murti.'
                }
            ]
        },
        mudras: {
            title: 'Essential Vedic Pooja Mudras',
            badge: 'Hand Gesture Visual Guide · 5 Mudras',
            stages: [
                {
                    label: 'Avahani Mudra (Invocation)',
                    desc: 'Cup both palms together facing upward, thumbs folded gently over the ring fingers — welcoming the Divine Presence with open heart.',
                    tip: 'Used during Kalasha & Deity Avahanam.'
                },
                {
                    label: 'Sthapani Mudra (Establishing)',
                    desc: 'Turn the cupped Avahani palms gently downward toward the sanctum/Kalasha, steadying and anchoring the invoked presence.',
                    tip: 'Chant "Sthapayami" calmly while holding for 3 seconds.'
                },
                {
                    label: 'Sannidhapini Mudra (Drawing Near)',
                    desc: 'Bring both soft fists together side-by-side with thumbs raised upright, praying for the Deity to remain graciously close.',
                    tip: 'Accompanies "Sannidhim Kuru" and "Sanniruddho Bhava".'
                },
                {
                    label: 'Dhenu Mudra (Nectar Sanctification)',
                    desc: 'Interlace fingers with right index touching left middle, left index touching right middle, and ring/little fingers paired to form the sacred Kamadhenu seal.',
                    tip: 'Shown over Naivedyam and Panchamritam to sanctify offerings into Amritam.'
                },
                {
                    label: 'Namaskara / Anjali Mudra',
                    desc: 'Join both palms softly at the heart center (Anahata) with fingertips aligned upward in gratitude, humility, and surrender.',
                    tip: 'Held during Dhyanam, Harathi Darshanam, and final Prarthana.'
                }
            ]
        }
    };

    let currentPoojaKey = 'Yajur Veda Yajnopaveetha Dharanam';
    let currentStepIdx = 0;
    let isPlaying = false;
    let paceSeconds = 7;
    let stepTimer = null;
    let waveAnimId = null;
    let wavePhase = 0;
    let droneNodes = null;
    let studioAudioCtx = null;
    let activeTutorialTopic = 'kalasha';
    let activeTutorialStage = 0;

    function startShrutiDrone() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!studioAudioCtx) studioAudioCtx = new AudioCtx();
            if (studioAudioCtx.state === 'suspended') studioAudioCtx.resume();
            if (droneNodes) return;

            const masterGain = studioAudioCtx.createGain();
            masterGain.gain.setValueAtTime(0.001, studioAudioCtx.currentTime);
            masterGain.gain.linearRampToValueAtTime(0.055, studioAudioCtx.currentTime + 0.8);
            masterGain.connect(studioAudioCtx.destination);

            // Warm C# / D Tanpura Sa-Pa-Sa drone
            const freqs = [146.83, 220.0, 293.66];
            const oscs = freqs.map((f, idx) => {
                const osc = studioAudioCtx.createOscillator();
                const filter = studioAudioCtx.createBiquadFilter();
                osc.type = idx === 1 ? 'triangle' : 'sine';
                osc.frequency.value = f;
                filter.type = 'lowpass';
                filter.frequency.value = 650;
                osc.connect(filter);
                filter.connect(masterGain);
                osc.start();
                return osc;
            });

            droneNodes = { oscs, masterGain };
        } catch (_) {}
    }

    function stopShrutiDrone() {
        if (!droneNodes || !studioAudioCtx) return;
        try {
            const now = studioAudioCtx.currentTime;
            droneNodes.masterGain.gain.cancelScheduledValues(now);
            droneNodes.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
            const old = droneNodes;
            droneNodes = null;
            setTimeout(() => {
                old.oscs.forEach(o => { try { o.stop(); } catch (_) {} });
            }, 400);
        } catch (_) {
            droneNodes = null;
        }
    }

    function playStepChime() {
        try {
            if (!studioAudioCtx) return;
            const now = studioAudioCtx.currentTime;
            const osc = studioAudioCtx.createOscillator();
            const gain = studioAudioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);
            osc.connect(gain);
            gain.connect(studioAudioCtx.destination);
            osc.start(now);
            osc.stop(now + 1.15);
        } catch (_) {}
    }

    function drawWaveform() {
        const canvas = document.getElementById('studio-waveform');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width = canvas.clientWidth || 600;
        const h = canvas.height = 92;

        ctx.clearRect(0, 0, w, h);

        const barCount = 48;
        const gap = w / barCount;
        const midY = h / 2;

        for (let i = 0; i < barCount; i++) {
            const norm = i / barCount;
            const envelope = Math.sin(norm * Math.PI);
            const dynamicAmp = isPlaying
                ? (0.35 + 0.65 * Math.abs(Math.sin(wavePhase + i * 0.34) * Math.cos(wavePhase * 0.55 - i * 0.19)))
                : (0.14 + 0.08 * Math.sin(wavePhase * 0.4 + i * 0.4));
            const barH = Math.max(6, dynamicAmp * envelope * (h - 18));

            const grad = ctx.createLinearGradient(0, midY - barH / 2, 0, midY + barH / 2);
            grad.addColorStop(0, '#FFF2B2');
            grad.addColorStop(0.5, isPlaying ? '#F4C430' : '#D4AF37');
            grad.addColorStop(1, '#FF6B00');

            ctx.fillStyle = grad;
            const x = i * gap + gap * 0.22;
            const bw = Math.max(3, gap * 0.52);
            ctx.beginPath();
            ctx.roundRect(x, midY - barH / 2, bw, barH, 4);
            ctx.fill();
        }

        wavePhase += isPlaying ? 0.095 : 0.025;
        waveAnimId = requestAnimationFrame(drawWaveform);
    }

    function renderMantraSteps() {
        const studio = POOJA_STUDIOS[currentPoojaKey] || POOJA_STUDIOS['Yajur Veda Yajnopaveetha Dharanam'];
        const subtitleEl = document.getElementById('studio-pooja-subtitle');
        const listEl = document.getElementById('studio-mantra-lines');
        const nowPlayingEl = document.getElementById('studio-now-playing');
        if (!listEl) return;

        if (subtitleEl) subtitleEl.textContent = studio.subtitle;
        if (nowPlayingEl) {
            const active = studio.steps[currentStepIdx];
            nowPlayingEl.textContent = active ? `${active.step} (${currentStepIdx + 1}/${studio.steps.length})` : '';
        }

        listEl.innerHTML = studio.steps.map((s, idx) => `
            <div class="mantra-line-card ${idx === currentStepIdx ? 'active' : ''}" onclick="jumpToStudioStep(${idx})">
                <div class="mantra-step-badge">${s.step}</div>
                <div class="script-devanagari" style="font-size: 1.06rem; font-weight: 600; color: #2A0505; margin-bottom: 0.35rem;">${s.sa}</div>
                <div class="script-tamil" style="font-size: 0.96rem; color: #4A0E0E; margin-bottom: 0.35rem;">${s.ta}</div>
                <div style="font-size: 0.88rem; color: #6E4B42; font-style: italic; margin-bottom: 0.45rem;">${s.en}</div>
                <div style="font-size: 0.82rem; color: #1B7A43; font-weight: 600;">🪔 Vidhi: ${s.action}</div>
            </div>
        `).join('');

        // Keep samagri checklist synced if present on the page
        const samagriSel = document.getElementById('samagri-pooja-select');
        if (samagriSel && samagriSel.querySelector(`option[value="${currentPoojaKey}"]`)) {
            samagriSel.value = currentPoojaKey;
            if (window.renderSamagriChecklist) window.renderSamagriChecklist(currentPoojaKey);
        }
    }

    function scheduleNextStep() {
        clearTimeout(stepTimer);
        if (!isPlaying) return;
        const studio = POOJA_STUDIOS[currentPoojaKey];
        stepTimer = setTimeout(() => {
            if (!isPlaying) return;
            currentStepIdx = (currentStepIdx + 1) % studio.steps.length;
            playStepChime();
            renderMantraSteps();
            scheduleNextStep();
        }, paceSeconds * 1000);
    }

    window.toggleStudioPlayback = function () {
        const btn = document.getElementById('studio-play-btn');
        isPlaying = !isPlaying;
        if (isPlaying) {
            startShrutiDrone();
            playStepChime();
            scheduleNextStep();
            if (btn) btn.textContent = '⏸ Pause Chant';
        } else {
            clearTimeout(stepTimer);
            stopShrutiDrone();
            if (btn) btn.textContent = '▶ Play Audio Chant';
        }
    };

    window.jumpToStudioStep = function (idx) {
        const studio = POOJA_STUDIOS[currentPoojaKey];
        currentStepIdx = ((idx % studio.steps.length) + studio.steps.length) % studio.steps.length;
        if (isPlaying) {
            playStepChime();
            scheduleNextStep();
        }
        renderMantraSteps();
    };

    window.selectStudioPooja = function (key) {
        if (!POOJA_STUDIOS[key]) return;
        currentPoojaKey = key;
        currentStepIdx = 0;
        renderMantraSteps();
        if (isPlaying) scheduleNextStep();
    };

    window.setStudioPace = function (seconds) {
        paceSeconds = Number(seconds) || 7;
        if (isPlaying) scheduleNextStep();
    };

    window.switchStudioMode = function (mode) {
        const audioPanel = document.getElementById('studio-audio-panel');
        const videoPanel = document.getElementById('studio-video-panel');
        const audioBtn = document.getElementById('mode-audio-btn');
        const videoBtn = document.getElementById('mode-video-btn');

        const isAudio = mode === 'audio';
        if (audioPanel) audioPanel.style.display = isAudio ? 'block' : 'none';
        if (videoPanel) videoPanel.style.display = isAudio ? 'none' : 'block';
        if (audioBtn) audioBtn.classList.toggle('active', isAudio);
        if (videoBtn) videoBtn.classList.toggle('active', !isAudio);

        if (!isAudio && isPlaying) {
            window.toggleStudioPlayback();
        }
        if (!isAudio) {
            renderTutorialVisual();
        }
    };

    // --- Interactive Video Tutorial Visuals (Kalasha & Mudras) ---
    function getKalashaSvg(stageIdx) {
        const showWater = stageIdx >= 1;
        const showLeaves = stageIdx >= 2;
        const showCoconut = stageIdx >= 3;
        const showAura = stageIdx >= 4;

        return `
        <svg viewBox="0 0 320 220" width="100%" style="max-width:340px;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kalasha Setup Step Illustration">
            ${showAura ? `<circle cx="160" cy="108" r="88" fill="rgba(244,196,48,0.16)" stroke="#F4C430" stroke-width="1.2" stroke-dasharray="5 5"/>` : ''}
            <!-- Rice Peetam & Banana Leaf Base -->
            <ellipse cx="160" cy="192" rx="95" ry="18" fill="#2E7D32" stroke="#66BB6A" stroke-width="1.5"/>
            <ellipse cx="160" cy="188" rx="68" ry="11" fill="#FFFDF7" opacity="0.92"/>
            ${showLeaves ? `
                <!-- Five Sacred Mango Leaves -->
                <path d="M132 104 C104 82, 92 78, 84 92 C98 106, 118 112, 134 112 Z" fill="#388E3C" stroke="#A5D6A7"/>
                <path d="M188 104 C216 82, 228 78, 236 92 C222 106, 202 112, 186 112 Z" fill="#388E3C" stroke="#A5D6A7"/>
                <path d="M140 96 C122 66, 120 52, 134 50 C146 66, 150 84, 150 98 Z" fill="#43A047" stroke="#A5D6A7"/>
                <path d="M180 96 C198 66, 200 52, 186 50 C174 66, 170 84, 170 98 Z" fill="#43A047" stroke="#A5D6A7"/>
                <path d="M160 92 C152 60, 156 44, 160 40 C164 44, 168 60, 160 92 Z" fill="#4CAF50" stroke="#A5D6A7"/>
            ` : ''}
            ${showCoconut ? `
                <!-- Turmeric Anointed Coconut with Kudumi -->
                <ellipse cx="160" cy="84" rx="26" ry="22" fill="#8D5524" stroke="#F4C430" stroke-width="1.8"/>
                <path d="M153 62 L160 46 L167 62 Z" fill="#6D4C41"/>
                <path d="M146 80 Q160 88 174 80" stroke="#F4C430" stroke-width="2.5" fill="none"/>
                <circle cx="160" cy="83" r="4" fill="#D32F2F"/>
            ` : ''}
            <!-- Copper Kalasha Vessel -->
            <path d="M132 102 C122 114, 112 132, 116 156 C120 176, 138 186, 160 186 C182 186, 200 176, 204 156 C208 132, 198 114, 188 102 Z" fill="#C86D3B" stroke="#F4C430" stroke-width="2"/>
            <ellipse cx="160" cy="102" rx="30" ry="7" fill="${showWater ? '#4FC3F7' : '#8C3B1A'}" stroke="#F4C430" stroke-width="1.6"/>
            <!-- Sacred Criss-Cross Thread & Kumkum Tilak -->
            ${showWater ? `
                <path d="M122 126 L198 164 M198 126 L122 164 M118 145 L202 145" stroke="#FFF8DC" stroke-width="1.4" opacity="0.85"/>
                <circle cx="160" cy="145" r="5" fill="#F4C430"/>
                <circle cx="160" cy="145" r="2.6" fill="#C62828"/>
            ` : ''}
        </svg>`;
    }

    function getMudraSvg(stageIdx) {
        const glyphs = ['🤲', '🙌', '🙏', '🪷', '🙏'];
        const titles = ['Avahani', 'Sthapani', 'Sannidhapini', 'Dhenu', 'Namaskara'];
        return `
        <svg viewBox="0 0 320 200" width="100%" style="max-width:320px;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vedic Mudra Illustration">
            <circle cx="160" cy="100" r="76" fill="rgba(244,196,48,0.12)" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="4 4"/>
            <circle cx="160" cy="100" r="54" fill="rgba(255,107,0,0.18)" stroke="#F4C430" stroke-width="1.5"/>
            <text x="160" y="108" text-anchor="middle" font-size="44">${glyphs[stageIdx] || '🙏'}</text>
            <text x="160" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#F4C430" font-family="Cinzel, serif">${titles[stageIdx] || 'Mudra'} Mudra</text>
        </svg>`;
    }

    function renderTutorialVisual() {
        const lesson = TUTORIAL_LESSONS[activeTutorialTopic];
        const stage = lesson.stages[activeTutorialStage] || lesson.stages[0];

        const titleEl = document.getElementById('tutorial-lesson-title');
        const badgeEl = document.getElementById('tutorial-lesson-badge');
        const svgEl = document.getElementById('tutorial-visual-stage');
        const stageLblEl = document.getElementById('tutorial-stage-label');
        const descEl = document.getElementById('tutorial-stage-desc');
        const tipEl = document.getElementById('tutorial-stage-tip');
        const pillsEl = document.getElementById('tutorial-stage-pills');

        if (titleEl) titleEl.textContent = lesson.title;
        if (badgeEl) badgeEl.textContent = lesson.badge;
        if (svgEl) {
            svgEl.innerHTML = activeTutorialTopic === 'kalasha'
                ? getKalashaSvg(activeTutorialStage)
                : getMudraSvg(activeTutorialStage);
        }
        if (stageLblEl) stageLblEl.textContent = stage.label;
        if (descEl) descEl.textContent = stage.desc;
        if (tipEl) tipEl.textContent = '✨ Acharya Tip: ' + stage.tip;

        if (pillsEl) {
            pillsEl.innerHTML = lesson.stages.map((st, idx) => `
                <button type="button" class="mudra-chip ${idx === activeTutorialStage ? 'active' : ''}" onclick="setTutorialStage(${idx})">
                    ${st.label}
                </button>
            `).join('');
        }
    }

    window.selectTutorialTopic = function (topic, btn) {
        if (!TUTORIAL_LESSONS[topic]) return;
        activeTutorialTopic = topic;
        activeTutorialStage = 0;
        document.querySelectorAll('.tutorial-topic-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderTutorialVisual();
    };

    window.setTutorialStage = function (idx) {
        const stages = TUTORIAL_LESSONS[activeTutorialTopic].stages;
        activeTutorialStage = ((idx % stages.length) + stages.length) % stages.length;
        renderTutorialVisual();
    };

    document.addEventListener('DOMContentLoaded', function () {
        if (document.getElementById('studio-mantra-lines')) {
            renderMantraSteps();
            drawWaveform();
            renderTutorialVisual();
        }
    });

    window.addEventListener('beforeunload', function () {
        stopShrutiDrone();
        if (waveAnimId) cancelAnimationFrame(waveAnimId);
    });
})();

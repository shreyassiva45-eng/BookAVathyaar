/* ==========================================================================
   BookAVathyaar — Modular Ritual Tools Engine
   1. Auto-Sankalpam Generator (Sanskrit / Tamil / English)
   2. Dynamic Samagri Checklist + Quick-Commerce Cart Preview
   3. Guest Live Ritual Explainer (QR + 2-line stage explainer)
   4. Digital Thambulam & Dakshina (Banana/Betel Plate + UPI Split)
   ========================================================================== */

(function () {
    // 27 Vedic Nakshatras
    const NAKSHATRAS = [
        { en: 'Ashwini', sa: 'अश्विनी', ta: 'அஸ்வினி' },
        { en: 'Bharani', sa: 'भरणी', ta: 'பரணி' },
        { en: 'Krittika', sa: 'कृत्तिका', ta: 'கார்த்திகை' },
        { en: 'Rohini', sa: 'रोहिणी', ta: 'ரோகிணி' },
        { en: 'Mrigashirsha', sa: 'मृगशीर्षा', ta: 'மிருகசீரிஷம்' },
        { en: 'Ardra', sa: 'आर्द्रा', ta: 'திருவாதிரை' },
        { en: 'Punarvasu', sa: 'पुनर्वसु', ta: 'புனர்பூசம்' },
        { en: 'Pushya', sa: 'पुष्य', ta: 'பூசம்' },
        { en: 'Ashlesha', sa: 'आश्लेषा', ta: 'ஆயில்யம்' },
        { en: 'Magha', sa: 'मघा', ta: 'மகம்' },
        { en: 'Purva Phalguni', sa: 'पूर्वफल्गुनी', ta: 'பூரம்' },
        { en: 'Uttara Phalguni', sa: 'उत्तरफल्गुनी', ta: 'உத்திரம்' },
        { en: 'Hasta', sa: 'हस्त', ta: 'ஹஸ்தம்' },
        { en: 'Chitra', sa: 'चित्रा', ta: 'சித்திரை' },
        { en: 'Swati', sa: 'स्वाती', ta: 'சுவாதி' },
        { en: 'Vishakha', sa: 'विशाखा', ta: 'விசாகம்' },
        { en: 'Anuradha', sa: 'अनुराधा', ta: 'அனுஷம்' },
        { en: 'Jyeshtha', sa: 'ज्येष्ठा', ta: 'கேட்டை' },
        { en: 'Mula', sa: 'मूल', ta: 'மூலம்' },
        { en: 'Purva Ashadha', sa: 'पूर्वाषाढा', ta: 'பூராடம்' },
        { en: 'Uttara Ashadha', sa: 'उत्तराषाढा', ta: 'உத்திராடம்' },
        { en: 'Shravana', sa: 'श्रवण', ta: 'திருவோணம்' },
        { en: 'Dhanishta', sa: 'धनिष्ठा', ta: 'அவிட்டம்' },
        { en: 'Shatabhisha', sa: 'शतभिषा', ta: 'சதயம்' },
        { en: 'Purva Bhadrapada', sa: 'पूर्वभाद्रपदा', ta: 'பூரட்டாதி' },
        { en: 'Uttara Bhadrapada', sa: 'उत्तरभाद्रपदा', ta: 'உத்திரட்டாதி' },
        { en: 'Revati', sa: 'रेवती', ta: 'ரேவதி' }
    ];

    const SAMVATSARAS_60 = [
        { en: 'Prabhava', sa: 'प्रभव', ta: 'பிரபவ' }, { en: 'Vibhava', sa: 'विभव', ta: 'விபவ' },
        { en: 'Shukla', sa: 'शुक्ल', ta: 'சுக்ல' }, { en: 'Pramoduta', sa: 'प्रमोदूत', ta: 'பிரமோதூத' },
        { en: 'Prajothpatti', sa: 'प्रजोत्पत्ति', ta: 'பிரஜோற்பத்தி' }, { en: 'Angirasa', sa: 'अङ्गिरस', ta: 'ஆங்கிரச' },
        { en: 'Shrimukha', sa: 'श्रीमुख', ta: 'ஸ்ரீமுக' }, { en: 'Bhava', sa: 'भव', ta: 'பவ' },
        { en: 'Yuva', sa: 'युव', ta: 'யுவ' }, { en: 'Dhatu', sa: 'धातु', ta: 'தாது' },
        { en: 'Ishvara', sa: 'ईश्वर', ta: 'ஈஸ்வர' }, { en: 'Bahudhanya', sa: 'बहुधान्य', ta: 'வெகுதான்ய' },
        { en: 'Pramathi', sa: 'प्रमाथि', ta: 'பிரமாதி' }, { en: 'Vikrama', sa: 'विक्रम', ta: 'விக்ரம' },
        { en: 'Vrisha', sa: 'वृष', ta: 'விஷு' }, { en: 'Chitrabhanu', sa: 'चित्रभानु', ta: 'சித்திரபானு' },
        { en: 'Svabhanu', sa: 'स्वभानु', ta: 'சுபானு' }, { en: 'Tarana', sa: 'तारण', ta: 'தாரண' },
        { en: 'Parthiva', sa: 'पार्थिव', ta: 'பார்த்திப' }, { en: 'Vyaya', sa: 'व्यय', ta: 'விய' },
        { en: 'Sarvajit', sa: 'सर्वजित्', ta: 'சர்வஜித்' }, { en: 'Sarvadhari', sa: 'सर्वधारी', ta: 'சர்வதாரி' },
        { en: 'Virodhi', sa: 'विरोधी', ta: 'விரோதி' }, { en: 'Vikriti', sa: 'विकृति', ta: 'விக்ருதி' },
        { en: 'Khara', sa: 'खर', ta: 'கர' }, { en: 'Nandana', sa: 'नन्दन', ta: 'நந்தன' },
        { en: 'Vijaya', sa: 'विजय', ta: 'விஜய' }, { en: 'Jaya', sa: 'जय', ta: 'ஜய' },
        { en: 'Manmatha', sa: 'मन्मथ', ta: 'மன்மத' }, { en: 'Durmukhi', sa: 'दुर्मुखि', ta: 'துர்முகி' },
        { en: 'Hevilambi', sa: 'हेविलम्बि', ta: 'ஹேவிளம்பி' }, { en: 'Vilambi', sa: 'विलम्बि', ta: 'விளம்பி' },
        { en: 'Vikari', sa: 'विकारि', ta: 'விகாரி' }, { en: 'Sharvari', sa: 'शार्वरि', ta: 'சார்வரி' },
        { en: 'Plava', sa: 'प्लव', ta: 'பிலவ' }, { en: 'Shubhakrit', sa: 'शुभकृत्', ta: 'சுபகிருது' },
        { en: 'Shobhakrit', sa: 'शोभकृत्', ta: 'சோபகிருது' }, { en: 'Krodhi', sa: 'क्रोधि', ta: 'குரோதி' },
        { en: 'Vishvavasu', sa: 'विश्वावसु', ta: 'விசுவாவசு' }, { en: 'Parabhava', sa: 'पराभव', ta: 'பராபவ' },
        { en: 'Plavanga', sa: 'प्लवङ्ग', ta: 'பிலவங்க' }, { en: 'Kilaka', sa: 'कीलक', ta: 'கீலக' },
        { en: 'Saumya', sa: 'सौम्य', ta: 'சௌமிய' }, { en: 'Sadharana', sa: 'साधारण', ta: 'சாதாரண' },
        { en: 'Virodhikrit', sa: 'विरोधिकृत्', ta: 'விரோதிகிருது' }, { en: 'Paridhabi', sa: 'परिधाबि', ta: 'பரிதாபி' },
        { en: 'Pramadicha', sa: 'प्रमादीच', ta: 'பிரமாதீச' }, { en: 'Ananda', sa: 'आनन्द', ta: 'ஆனந்த' },
        { en: 'Rakshasa', sa: 'राक्षस', ta: 'ராட்சச' }, { en: 'Nala', sa: 'नल', ta: 'நள' },
        { en: 'Pingala', sa: 'पिङ्गल', ta: 'பிங்கள' }, { en: 'Kalayukti', sa: 'कालयुक्ति', ta: 'காளயுக்தி' },
        { en: 'Siddharthi', sa: 'सिद्धार्थि', ta: 'சித்தார்த்தி' }, { en: 'Raudri', sa: 'रौद्रि', ta: 'ரௌத்ரி' },
        { en: 'Durmati', sa: 'दुर्मति', ta: 'துர்மதி' }, { en: 'Dundubhi', sa: 'दुन्दुभि', ta: 'துந்துபி' },
        { en: 'Rudhirodgari', sa: 'रुधिरोद्गारि', ta: 'ருத்ரோத்காரி' }, { en: 'Raktakshi', sa: 'रक्ताक्षि', ta: 'ரக்தாட்சி' },
        { en: 'Krodhana', sa: 'क्रोधन', ta: 'குரோதன' }, { en: 'Akshaya', sa: 'अक्षय', ta: 'அட்சய' }
    ];

    const MASAS = [
        { en: 'Chaitra (Chithirai)', sa: 'चैत्र', ta: 'சித்திரை' },
        { en: 'Vaishakha (Vaikasi)', sa: 'वैशाख', ta: 'வைகாசி' },
        { en: 'Jyeshtha (Aani)', sa: 'ज्येष्ठ', ta: 'ஆனி' },
        { en: 'Ashadha (Aadi)', sa: 'आषाढ', ta: 'ஆடி' },
        { en: 'Shravana (Aavani)', sa: 'श्रावण', ta: 'ஆவணி' },
        { en: 'Bhadrapada (Purattasi)', sa: 'भाद्रपद', ta: 'புரட்டாசி' },
        { en: 'Ashvina (Aippasi)', sa: 'आश्विन', ta: 'ஐப்பசி' },
        { en: 'Kartika (Karthigai)', sa: 'कार्तिक', ta: 'கார்த்திகை' },
        { en: 'Margashirsha (Margazhi)', sa: 'मार्गशीर्ष', ta: 'மார்கழி' },
        { en: 'Pausha (Thai)', sa: 'पौष', ta: 'தை' },
        { en: 'Magha (Maasi)', sa: 'माघ', ta: 'மாசி' },
        { en: 'Phalguna (Panguni)', sa: 'फाल्गुन', ta: 'பங்குனி' }
    ];

    const RITUS = [
        { en: 'Vasanta Ritu (Spring)', sa: 'वसन्त ऋतौ', ta: 'வசந்த ருது' },
        { en: 'Grishma Ritu (Summer)', sa: 'ग्रीष्म ऋतौ', ta: 'கிரீஷ்ம ருது' },
        { en: 'Varsha Ritu (Monsoon)', sa: 'वर्षा ऋतौ', ta: 'வர்ஷ ருது' },
        { en: 'Sharad Ritu (Autumn)', sa: 'शरद् ऋतौ', ta: 'சரத் ருது' },
        { en: 'Hemanta Ritu (Pre-Winter)', sa: 'हेमन्त ऋतौ', ta: 'ஹேமந்த ருது' },
        { en: 'Shishira Ritu (Winter)', sa: 'शिशिर ऋतौ', ta: 'சிசிர ருது' }
    ];

    const TITHIS = [
        { en: 'Prathama', sa: 'प्रथमायाम्', ta: 'பிரதமை' },
        { en: 'Dwitiya', sa: 'द्वितीयायाम्', ta: 'துவிதியை' },
        { en: 'Tritiya', sa: 'तृतीयायाम्', ta: 'திருதியை' },
        { en: 'Chaturthi', sa: 'चतुर्थ्याम्', ta: 'சதுர்த்தி' },
        { en: 'Panchami', sa: 'पञ्चम्याम्', ta: 'பஞ்சமி' },
        { en: 'Shashthi', sa: 'षष्ठ्याम्', ta: 'சஷ்டி' },
        { en: 'Saptami', sa: 'सप्तम्याम्', ta: 'சப்தமி' },
        { en: 'Ashtami', sa: 'अष्टम्याम्', ta: 'அஷ்டமி' },
        { en: 'Navami', sa: 'नवम्याम्', ta: 'நவமி' },
        { en: 'Dashami', sa: 'दशम्याम्', ta: 'தசமி' },
        { en: 'Ekadashi', sa: 'एकादश्याम्', ta: 'ஏகாதசி' },
        { en: 'Dwadashi', sa: 'द्वादश्याम्', ta: 'துவாதசி' },
        { en: 'Trayodashi', sa: 'त्रयोदश्याम्', ta: 'திரயோதசி' },
        { en: 'Chaturdashi', sa: 'चतुर्दश्याम्', ta: 'சதுர்தசி' },
        { en: 'Pournami', sa: 'पौर्णमास्याम्', ta: 'பௌர்ணமி' }
    ];

    const VASARAS = [
        { en: 'Bhanu Vasara (Sunday)', sa: 'भानुवासर', ta: 'ஞாயிற்றுக்கிழமை (பானு வாஸர)' },
        { en: 'Indu Vasara (Monday)', sa: 'इन्दुवासर', ta: 'திங்கட்கிழமை (இந்து வாஸர)' },
        { en: 'Bhauma Vasara (Tuesday)', sa: 'भौमवासर', ta: 'செவ்வாய்க்கிழமை (பௌம வாஸர)' },
        { en: 'Saumya Vasara (Wednesday)', sa: 'सौम्यवासर', ta: 'புதன்கிழமை (சௌமிய வாஸர)' },
        { en: 'Guru Vasara (Thursday)', sa: 'गुरुवासर', ta: 'வியாழக்கிழமை (குரு வாஸர)' },
        { en: 'Bhrigu Vasara (Friday)', sa: 'भृगुवासर', ta: 'வெள்ளிக்கிழமை (பிருகு வாஸர)' },
        { en: 'Sthira Vasara (Saturday)', sa: 'स्थिरवासर', ta: 'சனிக்கிழமை (ஸ்திர வாஸர)' }
    ];

    function computePanchangam(dateObj) {
        const d = dateObj || new Date();
        const year = d.getFullYear();
        const month = d.getMonth(); // 0..11
        const day = d.getDate();

        // Samvatsara (1987 = Prabhava index 0; transitions mid-April)
        const hinduYear = (month < 3 || (month === 3 && day < 14)) ? year - 1 : year;
        const samvIdx = ((hinduYear - 1987) % 60 + 60) % 60;
        const samvatsara = SAMVATSARAS_60[samvIdx];

        // Ayana (Makara Sankranti ~Jan 14 to Dakshinayana ~Jul 16)
        const isUttarayan = (month > 0 && month < 6) || (month === 0 && day >= 14) || (month === 6 && day < 16);
        const ayana = isUttarayan
            ? { en: 'Uttarayana', sa: 'उत्तरायणे', ta: 'உத்தராயணே' }
            : { en: 'Dakshinayana', sa: 'दक्षिणायने', ta: 'தக்ஷிணாயணே' };

        // Solar Tamil Masa approximation (shifts around 14th of each Gregorian month; Apr 14 = Chithirai index 0)
        const rawMonthShift = day >= 14 ? month : (month + 11) % 12;
        const masaIdx = (rawMonthShift - 3 + 12) % 12;
        const masa = MASAS[masaIdx];

        // Ritu (2 masas per ritu)
        const ritu = RITUS[Math.floor(masaIdx / 2) % 6];

        // Synodic lunar phase for Paksha & Tithi (Epoch: New Moon 2024-01-11 11:57 UTC)
        const synodicMonth = 29.53058867;
        const epochMs = Date.UTC(2024, 0, 11, 11, 57, 0);
        const daysSince = (d.getTime() - epochMs) / 86400000;
        const lunarAge = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
        const tithiNum = Math.floor((lunarAge / synodicMonth) * 30); // 0..29
        const isShukla = tithiNum < 15;
        const paksha = isShukla
            ? { en: 'Shukla Paksha', sa: 'शुक्लपक्षे', ta: 'சுக்ல பக்ஷே' }
            : { en: 'Krishna Paksha', sa: 'कृष्णपक्षे', ta: 'கிருஷ்ண பக்ஷே' };

        let tithi;
        if (!isShukla && tithiNum === 29) {
            tithi = { en: 'Amavasya', sa: 'अमावास्यायाम्', ta: 'அமாவாசை' };
        } else {
            tithi = TITHIS[tithiNum % 15];
        }

        // Daily Nakshatra approximation (sidereal month 27.321661 days)
        const siderealMonth = 27.321661;
        const nakIdx = Math.floor(((((daysSince % siderealMonth) + siderealMonth) % siderealMonth) / siderealMonth) * 27) % 27;
        const dailyNakshatra = NAKSHATRAS[nakIdx];
        const vasara = VASARAS[d.getDay()];

        return { samvatsara, ayana, ritu, masa, paksha, tithi, vasara, dailyNakshatra };
    }

    // Authentic South Indian Samagri Checklists
    const SAMAGRI_DATA = {
        'Ganapathi Pooja': [
            { id: 'gp-turmeric', name: 'Manjal Podi (Sacred Turmeric)', qty: '100 g', price: 45 },
            { id: 'gp-kumkum', name: 'Pure Temple Kumkum', qty: '50 g', price: 40 },
            { id: 'gp-arugampul', name: 'Arugampul (Durva Grass Garland)', qty: '1 bunch', price: 50 },
            { id: 'gp-betel', name: 'Betel Leaves (Vethalai) & Paaku', qty: '12 leaves + nuts', price: 60 },
            { id: 'gp-coconut', name: 'Fresh Coconuts (with Kudumi)', qty: '2 pcs', price: 90 },
            { id: 'gp-banana', name: 'Poovan Bananas', qty: '1 dozen', price: 80 },
            { id: 'gp-jaggery', name: 'Vellam (Pure Jaggery for Modakam)', qty: '250 g', price: 65 },
            { id: 'gp-camphor', name: 'Pachai Karpooram (Edible Camphor)', qty: '25 g', price: 110 },
            { id: 'gp-ghee', name: 'A2 Cow Ghee (Deepam)', qty: '200 ml', price: 240 },
            { id: 'gp-flowers', name: 'Fresh Garland & Loose Pooja Flowers', qty: '1 set', price: 160 }
        ],
        'Yajur Veda Yajnopaveetha Dharanam': [
            { id: 'yv-poonal', name: 'Yajnopaveetham (9-Strand Sacred Thread)', qty: '2 sets', price: 90 },
            { id: 'yv-darbha', name: 'Darbha Grass & Pavithram Ring', qty: '1 bundle', price: 55 },
            { id: 'yv-panchapatram', name: 'Panchapatram & Udharini (Copper)', qty: '1 set', price: 280 },
            { id: 'yv-vibhuti', name: 'Sacred Vibhuti / Thiruman & Sandal Paste', qty: '1 pack', price: 75 },
            { id: 'yv-turmeric', name: 'Manjal Podi (To anoint the thread)', qty: '50 g', price: 35 },
            { id: 'yv-akshata', name: 'Raw Rice (Pacharisi for Akshata)', qty: '250 g', price: 40 },
            { id: 'yv-betel', name: 'Vethalai, Paaku & Fruit Offering', qty: '1 set', price: 70 },
            { id: 'yv-lamp', name: 'Sesame Oil & Cotton Wicks (Deepam)', qty: '1 set', price: 120 }
        ],
        'Sathyanarayana Swamy Pooja': [
            { id: 'sn-kalasha', name: 'Copper Kalasha + Mango Leaves (Maavilai)', qty: '1 set', price: 180 },
            { id: 'sn-sapad', name: 'Sapad Prasad Kit (Rava, Ghee, Sugar, Elaichi)', qty: '500 g kit', price: 220 },
            { id: 'sn-tulasi', name: 'Fresh Tulasi Garland & Leaves', qty: '2 bunches', price: 85 },
            { id: 'sn-panchamritam', name: 'Panchamritam Items (Milk, Curd, Honey, Ghee)', qty: '1 kit', price: 195 },
            { id: 'sn-vastram', name: 'Kalasha Vastram (Yellow/White Cloth)', qty: '1 pc', price: 120 },
            { id: 'sn-betel', name: 'Betel Leaves, Supari & Coins', qty: '20 leaves', price: 80 },
            { id: 'sn-navadhanyam', name: 'Navadhanyam (9 Sacred Grains)', qty: '1 pack', price: 95 },
            { id: 'sn-camphor', name: 'Camphor, Agarbatti & Sambrani Dhoop', qty: '1 combo', price: 130 }
        ],
        'Rudrabhishekam': [
            { id: 'rb-vilvam', name: 'Fresh Vilva (Bilva) Leaves', qty: '108 leaves', price: 95 },
            { id: 'rb-vibhuti', name: 'Temple Sacred Vibhuti (Bhasma)', qty: '100 g', price: 70 },
            { id: 'rb-milk', name: 'Raw Cow Milk & Curd for Abhishekam', qty: '1 L + 500 g', price: 140 },
            { id: 'rb-honey', name: 'Pure Forest Honey & Sugarcane Juice', qty: '1 set', price: 210 },
            { id: 'rb-sandal', name: 'Pure Chandanam (Sandalwood Powder)', qty: '50 g', price: 150 },
            { id: 'rb-tender', name: 'Tender Coconuts (Elaneer)', qty: '2 pcs', price: 110 },
            { id: 'rb-flowers', name: 'White Thumbi & Konrai Flowers', qty: '1 pack', price: 125 },
            { id: 'rb-lamp', name: 'Ghee Lamp Wicks & Pure Camphor', qty: '1 pack', price: 90 }
        ],
        'Punyaha Vachanam': [
            { id: 'pv-kalasha', name: 'Brass/Copper Kalasha & Thread (Nool)', qty: '1 set', price: 165 },
            { id: 'pv-maavilai', name: 'Fresh Mango Leaf Cluster (Maavilai)', qty: '1 bunch', price: 45 },
            { id: 'pv-darbha', name: 'Darbha Kurcham & Pavithram', qty: '1 set', price: 65 },
            { id: 'pv-panchagavya', name: 'Turmeric, Cardamom, Pachai Karpooram', qty: '1 pack', price: 120 },
            { id: 'pv-rice', name: 'Raw Rice (for Kalasha Peetam)', qty: '1 kg', price: 90 },
            { id: 'pv-coconut', name: 'Husked Coconut + Vastram', qty: '1 set', price: 135 }
        ]
    };

    // Guest Live Ritual Explainer Stages (2 concise lines each, English & Tamil)
    const RITUAL_STAGES = [
        {
            stage: 'Stage 1 of 7 · Achamanam & Pranayamam',
            en: [
                'The family sips three drops of sacred water while invoking Sri Narayana to purify mind and body.',
                'Gentle breath regulation aligns focus before beginning the sacred Vedic ceremony.'
            ],
            ta: [
                'ஸ்ரீ நாராயணனின் திருநாமங்களை உச்சரித்து மூன்று முறை தீர்த்தம் அருந்தி உள்ளமும் உடலும் தூய்மைப்படுத்தப்படுகின்றன.',
                'மூச்சுப் பயிற்சியின் (பிராணாயாமம்) மூலம் மனம் ஒருநிலைப்பட்டு வைதீக பூஜைக்கு தயாராகிறது.'
            ]
        },
        {
            stage: 'Stage 2 of 7 · Maha Sankalpam',
            en: [
                'The Vathyaar recites the exact cosmic timestamp (Samvatsara, Ritu, Masa, Tithi, Nakshatra) and family Gotra.',
                'This formally declares the family’s heartfelt intention for peace, health, and spiritual well-being.'
            ],
            ta: [
                'வாத்தியார் இன்றைய சம்வத்சரம், ருது, மாதம், திதி, நட்சத்திரம் மற்றும் குடும்ப கோத்திரத்தை கூறுகிறார்.',
                'குடும்பத்தின் நலம், அமைதி மற்றும் ஆன்மீக மேன்மைக்காக இந்த பூஜை செய்யப்படுவதாக சங்கல்பம் செய்யப்படுகிறது.'
            ]
        },
        {
            stage: 'Stage 3 of 7 · Vighneshwara (Ganapathi) Pooja',
            en: [
                'Lord Ganesha is worshipped in turmeric form first so every obstacle is graciously removed.',
                'Guests join silently in prayer as flowers, Durva grass, and jaggery are offered.'
            ],
            ta: [
                'மஞ்சள் பிள்ளையார் வடிவில் விநாயகப் பெருமான் முதலில் பூஜிக்கப்பட்டு அனைத்து தடைகளும் நீங்க வேண்டப்படுகிறது.',
                'அருகம்புல், மலர்கள் மற்றும் வெல்லம் சமர்ப்பித்து அனைவரும் பிரார்த்தனையில் இணைகின்றனர்.'
            ]
        },
        {
            stage: 'Stage 4 of 7 · Kalasha Avahanam',
            en: [
                'Sacred rivers (Ganga, Yamuna, Kaveri, Godavari) and the presiding Deity are invoked into the adorned Kalasha pot.',
                'The coconut, mango leaves, and sacred thread transform the vessel into a living temple sanctum.'
            ],
            ta: [
                'கங்கை, யமுனை, காவிரி உள்ளிட்ட புனித நதிகளும் இறைவனும் கலசத்தில் ஆவாஹனம் செய்யப்படுகின்றனர்.',
                'மாவிலை, தேங்காய் மற்றும் நூல் சுற்றப்பட்ட கலசம் இறைவனின் திருவுருவமாக வழிபடப்படுகிறது.'
            ]
        },
        {
            stage: 'Stage 5 of 7 · Shodashopachara Archana',
            en: [
                'The Deity is honoured with sixteen royal offerings—fragrant sandal paste, flowers, incense, and glowing lamps.',
                'Vedic hymns and Sahasranama chants fill the home with auspicious vibrations.'
            ],
            ta: [
                'சந்தனம், மலர்கள், தூபம், தீபம் என பதினாறு வகை உபசாரங்களுடன் இறைவனுக்கு அர்ச்சனை நடைபெறுகிறது.',
                'வேத மந்திரங்களும் நாமாவளிகளும் இல்லம் முழுவதும் மங்கள அதிர்வுகளை நிரப்புகின்றன.'
            ]
        },
        {
            stage: 'Stage 6 of 7 · Naivedyam & Maha Mangala Harathi',
            en: [
                'Freshly prepared prasad is lovingly offered to the Divine before being shared with all guests.',
                'Please rise or fold palms as the bright camphor flame circles the sanctum in Mangala Harathi.'
            ],
            ta: [
                'பக்தியுடன் தயாரிக்கப்பட்ட நைவேத்தியம் இறைவனுக்கு அர்ப்பணிக்கப்பட்டு பின்னர் அனைவருக்கும் பிரசாதமாக வழங்கப்படும்.',
                'கற்பூர மகா மங்கள ஆரத்தி காண்பிக்கப்படும்போது அனைவரும் கைகூப்பி தரிசனம் செய்யலாம்.'
            ]
        },
        {
            stage: 'Stage 7 of 7 · Mantra Pushpam & Ashirvadam',
            en: [
                'Vedic scholars chant Mantra Pushpam and shower sacred Akshata (turmeric rice) upon the hosts.',
                'Elders and the Vathyaar bestow blessings for long life, harmony, and prosperity.'
            ],
            ta: [
                'வேத விற்பன்னர்கள் மந்திர புஷ்பம் ஓதி, மஞ்சள் அட்சதை தூவி குடும்பத்தினரை வாழ்த்துகின்றனர்.',
                'பெரியோர்கள் மற்றும் வாத்தியாரின் ஆசியுடன் பூஜை மங்களகரமாக நிறைவடைகிறது.'
            ]
        }
    ];

    let activeSankalpamScript = 'sa';
    let currentExplainerStage = 0;
    let currentExplainerLang = 'en';
    let lastGeneratedSankalpam = { sa: '', ta: '', en: '', gotra: '', name: '' };

    function populateNakshatraDropdown() {
        const sel = document.getElementById('sk-nakshatra');
        if (!sel || sel.options.length > 1) return;
        NAKSHATRAS.forEach((n, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.textContent = `${n.en} (${n.ta})`;
            sel.appendChild(opt);
        });
        sel.value = '3'; // Rohini default
    }

    function generateSankalpam() {
        const nameEl = document.getElementById('sk-name');
        const gotraEl = document.getElementById('sk-gotra');
        const nakEl = document.getElementById('sk-nakshatra');
        const cityEl = document.getElementById('sk-city');
        const outputEl = document.getElementById('sk-output-text');
        const chipsEl = document.getElementById('sk-panchang-chips');
        if (!outputEl || !chipsEl) return;

        const name = (nameEl && nameEl.value.trim()) || 'Sri Bhakta';
        const gotra = (gotraEl && gotraEl.value.trim()) || 'Bharadwaja';
        const nak = NAKSHATRAS[Number(nakEl ? nakEl.value : 3)] || NAKSHATRAS[3];
        const city = (cityEl && cityEl.value.trim()) || 'Chennai';

        const p = computePanchangam(new Date());

        chipsEl.innerHTML = `
            <span class="panchang-chip">📅 ${p.samvatsara.en} Samvatsara</span>
            <span class="panchang-chip">☀️ ${p.ayana.en}</span>
            <span class="panchang-chip">🌸 ${p.ritu.en}</span>
            <span class="panchang-chip">🗓️ ${p.masa.en}</span>
            <span class="panchang-chip">🌙 ${p.paksha.en} · ${p.tithi.en}</span>
            <span class="panchang-chip">✨ ${p.vasara.en.split(' ')[0]} · ${p.dailyNakshatra.en}</span>
        `;

        const saText = `ममोपात्त समस्त दुरितक्षय द्वारा श्री परमेश्वर प्रीत्यर्थम् —\nशुभे शोभने मुहूर्ते आद्य ब्रह्मणः द्वितीय परार्धे श्वेतवराह कल्पे वैवस्वत मन्वन्तरे अष्टाविंशतितमे कलियुगे प्रथमे पादे जम्बूद्वीपे भरतवर्षे (${city} नगरे), अस्मिन् वर्तमाने व्यावहारिके प्रभवादीनां षष्ट्याः संवत्सराणां मध्ये श्री ${p.samvatsara.sa} नाम संवत्सरे, ${p.ayana.sa}, ${p.ritu.sa}, ${p.masa.sa} मासे, ${p.paksha.sa}, ${p.tithi.sa} पुण्यतिथौ, ${p.vasara.sa} युक्तायां, ${p.dailyNakshatra.sa} नक्षत्र युक्तायां शुभयोग शुभकरण एवं गुण विशेषण विशिष्टायां अस्यां शुभतिथौ —\n${gotra} गोत्रोद्भवस्य ${nak.sa} नक्षत्रे जातस्य ${name} शर्मणः सहकुटुम्बस्य क्षेम-स्थैर्य-वीर्य-विजय-आयुर्-आरोग्य-ऐश्वर्याभिवृद्ध्यर्थं श्री महागणपति एवं इष्टदेवता पूजनं करिष्ये।`;

        const taText = `மமோபாத்த ஸமஸ்த துரிதக்ஷய த்வாரா ஸ்ரீ பரமேஶ்வர ப்ரீத்யர்த்தம் —\nசுபே சோபனே முஹூர்த்தே ஜம்பூத்வீபே பாரதவர்ஷே (${city} மாநகரில்), ஸ்ரீ ${p.samvatsara.ta} நாம சம்வத்சரே, ${p.ayana.ta}, ${p.ritu.ta}, ${p.masa.ta} மாஸே, ${p.paksha.ta}, ${p.tithi.ta} புண்யதிதௌ, ${p.vasara.ta} யுக்தாயாம், ${p.dailyNakshatra.ta} நட்சத்திர யுக்தாயாம் சுபதிதௌ —\n${gotra} கோத்ரோத்பவஸ்ய ${nak.ta} நட்சத்திரே ஜாதஸ்ய ${name} சர்மண: சஹகுடும்பஸ்ய க்ஷேம, ஸ்தைர்ய, ஆயுர், ஆரோக்கிய, ஐஸ்வர்ய அபிவ்ருத்யர்த்தம் ஸ்ரீ மஹாகணபதி மற்றும் இஷ்டதெய்வ பூஜையை செய்கிறேன்.`;

        const enText = `Mamopatta samasta duritakshaya dvara Sri Parameshwara preetyartham —\nIn this auspicious hour at ${city}, during Sri ${p.samvatsara.en} Nama Samvatsara, ${p.ayana.en}, ${p.ritu.en}, ${p.masa.en} Masa, ${p.paksha.en}, ${p.tithi.en} Tithi, ${p.vasara.en}, under ${p.dailyNakshatra.en} Nakshatra —\nI, ${name} Sharma, belonging to ${gotra} Gotra and born under ${nak.en} Janma Nakshatra, along with my family, respectfully resolve to perform this sacred Vedic Pooja for longevity, health, harmony, prosperity, and Divine grace.`;

        lastGeneratedSankalpam = { sa: saText, ta: taText, en: enText, gotra, name };
        renderActiveSankalpamScript();
    }

    function renderActiveSankalpamScript() {
        const outputEl = document.getElementById('sk-output-text');
        if (!outputEl) return;
        outputEl.classList.remove('script-devanagari', 'script-tamil');
        if (activeSankalpamScript === 'sa') outputEl.classList.add('script-devanagari');
        if (activeSankalpamScript === 'ta') outputEl.classList.add('script-tamil');
        outputEl.textContent = lastGeneratedSankalpam[activeSankalpamScript] || '';
    }

    window.setSankalpamScript = function (scriptCode, btn) {
        activeSankalpamScript = scriptCode;
        document.querySelectorAll('.sk-script-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderActiveSankalpamScript();
    };

    window.copySankalpam = function () {
        const text = lastGeneratedSankalpam[activeSankalpamScript];
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                if (window.showTempleToast) window.showTempleToast('Sankalpam copied to clipboard!');
            });
        } else {
            if (window.showTempleToast) window.showTempleToast('Sankalpam ready to read.');
        }
    };

    window.applySankalpamToBooking = function () {
        const gotraInput = document.getElementById('booking-gotra');
        const nameInput = document.getElementById('booking-name');
        if (gotraInput) gotraInput.value = lastGeneratedSankalpam.gotra;
        if (nameInput) nameInput.value = lastGeneratedSankalpam.name;
        if (window.showTempleToast) {
            window.showTempleToast('Saved Gotra & Name — auto-filled for your next Vathyaar booking!');
        }
    };

    // --- Dynamic Samagri Checklist ---
    function getSamagriState(poojaKey) {
        try {
            const raw = localStorage.getItem('bav_samagri_' + poojaKey);
            return raw ? JSON.parse(raw) : {};
        } catch (_) {
            return {};
        }
    }

    function saveSamagriState(poojaKey, state) {
        try {
            localStorage.setItem('bav_samagri_' + poojaKey, JSON.stringify(state));
        } catch (_) {}
    }

    window.renderSamagriChecklist = function (poojaKey) {
        const container = document.getElementById('samagri-list-grid');
        const summaryEl = document.getElementById('samagri-summary');
        const orderBtn = document.getElementById('samagri-order-btn');
        const selectEl = document.getElementById('samagri-pooja-select');
        if (!container) return;

        const key = poojaKey || (selectEl ? selectEl.value : 'Ganapathi Pooja');
        const items = SAMAGRI_DATA[key] || SAMAGRI_DATA['Ganapathi Pooja'];
        const state = getSamagriState(key);

        let haveCount = 0;
        let missingCount = 0;
        let missingTotal = 0;

        container.innerHTML = '';
        items.forEach(item => {
            const checked = !!state[item.id];
            if (checked) {
                haveCount++;
            } else {
                missingCount++;
                missingTotal += item.price;
            }

            const label = document.createElement('label');
            label.className = 'samagri-item' + (checked ? ' checked' : '');
            label.innerHTML = `
                <span class="samagri-left">
                    <input type="checkbox" ${checked ? 'checked' : ''} data-item-id="${item.id}">
                    <span>
                        <span class="samagri-name">${item.name}</span>
                        <span class="samagri-qty">${item.qty}</span>
                    </span>
                </span>
                <span class="samagri-price">₹${item.price}</span>
            `;

            const checkbox = label.querySelector('input');
            checkbox.addEventListener('change', function () {
                const updated = getSamagriState(key);
                updated[item.id] = checkbox.checked;
                saveSamagriState(key, updated);
                window.renderSamagriChecklist(key);
            });
            container.appendChild(label);
        });

        if (summaryEl) {
            summaryEl.innerHTML = `<strong>${haveCount} / ${items.length}</strong> items ready &bull; <strong>${missingCount}</strong> missing (Est. <strong>₹${missingTotal.toLocaleString('en-IN')}</strong>)`;
        }
        if (orderBtn) {
            orderBtn.disabled = missingCount === 0;
            orderBtn.textContent = missingCount === 0
                ? '✓ All Samagri Ready'
                : `🛒 Order Missing Items (${missingCount} · ₹${missingTotal.toLocaleString('en-IN')})`;
        }
    };

    window.openMissingSamagriCart = function () {
        const selectEl = document.getElementById('samagri-pooja-select');
        const key = selectEl ? selectEl.value : 'Ganapathi Pooja';
        const items = SAMAGRI_DATA[key] || SAMAGRI_DATA['Ganapathi Pooja'];
        const state = getSamagriState(key);
        const missing = items.filter(i => !state[i.id]);

        const modal = document.getElementById('samagri-cart-modal');
        const body = document.getElementById('samagri-cart-body');
        if (!modal || !body) return;

        const subtotal = missing.reduce((sum, i) => sum + i.price, 0);
        const delivery = subtotal >= 399 || subtotal === 0 ? 0 : 35;
        const grandTotal = subtotal + delivery;

        body.innerHTML = `
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1rem; padding:0.75rem 1rem; background:#FFF6E0; border-radius:12px; border:1px solid rgba(212,175,55,0.45);">
                <div>
                    <div style="font-weight:700; color:#4A0E0E;">⚡ Temple Express Delivery</div>
                    <div style="font-size:0.78rem; color:#6E4B42;">Fresh pooja samagri for <strong>${key}</strong> in 15–25 mins</div>
                </div>
                <span class="badge badge-confirmed">In Stock</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.55rem; max-height:240px; overflow:auto; margin-bottom:1rem;">
                ${missing.map(i => `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.55rem 0.75rem; background:#FFFFFF; border:1px solid rgba(74,14,14,0.1); border-radius:10px;">
                        <div>
                            <div style="font-weight:600; font-size:0.88rem; color:#2B1410;">${i.name}</div>
                            <div style="font-size:0.74rem; color:#6E4B42;">${i.qty}</div>
                        </div>
                        <strong style="color:#4A0E0E;">₹${i.price}</strong>
                    </div>
                `).join('')}
            </div>
            <div style="border-top:1px dashed rgba(74,14,14,0.2); padding-top:0.8rem; font-size:0.9rem;">
                <div class="split-row"><span>Samagri Subtotal (${missing.length} items)</span><strong>₹${subtotal.toLocaleString('en-IN')}</strong></div>
                <div class="split-row"><span>Express Delivery</span><strong style="color:#1B7A43;">${delivery === 0 ? 'FREE' : '₹' + delivery}</strong></div>
                <div class="split-row" style="font-size:1.05rem; border-top:1px solid rgba(212,175,55,0.4); margin-top:0.4rem; padding-top:0.65rem;">
                    <span><strong>Total Payable</strong></span>
                    <strong style="color:#FF6B00; font-size:1.2rem;">₹${grandTotal.toLocaleString('en-IN')}</strong>
                </div>
            </div>
            <button type="button" class="btn btn-primary" style="width:100%; margin-top:1rem;" onclick="confirmSamagriPreviewOrder('${key.replace(/'/g, "\\'")}', ${missing.length}, ${subtotal}, ${delivery}, ${grandTotal})">
                💳 Pay ₹${grandTotal.toLocaleString('en-IN')} via Razorpay
            </button>
        `;
        modal.classList.add('active');
    };

    window.confirmSamagriPreviewOrder = function (poojaKey, count, subtotal, delivery, total) {
        const modal = document.getElementById('samagri-cart-modal');
        if (modal) modal.classList.remove('active');
        if (window.openRazorpayMock) {
            window.openRazorpayMock({
                title: 'Samagri Express Order',
                subtitle: `${poojaKey} · ${count} Missing Items`,
                amount: total,
                breakdown: `<strong>Order Breakdown:</strong> ${count} Samagri items (₹${Number(subtotal).toLocaleString('en-IN')}) + Express Delivery (${delivery === 0 ? 'FREE' : '₹' + delivery})`,
                onSuccess: function (receipt) {
                    if (window.showTempleToast) {
                        window.showTempleToast(`Samagri paid via Razorpay (${receipt.paymentId})! ${count} items queued for express dispatch.`);
                    }
                }
            });
        } else if (window.showTempleToast) {
            window.showTempleToast(`Order confirmed: ${count} samagri items (₹${total}).`);
        }
    };

    // --- Guest Live Ritual Explainer ---
    function renderQrSvg(containerId) {
        const box = document.getElementById(containerId);
        if (!box) return;
        // Crisp deterministic QR-style matrix SVG (21x21)
        const pattern = [
            '111111101010101111111',
            '100000100110001000001',
            '101110101011001011101',
            '101110100101101011101',
            '101110101100101011101',
            '100000100011001000001',
            '111111101010101111111',
            '000000001101000000000',
            '101101110101110110101',
            '010010001010011001010',
            '110111101101101101100',
            '001001010010010010011',
            '101110111011101110101',
            '000000001010100010110',
            '111111100110101011001',
            '100000101001010100110',
            '101110101101101110101',
            '101110100010010011010',
            '101110101110101101101',
            '100000100101010010010',
            '111111101011101101111'
        ];
        const size = 6;
        let rects = '';
        pattern.forEach((row, r) => {
            for (let c = 0; c < row.length; c++) {
                if (row[c] === '1') {
                    rects += `<rect x="${c * size}" y="${r * size}" width="${size}" height="${size}" fill="#2A0505"/>`;
                }
            }
        });
        box.innerHTML = `<svg width="${21 * size}" height="${21 * size}" viewBox="0 0 ${21 * size} ${21 * size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Guest Live Ritual Explainer QR Code">${rects}</svg>`;
    }

    function renderExplainerStage() {
        const stageTitleEl = document.getElementById('explainer-stage-title');
        const line1El = document.getElementById('explainer-line-1');
        const line2El = document.getElementById('explainer-line-2');
        if (!stageTitleEl || !line1El || !line2El) return;

        const data = RITUAL_STAGES[currentExplainerStage];
        const lines = data[currentExplainerLang] || data.en;
        stageTitleEl.textContent = data.stage;
        line1El.textContent = lines[0];
        line2El.textContent = lines[1];
        line1El.className = currentExplainerLang === 'ta' ? 'script-tamil' : '';
        line2El.className = currentExplainerLang === 'ta' ? 'script-tamil' : '';
    }

    window.stepExplainerStage = function (delta) {
        currentExplainerStage = (currentExplainerStage + delta + RITUAL_STAGES.length) % RITUAL_STAGES.length;
        renderExplainerStage();
    };

    window.setExplainerLang = function (lang, btn) {
        currentExplainerLang = lang;
        document.querySelectorAll('.explainer-lang-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderExplainerStage();
    };

    // --- Digital Thambulam & Dakshina UPI Split ---
    window.updateDakshinaSplit = function () {
        const totalEl = document.getElementById('dakshina-total');
        const ratioEl = document.getElementById('dakshina-split-ratio');
        const mainAmtEl = document.getElementById('dakshina-main-amt');
        const asstAmtEl = document.getElementById('dakshina-asst-amt');
        const ratioLblEl = document.getElementById('dakshina-ratio-label');
        if (!totalEl || !ratioEl || !mainAmtEl || !asstAmtEl) return;

        const total = Math.max(101, Number(totalEl.value) || 2100);
        const mainPct = Number(ratioEl.value) || 75;
        const asstPct = 100 - mainPct;
        const mainAmt = Math.round((total * mainPct) / 100);
        const asstAmt = total - mainAmt;

        mainAmtEl.textContent = '₹' + mainAmt.toLocaleString('en-IN');
        asstAmtEl.textContent = '₹' + asstAmt.toLocaleString('en-IN');
        if (ratioLblEl) {
            ratioLblEl.textContent = `${mainPct}% Main Vathyaar / ${asstPct}% Assistant`;
        }
    };

    window.setDakshinaPreset = function (amt) {
        const totalEl = document.getElementById('dakshina-total');
        if (totalEl) {
            totalEl.value = amt;
            window.updateDakshinaSplit();
        }
    };

    window.triggerUpiSplitDakshina = function () {
        const totalEl = document.getElementById('dakshina-total');
        const mainAmtEl = document.getElementById('dakshina-main-amt');
        const asstAmtEl = document.getElementById('dakshina-asst-amt');
        const total = Math.max(101, Number(totalEl ? totalEl.value : 2100) || 2100);
        const mainAmt = mainAmtEl ? mainAmtEl.textContent : '₹1,575';
        const asstAmt = asstAmtEl ? asstAmtEl.textContent : '₹525';

        const bookingToolsModal = document.getElementById('booking-tools-modal');
        if (bookingToolsModal) bookingToolsModal.classList.remove('active');

        if (window.openRazorpayMock) {
            window.openRazorpayMock({
                title: 'Digital Thambulam & Dakshina',
                subtitle: 'Split Settlement · Main Vathyaar & Assistant',
                amount: total,
                breakdown: `<strong>Sacred Dakshina Split:</strong><br>🙏 Main Vathyaar: <strong>${mainAmt}</strong> &nbsp;&bull;&nbsp; 🪷 Assistant: <strong>${asstAmt}</strong>`,
                onSuccess: function (receipt) {
                    if (window.showTempleToast) {
                        window.showTempleToast(`Digital Thambulam paid (${receipt.paymentId})! ${mainAmt} to Main Vathyaar & ${asstAmt} to Assistant.`);
                    }
                    if (window.renderRecentRazorpayReceipts) window.renderRecentRazorpayReceipts();
                }
            });
        } else if (window.showTempleToast) {
            window.showTempleToast(`Digital Thambulam sent! ${mainAmt} to Main Vathyaar & ${asstAmt} to Assistant (Total ₹${total}).`);
        }
    };

    // --- Tab Switching for Ritual Tools Shell ---
    window.switchRitualTab = function (tabId, btn) {
        document.querySelectorAll('.ritual-tab-panel').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.ritual-tab-btn').forEach(b => b.classList.remove('active'));
        const panel = document.getElementById(tabId);
        if (panel) panel.classList.add('active');
        if (btn) btn.classList.add('active');
    };

    document.addEventListener('DOMContentLoaded', function () {
        populateNakshatraDropdown();
        generateSankalpam();
        ['sk-name', 'sk-gotra', 'sk-nakshatra', 'sk-city'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('input', generateSankalpam);
            if (el) el.addEventListener('change', generateSankalpam);
        });

        const samagriSelect = document.getElementById('samagri-pooja-select');
        if (samagriSelect) {
            samagriSelect.addEventListener('change', () => window.renderSamagriChecklist(samagriSelect.value));
            window.renderSamagriChecklist(samagriSelect.value);
        }

        renderQrSvg('guest-qr-code');
        renderExplainerStage();
        window.updateDakshinaSplit();
    });
})();

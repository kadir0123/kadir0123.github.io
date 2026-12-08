/* ==========================================================================
   Kadir Önay — Technical Portfolio Script
   Handles: EN/TR i18n, Theme toggle, Category filter, Technical Notes drawer,
   Copy-to-clipboard, and progressive Photo/Schematic plate switcher.
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // Translations (EN & natural engineering TR)
  // --------------------------------------------------------------------------
  const TRANSLATIONS = {
    en: {
      skip: "Skip to content",
      "nav.projects": "Projects",
      "nav.skills": "Capabilities",
      "nav.experience": "Experience",
      "nav.ip": "IP & Research",
      "nav.contact": "Contact",
      "ctrl.themeDark": "Dark",
      "ctrl.themeLight": "Light",
      "hero.eyebrow": "ELECTRICAL & ELECTRONICS ENGINEERING · 2021–2026",
      "hero.title": "Power electronics, motor drives, and embedded firmware.",
      "hero.lead":
        "Electrical and Electronics Engineering student at Eskişehir Osmangazi University. My work centers on taking hardware from schematic capture and PCB layout through C/C++ firmware to bench and track testing—including a 72 V / 100 A 3-phase BLDC motor driver, standalone ESP32 boards, piezoelectric energy-harvesting wheels, and PLC commissioning across 20+ industrial machines.",
      "tb.doc": "PORTFOLIO SPEC SHEET",
      "tb.degreeLabel": "Degree",
      "tb.degreeVal": "B.Sc. EEE, ESOGÜ (Exp. Jun 2027)",
      "tb.locationLabel": "Base",
      "tb.focusLabel": "Focus",
      "tb.focusVal": "BLDC Drives · STM32/ESP32 · PCB · PLC",
      "tb.ipLabel": "IP Record",
      "tb.ipVal": "Utility Model TR 2025 000143 Y + Patent App",
      "tb.phoneLabel": "Phone",
      "metrics.bldc": "3-phase BLDC driver, 20 kHz PWM, IRF4668",
      "metrics.teknoVal": "3rd Place",
      "metrics.teknoDesc": "Teknofest 2025 Efficiency Challenge (EV)",
      "metrics.shellVal": "134 Teams",
      "metrics.shellDesc": "Shell Eco-marathon Europe '26 track finish, Poland",
      "metrics.plcVal": "20+ Machines",
      "metrics.plcDesc": "Industrial PLC & drive commissioning, ~5% MTTR drop",
      "projects.heading": "Selected Engineering Work",
      "filter.all": "All (6)",
      "filter.power": "Power & Track",
      "filter.embedded": "Embedded",
      "filter.rd": "R&D & App",
      "btn.notes": "Technical notes & architecture →",
      "btn.protocol": "View bench & scrutineering protocol →",
      "btn.close": "Close [Esc]",
      "btn.copy": "Copy",
      "btn.copied": "Copied",
      "spec.bus": "Bus & Motor",
      "spec.current": "Current & PWM",
      "spec.power": "Power Stage",
      "spec.mcu": "MCU & Sensing",
      "p1.meta": "Mavera Technology Team · Motor Driver Captain · Sep 2024 – Jul 2026",
      "p1.title": "72 V / 100 A 3-Phase BLDC Motor Driver",
      "p1.summary":
        "Designed a custom 3-phase BLDC inverter PCB and bare-metal C control firmware for our competition electric vehicle. Built around IRF4668 power MOSFETs, a flyback-topology isolated SMPS, isolated per-phase shunt current sensing for Field-Oriented Control (FOC), and an ACS770 sensor for DC bus fault logging.",
      "p1.figTag": "POWER STAGE & FOC TOPOLOGY",
      "p1.caption":
        "System architecture of the Mavera EV inverter board: isolated SMPS rails, 3-phase IRF4668 bridge, shunt FOC feedback, and STM32F103C8T6 control core.",
      "p2.meta": "Teknofest 2025 & Shell Eco-marathon Europe 2026 · Poland & Türkiye",
      "p2.title": "Track Validation: Teknofest & Shell Eco-marathon",
      "p2.summary":
        "Took our custom motor driver hardware and firmware through full technical scrutineering and official race runs. Placed 3rd nationally at Teknofest 2025 Efficiency Challenge, then passed technical inspection and completed the official track at Silesia Ring, Poland among 134 teams from 28 countries—as the only Turkish team to finish the track in 2026.",
      "p2.tekno": "3rd Place Nationally (Efficiency Challenge)",
      "p2.shell": "Silesia Ring, Poland · Track Completed",
      "p2.benchLabel": "Pre-Event Bench",
      "p2.benchVal": "Dead-time, OCP limits, SMPS rail stability",
      "p2.pitLabel": "Track Diagnostics",
      "p2.pitVal": "Live motor & DC bus telemetry tuning",
      "p2.figTag": "FIELD VALIDATION PIPELINE",
      "p2.caption":
        "Pre-event bench verification, Silesia Ring safety scrutineering, and live stint diagnostics for the Mavera electric vehicle.",
      "p3.meta": "ÇözümTR Payment System · Embedded Systems Intern · Aug – Sep 2026",
      "p3.title": "Standalone ESP32 QR Access Control Unit",
      "p3.summary":
        "Converted an existing QR prototype into a self-contained ESP32 access control unit during a 20-day internship. Handled MCU migration, part and enclosure selection, schematic and PCB layout, in-house fabrication via toner/acetone transfer, and a ground-up 7-module C/C++ firmware rewrite with offline flash buffering and OTA updates.",
      "p3.mcuLabel": "MCU & Reader",
      "p3.mcuVal": "ESP32 Dual-Core · GM65 UART Scanner",
      "p3.authLabel": "Security",
      "p3.authVal": "Encrypted QR token + Config QR setup",
      "p3.commsLabel": "Fleet Comms",
      "p3.fabLabel": "Fabrication",
      "p3.fabVal": "In-house toner/acetone PCB & assembly",
      "p3.figTag": "ESP32 7-MODULE FIRMWARE & HARDWARE",
      "p3.caption":
        "End-to-end access verification, offline RTC-timestamped flash queue, MQTT ACK commands, and OTA fleet maintenance.",
      "p4.meta": "R&D & Intellectual Property · Aug 2021 – Present",
      "p4.title": "Energy-Generating Wheels & Road Anomaly Detection",
      "p4.summary":
        "Long-term hardware R&D embedding piezoelectric transducers inside wheel/tire layers to harvest electrical energy from tire deformation while simultaneously capturing road-surface anomaly signatures. Granted TÜRKPATENT Utility Model TR 2025 000143 Y and filed a separate patent application in November 2026.",
      "p4.transLabel": "Transducer Layout",
      "p4.transVal": "12 Piezo Pairs / Wheel",
      "p4.protoLabel": "Prototype Trial",
      "p4.protoVal": "Bicycle rig (~60% pothole vs. bump)",
      "p4.stageLabel": "Power Conditioning",
      "p4.ipLabel": "IP Status",
      "p4.figTag": "DUAL-PATH HARVESTING & SENSING",
      "p4.caption":
        "Dual-purpose tire-integrated piezoelectric architecture covered under Utility Model TR 2025 000143 Y and Patent Application (Nov 2026).",
      "p5.meta": "Founder / Developer · Pre-Launch Waitlist · $5,000 AWS Credits · 2026",
      "p5.title": "Piaroute: Hazard-Aware Navigation App",
      "p5.summary":
        "Building a road-anomaly reporting and hazard-aware navigation platform backed by $5,000 in AWS Activate credits. Computes alternate routes on OpenStreetMap across car, transit, bicycle, and walking modes while enforcing KVKK privacy controls (client-side face/plate blurring and EXIF stripping) ahead of planned wheel-sensor hardware integration.",
      "p5.stageLabel": "Stage",
      "p5.mapLabel": "Routing Engine",
      "p5.mapVal": "OpenStreetMap Multi-Modal",
      "p5.verifLabel": "Verification",
      "p5.verifVal": "1–5 severity · 3-user pin confirmation",
      "p5.privLabel": "Privacy (KVKK)",
      "p5.privVal": "Face/plate blur & EXIF stripping",
      "p5.figTag": "REPORTING, PRIVACY & ROUTING FLOW",
      "p5.caption":
        "Software companion to the wheel-sensor R&D: KVKK-compliant photo reporting, 3-user pin validation, and hazard-aware OpenStreetMap routing.",
      "p6.meta": "Team Lead (3-Person Team) · Jan – Jun 2025",
      "p6.title": "Dual-MCU AI Accident Prevention Prototype",
      "p6.summary":
        "Led a 3-person engineering team building a dual-microcontroller (ESP32-CAM + ATmega2560) obstacle detection prototype combining camera vision, ultrasonic ranging, and edge ML inference. Achieved 85% hazard detection accuracy across varying obstacle distances and lighting in controlled indoor test runs.",
      "p6.mcuLabel": "Dual-MCU",
      "p6.busLabel": "Inter-MCU Links",
      "p6.mlLabel": "Edge Vision",
      "p6.resLabel": "Lab Validation",
      "p6.resVal": "85% detection accuracy (controlled indoor)",
      "p6.figTag": "DUAL-MCU SENSOR FUSION",
      "p6.caption":
        "Split-architecture lab prototype separating vision inference (ESP32-CAM) from deterministic ultrasonic sensing and actuation (ATmega2560).",
      "skills.heading": "Technical Capabilities & Workflow",
      "skills.note": "Tools, topologies, and bench practices used across projects.",
      "skills.colDomain": "Domain",
      "skills.colCore": "Core Technologies & Engineering Activities",
      "skills.d1": "Embedded & Cloud",
      "skills.d2": "Power Electronics",
      "skills.d3": "Motor Control",
      "skills.d4": "PCB, CAD & Industrial",
      "wf.title": "HARDWARE & EMBEDDED DEVELOPMENT WORKFLOW",
      "wf.s1Title": "Schematic & PCB",
      "wf.s1Desc":
        "MCU & gate-drive layout, IRF4668 & ACS770 power routing, flyback isolated SMPS, in-house and fab boards.",
      "wf.s2Title": "Embedded Firmware",
      "wf.s2Desc":
        "STM32F1/F4 & ESP32 C/C++, independent/complementary PWM, isolated shunt FOC sensing, MQTT, RTC-NTP, OTA.",
      "wf.s3Title": "Power & Motor Drive",
      "wf.s3Desc":
        "72 V nom / 84 V max bus, 20 kHz PWM / 100 A peak 3-phase BLDC drive, piezoelectric DC-DC & BMS stage.",
      "wf.s4Title": "Test & Validation",
      "wf.s4Desc":
        "Bench & dyno checks, 12-pair piezo wheel rigs, scrutineering & track runs at Teknofest and Silesia Ring.",
      "exp.heading": "Industrial Automation, CNC & Internships",
      "exp.note": "Engineering internships and hands-on shop-floor roles (2023–2026).",
      "exp.d1": "Aug 2026 – Sep 2026",
      "exp.d2": "Jan 2026 – Feb 2026",
      "exp.d3": "Jun 2025 – Aug 2025",
      "exp.d4": "Jul 2024 – Sep 2024",
      "exp.d5": "Jun 2023 – Nov 2023",
      "exp.r1Role": "Embedded Systems Intern",
      "exp.r1Desc":
        "Converted a QR prototype into a standalone ESP32 access control unit; redesigned hardware/PCB in-house and built 7-module C/C++ firmware with MQTT ACK, RTC-NTP sync, offline flash buffering, and OTA updates.",
      "exp.r2Role": "Electrical & Electronics Intern",
      "exp.r2Desc":
        "Commissioned electrical panels and PLC automation for 20+ production machines (synchronous, asynchronous, and servo drives); built MOSFET/TRIAC test circuits and reduced average MTTR by ~5%.",
      "exp.r3Role": "CNC Machine Operator",
      "exp.r3Desc":
        "Prepared AutoCAD and DeskCNC drawings, tuned CNC toolpaths, and supported production setup and machine fault checks.",
      "exp.r4Role": "CNC Machine Operator",
      "exp.r4Desc":
        "Handled CAD/CAM nesting and cutting parameters to reduce material scrap while holding tight part dimensions.",
      "exp.r5Role": "Maintenance & Repair Operator",
      "exp.r5Desc":
        "Diagnosed mechanical and electrical faults on shop-floor equipment and logged recurring failure modes to speed up maintenance.",
      "ip.heading": "Intellectual Property, Research & Education",
      "ip.note": "Formal filings, academic record, and technical training.",
      "ip.subIp": "Intellectual Property & Publication",
      "ip.umTitle": "Registered Utility Model — Energy-Generating Wheel System",
      "ip.umDesc": "Issued by TÜRKPATENT on September 21, 2026 (Eskişehir Osmangazi University).",
      "ip.patTitle": "Tire-Integrated Piezoelectric Energy Generation & Road Anomaly Detection",
      "ip.patDesc":
        "Filed via ePATS on November 23, 2026 covering dual energy-harvesting and road-surface deformation sensing.",
      "ip.pubDesc":
        "Compares energy conversion efficiency, Curie temperature, and environmental impact across piezoelectric materials. Published on ResearchGate and Academia.edu.",
      "ip.subEdu": "Education",
      "ip.degTitle": "B.Sc. in Electrical and Electronics Engineering",
      "ip.gpa": "GPA: 2.91 / 4.00 · Expected June 2027",
      "ip.c1": "Power Electronics & Switching Converters",
      "ip.c2": "Electrical Machines & Industrial Drives",
      "ip.c3": "Microcontrollers & Embedded C",
      "ip.c4": "Digital Control Systems & Circuit Analysis",
      "ip.subTrain": "Training Programs",
      "contact.heading": "Contact",
      "contact.lead":
        "Open to engineering internships, R&D collaborations, and graduate roles in power electronics, motor drives, and embedded systems.",
      "contact.phone": "PHONE",
      "contact.loc": "LOCATION",
    },

    tr: {
      skip: "İçeriğe geç",
      "nav.projects": "Projeler",
      "nav.skills": "Yetkinlikler",
      "nav.experience": "Deneyim",
      "nav.ip": "Patent & Eğitim",
      "nav.contact": "İletişim",
      "ctrl.themeDark": "Koyu",
      "ctrl.themeLight": "Açık",
      "hero.eyebrow": "ELEKTRİK-ELEKTRONİK MÜHENDİSLİĞİ · 2021–2026",
      "hero.title": "Güç elektroniği, motor sürücüler ve gömülü yazılım.",
      "hero.lead":
        "Eskişehir Osmangazi Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisiyim. Şematik ve PCB tasarımından C/C++ gömülü yazılıma, tezgah testinden pist doğrulamasına kadar donanım geliştiriyorum: 72 V / 100 A 3 fazlı BLDC motor sürücü, bağımsız ESP32 kartları, piezoelektrik enerji üreten tekerlek prototipleri ve 20+ üretim makinesinde PLC devreye alma.",
      "tb.doc": "TEKNİK ÖZET KARTI",
      "tb.degreeLabel": "Eğitim",
      "tb.degreeVal": "ESOGÜ EEM Lisans (Haziran 2027)",
      "tb.locationLabel": "Konum",
      "tb.focusLabel": "Odak",
      "tb.focusVal": "BLDC Sürücü · STM32/ESP32 · PCB · PLC",
      "tb.ipLabel": "Fikri Mülkiyet",
      "tb.ipVal": "Faydalı Model TR 2025 000143 Y + Patent Başv.",
      "tb.phoneLabel": "Telefon",
      "metrics.bldc": "3 fazlı BLDC sürücü, 20 kHz PWM, IRF4668",
      "metrics.teknoVal": "Türkiye 3.'lüğü",
      "metrics.teknoDesc": "Teknofest 2025 Efficiency Challenge (EV)",
      "metrics.shellVal": "134 Takım",
      "metrics.shellDesc": "Shell Eco-marathon Europe '26 pist tamamlama, Polonya",
      "metrics.plcVal": "20+ Makine",
      "metrics.plcDesc": "Endüstriyel PLC & sürücü devreye alma, ~%5 MTTR düşüşü",
      "projects.heading": "Seçili Mühendislik Çalışmaları",
      "filter.all": "Tümü (6)",
      "filter.power": "Güç & Pist",
      "filter.embedded": "Gömülü",
      "filter.rd": "Ar-Ge & Uygulama",
      "btn.notes": "Teknik detaylar ve mimari →",
      "btn.protocol": "Test ve teknik kontrol protokolü →",
      "btn.close": "Kapat [Esc]",
      "btn.copy": "Kopyala",
      "btn.copied": "Kopyalandı",
      "spec.bus": "Bara & Motor",
      "spec.current": "Akım & PWM",
      "spec.power": "Güç Katı",
      "spec.mcu": "MCU & Ölçüm",
      "p1.meta": "Mavera Teknoloji Takımı · Motor Sürücü Kaptanı · Eyl 2024 – Tem 2026",
      "p1.title": "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
      "p1.summary":
        "Yarışma elektrikli aracımız için 3 fazlı BLDC inverter PCB'sini ve C tabanlı kontrol yazılımını sıfırdan geliştirdim. IRF4668 güç MOSFET'leri, izoleli flyback SMPS besleme katı, FOC için izoleli faz şönt akım ölçümü ve DC bara koruma/kayıt için ACS770 sensörü üzerine kuruldu.",
      "p1.figTag": "GÜÇ KATI VE FOC MİMARİSİ",
      "p1.caption":
        "Mavera EV inverter kartının sistem mimarisi: izoleli SMPS besleme, 3 fazlı IRF4668 köprüsü, şönt FOC geri besleme ve STM32F103C8T6 kontrol çekirdeği.",
      "p2.meta": "Teknofest 2025 & Shell Eco-marathon Europe 2026 · Polonya & Türkiye",
      "p2.title": "Pist Doğrulaması: Teknofest & Shell Eco-marathon",
      "p2.summary":
        "Özel motor sürücü donanım ve yazılımımızı teknik kontrollerden geçirip resmi yarış sürüşlerinde doğruladık. Teknofest 2025 Efficiency Challenge'da Türkiye 3.'sü olduk; ardından Polonya Silesia Ring'de 28 ülkeden 134 takım arasında teknik kontrolü geçerek 2026'da pisti tamamlayan tek Türk takımı olduk.",
      "p2.tekno": "Türkiye 3.'lüğü (Efficiency Challenge)",
      "p2.shell": "Silesia Ring, Polonya · Pist Tamamlandı",
      "p2.benchLabel": "Yarış Öncesi Tezgah",
      "p2.benchVal": "Ölü zaman, aşırı akım limiti, SMPS kararlılığı",
      "p2.pitLabel": "Pist & Pit Tanı",
      "p2.pitVal": "Canlı motor ve DC bara telemetri ayarı",
      "p2.figTag": "SAHA DOĞRULAMA SÜRECİ",
      "p2.caption":
        "Mavera elektrikli aracı için yarış öncesi tezgah testleri, Silesia Ring güvenlik denetimi ve sürüş arası pit arıza/telemetri takibi.",
      "p3.meta": "ÇözümTR Ödeme Sistemleri · Gömülü Sistemler Stajyeri · Ağu – Eyl 2026",
      "p3.title": "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
      "p3.summary":
        "20 günlük staj süresince mevcut bir QR prototipini bağımsız çalışan ESP32 tabanlı geçiş kontrol ünitesine dönüştürdüm. Mikrodenetleyici geçişi, bileşen ve kutu seçimi, şematik/PCB çizimi, toner-aseton transferiyle atölye içi kart üretimi ve çevrimdışı flash tamponlu 7 modüllü C/C++ yazılım geliştirmesini üstlendim.",
      "p3.mcuLabel": "MCU & Okuyucu",
      "p3.mcuVal": "ESP32 Çift Çekirdek · GM65 UART Okuyucu",
      "p3.authLabel": "Güvenlik",
      "p3.authVal": "Şifreli QR doğrulama + Kurulum QR'ı",
      "p3.commsLabel": "Haberleşme",
      "p3.fabLabel": "Kart Üretimi",
      "p3.fabVal": "Toner/aseton transferi ile yerli PCB ve dizgi",
      "p3.figTag": "ESP32 7 MODÜLLÜ YAZILIM & DONANIM",
      "p3.caption":
        "Uçtan uca QR erişim doğrulama, donanımsal RTC zaman damgalı çevrimdışı kayıt kuyruğu, ACK onaylı MQTT ve OTA güncelleme yapısı.",
      "p4.meta": "Ar-Ge & Fikri Mülkiyet · Ağu 2021 – Devam Ediyor",
      "p4.title": "Enerji Üreten Tekerlekler ve Yol Anomalisi Tespiti",
      "p4.summary":
        "Tekerlek/lastik katmanları içine yerleştirilen piezoelektrik elemanlarla deformasyondan elektrik enerjisi üretirken eşzamanlı olarak çukur ve kasis gibi yol anomalilerini algılayan Ar-Ge projesi. TÜRKPATENT TR 2025 000143 Y Faydalı Model tescili alındı ve Kasım 2026'da ayrı patent başvurusu yapıldı.",
      "p4.transLabel": "Sensör Dizilimi",
      "p4.transVal": "12 Piezo Çifti / Tekerlek",
      "p4.protoLabel": "Prototip Deneyi",
      "p4.protoVal": "Bisiklet prototipi (~%60 çukur/kasis ayrımı)",
      "p4.stageLabel": "Güç Düzenleme",
      "p4.ipLabel": "Patent Durumu",
      "p4.figTag": "ÇİFT YOLLU ENERJİ HASADI & ALGILAMA",
      "p4.caption":
        "TR 2025 000143 Y Faydalı Model ve Kasım 2026 patent başvurusu kapsamındaki lastik içi piezoelektrik enerji üretimi ve yol anomalisi mimarisi.",
      "p5.meta": "Kurucu / Geliştirici · Ön Kayıt Açık · $5.000 AWS Kredisi · 2026",
      "p5.title": "Piaroute: Tehlike Farkındalıklı Navigasyon Uygulaması",
      "p5.summary":
        "$5.000 AWS Activate kredisiyle desteklenen yol anomalisi bildirim ve güvenli rota uygulaması. OpenStreetMap üzerinden araç, toplu taşıma, bisiklet ve yaya alternatif rotalarını hesaplarken yükleme öncesi yüz/plaka bulanıklaştırma ve EXIF temizliğiyle KVKK uyumu sağlıyor; Ar-Ge sonrası tekerlek sensör donanımıyla entegre edilmek üzere tasarlandı.",
      "p5.stageLabel": "Aşama",
      "p5.mapLabel": "Rota Motoru",
      "p5.mapVal": "OpenStreetMap Çok Modlu",
      "p5.verifLabel": "Doğrulama",
      "p5.verifVal": "1–5 şiddet ölçeği · 3 kullanıcı onayı",
      "p5.privLabel": "Gizlilik (KVKK)",
      "p5.privVal": "Yüz/plaka bulanıklaştırma & EXIF temizliği",
      "p5.figTag": "BİLDİRİM, GİZLİLİK VE ROTA AKIŞI",
      "p5.caption":
        "Tekerlek sensörü Ar-Ge çalışmasının yazılım ayağı: KVKK uyumlu fotoğraf bildirimi, 3 kullanıcı doğrulaması ve OpenStreetMap tabanlı rota karşılaştırması.",
      "p6.meta": "Takım Lideri (3 Kişilik Ekip) · Oca – Haz 2025",
      "p6.title": "Çift MCU'lu Yapay Zeka Tabanlı Kaza Önleme Prototipi",
      "p6.summary":
        "3 kişilik mühendislik ekibiyle kamera görüntüsü, ultrasonik mesafe ölçümü ve sensör füzyonunu birleştiren çift mikrodenetleyicili (ESP32-CAM + ATmega2560) engel algılama prototipi geliştirdik. Kontrollü laboratuvar/kapalı alan testlerinde farklı mesafe ve ışık koşullarında %85 algılama doğruluğu elde edildi.",
      "p6.mcuLabel": "Çift MCU",
      "p6.busLabel": "MCU Bağlantısı",
      "p6.mlLabel": "Uç Görüntü İşleme",
      "p6.resLabel": "Lab Doğrulaması",
      "p6.resVal": "%85 engel tespit doğruluğu (kontrollü test)",
      "p6.figTag": "ÇİFT MCU SENSÖR FÜZYONU",
      "p6.caption":
        "Görüntü çıkarımını (ESP32-CAM) gerçek zamanlı ultrasonik ölçüm ve sürüş kontrolünden (ATmega2560) ayıran laboratuvar prototipi mimarisi.",
      "skills.heading": "Teknik Yetkinlikler ve Geliştirme Akışı",
      "skills.note": "Projelerde aktif olarak kullanılan donanım, yazılım ve saha araçları.",
      "skills.colDomain": "Alan",
      "skills.colCore": "Temel Teknolojiler ve Mühendislik Faaliyetleri",
      "skills.d1": "Gömülü & Bulut",
      "skills.d2": "Güç Elektroniği",
      "skills.d3": "Motor Kontrol",
      "skills.d4": "PCB, CAD & Endüstriyel",
      "wf.title": "DONANIM VE GÖMÜLÜ SİSTEM GELİŞTİRME AKIŞI",
      "wf.s1Title": "Şematik & PCB",
      "wf.s1Desc":
        "MCU ve kapı sürücü yerleşimi, IRF4668 ve ACS770 güç yolları, izoleli flyback SMPS, atölye ve fabrika baskılı kartlar.",
      "wf.s2Title": "Gömülü Yazılım",
      "wf.s2Desc":
        "STM32F1/F4 ve ESP32 C/C++, bağımsız/tümleyen PWM, izoleli şönt FOC ölçümü, MQTT, RTC-NTP ve OTA.",
      "wf.s3Title": "Güç & Motor Sürücü",
      "wf.s3Desc":
        "72 V nominal / 84 V maks bara, 20 kHz PWM / 100 A tepe 3 faz BLDC sürücü, piezoelektrik DC-DC ve BMS katı.",
      "wf.s4Title": "Test & Doğrulama",
      "wf.s4Desc":
        "Tezgah ve dinamometre testleri, 12 çift piezo tekerlek düzeneği, Teknofest ve Silesia Ring pist sürüşleri.",
      "exp.heading": "Endüstriyel Otomasyon, CNC ve Stajlar",
      "exp.note": "Mühendislik stajları ve doğrudan üretim sahası deneyimi (2023–2026).",
      "exp.d1": "Ağu 2026 – Eyl 2026",
      "exp.d2": "Oca 2026 – Şub 2026",
      "exp.d3": "Haz 2025 – Ağu 2025",
      "exp.d4": "Tem 2024 – Eyl 2024",
      "exp.d5": "Haz 2023 – Kas 2023",
      "exp.r1Role": "Gömülü Sistemler Stajyeri",
      "exp.r1Desc":
        "Mevcut QR prototipini bağımsız ESP32 geçiş kontrol ünitesine dönüştürdüm; kartı/PCB'yi şirket içinde yeniden tasarlayıp MQTT ACK, RTC-NTP, çevrimdışı kayıt ve OTA destekli 7 modüllü yazılımı yazdım.",
      "exp.r2Role": "Elektrik-Elektronik Mühendisliği Stajyeri",
      "exp.r2Desc":
        "20+ üretim makinesinin (senkron, asenkron ve servo sürücüler) elektrik panoları ve PLC otomasyonunu devreye aldım; MOSFET/TRIAC test devreleri kurarak ortalama arıza giderme süresini (MTTR) ~%5 azalttım.",
      "exp.r3Role": "CNC Makine Operatörü",
      "exp.r3Desc":
        "AutoCAD ve DeskCNC çizimleri hazırladım, CNC takım yollarını ayarladım, üretim hazırlığı ve makine arıza kontrollerine destek verdim.",
      "exp.r4Role": "CNC Makine Operatörü",
      "exp.r4Desc":
        "Parça ölçü toleranslarını korurken fireyi azaltmak için CAD/CAM yerleşim (nesting) ve kesim parametrelerini yönettim.",
      "exp.r5Role": "Bakım ve Onarım Operatörü",
      "exp.r5Desc":
        "Üretim sahasındaki ekipmanların mekanik ve elektriksel arızalarını tespit ettim, tekrarlayan arızaları kayıt altına alarak bakım sürecini hızlandırdım.",
      "ip.heading": "Fikri Mülkiyet, Araştırma ve Eğitim",
      "ip.note": "Resmi tescil/başvurular, akademik geçmiş ve teknik eğitimler.",
      "ip.subIp": "Fikri Mülkiyet ve Yayın",
      "ip.umTitle": "Tescilli Faydalı Model — Tekerlekler İçin Bir Enerji Üretim Sistemi",
      "ip.umDesc": "TÜRKPATENT tarafından 21 Eylül 2026 tarihinde tescil edildi (Eskişehir Osmangazi Üniversitesi).",
      "ip.patTitle": "Lastik Katmanları Arasına Entegre Piezoelektrik Enerji Üretimi ve Yol Anomalisi Tespiti",
      "ip.patDesc":
        "23 Kasım 2026 tarihinde ePATS üzerinden başvuruldu; enerji hasadı ve yol deformasyon algılamasını birlikte kapsar.",
      "ip.pubDesc":
        "Kuvars, PZT ve PVDF piezoelektrik malzemelerinin enerji dönüşüm verimi, Curie sıcaklığı ve çevresel etkilerini karşılaştırır. ResearchGate ve Academia.edu üzerinde yayımlandı.",
      "ip.subEdu": "Eğitim",
      "ip.degTitle": "Elektrik-Elektronik Mühendisliği (Lisans)",
      "ip.gpa": "GANO: 2.91 / 4.00 · Beklenen Mezuniyet: Haziran 2027",
      "ip.c1": "Güç Elektroniği ve Anahtarlamalı Dönüştürücüler",
      "ip.c2": "Elektrik Makinaları ve Endüstriyel Sürücüler",
      "ip.c3": "Mikrodenetleyiciler ve Gömülü C",
      "ip.c4": "Sayısal Kontrol Sistemleri ve Devre Analizi",
      "ip.subTrain": "Programlar ve Eğitimler",
      "contact.heading": "İletişim",
      "contact.lead":
        "Güç elektroniği, motor sürücüler ve gömülü sistemler alanlarında staj, Ar-Ge iş birlikleri ve mühendislik fırsatlarına açığım.",
      "contact.phone": "TELEFON",
      "contact.loc": "KONUM",
    },
  };

  // --------------------------------------------------------------------------
  // Deep Technical Dossier Content (Drawer)
  // --------------------------------------------------------------------------
  const DOSSIERS = {
    "ev-driver": {
      code: "PRJ-01",
      en: {
        title: "72 V / 100 A 3-Phase BLDC Motor Driver",
        meta: "Mavera Technology Team · Motor Driver Captain · Sep 2024 – Jul 2026",
        overview:
          "Custom electric vehicle traction inverter engineered for high-efficiency competition runs. Combines a 2-layer heavy-copper power stage (bottom IRF4668 inverter bridge + power busbars) with an isolated STM32F103C8T6 control core, DC-link bulk capacitor bank, gate-drive circuitry, flyback SMPS, and CAN interface on the top layer.",
        sections: [
          {
            heading: "Power Stage & Galvanic Isolation",
            items: [
              "72 V nominal / 84 V max battery bus rated for 100 A peak phase current at 20 kHz switching frequency.",
              "3-phase inverter bridge built with IRF4668 MOSFETs and heavy-copper power busbars to minimize conduction loss and stray inductance.",
              "Custom flyback-topology SMPS generating isolated low-voltage supply rails for control and gate-drive domains.",
              "Isolated per-phase shunt current sensing dedicated to FOC loops, paired with an ACS770 Hall-effect sensor on the DC battery bus for fault protection and energy logging.",
            ],
          },
          {
            heading: "Firmware & Control Architecture",
            items: [
              "Wrote STM32F103C8T6 motor control firmware from scratch in C without relying on black-box motor libraries.",
              "Implemented both independent and complementary PWM switching modes with hardware dead-time verification.",
              "Executed closed-loop Field-Oriented Control (FOC) using isolated per-phase shunt measurements alongside Hall/encoder feedback.",
              "Led hardware design, firmware bring-up, bench/dyno testing, track integration, and driver subsystem coordination as Motor Driver Captain.",
            ],
          },
        ],
        specs: [
          ["Battery / Motor", "72 V Nominal (84 V Max) · 72 V 3-Phase BLDC"],
          ["Current & PWM", "100 A Peak · 20 kHz Switching Frequency"],
          ["Power Stage & PSU", "IRF4668 MOSFETs · Flyback Isolated SMPS"],
          ["Current Sensing", "Isolated Shunt Phase Sense (FOC) + ACS770 DC Bus"],
          ["Microcontroller", "STM32F103C8T6 (ARM Cortex-M3, C Firmware)"],
        ],
      },
      tr: {
        title: "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
        meta: "Mavera Teknoloji Takımı · Motor Sürücü Kaptanı · Eyl 2024 – Tem 2026",
        overview:
          "Yüksek verimlilik odaklı yarışma elektrikli aracı için tasarlanmış özel çekiş inverteri. Alt katmanda 3 fazlı IRF4668 MOSFET köprüsü ve yüksek akım güç baraları, üst katmanda ise STM32F103C8T6 kontrol çekirdeği, DC-link kapasitör bankası, kapı sürücüler, izoleli flyback SMPS ve CAN haberleşme arayüzü yer alır.",
        sections: [
          {
            heading: "Güç Katı ve İzolasyon Tasarımı",
            items: [
              "72 V nominal / 84 V maksimum batarya barası, 20 kHz anahtarlama frekansında 100 A tepe akım kapasitesi.",
              "İletim kaybını ve kaçak endüktansı düşürmek için IRF4668 MOSFET köprüsü ve kalın bakır güç baraları.",
              "Kontrol ve kapı sürücü katları için izoleli gerilim rayları üreten flyback topolojili SMPS.",
              "FOC döngüsü için izoleli faz şönt akım ölçümü ve DC bara (batarya) koruma/telemetrisi için ACS770 akım sensörü.",
            ],
          },
          {
            heading: "Gömülü Yazılım ve Kontrol Mimarisi",
            items: [
              "STM32F103C8T6 kontrol yazılımı C dilinde sıfırdan geliştirildi.",
              "Donanımsal ölü zaman (dead-time) doğrulamalı bağımsız ve tümleyen (complementary) PWM sürüş modları uygulandı.",
              "İzoleli faz şönt verileriyle kapalı çevrim Alan Yönlendirmeli Kontrol (FOC) çalıştırıldı.",
              "Motor Sürücü Kaptanı olarak kart tasarımı, C yazılımı, tezgah/pist testleri ve araç entegrasyonu yönetildi.",
            ],
          },
        ],
        specs: [
          ["Batarya / Motor", "72 V Nominal (84 V Maks) · 72 V 3 Faz BLDC"],
          ["Akım & PWM", "100 A Tepe Akım · 20 kHz Anahtarlama"],
          ["Güç Katı & Besleme", "IRF4668 MOSFET · İzoleli Flyback SMPS"],
          ["Akım Ölçümü", "İzoleli Faz Şöntü (FOC) + ACS770 DC Bara"],
          ["Mikrodenetleyici", "STM32F103C8T6 (ARM Cortex-M3, C Yazılım)"],
        ],
      },
    },

    competition: {
      code: "PRJ-02",
      en: {
        title: "Track Validation: Teknofest & Shell Eco-marathon",
        meta: "Mavera Technology Team · 2025 – 2026 Competition Seasons",
        overview:
          "Bench validation only proves half of a traction drive—the other half is passing strict electrical safety scrutineering and surviving race-day thermal and transient loads on track.",
        sections: [
          {
            heading: "Verified Competition Outcomes",
            items: [
              "Teknofest 2025: Placed 3rd nationally in the International Efficiency Challenge Electric Vehicle Competition running our custom STM32F103C8T6 driver hardware and closed-loop control firmware.",
              "Shell Eco-marathon Europe 2026 (Silesia Ring, Poland): Passed full technical inspection and completed the official track among 134 teams from 28 countries—as the only Turkish team to complete the track at the 2026 event.",
            ],
          },
          {
            heading: "Track Readiness & Bench Protocol",
            items: [
              "Pre-Event Bench Checks: Verified PWM dead-time margins, gate-drive switching waveforms, hardware/software over-current trip thresholds, and flyback SMPS rail stability before mounting in the chassis.",
              "Scrutineering & Safety: Passed Silesia Ring technical inspection covering high-voltage insulation checks, emergency shutoff behavior, and harness routing.",
              "Track & Pit Diagnostics: Monitored real-time motor and DC bus telemetry across runs to tune commutation/PWM parameters and diagnose faults rapidly between stints.",
            ],
          },
        ],
        specs: [
          ["Teknofest 2025", "3rd Place Nationally (Efficiency Challenge EV)"],
          ["Shell Eco-marathon '26", "Silesia Ring, Poland · 134 Teams / 28 Countries"],
          ["National Distinction", "Only Turkish team to complete the track in 2026"],
          ["Validated Hardware", "Custom 72 V / 100 A STM32F103C8T6 BLDC Drive"],
        ],
      },
      tr: {
        title: "Pist Doğrulaması: Teknofest & Shell Eco-marathon",
        meta: "Mavera Teknoloji Takımı · 2025 – 2026 Yarışma Sezonları",
        overview:
          "Bir motor sürücünün gerçek sınavı yalnızca laboratuvar tezgahında değil, uluslararası güvenlik denetimlerinde ve pist sürüşündeki ısıl/geçici yükler altında verilir.",
        sections: [
          {
            heading: "Yarışma Sonuçları",
            items: [
              "Teknofest 2025: Özel STM32F103C8T6 motor sürücü donanımı ve kapalı çevrim kontrol yazılımıyla Uluslararası Efficiency Challenge Elektrikli Araç Yarışlarında Türkiye 3.'lüğü.",
              "Shell Eco-marathon Europe 2026 (Silesia Ring, Polonya): 28 ülkeden 134 takım arasında teknik kontrolü (scrutineering) geçerek 2026 organizasyonunda pisti tamamlayan tek Türk takımı olduk.",
            ],
          },
          {
            heading: "Tezgah ve Pist Hazırlık Protokolü",
            items: [
              "Yarış Öncesi Tezgah Kontrolleri: Araç montajından önce PWM ölü zamanları, kapı sürücü sinyalleri, aşırı akım limitleri ve flyback SMPS ray kararlılığı doğrulandı.",
              "Teknik Kontrol ve Güvenlik: Silesia Ring'de yüksek gerilim izolasyonu, acil durdurma (E-stop) tepkisi ve kablo demeti düzeni denetimlerinden geçildi.",
              "Pist & Pit Tanılama: Sürüşler sırasında canlı motor ve DC bara telemetrisi izlenerek komütasyon/PWM ayarları optimize edildi ve sürüş aralarında arızalar giderildi.",
            ],
          },
        ],
        specs: [
          ["Teknofest 2025", "Türkiye 3.'lüğü (Efficiency Challenge EV)"],
          ["Shell Eco-marathon '26", "Silesia Ring, Polonya · 134 Takım / 28 Ülke"],
          ["Öne Çıkan Başarı", "2026'da pisti tamamlayan tek Türk takımı"],
          ["Doğrulanan Donanım", "Özel 72 V / 100 A STM32F103C8T6 BLDC Sürücü"],
        ],
      },
    },

    "qr-access": {
      code: "PRJ-03",
      en: {
        title: "Standalone ESP32 QR Access Control Unit",
        meta: "ÇözümTR Payment System, Eskişehir · 20-Day Embedded Internship · Aug – Sep 2026",
        overview:
          "Took an early QR prototype and engineered it into a standalone, field-maintainable ESP32 access controller within a 20-day internship—spanning hardware redesign, in-house PCB fabrication, and modular C/C++ firmware.",
        sections: [
          {
            heading: "Hardware & In-House Fabrication",
            items: [
              "Migrated the control architecture to a dual-core ESP32 with Wi-Fi and selected power regulation, door-strike relay, and enclosure components.",
              "Captured the full schematic and routed the PCB layout from scratch.",
              "Fabricated, etched, and assembled the prototype board in-house using toner/acetone transfer.",
            ],
          },
          {
            heading: "7-Module C/C++ Firmware Architecture",
            items: [
              "Refactored firmware into 7 clean C/C++ modules separating optical scanning, encrypted QR token verification, provisioning, communications, flash persistence, RTC timekeeping, and OTA updates.",
              "Access Path: GM65 scanner in UART Sensing Mode auto-triggers on barcode presence; ESP32 verifies the encrypted token and actuates the door strike relay.",
              "Offline Continuity: Access events are timestamped via hardware RTC (synced with NTP when online), buffered to local flash during outages, and batch-synced automatically upon reconnect.",
              "Remote Fleet Operations: Supports ACK-confirmed MQTT remote door commands, Configuration QR field provisioning, and Over-the-Air (OTA) firmware updates.",
            ],
          },
        ],
        specs: [
          ["Main MCU", "ESP32 (Dual-Core, Wi-Fi)"],
          ["Optical Reader", "GM65 QR Scanner (UART Sensing Mode)"],
          ["Authentication", "Encrypted QR Token Verification + Config QR"],
          ["Remote & Sync", "MQTT Door Control (ACK) · HW RTC + NTP"],
          ["Maintenance", "Offline Flash Batch Sync · OTA Updates"],
        ],
      },
      tr: {
        title: "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
        meta: "ÇözümTR Ödeme Sistemleri, Eskişehir · 20 Günlük Staj · Ağu – Eyl 2026",
        overview:
          "20 günlük gömülü sistemler stajı süresince mevcut bir QR prototipini sahada yönetilebilir, bağımsız bir ESP32 geçiş kontrol ünitesine dönüştürdüm; donanım yenileme, şirket içi PCB üretimi ve 7 modüllü C/C++ yazılımı uçtan uca tamamladım.",
        sections: [
          {
            heading: "Donanım ve Kart Üretimi",
            items: [
              "Kontrol kartı ESP32 etrafında yeniden tasarlandı; güç katı, röle sürüş devresi ve mekanik kutu bileşenleri seçildi.",
              "Şematik çizimi ve PCB yönlendirmesi sıfırdan yapıldı.",
              "Prototip kart toner/aseton transfer yöntemiyle şirket içinde basılıp dizildi.",
            ],
          },
          {
            heading: "7 Modüllü C/C++ Yazılım Mimarisi",
            items: [
              "Yazılım; optik okuma, güvenlik, haberleşme, depolama, saat, kurulum ve güncelleme sorumluluklarıyla 7 ayrı C/C++ modülüne ayrıldı.",
              "Erişim Akışı: UART Sensing Mode'daki GM65 okuyucu QR algıladığında ESP32 şifreli jetonu doğrular ve kapı rölesini sürer.",
              "Çevrimdışı Süreklilik: Ağ kesintilerinde olaylar donanımsal RTC (NTP senkronlu) zaman damgasıyla yerel flash bellekte biriktirilir ve bağlantı dönünce toplu aktarılır.",
              "Uzaktan Yönetim: ACK onaylı MQTT kapı açma komutları, Kurulum QR kodu ile yapılandırma ve OTA uzaktan yazılım güncelleme desteği eklendi.",
            ],
          },
        ],
        specs: [
          ["Ana MCU", "ESP32 (Çift Çekirdek, Wi-Fi)"],
          ["Optik Okuyucu", "GM65 QR Okuyucu (UART Sensing Mode)"],
          ["Doğrulama", "Şifreli QR Token + Kurulum QR'ı"],
          ["Uzaktan & Saat", "ACK Onaylı MQTT · Donanımsal RTC + NTP"],
          ["Bakım", "Çevrimdışı Flash Tampon · OTA Güncelleme"],
        ],
      },
    },

    "piezo-wheels": {
      code: "PRJ-04",
      en: {
        title: "Energy-Generating Wheels & Road Anomaly Detection",
        meta: "Independent & University R&D · Aug 2021 – Present",
        overview:
          "Dual-function hardware concept embedding piezoelectric transducer arrays between tire layers: mechanical tire deformation generates usable electrical energy while the same voltage waveform acts as a real-time road-surface anomaly sensor.",
        sections: [
          {
            heading: "Prototype & Signal Validation",
            items: [
              "Built bench test rigs and a functional bicycle wheel prototype instrumented with 12 piezoelectric pairs per wheel.",
              "Designed MOSFET, DC-DC conversion, and BMS conditioning stages to harvest pulse energy into storage.",
              "In early-stage bicycle prototype trials, distinguishing potholes from speed bumps using raw piezo deformation pulses reached ~60% classification accuracy.",
            ],
          },
          {
            heading: "Intellectual Property Record",
            items: [
              "Granted Registered Utility Model TR 2025 000143 Y by TÜRKPATENT (Issued September 21, 2026; applicant: Eskişehir Osmangazi University).",
              "Filed a separate patent application via ePATS on November 23, 2026 specifically covering tire-integrated piezoelectric energy generation combined with ADC-sampled road anomaly detection.",
            ],
          },
        ],
        specs: [
          ["Transducer Layout", "12 Piezo Pairs / Wheel (Tire-Integrated)"],
          ["Anomaly Trial", "Bicycle Prototype (~60% Pothole vs. Bump)"],
          ["Power Stage", "MOSFET · DC-DC Converter · BMS"],
          ["Utility Model", "TR 2025 000143 Y (Issued Sep 21, 2026)"],
          ["Patent Filing", "ePATS Patent Application (Filed Nov 23, 2026)"],
        ],
      },
      tr: {
        title: "Enerji Üreten Tekerlekler ve Yol Anomalisi Tespiti",
        meta: "Ar-Ge ve Fikri Mülkiyet · Ağu 2021 – Devam Ediyor",
        overview:
          "Lastik katmanları arasına yerleştirilen piezoelektrik elemanlarla sürüş sırasındaki mekanik deformasyondan elektrik enerjisi üretirken, aynı elektriksel sinyali yol yüzeyi anomalilerini (çukur, kasis vb.) algılamak için kullanan çift amaçlı sistem.",
        sections: [
          {
            heading: "Prototip ve Deney Sonuçları",
            items: [
              "Laboratuvar test düzenekleri ve tekerlek başına 12 piezoelektrik çifti içeren çalışır bisiklet prototipi üretildi.",
              "Üretilen darbe enerjisini depolamak için MOSFET, DC-DC dönüştürücü ve BMS güç düzenleme katları tasarlandı.",
              "Erken aşama bisiklet prototipi sürüşlerinde çukur ve kasis ayrımında ~%60 doğruluk oranına ulaşıldı.",
            ],
          },
          {
            heading: "Fikri Mülkiyet Kayıtları",
            items: [
              "TÜRKPATENT Faydalı Model Tescili: TR 2025 000143 Y (21 Eylül 2026 tarihinde Eskişehir Osmangazi Üniversitesi adına tescil edildi).",
              "ePATS Patent Başvurusu: 23 Kasım 2026 tarihinde lastik içi piezoelektrik enerji üretimi ve ADC tabanlı yol anomalisi tespit sistemi için ayrı patent başvurusu yapıldı.",
            ],
          },
        ],
        specs: [
          ["Sensör Yerleşimi", "12 Piezo Çifti / Tekerlek (Lastik İçi)"],
          ["Prototip Deneyi", "Bisiklet Düzeneği (~%60 Çukur/Kasis Ayrımı)"],
          ["Güç Katı", "MOSFET · DC-DC Dönüştürücü · BMS"],
          ["Faydalı Model", "TR 2025 000143 Y (Tescil: 21 Eyl 2026)"],
          ["Patent Başvurusu", "ePATS Patent Başvurusu (23 Kas 2026)"],
        ],
      },
    },

    piaroute: {
      code: "PRJ-05",
      en: {
        title: "Piaroute: Hazard-Aware Navigation & Road Anomaly App",
        meta: "Pre-Launch Mobile App & AWS Cloud Backend · $5,000 AWS Activate Credits · 2026",
        overview:
          "Software platform built to turn crowd-reported (and eventually wheel-sensor-detected) road hazards into practical, hazard-aware routing. Currently in pre-launch testing with an open waitlist at piaroute.com/waitlist.",
        sections: [
          {
            heading: "Routing & Verification Mechanics",
            items: [
              "Computes and compares alternate paths on OpenStreetMap across car, transit, bicycle, and walking modes, surfacing travel time, distance, and hazard count trade-offs.",
              "Manual photo reporting uses a 1–5 severity grading scale; newly reported pins start orange and transition to verified green after 3-user confirmation.",
              "Cloud ingestion and map processing infrastructure supported by $5,000 in AWS Activate credits.",
            ],
          },
          {
            heading: "KVKK Privacy & Hardware Roadmap",
            items: [
              "Applies KVKK-compliant privacy sanitization before upload: automatic face/license-plate blurring and full EXIF metadata stripping, paired with explicit user consent.",
              "Architected to ingest automated anomaly telemetry from our tire-integrated piezoelectric sensor hardware following ongoing R&D.",
            ],
          },
        ],
        specs: [
          ["Status", "Pre-Launch Testing & Open Waitlist (piaroute.com/waitlist)"],
          ["Cloud Backing", "$5,000 AWS Activate Credits"],
          ["Map & Routing", "OpenStreetMap Multi-Modal (Car, Transit, Bike, Walk)"],
          ["Validation", "1–5 Severity Scale · 3-User Pin Consensus"],
          ["Privacy Controls", "KVKK Consent · Face/Plate Blur · EXIF Strip"],
        ],
      },
      tr: {
        title: "Piaroute: Tehlike Farkındalıklı Navigasyon Uygulaması",
        meta: "Ön Lansman Mobil Uygulama & AWS Altyapısı · $5.000 AWS Kredisi · 2026",
        overview:
          "Kullanıcı bildirimlerini (ve devam eden Ar-Ge sonrası tekerlek sensör verilerini) tehlike farkındalıklı navigasyona dönüştüren platform. Şu anda piaroute.com/waitlist üzerinden ön kayıt ve test sürecinde.",
        sections: [
          {
            heading: "Rota Hesaplama ve Doğrulama",
            items: [
              "OpenStreetMap üzerinde araç, toplu taşıma, bisiklet ve yaya modları için alternatif rotaları süre, mesafe ve raporlanan tehlike sayısına göre karşılaştırır.",
              "Manuel fotoğraf bildirimleri 1–5 şiddet ölçeğiyle girilir; yeni pinler turuncu olarak başlar ve 3 kullanıcı doğrulamasıyla onaylı (yeşil) duruma geçer.",
              "Bulut veri toplama ve harita işleme altyapısı $5.000 AWS Activate kredisiyle desteklenmektedir.",
            ],
          },
          {
            heading: "KVKK Gizliliği ve Donanım Entegrasyonu",
            items: [
              "Yükleme öncesinde KVKK uyumlu gizlilik adımları uygulanır: yüz/plaka bulanıklaştırma, EXIF üst veri temizliği ve açık rıza onayı.",
              "Devam eden Ar-Ge sonrasında lastik içi piezoelektrik sensör donanımından otomatik anomali verisi alacak şekilde tasarlandı.",
            ],
          },
        ],
        specs: [
          ["Durum", "Ön Lansman & Bekleme Listesi (piaroute.com/waitlist)"],
          ["Bulut Desteği", "$5.000 AWS Activate Kredisi"],
          ["Harita Motoru", "OpenStreetMap (Araç, Toplu Taşıma, Bisiklet, Yaya)"],
          ["Doğrulama", "1–5 Şiddet Ölçeği · 3 Kullanıcı Onayı"],
          ["Gizlilik", "KVKK Açık Rıza · Yüz/Plaka Bulanıklaştırma · EXIF Temizliği"],
        ],
      },
    },

    "accident-prevention": {
      code: "PRJ-06",
      en: {
        title: "Dual-MCU AI Accident Prevention Prototype",
        meta: "Team Lead (3-Person Engineering Team) · Jan – Jun 2025",
        overview:
          "Led a 3-person team to build a modular vehicle hazard-detection prototype splitting edge computer vision from real-time ultrasonic ranging across two microcontrollers.",
        sections: [
          {
            heading: "Architecture & Sensor Fusion",
            items: [
              "Split compute responsibilities between an ESP32-CAM running edge vision/ML inference (TensorFlow Lite & OpenCV) and an ATmega2560 handling deterministic ultrasonic distance sensing and chassis I/O.",
              "Implemented structured UART/SPI inter-MCU communication links designed for modular integration into vehicle control buses.",
              "Fused camera hazard classification with ultrasonic proximity checks to reduce false positives under changing illumination.",
            ],
          },
          {
            heading: "Controlled Lab Validation",
            items: [
              "Tested across varying obstacle distances and indoor lighting scenarios on a wheeled lab prototype platform.",
              "Recorded 85% hazard detection accuracy across controlled indoor prototype test runs.",
            ],
          },
        ],
        specs: [
          ["Role", "Team Lead (3-Person Engineering Team)"],
          ["Microcontrollers", "ESP32-CAM + ATmega2560"],
          ["Inter-MCU Bus", "UART / SPI (Modular Bus Interface)"],
          ["Vision & ML", "TensorFlow Lite · OpenCV · Sensor Fusion"],
          ["Measured Result", "85% Hazard Detection Accuracy (Controlled Indoor)"],
        ],
      },
      tr: {
        title: "Çift MCU'lu Yapay Zeka Tabanlı Kaza Önleme Prototipi",
        meta: "Takım Lideri (3 Kişilik Mühendislik Ekibi) · Oca – Haz 2025",
        overview:
          "3 kişilik ekibe liderlik ederek kamera tabanlı görüntü işleme ile gerçek zamanlı ultrasonik mesafe ölçümünü iki mikrodenetleyiciye paylaştıran modüler engel tespit prototipi geliştirdik.",
        sections: [
          {
            heading: "Mimari ve Sensör Füzyonu",
            items: [
              "Görüntü işleme/ML çıkarımı (TensorFlow Lite & OpenCV) ESP32-CAM üzerinde, deterministik ultrasonik mesafe ölçümü ve sürüş I/O yönetimi ATmega2560 üzerinde ayrıştırıldı.",
              "Araç kontrol veriyollarına modüler entegrasyona uygun UART/SPI mikrodenetleyici haberleşme arayüzleri kuruldu.",
              "Değişken ışık koşullarında yanlış alarmları azaltmak için kamera sınıflandırması ultrasonik yakınlık verisiyle birleştirildi.",
            ],
          },
          {
            heading: "Laboratuvar Test Sonuçları",
            items: [
              "Tekerlekli laboratuvar prototipinde farklı engel mesafeleri ve iç mekan aydınlatma koşullarında test edildi.",
              "Kontrollü kapalı alan/laboratuvar denemelerinde %85 tehlike algılama doğruluğu kaydedildi.",
            ],
          },
        ],
        specs: [
          ["Rol", "Takım Lideri (3 Kişilik Ekip)"],
          ["Mikrodenetleyiciler", "ESP32-CAM + ATmega2560"],
          ["Haberleşme", "UART / SPI (Modüler Arayüz)"],
          ["Görüntü & ML", "TensorFlow Lite · OpenCV · Sensör Füzyonu"],
          ["Test Sonucu", "%85 Tehlike Tespit Doğruluğu (Kontrollü Lab)"],
        ],
      },
    },
  };

  // --------------------------------------------------------------------------
  // State
  // --------------------------------------------------------------------------
  let currentLang = localStorage.getItem("kadir_lang") || "en";
  let currentTheme = localStorage.getItem("kadir_theme") || "light";
  let openProjectId = null;

  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("langToggle");
  const themeToggleBtn = document.getElementById("themeToggle");
  const drawer = document.getElementById("dossierDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerCode = document.getElementById("drawerCode");
  const drawerBody = document.getElementById("drawerBody");
  const drawerClose = document.getElementById("drawerClose");

  // --------------------------------------------------------------------------
  // Apply Theme
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", currentTheme);
    localStorage.setItem("kadir_theme", currentTheme);
    updateThemeButtonLabel();
  }

  function updateThemeButtonLabel() {
    if (!themeToggleBtn) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    themeToggleBtn.textContent =
      currentTheme === "dark" ? dict["ctrl.themeLight"] : dict["ctrl.themeDark"];
  }

  // --------------------------------------------------------------------------
  // Apply Language
  // --------------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang === "tr" ? "tr" : "en";
    htmlEl.setAttribute("lang", currentLang);
    localStorage.setItem("kadir_lang", currentLang);

    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    if (langToggleBtn) {
      langToggleBtn.querySelectorAll("[data-lang-opt]").forEach((span) => {
        span.classList.toggle(
          "is-active",
          span.getAttribute("data-lang-opt") === currentLang
        );
      });
    }

    updateThemeButtonLabel();

    if (openProjectId) {
      renderDrawer(openProjectId);
    }
  }

  // --------------------------------------------------------------------------
  // Category Filter
  // --------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectEntries = document.querySelectorAll(".project-entry");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      projectEntries.forEach((entry) => {
        const cats = (entry.getAttribute("data-category") || "").split(" ");
        const show = target === "all" || cats.includes(target);
        entry.classList.toggle("is-hidden", !show);
      });
    });
  });

  // --------------------------------------------------------------------------
  // Technical Notes Drawer
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDrawer(projectId) {
    const record = DOSSIERS[projectId];
    if (!record) return;
    const data = record[currentLang] || record.en;

    drawerCode.textContent = record.code;

    const sectionsHtml = data.sections
      .map(
        (sec) => `
      <div class="drawer-section">
        <h3>${escapeHtml(sec.heading)}</h3>
        <ul class="drawer-list">
          ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("");

    const specsHeading = currentLang === "tr" ? "Teknik Özellikler" : "Specifications";
    const specsHtml = `
      <div class="drawer-section">
        <h3>${specsHeading}</h3>
        <dl class="drawer-kv">
          ${data.specs
            .map(
              ([k, v]) =>
                `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`
            )
            .join("")}
        </dl>
      </div>
    `;

    drawerBody.innerHTML = `
      <h2 id="drawerTitle">${escapeHtml(data.title)}</h2>
      <p class="drawer-meta">${escapeHtml(data.meta)}</p>
      <p>${escapeHtml(data.overview)}</p>
      ${sectionsHtml}
      ${specsHtml}
    `;
  }

  function openDrawer(projectId) {
    if (!DOSSIERS[projectId]) return;
    openProjectId = projectId;
    renderDrawer(projectId);
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    drawerClose.focus();
  }

  function closeDrawer() {
    openProjectId = null;
    backdrop.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDrawer(btn.getAttribute("data-open-project"));
    });
  });

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openProjectId) {
      closeDrawer();
    }
  });

  // --------------------------------------------------------------------------
  // Copy Email Button
  // --------------------------------------------------------------------------
  const copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const value = copyBtn.getAttribute("data-copy");
      if (!value) return;
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = dict["btn.copied"];
        setTimeout(() => {
          copyBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en)["btn.copy"];
        }, 1800);
      } catch (_) {
        // Fallback for restricted clipboard contexts
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        copyBtn.textContent = dict["btn.copied"];
        setTimeout(() => {
          copyBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en)["btn.copy"];
        }, 1800);
      }
    });
  }

  // --------------------------------------------------------------------------
  // Progressive Photo Detection on Figure Plates
  // If user drops matching JPG/PNG into assets/images/, show Photo + Schematic toggle
  // --------------------------------------------------------------------------
  function initFigurePhotos() {
    document.querySelectorAll(".figure-plate[data-photo-src]").forEach((plate) => {
      const src = plate.getAttribute("data-photo-src");
      const alt = plate.getAttribute("data-photo-alt") || "";
      if (!src) return;

      const probe = new Image();
      probe.onload = () => {
        const stage = plate.querySelector(".figure-stage");
        const bar = plate.querySelector(".figure-bar");
        const svg = stage ? stage.querySelector("svg") : null;
        if (!stage || !bar || !svg) return;

        const img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        img.className = "plate-photo";
        stage.appendChild(img);
        svg.style.display = "none";

        const wrap = document.createElement("div");
        wrap.className = "figure-bar-actions";

        const photoBtn = document.createElement("button");
        photoBtn.type = "button";
        photoBtn.className = "fig-switch is-active";
        photoBtn.textContent = "PHOTO";

        const diagBtn = document.createElement("button");
        diagBtn.type = "button";
        diagBtn.className = "fig-switch";
        diagBtn.textContent = "DIAGRAM";

        photoBtn.addEventListener("click", () => {
          img.style.display = "block";
          svg.style.display = "none";
          photoBtn.classList.add("is-active");
          diagBtn.classList.remove("is-active");
        });

        diagBtn.addEventListener("click", () => {
          img.style.display = "none";
          svg.style.display = "block";
          diagBtn.classList.add("is-active");
          photoBtn.classList.remove("is-active");
        });

        wrap.appendChild(photoBtn);
        wrap.appendChild(diagBtn);
        bar.appendChild(wrap);
      };
      probe.src = src;
    });
  }

  // --------------------------------------------------------------------------
  // Event Listeners & Init
  // --------------------------------------------------------------------------
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "tr" : "en");
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light");
    });
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initFigurePhotos();
})();

/* ==========================================================================
   Kadir Önay — Portfolio Interactions
   EN/TR i18n, Theme toggle, PCB/Competition/QR/IP switchers,
   Project filters, Technical Breakdown + Engineering Notes drawer,
   Full-res Lightbox (images + certificate/proof pills), Copy email.
   ========================================================================== */

(function () {
  "use strict";

  const TRANSLATIONS = {
    en: {
      skip: "Skip to content",
      "nav.work": "Work",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.research": "IP & Education",
      "nav.contact": "Contact",
      "nav.pdf": "PDF ↓",
      "hero.kicker": "Electrical & Electronics Engineering · Eskişehir, Türkiye",
      "hero.title": "Power electronics, motor drives, and embedded systems.",
      "hero.lead":
        "I'm Kadir Önay, an Electrical & Electronics Engineering student at ESOGÜ. I design hardware from schematic and PCB layout through C/C++ firmware to bench and track validation—including a 72 V / 100 A BLDC inverter raced at Shell Eco-marathon Europe, standalone ESP32 boards, and patented piezoelectric wheel prototypes.",
      "hero.ctaWork": "Explore projects",
      "hero.ctaPdf": "Download Portfolio PDF ↓",
      "hero.capTrack": "Silesia Ring, Poland · Shell Eco-marathon '26",
      "hero.capPcb": "72 V / 100 A BLDC Inverter PCB",
      "hl.bldc": "Custom 3-phase BLDC driver, 20 kHz FOC",
      "hl.shellDesc": "Shell Eco-marathon '26 · 25th Place, Poland",
      "hl.teknoVal": "3rd Place",
      "hl.teknoDesc": "Teknofest 2025 Efficiency Challenge EV",
      "hl.ipDesc": "Registered Utility Model & Patent Application",
      "work.eyebrow": "Selected Work",
      "work.title": "Hardware, firmware, and field validation.",
      "filter.all": "All",
      "filter.power": "Power & EV",
      "filter.embedded": "Embedded",
      "filter.rd": "R&D & App",
      "btn.details": "Technical breakdown & design notes →",
      "btn.protocol": "Bench, scrutineering & field notes →",
      "btn.close": "Close",
      "btn.copy": "Copy",
      "btn.copied": "Copied",
      "btn.viewCert": "View Certificate ↗",
      "btn.viewFiling": "View Filing Receipt ↗",
      "btn.certShort": "Certificate ↗",
      "btn.readPaper": "Read on Academia.edu ↗",
      "btn.selectionShort": "Acceptance ↗",
      "p1.topLabel": "Top Layer · STM32F103 & Flyback SMPS",
      "p1.bottomLabel": "Bottom Layer · 3-Phase IRF4668 Inverter Bridge",
      "p1.schematicLabel": "Full Schematic · EasyEDA REV 1.0 (AMC3302 + MCP2551)",
      "p1.btnTop": "Top",
      "p1.btnBottom": "Bottom",
      "p1.btnSchematic": "Schematic",
      "p1.role": "Motor Driver Captain · Sep 2024 – Jul 2026",
      "p1.title": "72 V / 100 A 3-Phase BLDC Motor Driver",
      "p1.desc":
        "Designed a custom 3-phase electric vehicle inverter PCB, full schematic, and bare-metal C control firmware from scratch. Combines an IRF4668 MOSFET bridge and heavy-copper power busbars with a flyback isolated SMPS, AMC3302 isolated per-phase shunt sensing for FOC, opto-isolated Hall inputs, MCP2551 CAN, and ACS770 DC bus protection.",
      "p2.shellLabel": "Silesia Ring, Poland · 37.86 km/kWh",
      "p2.teknoLabel": "Teknofest 2025 · 3rd Place & Visual Design Award",
      "p2.certLabel": "Official Result · 37.86 km/kWh · 25th Place",
      "p2.btnShell": "Shell '26",
      "p2.btnTekno": "Teknofest '25",
      "p2.btnCert": "Certificate",
      "p2.title": "Competition Validation: Teknofest & Silesia Ring",
      "p2.desc":
        "Validated our custom STM32F103C8T6 motor driver and closed-loop firmware under international scrutineering and race conditions. Placed 3rd nationally at Teknofest 2025 Efficiency Challenge, then passed full technical inspection at Silesia Ring, Poland—recording 37.86 km/kWh (25th place in Prototype Battery-Electric) as the only Turkish team to finish the track among 134 teams from 28 countries.",
      "p2.f1Title": "Teknofest 2025",
      "p2.f1Desc": "3rd Place Nationally · Visual Design Award",
      "p2.f2Title": "Shell Eco-marathon '26",
      "p2.f2Desc": "37.86 km/kWh · 25th Place · 134 teams",
      "p3.pcbLabel": "In-House Etched PCB · V1.0.5",
      "p3.benchLabel": "Bench Prototype · Live Lock & Relay Test",
      "p3.schemLabel": "Schematic · LM2596, DS3231KM, GM65",
      "p3.btnPcb": "PCB",
      "p3.btnBench": "Bench",
      "p3.btnSchem": "Schematic",
      "p3.period": "Aug – Sep 2026",
      "p3.title": "Standalone ESP32 QR Access Control Unit",
      "p3.desc":
        "Converted an existing QR prototype into a standalone ESP32 access controller during a 20-day internship. Built from breadboard test with electric door strike and transformer to full schematic (LM2596, AMS1117, DS3231KM, GM65), in-house toner/acetone etched PCB, and 7-module C/C++ firmware with offline flash buffering, MQTT ACK, and OTA.",
      "p3.chipPcb": "In-House PCB",
      "p4.btnUtility": "Utility Model",
      "p4.btnPatent": "Patent Filing",
      "p4.org": "R&D & Intellectual Property",
      "p4.period": "Aug 2021 – Present",
      "p4.title": "Energy-Generating Wheels & Road Anomaly Detection",
      "p4.desc":
        "Embeds 12 piezoelectric pairs per wheel inside tire layers to harvest energy from deformation while sensing road-surface anomalies. Built bench rigs and a bicycle prototype reaching ~60% pothole vs. speed-bump distinction. Granted Utility Model TR 2025 000143 Y and filed a separate patent application in Nov 2026.",
      "p5.title": "Piaroute: Hazard-Aware Navigation App",
      "p5.desc":
        "Pre-launch road-anomaly reporting and navigation platform backed by $5,000 in AWS Activate credits. Compares alternate OpenStreetMap routes across car, transit, bike, and walking modes, applies KVKK face/plate blurring and EXIF stripping, and is designed to pair with our wheel sensor hardware after R&D.",
      "p5.chipVerify": "3-User Verification",
      "p5.chipKvkk": "KVKK Blur & EXIF Strip",
      "p6.org": "Team Lead (3-Person Team)",
      "p6.period": "Jan – Jun 2025",
      "p6.title": "AI-Based Accident Prevention Prototype",
      "p6.desc":
        "Led a 3-person team building a dual-MCU (ESP32-CAM + ATmega2560) prototype combining camera inference (TensorFlow Lite, OpenCV) with ultrasonic distance sensing over UART/SPI links. Recorded 85% hazard detection accuracy across varying obstacle distances and lighting in controlled indoor runs.",
      "p6.chipAcc": "85% Lab Accuracy",
      "exp.eyebrow": "Experience",
      "exp.title": "Internships, industrial automation, and shop-floor work.",
      "exp.sub":
        "From embedded PCB design to commissioning 20+ production machines and operating CNC lines (2023–2026).",
      "exp.d1": "Aug 2026 – Sep 2026",
      "exp.d2": "Jan 2026 – Feb 2026",
      "exp.d3": "Jun 2025 – Aug 2025",
      "exp.d4": "Jul 2024 – Sep 2024",
      "exp.d5": "Jun 2023 – Nov 2023",
      "exp.r1Role": "Embedded Systems Intern",
      "exp.r1Desc":
        "Converted a QR prototype into a standalone ESP32 access control unit; redesigned hardware/PCB in-house and built 7-module C/C++ firmware with MQTT ACK, RTC-NTP sync, offline flash buffering, and OTA updates.",
      "exp.p1Pcb": "Etched PCB Photo ↗",
      "exp.p1Bench": "Bench Setup ↗",
      "exp.r2Role": "Electrical & Electronics Intern",
      "exp.r2Desc":
        "Commissioned electrical panels and PLC automation for 20+ production machines (synchronous, asynchronous, and servo drives); built MOSFET/TRIAC test circuits and reduced average MTTR by ~5%.",
      "exp.p2Floor": "Production Floor ↗",
      "exp.p2Bench": "Drive Fault Teardown ↗",
      "exp.r3Role": "CNC Machine Operator",
      "exp.r3Desc":
        "Prepared AutoCAD and DeskCNC drawings, tuned CNC toolpaths, and supported production setup and machine fault checks.",
      "exp.r4Role": "CNC Machine Operator",
      "exp.r4Desc":
        "Handled CAD/CAM nesting and cutting parameters to reduce scrap while maintaining tight dimensional tolerances.",
      "exp.r5Role": "Maintenance & Repair Operator",
      "exp.r5Desc":
        "Diagnosed mechanical and electrical faults on shop-floor equipment and logged recurring issues to streamline maintenance.",
      "skills.eyebrow": "Technical Stack",
      "skills.title": "Core engineering capabilities.",
      "skills.sub":
        "Tools, topologies, and hardware workflows applied across bench, factory floor, and track.",
      "skills.d1": "Embedded & Cloud",
      "skills.d1Desc":
        "Bare-metal and modular C/C++ firmware across ARM Cortex-M and Wi-Fi microcontrollers.",
      "skills.d2": "Power Electronics",
      "skills.d2Desc":
        "High-current switching stages, galvanic isolation, and precision current measurement.",
      "skills.d3": "Motor Control",
      "skills.d3Desc":
        "Closed-loop 3-phase electric vehicle traction drives tested on dyno and race track.",
      "skills.d4": "PCB, CAD & Industrial",
      "skills.d4Desc":
        "Full schematic-to-fabrication workflow plus factory PLC and drive commissioning.",
      "ip.eyebrow": "Credentials",
      "ip.title": "Intellectual property, research, and education.",
      "ip.subIp": "Intellectual Property & Publication",
      "ip.umTitle": "Registered Utility Model — Energy-Generating Wheel System",
      "ip.umDesc": "Issued by TÜRKPATENT on September 21, 2026 (Eskişehir Osmangazi University).",
      "ip.patTag": "Patent Application · Nov 2026",
      "ip.patTitle": "Tire-Integrated Piezoelectric Energy Generation & Road Anomaly Detection",
      "ip.patDesc":
        "Filed via ePATS on November 23, 2026 covering tire-embedded harvesting and ADC-based road anomaly detection.",
      "ip.pubTag": "Literature Review · ResearchGate & Academia.edu",
      "ip.pubDesc":
        "Compares energy conversion efficiency, Curie temperature, and environmental impact across piezoelectric materials.",
      "ip.subEdu": "Education",
      "ip.degTitle": "B.Sc. in Electrical and Electronics Engineering",
      "ip.gpa": "Expected June 2027 · GPA 2.91 / 4.00",
      "ip.c1": "Power Electronics & Switching Converters",
      "ip.c2": "Electrical Machines & Industrial Drives",
      "ip.c3": "Microcontrollers & Embedded C",
      "ip.c4": "Digital Control Systems & Circuit Analysis",
      "ip.subTrain": "Certificates & Training Programs",
      "ip.t2Sub": "Esas Social / Berlitz · Selected among ~5,000 applicants",
      "ip.t2Date": "Apr 2026 – Present",
      "ip.t4Date": "Aug 2025",
      "contact.eyebrow": "Contact",
      "contact.title": "Let's talk engineering.",
      "contact.lead":
        "Open to internships, R&D collaborations, and engineering roles in power electronics, motor drives, and embedded systems.",
      "contact.email": "Email",
      "contact.phone": "Phone",
      "footer.right": "Electrical & Electronics Engineering Portfolio",
    },

    tr: {
      skip: "İçeriğe geç",
      "nav.work": "Projeler",
      "nav.experience": "Deneyim",
      "nav.skills": "Yetkinlikler",
      "nav.research": "Patent & Eğitim",
      "nav.contact": "İletişim",
      "nav.pdf": "PDF ↓",
      "hero.kicker": "Elektrik-Elektronik Mühendisliği · Eskişehir, Türkiye",
      "hero.title": "Güç elektroniği, motor sürücüler ve gömülü sistemler.",
      "hero.lead":
        "Ben Kadir Önay, ESOGÜ Elektrik-Elektronik Mühendisliği öğrencisiyim. Şematik ve PCB tasarımından C/C++ gömülü yazılıma, tezgah testinden pist doğrulamasına kadar donanım geliştiriyorum — Shell Eco-marathon Avrupa'da yarışan 72 V / 100 A BLDC inverter, bağımsız ESP32 kartları ve tescilli piezoelektrik tekerlek prototipleri dahil.",
      "hero.ctaWork": "Projeleri incele",
      "hero.ctaPdf": "Portfolyo PDF İndir ↓",
      "hero.capTrack": "Silesia Ring, Polonya · Shell Eco-marathon '26",
      "hero.capPcb": "72 V / 100 A BLDC İnverter PCB",
      "hl.bldc": "Özel 3 fazlı BLDC sürücü, 20 kHz FOC",
      "hl.shellDesc": "Shell Eco-marathon '26 · 25.'lik, Polonya",
      "hl.teknoVal": "Türkiye 3.'lüğü",
      "hl.teknoDesc": "Teknofest 2025 Efficiency Challenge EV",
      "hl.ipDesc": "Tescilli Faydalı Model & Patent Başvurusu",
      "work.eyebrow": "Seçili Çalışmalar",
      "work.title": "Donanım, gömülü yazılım ve saha doğrulaması.",
      "filter.all": "Tümü",
      "filter.power": "Güç & EV",
      "filter.embedded": "Gömülü",
      "filter.rd": "Ar-Ge & Uygulama",
      "btn.details": "Teknik detaylar ve saha notları →",
      "btn.protocol": "Test, teknik kontrol ve saha notları →",
      "btn.close": "Kapat",
      "btn.copy": "Kopyala",
      "btn.copied": "Kopyalandı",
      "btn.viewCert": "Belgeyi Gör ↗",
      "btn.viewFiling": "Başvuru Alındısı ↗",
      "btn.certShort": "Sertifika ↗",
      "btn.readPaper": "Academia.edu'da Oku ↗",
      "btn.selectionShort": "Kabul Belgesi ↗",
      "p1.topLabel": "Üst Katman · STM32F103 & Flyback SMPS",
      "p1.bottomLabel": "Alt Katman · 3 Fazlı IRF4668 İnverter Köprüsü",
      "p1.schematicLabel": "Tam Şematik · EasyEDA REV 1.0 (AMC3302 + MCP2551)",
      "p1.btnTop": "Üst",
      "p1.btnBottom": "Alt",
      "p1.btnSchematic": "Şematik",
      "p1.role": "Motor Sürücü Kaptanı · Eyl 2024 – Tem 2026",
      "p1.title": "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
      "p1.desc":
        "Yarışma elektrikli aracımız için 3 fazlı BLDC inverter PCB'sini, tam şematiğini ve C kontrol yazılımını sıfırdan geliştirdim. IRF4668 MOSFET köprüsü ve kalın bakır baraları; izoleli flyback SMPS, FOC için AMC3302 izoleli şönt ölçümü, opto-izoleli Hall girişleri, MCP2551 CAN ve ACS770 DC bara korumasıyla birleştirir.",
      "p2.shellLabel": "Silesia Ring, Polonya · 37.86 km/kWh",
      "p2.teknoLabel": "Teknofest 2025 · Türkiye 3.'lüğü & Görsel Tasarım Ödülü",
      "p2.certLabel": "Resmi Sonuç · 37.86 km/kWh · 25.'lik",
      "p2.btnShell": "Shell '26",
      "p2.btnTekno": "Teknofest '25",
      "p2.btnCert": "Sertifika",
      "p2.title": "Yarışma Doğrulaması: Teknofest & Silesia Ring",
      "p2.desc":
        "Özel STM32F103C8T6 motor sürücümüzü ve kapalı çevrim yazılımımızı uluslararası teknik kontrol ve pist koşullarında doğruladık. Teknofest 2025 Efficiency Challenge'da Türkiye 3.'sü olduk; ardından Polonya Silesia Ring'de 28 ülkeden 134 takım arasında 37.86 km/kWh ile 25. olarak 2026'da pisti tamamlayan tek Türk takımı olduk.",
      "p2.f1Title": "Teknofest 2025",
      "p2.f1Desc": "Türkiye 3.'lüğü · Görsel Tasarım Ödülü",
      "p2.f2Title": "Shell Eco-marathon '26",
      "p2.f2Desc": "37.86 km/kWh · 25.'lik · 134 takım",
      "p3.pcbLabel": "Atölye Üretimi Bakır PCB · V1.0.5",
      "p3.benchLabel": "Tezgah Prototipi · Canlı Kilit & Röle Testi",
      "p3.schemLabel": "Şematik · LM2596, DS3231KM, GM65",
      "p3.btnPcb": "PCB",
      "p3.btnBench": "Tezgah",
      "p3.btnSchem": "Şematik",
      "p3.period": "Ağu – Eyl 2026",
      "p3.title": "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
      "p3.desc":
        "20 günlük stajda mevcut QR prototipini bağımsız ESP32 geçiş kontrol cihazına dönüştürdüm. Elektrikli kilit ve trafolu breadboard testinden tam şematiğe (LM2596, AMS1117, DS3231KM, GM65), toner/aseton transferiyle üretilen bakır PCB'ye ve çevrimdışı kayıt, MQTT ACK ve OTA destekli 7 modüllü C/C++ yazılıma kadar tamamladım.",
      "p3.chipPcb": "Atölye İçi PCB",
      "p4.btnUtility": "Faydalı Model",
      "p4.btnPatent": "Patent Başvurusu",
      "p4.org": "Ar-Ge & Fikri Mülkiyet",
      "p4.period": "Ağu 2021 – Devam Ediyor",
      "p4.title": "Enerji Üreten Tekerlekler & Yol Anomalisi Tespiti",
      "p4.desc":
        "Lastik katmanları arasına yerleştirilen tekerlek başına 12 piezoelektrik çiftle deformasyondan enerji üretirken yol anomalilerini algılar. Bisiklet prototipinde ~%60 çukur/kasis ayrımına ulaşıldı. TR 2025 000143 Y Faydalı Model tescili alındı ve Kasım 2026'da patent başvurusu yapıldı.",
      "p5.title": "Piaroute: Tehlike Farkındalıklı Navigasyon",
      "p5.desc":
        "$5.000 AWS Activate kredisiyle desteklenen ön lansman aşamasındaki yol anomalisi ve rota uygulaması. OpenStreetMap üzerinde araç, toplu taşıma, bisiklet ve yaya alternatiflerini karşılaştırır, KVKK yüz/plaka bulanıklaştırma ve EXIF temizliği uygular.",
      "p5.chipVerify": "3 Kullanıcı Onayı",
      "p5.chipKvkk": "KVKK Bulanıklaştırma & EXIF",
      "p6.org": "Takım Lideri (3 Kişilik Ekip)",
      "p6.period": "Oca – Haz 2025",
      "p6.title": "Yapay Zeka Tabanlı Kaza Önleme Prototipi",
      "p6.desc":
        "3 kişilik ekiple kamera çıkarımı (TensorFlow Lite, OpenCV) ve ultrasonik mesafe ölçümünü UART/SPI üzerinden birleştiren çift MCU'lu (ESP32-CAM + ATmega2560) prototip geliştirdik. Kontrollü iç mekan testlerinde %85 engel tespit doğruluğu elde edildi.",
      "p6.chipAcc": "%85 Lab Doğruluğu",
      "exp.eyebrow": "Deneyim",
      "exp.title": "Stajlar, endüstriyel otomasyon ve üretim sahası.",
      "exp.sub":
        "Gömülü PCB tasarımından 20+ üretim makinesinin PLC devreye alımına ve CNC operasyonuna kadar saha deneyimi (2023–2026).",
      "exp.d1": "Ağu 2026 – Eyl 2026",
      "exp.d2": "Oca 2026 – Şub 2026",
      "exp.d3": "Haz 2025 – Ağu 2025",
      "exp.d4": "Tem 2024 – Eyl 2024",
      "exp.d5": "Haz 2023 – Kas 2023",
      "exp.r1Role": "Gömülü Sistemler Stajyeri",
      "exp.r1Desc":
        "Mevcut QR prototipini bağımsız ESP32 geçiş kontrol ünitesine dönüştürdüm; kartı şirket içinde yeniden tasarlayıp MQTT ACK, RTC-NTP, çevrimdışı kayıt ve OTA destekli 7 modüllü yazılımı yazdım.",
      "exp.p1Pcb": "Bakır PCB Fotoğrafı ↗",
      "exp.p1Bench": "Tezgah Düzeneği ↗",
      "exp.r2Role": "Elektrik-Elektronik Stajyeri",
      "exp.r2Desc":
        "20+ üretim makinesinin (senkron, asenkron ve servo sürücüler) elektrik panoları ve PLC otomasyonunu devreye aldım; MOSFET/TRIAC test devreleri kurarak ortalama MTTR süresini ~%5 azalttım.",
      "exp.p2Floor": "Üretim Sahası ↗",
      "exp.p2Bench": "Sürücü Arıza İncelemesi ↗",
      "exp.r3Role": "CNC Makine Operatörü",
      "exp.r3Desc":
        "AutoCAD ve DeskCNC çizimleri hazırladım, CNC takım yollarını ayarladım ve üretim hazırlığı ile makine arıza kontrollerine destek verdim.",
      "exp.r4Role": "CNC Makine Operatörü",
      "exp.r4Desc":
        "Parça ölçü toleranslarını korurken fireyi azaltmak için CAD/CAM yerleşim (nesting) ve kesim parametrelerini yönettim.",
      "exp.r5Role": "Bakım ve Onarım Operatörü",
      "exp.r5Desc":
        "Üretim sahasındaki ekipmanların mekanik ve elektriksel arızalarını tespit edip tekrarlayan sorunları kayıt altına alarak bakım sürecini hızlandırdım.",
      "skills.eyebrow": "Teknik Yetkinlikler",
      "skills.title": "Temel mühendislik alanları.",
      "skills.sub":
        "Tezgah, fabrika sahası ve yarış pistinde aktif kullanılan araçlar ve donanım mimarileri.",
      "skills.d1": "Gömülü & Bulut",
      "skills.d1Desc":
        "ARM Cortex-M ve Wi-Fi mikrodenetleyicilerde yalın ve modüler C/C++ gömülü yazılım.",
      "skills.d2": "Güç Elektroniği",
      "skills.d2Desc":
        "Yüksek akımlı anahtarlama katları, galvanik izolasyon ve hassas akım ölçümü.",
      "skills.d3": "Motor Kontrol",
      "skills.d3Desc":
        "Dinamometre ve yarış pistinde doğrulanmış kapalı çevrim 3 fazlı elektrikli araç sürücüleri.",
      "skills.d4": "PCB, CAD & Endüstriyel",
      "skills.d4Desc":
        "Şematikten üretime PCB süreci ile fabrika PLC ve sürücü devreye alma deneyimi.",
      "ip.eyebrow": "Akademi & Patent",
      "ip.title": "Fikri mülkiyet, araştırma ve eğitim.",
      "ip.subIp": "Fikri Mülkiyet ve Yayın",
      "ip.umTitle": "Tescilli Faydalı Model — Tekerlekler İçin Bir Enerji Üretim Sistemi",
      "ip.umDesc": "TÜRKPATENT tarafından 21 Eylül 2026 tarihinde tescil edildi (Eskişehir Osmangazi Üniversitesi).",
      "ip.patTag": "Patent Başvurusu · Kas 2026",
      "ip.patTitle": "Lastik Katmanları Arasına Entegre Piezoelektrik Enerji Üretimi ve Yol Anomalisi Tespiti",
      "ip.patDesc":
        "23 Kasım 2026'da ePATS üzerinden başvuruldu; lastik içi enerji hasadı ve ADC tabanlı yol anomalisi tespitini kapsar.",
      "ip.pubTag": "Literatür Taraması · ResearchGate & Academia.edu",
      "ip.pubDesc":
        "Kuvars, PZT ve PVDF piezoelektrik malzemelerinin enerji dönüşüm verimi, Curie sıcaklığı ve çevresel etkilerini karşılaştırır.",
      "ip.subEdu": "Eğitim",
      "ip.degTitle": "Elektrik-Elektronik Mühendisliği (Lisans)",
      "ip.gpa": "Beklenen Haziran 2027 · GANO 2.91 / 4.00",
      "ip.c1": "Güç Elektroniği ve Anahtarlamalı Dönüştürücüler",
      "ip.c2": "Elektrik Makinaları ve Endüstriyel Sürücüler",
      "ip.c3": "Mikrodenetleyiciler ve Gömülü C",
      "ip.c4": "Sayısal Kontrol Sistemleri ve Devre Analizi",
      "ip.subTrain": "Sertifikalar ve Eğitim Programları",
      "ip.t2Sub": "Esas Sosyal / Berlitz · ~5.000 aday arasından seçildi",
      "ip.t2Date": "Nis 2026 – Devam",
      "ip.t4Date": "Ağu 2025",
      "contact.eyebrow": "İletişim",
      "contact.title": "İletişime geçelim.",
      "contact.lead":
        "Güç elektroniği, motor sürücüler ve gömülü sistemler alanlarında staj, Ar-Ge iş birlikleri ve mühendislik fırsatlarına açığım.",
      "contact.email": "E-posta",
      "contact.phone": "Telefon",
      "footer.right": "Elektrik-Elektronik Mühendisliği Portfolyosu",
    },
  };

  // Detailed Technical Breakdown + Engineering Notes / Trade-offs
  const DOSSIERS = {
    "ev-driver": {
      tag: "PRJ-01 · POWER ELECTRONICS",
      en: {
        title: "72 V / 100 A 3-Phase BLDC Motor Driver",
        meta: "Mavera Technology Team · Motor Driver Captain · Sep 2024 – Jul 2026",
        overview:
          "Custom electric vehicle traction inverter engineered from EasyEDA schematic capture to 2-layer heavy-copper PCB and bare-metal C firmware. Top layer hosts the STM32F103C8T6 core, isolated flyback SMPS, DC-link bulk capacitor bank, isolated phase-current amplifiers, and CAN transceiver; bottom layer carries the 3-phase IRF4668 MOSFET bridge and power busbars.",
        sections: [
          {
            heading: "Power Stage & Isolation",
            items: [
              "72 V nominal / 84 V max battery bus rated for 100 A peak current at 20 kHz switching frequency.",
              "3-phase IRF4668PBF MOSFET inverter bridge with heavy-copper power busbars and snubber/TVS protection.",
              "Dual isolated flyback SMPS topology supplying clean galvanically isolated rails for high-side/low-side gate drives and logic.",
              "AMC3302 isolated phase-shunt amplifiers for FOC feedback paired with an ACS770 DC bus current sensor for fault logging.",
            ],
          },
          {
            heading: "Firmware & Control Architecture",
            items: [
              "Developed STM32F103C8T6 control firmware from scratch in C.",
              "Implemented both independent and complementary PWM drive modes with verified dead-time margins.",
              "Executed closed-loop Field-Oriented Control (FOC) using isolated per-phase shunt measurements alongside Hall feedback.",
              "Integrated MCP2551 CAN Bus telemetry for real-time vehicle diagnostics and stint tuning.",
            ],
          },
        ],
        tradeoffsHeading: "Engineering Notes & Design Trade-offs",
        tradeoffs: [
          [
            "Switching noise vs. ADC fidelity (FOC)",
            "At 72 V / 100 A and 20 kHz, ground bounce corrupts non-isolated current sense signals. Using AMC3302 isolated shunt amplifiers with dedicated isolated flyback supplies kept the STM32F103 ADC clean under heavy load transients.",
          ],
          [
            "Hall sensor EMI immunity",
            "Long motor-to-controller harnesses pick up phase switching noise. Conditioning Hall lines through TLP281-4 optocouplers and a 74HC14 Schmitt trigger eliminated false commutation edges on track.",
          ],
          [
            "Dual-layer thermal & busbar partitioning",
            "Placing the 3-phase IRF4668 bridge and exposed heavy-copper busbars on the bottom layer kept high-di/dt loops compact while allowing direct heatsink mounting away from sensitive STM32 routing on top.",
          ],
        ],
        specs: [
          ["Battery / Motor", "72 V Nominal (84 V Max) · 72 V 3-Phase BLDC"],
          ["Current & PWM", "100 A Peak · 20 kHz Switching Frequency"],
          ["Power Stage & PSU", "IRF4668PBF MOSFETs · Isolated Flyback SMPS"],
          ["Current Sensing", "AMC3302 Isolated Phase Shunts + ACS770 DC Bus"],
          ["MCU & Interfaces", "STM32F103C8T6 · MCP2551 CAN · TLP281-4 / 74HC14 Hall"],
        ],
      },
      tr: {
        title: "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
        meta: "Mavera Teknoloji Takımı · Motor Sürücü Kaptanı · Eyl 2024 – Tem 2026",
        overview:
          "EasyEDA şematik tasarımından kalın bakır PCB’ye ve sıfırdan yazılmış C yazılımına kadar geliştirilen elektrikli araç çekiş inverteri. Üst katmanda STM32F103C8T6, izoleli flyback SMPS, DC-link kapasitör bankası, izoleli akım amplifikatörleri ve CAN arayüzü; alt katmanda ise 3 fazlı IRF4668 köprüsü ve güç baraları yer alır.",
        sections: [
          {
            heading: "Güç Katı ve İzolasyon",
            items: [
              "72 V nominal / 84 V maksimum batarya barası, 20 kHz anahtarlama frekansında 100 A tepe akım.",
              "Kalın bakır güç baraları ve TVS korumalı 3 fazlı IRF4668PBF MOSFET inverter köprüsü.",
              "Yüksek/alçak taraf kapı sürücüler ve lojik kat için galvanik izoleli flyback SMPS besleme katı.",
              "FOC geri beslemesi için AMC3302 izoleli faz şönt amplifikatörleri ve DC bara koruması için ACS770 sensörü.",
            ],
          },
          {
            heading: "Yazılım ve Kontrol Mimarisi",
            items: [
              "STM32F103C8T6 kontrol yazılımı C dilinde sıfırdan geliştirildi.",
              "Ölü zaman doğrulamalı bağımsız ve tümleyen (complementary) PWM sürüş modları uygulandı.",
              "İzoleli faz şönt ölçümleri ve Hall geri beslemesiyle kapalı çevrim FOC çalıştırıldı.",
              "Sürüş telemetrisi ve pit içi ayar için MCP2551 tabanlı CAN Bus haberleşmesi eklendi.",
            ],
          },
        ],
        tradeoffsHeading: "Saha Notları ve Tasarım Kararları",
        tradeoffs: [
          [
            "Anahtarlama gürültüsü ve FOC akım doğruluğu",
            "72 V / 100 A ve 20 kHz altında toprak sıçraması (ground bounce) izolesiz şönt okumalarını bozar. AMC3302 izoleli amplifikatörler ve izoleli flyback besleme ile STM32F103 ADC hattı ağır akım geçişlerinde temiz tutuldu.",
          ],
          [
            "Hall sensör hatlarında EMI bastırma",
            "Motor ile sürücü arasındaki uzun kablolar faz anahtarlama gürültüsü toplar. Hall sinyallerinin TLP281-4 optokuplör ve 74HC14 Schmitt trigger üzerinden geçirilmesi pistte hatalı komütasyonu önledi.",
          ],
          [
            "Alt/üst katman ısıl ve bara ayrımı",
            "IRF4668 güç köprüsünün ve açık kalın bakır baraların alt katmanda toplanması, hem yüksek di/dt döngülerini kısalttı hem de üstteki hassas STM32 katından uzakta soğutucu montajına imkan verdi.",
          ],
        ],
        specs: [
          ["Batarya / Motor", "72 V Nominal (84 V Maks) · 72 V 3 Faz BLDC"],
          ["Akım & PWM", "100 A Tepe Akım · 20 kHz Anahtarlama"],
          ["Güç Katı & Besleme", "IRF4668PBF MOSFET · İzoleli Flyback SMPS"],
          ["Akım Ölçümü", "AMC3302 İzoleli Faz Şöntü + ACS770 DC Bara"],
          ["MCU & Arayüzler", "STM32F103C8T6 · MCP2551 CAN · TLP281-4 / 74HC14 Hall"],
        ],
      },
    },

    competition: {
      tag: "PRJ-02 · TRACK VALIDATION",
      en: {
        title: "Competition Validation: Teknofest & Silesia Ring",
        meta: "Mavera Technology Team · 2025 – 2026 Seasons",
        overview:
          "Bench testing proves a circuit powers up; international scrutineering and official race stints prove it handles real-world thermal, insulation, and efficiency demands.",
        sections: [
          {
            heading: "Verified Competition Outcomes",
            items: [
              "Shell Eco-marathon Europe 2026 (Silesia Ring, Poland): Passed technical inspection and achieved 37.86 km/kWh, placing 25th in Prototype Battery-Electric—the only Turkish team to finish the track among 134 teams from 28 countries.",
              "Teknofest 2025 Efficiency Challenge (TÜBİTAK Gebze): Placed 3rd nationally with our custom STM32F103C8T6 motor driver and received the Visual Design Award (50,000 TL).",
            ],
          },
          {
            heading: "Track Readiness & Bench Protocol",
            items: [
              "Pre-Event Bench Checks: Verified PWM dead-time, gate-drive signals, over-current trip limits, and flyback SMPS rail stability prior to chassis installation.",
              "Scrutineering & Safety: Completed Silesia Ring technical inspection covering high-voltage insulation, emergency shutoff behavior, and harness routing.",
              "Track & Pit Diagnostics: Monitored real-time motor and DC bus telemetry across stints to refine commutation/PWM efficiency and resolve faults quickly.",
            ],
          },
        ],
        tradeoffsHeading: "Field Notes & Scrutineering Takeaways",
        tradeoffs: [
          [
            "Passing international HV scrutineering on the first cycle",
            "Strict Silesia Ring rules examine emergency shutoff latency, physical HV/LV separation, and neat harness strain relief. Designing explicit pre-event checklists prevented last-minute pit rewiring.",
          ],
          [
            "Efficiency vs. launch torque tuning between stints",
            "Using live DC bus telemetry from ACS770 between track runs allowed tightening PWM acceleration ramps to reach an official 37.86 km/kWh without stalling on track inclines.",
          ],
        ],
        specs: [
          ["Shell Eco-marathon '26", "37.86 km/kWh · 25th Place (Prototype Battery-Electric)"],
          ["Shell Participation", "134 Teams · 28 Countries · Only Turkish Track Finisher"],
          ["Teknofest 2025", "3rd Place Nationally · Visual Design Award (50,000 TL)"],
          ["Validated Hardware", "Custom 72 V / 100 A STM32F103C8T6 BLDC Drive"],
        ],
      },
      tr: {
        title: "Yarışma Doğrulaması: Teknofest & Silesia Ring",
        meta: "Mavera Teknoloji Takımı · 2025 – 2026 Sezonları",
        overview:
          "Tezgah testi devrenin çalıştığını gösterir; uluslararası teknik kontroller ve resmi pist sürüşleri ise sistemin gerçek verimlilik, yalıtım ve ısıl yük altında ayakta kaldığını kanıtlar.",
        sections: [
          {
            heading: "Resmi Yarışma Sonuçları",
            items: [
              "Shell Eco-marathon Europe 2026 (Silesia Ring, Polonya): Teknik kontrolü geçerek 37.86 km/kWh verimlilikle Prototip Batarya-Elektrik kategorisinde 25. olduk — 28 ülkeden 134 takım arasında pisti tamamlayan tek Türk takımı.",
              "Teknofest 2025 Efficiency Challenge (TÜBİTAK Gebze): Özel STM32F103C8T6 motor sürücümüzle Türkiye 3.'lüğü ve Görsel Tasarım Ödülü (50.000 TL).",
            ],
          },
          {
            heading: "Tezgah ve Pist Hazırlık Protokolü",
            items: [
              "Yarış Öncesi Tezgah: Araç montajından önce PWM ölü zamanları, kapı sürücü dalga formları, aşırı akım kesme limitleri ve flyback SMPS kararlılığı test edildi.",
              "Teknik Kontrol & Güvenlik: Silesia Ring’de yüksek gerilim izolasyonu, acil durdurma (E-stop) tepkisi ve kablo demeti düzeni denetimlerinden geçildi.",
              "Pist & Pit Tanılama: Sürüş aralarında canlı motor ve DC bara telemetrisi analiz edilerek komütasyon/PWM parametreleri iyileştirildi.",
            ],
          },
        ],
        tradeoffsHeading: "Saha Notları ve Teknik Kontrol Tecrübeleri",
        tradeoffs: [
          [
            "Uluslararası güvenlik denetimini zamanında geçmek",
            "Silesia Ring teknik kontrolünde E-stop kesme davranışı, yüksek/alçak gerilim fiziksel ayrımı ve kablo sabitleme detayları çok sıkı incelenir; yarış öncesi kontrol listesiyle son dakika pit kablolaması önlendi.",
          ],
          [
            "Sürüş aralarında verimlilik ve kalkış torku dengesi",
            "ACS770’ten gelen canlı DC bara verileri incelenerek PWM ivmelenme rampaları ayarlandı; eğimlerde tork kaybı yaşamadan resmi 37.86 km/kWh değerine ulaşıldı.",
          ],
        ],
        specs: [
          ["Shell Eco-marathon '26", "37.86 km/kWh · 25.'lik (Prototip Batarya-Elektrik)"],
          ["Shell Katılımı", "134 Takım · 28 Ülke · Pisti Tamamlayan Tek Türk Takımı"],
          ["Teknofest 2025", "Türkiye 3.'lüğü · Görsel Tasarım Ödülü (50.000 TL)"],
          ["Doğrulanan Donanım", "Özel 72 V / 100 A STM32F103C8T6 BLDC Sürücü"],
        ],
      },
    },

    "qr-access": {
      tag: "PRJ-03 · EMBEDDED SYSTEMS",
      en: {
        title: "Standalone ESP32 QR Access Control Unit",
        meta: "ÇözümTR Payment System, Eskişehir · 20-Day Internship · Aug – Sep 2026",
        overview:
          "Converted an early QR prototype into a standalone, field-maintainable ESP32 access controller during a 20-day internship—progressing from breadboard lock testing to full schematic (LM2596, AMS1117, DS3231KM, GM65), in-house toner/acetone copper PCB (V1.0.5), and 7-module C/C++ firmware.",
        sections: [
          {
            heading: "Hardware & In-House Fabrication",
            items: [
              "Designed dual-stage power regulation (LM2596 5 V buck → AMS1117 3.3 V LDO) powering NodeMCU-32S, DS3231KM RTC, GM65 UART reader, and door-strike relay stage.",
              "Captured the full schematic, routed the single-sided board, and etched the prototype in-house via toner/acetone transfer (`COZUMTR QR READER CARD V1.0.5`).",
              "Validated end-to-end door actuation on bench with a 15 V AC bell transformer and electromechanical door lock.",
            ],
          },
          {
            heading: "7-Module C/C++ Firmware",
            items: [
              "Separated firmware into 7 clean C/C++ modules: scanning, encrypted QR token verification, provisioning, MQTT comms, flash storage, RTC timekeeping, and OTA.",
              "GM65 optical scanner in UART Sensing Mode auto-triggers reads; ESP32 verifies tokens locally and actuates the door strike.",
              "Offline Continuity: Access logs are timestamped with hardware DS3231 RTC (NTP-synced), buffered to flash during Wi-Fi outages, and batch-synced automatically upon reconnect.",
              "Remote Fleet Ops: ACK-confirmed MQTT door commands, Configuration QR field setup, and Over-the-Air (OTA) firmware updates.",
            ],
          },
        ],
        tradeoffsHeading: "Engineering Notes & Design Trade-offs",
        tradeoffs: [
          [
            "In-house etching quality control on a 20-day timeline",
            "Waiting on external fab turnaround wasn't feasible during a 20-day internship. Adding 0.15 mm to 2.00 mm copper calibration strips directly on the V1.0.5 board edge let me verify toner/acetone etching tolerances before populating parts.",
          ],
          [
            "Zero downtime during Wi-Fi outages",
            "Network-dependent access locks fail embarrassingly when Wi-Fi drops. Pairing local encrypted token verification with a battery-backed DS3231 hardware RTC and flash event queue guaranteed instant door opening and accurate batch-synced logs.",
          ],
          [
            "Separating inductive lock switching from 3.3 V logic",
            "Driving the 15 V AC electric door strike strictly through an isolated relay output prevented inductive kickback and brownout resets on the ESP32.",
          ],
        ],
        specs: [
          ["Main MCU & Power", "ESP32 (NodeMCU-32S) · LM2596 5 V → AMS1117 3.3 V"],
          ["Optical Reader", "GM65 QR Scanner (UART Sensing Mode)"],
          ["Timekeeping", "DS3231KM Hardware RTC + NTP Sync"],
          ["Comms & Maintenance", "MQTT Door Control (ACK) · Offline Flash · OTA"],
          ["Fabrication", "In-House Toner/Acetone Etched Copper PCB (V1.0.5)"],
        ],
      },
      tr: {
        title: "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
        meta: "ÇözümTR Ödeme Sistemleri, Eskişehir · 20 Günlük Staj · Ağu – Eyl 2026",
        overview:
          "20 günlük stajda mevcut QR prototipini sahada yönetilebilir, bağımsız bir ESP32 geçiş kontrol ünitesine dönüştürdüm; elektrikli kilitli tezgah testinden tam şematiğe (LM2596, AMS1117, DS3231KM, GM65), şirket içi bakır PCB'ye (V1.0.5) ve 7 modüllü C/C++ yazılıma kadar tamamladım.",
        sections: [
          {
            heading: "Donanım ve Şirket İçi Üretim",
            items: [
              "NodeMCU-32S, DS3231KM RTC, GM65 UART okuyucu ve kapı rölesini besleyen iki kademeli güç devresi (LM2596 5 V → AMS1117 3.3 V) tasarlandı.",
              "Şematik çizilip PCB yönlendirildi ve toner/aseton transferi ile şirket içinde bakır kart (`COZUMTR QR READER CARD V1.0.5`) basıldı.",
              "15 V AC zil trafosu ve elektromekanik kapı kilidiyle uçtan uca tezgah testinde doğrulandı.",
            ],
          },
          {
            heading: "7 Modüllü C/C++ Yazılım",
            items: [
              "Yazılım; okuma, şifreli QR doğrulama, kurulum, MQTT haberleşme, flash kayıt, RTC saat ve OTA olarak 7 temiz C/C++ modülüne ayrıldı.",
              "UART Sensing Mode'daki GM65 okuyucu QR algıladığında ESP32 jetonu yerel doğrulayıp kapı rölesini sürer.",
              "Çevrimdışı Süreklilik: Ağ kesintisinde olaylar DS3231 donanımsal RTC (NTP senkronlu) damgasıyla flash'ta biriktirilir, bağlantı dönünce toplu aktarılır.",
              "Uzaktan Yönetim: ACK onaylı MQTT kapı komutları, Kurulum QR'ı ile saha yapılandırması ve OTA güncelleme.",
            ],
          },
        ],
        tradeoffsHeading: "Saha Notları ve Tasarım Kararları",
        tradeoffs: [
          [
            "20 günlük stajda şirket içi PCB hassasiyet kontrolü",
            "Dış fabrika baskı süresini beklemek mümkün değildi. V1.0.5 bakır kart kenarına 0.15 mm–2.00 mm arası test şeritleri ekleyerek dizgi öncesinde toner/aseton aşındırma kalitesini doğrudan doğruladım.",
          ],
          [
            "Wi-Fi kesintisinde sıfır erişim kaybı",
            "Sadece buluta bağlı kilitler internet gidince kilitlenir. Yerel şifreli token doğrulama, pilli DS3231 RTC ve flash kuyruğu sayesinde kapı her zaman açılır ve kayıtlar zaman damgasıyla senkronlanır.",
          ],
          [
            "Endüktif kilit yükünün 3.3 V lojikten ayrılması",
            "15 V AC elektrikli kapı kilidinin röle kontakları üzerinden ayrı sürülmesi, ESP32 üzerinde endüktif darbe kaynaklı reset sorunlarını önledi.",
          ],
        ],
        specs: [
          ["Ana MCU & Güç", "ESP32 (NodeMCU-32S) · LM2596 5 V → AMS1117 3.3 V"],
          ["Optik Okuyucu", "GM65 QR Okuyucu (UART Sensing Mode)"],
          ["Zamanlama", "DS3231KM Donanımsal RTC + NTP Senkron"],
          ["Haberleşme & Bakım", "ACK Onaylı MQTT · Çevrimdışı Flash · OTA"],
          ["Üretim", "Toner/Aseton Transferi Bakır PCB (V1.0.5)"],
        ],
      },
    },

    "piezo-wheels": {
      tag: "PRJ-04 · R&D & IP",
      en: {
        title: "Energy-Generating Wheels & Road Anomaly Detection",
        meta: "R&D & Intellectual Property · Aug 2021 – Present",
        overview:
          "Dual-function hardware concept embedding piezoelectric transducer arrays inside tire/wheel layers to harvest electrical energy from rolling deformation while simultaneously reading road-surface anomaly pulses.",
        sections: [
          {
            heading: "Prototype & Signal Trials",
            items: [
              "Built bench test setups and a bicycle wheel prototype instrumented with 12 piezo pairs per wheel.",
              "Designed MOSFET, DC-DC conversion, and BMS stages to condition and store harvested electrical pulses.",
              "In early-stage bicycle trials, pothole vs. speed-bump distinction reached ~60% classification accuracy.",
            ],
          },
          {
            heading: "Intellectual Property",
            items: [
              "Granted Registered Utility Model TR 2025 000143 Y by TÜRKPATENT (Issued September 21, 2026; Eskişehir Osmangazi University).",
              "Filed a separate patent application via ePATS on November 23, 2026 covering tire-integrated piezoelectric energy generation and ADC-sampled road anomaly detection.",
            ],
          },
        ],
        tradeoffsHeading: "Engineering Notes & Design Trade-offs",
        tradeoffs: [
          [
            "Harvesting load vs. anomaly signal shape",
            "Drawing current directly from piezo elements dampens voltage waveform peaks needed to distinguish potholes from speed bumps. Splitting conditioning into a harvesting path and an ADC-sampled sensing path preserved usable pulse features.",
          ],
          [
            "Material selection trade-offs (Quartz vs. PZT vs. PVDF)",
            "Documented in my comparative literature review: rigid PZT yields higher electrical output per strain, while flexible polymer PVDF survives continuous tire flexure better—guiding transducer placement inside tire layers.",
          ],
        ],
        specs: [
          ["Transducer Layout", "12 Piezo Pairs / Wheel (Tire-Integrated)"],
          ["Prototype Result", "Bicycle Rig (~60% Pothole vs. Speed-Bump)"],
          ["Power Stage", "MOSFET · DC-DC Converter · BMS"],
          ["Utility Model", "TR 2025 000143 Y (Issued Sep 21, 2026)"],
          ["Patent Application", "ePATS Filing (Nov 23, 2026)"],
        ],
      },
      tr: {
        title: "Enerji Üreten Tekerlekler & Yol Anomalisi Tespiti",
        meta: "Ar-Ge & Fikri Mülkiyet · Ağu 2021 – Devam Ediyor",
        overview:
          "Lastik/tekerlek katmanları içine yerleştirilen piezoelektrik elemanlarla sürüş deformasyonundan elektrik enerjisi üretirken aynı sinyalle yol yüzeyi anomalilerini algılayan çift amaçlı sistem.",
        sections: [
          {
            heading: "Prototip ve Sinyal Deneyleri",
            items: [
              "Laboratuvar düzenekleri ve tekerlek başına 12 piezo çiftli çalışır bisiklet prototipi üretildi.",
              "Üretilen enerjiyi düzenleyip depolamak için MOSFET, DC-DC dönüştürücü ve BMS katları tasarlandı.",
              "Erken aşama bisiklet denemelerinde çukur ve kasis ayrımında ~%60 doğruluğa ulaşıldı.",
            ],
          },
          {
            heading: "Fikri Mülkiyet",
            items: [
              "TÜRKPATENT Faydalı Model Tescili: TR 2025 000143 Y (21 Eylül 2026, Eskişehir Osmangazi Üniversitesi).",
              "ePATS Patent Başvurusu: 23 Kasım 2026 tarihinde lastik içi piezoelektrik enerji üretimi ve ADC tabanlı yol anomalisi tespit sistemi için ayrı patent başvurusu yapıldı.",
            ],
          },
        ],
        tradeoffsHeading: "Saha Notları ve Tasarım Kararları",
        tradeoffs: [
          [
            "Enerji hasadı yükü ile sinyal formunu korumak",
            "Piezoelektrik elemandan doğrudan yüksek akım çekmek çukur/kasis ayrımında kullanılan gerilim darbe şeklini sönümler. Güç hasadı ile ADC ölçüm yolunun ayrıştırılması anomali sinyalini korudu.",
          ],
          [
            "Malzeme seçimi (Kuvars, PZT, PVDF)",
            "Literatür taramamda karşılaştırdığım üzere PZT yüksek dönüşüm verimi sağlarken, polimer PVDF tekrarlı lastik esnemesine daha dayanıklıdır; bu denge lastik içi yerleşim mimarisini belirledi.",
          ],
        ],
        specs: [
          ["Sensör Dizilimi", "12 Piezo Çifti / Tekerlek (Lastik İçi)"],
          ["Prototip Sonucu", "Bisiklet Düzeneği (~%60 Çukur/Kasis Ayrımı)"],
          ["Güç Katı", "MOSFET · DC-DC Dönüştürücü · BMS"],
          ["Faydalı Model", "TR 2025 000143 Y (21 Eyl 2026)"],
          ["Patent Başvurusu", "ePATS Başvurusu (23 Kas 2026)"],
        ],
      },
    },

    piaroute: {
      tag: "PRJ-05 · MOBILE & CLOUD",
      en: {
        title: "Piaroute: Hazard-Aware Navigation & Road Anomaly App",
        meta: "Pre-Launch Platform (Waitlist Open) · $5,000 AWS Credits · 2026",
        overview:
          "Hazard-aware navigation and road-anomaly reporting application currently in pre-launch testing (piaroute.com/waitlist), supported by $5,000 in AWS Activate credits and architected to pair with our wheel sensor hardware after R&D.",
        sections: [
          {
            heading: "Navigation & Verification",
            items: [
              "Computes alternate routes on OpenStreetMap across car, transit, bicycle, and walking modes comparing travel time, distance, and hazard count.",
              "Uses a 1–5 severity grading scale; reported pins start orange and require 3-user confirmation before turning verified green.",
              "Cloud data ingestion and map processing backed by $5,000 in AWS Activate credits.",
            ],
          },
          {
            heading: "KVKK Privacy & Hardware Roadmap",
            items: [
              "Applies KVKK privacy steps before upload: face/license-plate blurring, EXIF metadata stripping, and explicit consent.",
              "Designed with a clean sensor ingestion boundary to accept automated telemetry from tire-integrated piezo hardware after R&D.",
            ],
          },
        ],
        tradeoffsHeading: "Engineering Notes & Design Trade-offs",
        tradeoffs: [
          [
            "Preventing noisy / false crowd reports",
            "Letting single unverified pins reroute drivers causes false detours. Requiring 3-user confirmation (orange → green pin) keeps routing recommendations trustworthy while still surfacing new reports transparently.",
          ],
          [
            "Privacy-by-design under KVKK",
            "Stripping EXIF metadata and blurring faces/plates before storage avoids storing personally identifiable data in the training pipeline altogether.",
          ],
        ],
        specs: [
          ["Status", "Pre-Launch / Open Waitlist (piaroute.com/waitlist)"],
          ["Cloud Credits", "$5,000 AWS Activate"],
          ["Map Engine", "OpenStreetMap Multi-Modal Routing"],
          ["Verification", "1–5 Severity Scale · 3-User Confirmation"],
          ["Privacy", "KVKK Consent · Face/Plate Blur · EXIF Strip"],
        ],
      },
      tr: {
        title: "Piaroute: Tehlike Farkındalıklı Navigasyon Uygulaması",
        meta: "Ön Lansman (Bekleme Listesi Açık) · $5.000 AWS Kredisi · 2026",
        overview:
          "$5.000 AWS Activate kredisiyle desteklenen, ön lansman testindeki yol anomalisi ve güvenli rota platformu (piaroute.com/waitlist). Devam eden Ar-Ge sonrası tekerlek sensör donanımıyla entegre olacak şekilde tasarlandı.",
        sections: [
          {
            heading: "Rota ve Doğrulama",
            items: [
              "OpenStreetMap üzerinde araç, toplu taşıma, bisiklet ve yaya modlarında süre, mesafe ve tehlike karşılaştırmalı alternatif rotalar hesaplar.",
              "1–5 şiddet ölçeği kullanır; yeni pinler turuncu başlar ve 3 kullanıcı onayıyla yeşil (doğrulanmış) duruma geçer.",
              "Bulut veri toplama ve harita işleme altyapısı $5.000 AWS Activate kredisiyle desteklenir.",
            ],
          },
          {
            heading: "KVKK Gizliliği ve Donanım Entegrasyonu",
            items: [
              "Yükleme öncesi KVKK gizlilik adımları uygulanır: yüz/plaka bulanıklaştırma, EXIF üst veri temizliği ve açık rıza.",
              "Ar-Ge sonrası lastik içi piezoelektrik sensör donanımından otomatik veri alacak şekilde kurgulandı.",
            ],
          },
        ],
        tradeoffsHeading: "Saha Notları ve Tasarım Kararları",
        tradeoffs: [
          [
            "Yanlış / gürültülü bildirimleri filtrelemek",
            "Doğrulanmamış tek bir bildirimle rota değiştirmek sürücüleri gereksiz dolaştırır. 3 kullanıcı onayı (turuncu → yeşil pin) hem güvenilirliği korur hem yeni ihbarları şeffaf gösterir.",
          ],
          [
            "KVKK kapsamında tasarımdan itibaren gizlilik",
            "EXIF üst verilerinin temizlenmesi ve yüz/plaka bulanıklaştırma adımıyla kişisel verilerin model eğitim havuzuna hiç girmemesi sağlandı.",
          ],
        ],
        specs: [
          ["Durum", "Ön Lansman / Bekleme Listesi (piaroute.com/waitlist)"],
          ["Bulut Kredisi", "$5.000 AWS Activate"],
          ["Harita Motoru", "OpenStreetMap Çok Modlu Rota"],
          ["Doğrulama", "1–5 Şiddet Ölçeği · 3 Kullanıcı Onayı"],
          ["Gizlilik", "KVKK Açık Rıza · Yüz/Plaka Bulanıklaştırma · EXIF"],
        ],
      },
    },

    "accident-prevention": {
      tag: "PRJ-06 · EDGE AI & SENSOR FUSION",
      en: {
        title: "AI-Based Accident Prevention Prototype",
        meta: "Team Lead (3-Person Engineering Team) · Jan – Jun 2025",
        overview:
          "Led a 3-person team building a dual-MCU (ESP32-CAM + ATmega2560) prototype combining edge vision inference, ultrasonic ranging, and sensor fusion for obstacle detection.",
        sections: [
          {
            heading: "Dual-MCU Architecture",
            items: [
              "Split compute between ESP32-CAM running edge vision/ML (TensorFlow Lite & OpenCV) and ATmega2560 handling real-time ultrasonic distance sensing and actuation.",
              "Implemented UART/SPI inter-MCU links structured for modular integration with vehicle control buses.",
            ],
          },
          {
            heading: "Lab Validation",
            items: [
              "Evaluated across varying obstacle distances and indoor lighting conditions on a wheeled lab prototype.",
              "Recorded 85% hazard detection accuracy in controlled lab/indoor prototype runs.",
            ],
          },
        ],
        tradeoffsHeading: "Engineering Notes & Design Trade-offs",
        tradeoffs: [
          [
            "Why split into two MCUs instead of running everything on ESP32?",
            "Camera capture and TensorFlow Lite inference introduce variable frame latency. Offloading ultrasonic echo timing and motor/brake actuation to ATmega2560 over UART/SPI guaranteed deterministic proximity response.",
          ],
          [
            "Reducing lighting false positives via sensor fusion",
            "Camera-only detection degrades under shadows and glare; gating vision alerts with ultrasonic distance readings lifted indoor run reliability to 85% across mixed lighting.",
          ],
        ],
        specs: [
          ["Role", "Team Lead (3-Person Engineering Team)"],
          ["Microcontrollers", "ESP32-CAM + ATmega2560"],
          ["Inter-MCU Links", "UART / SPI · Modular Bus Interface"],
          ["Edge Vision", "TensorFlow Lite · OpenCV · Sensor Fusion"],
          ["Accuracy", "85% Hazard Detection (Controlled Indoor Runs)"],
        ],
      },
      tr: {
        title: "Yapay Zeka Tabanlı Kaza Önleme Prototipi",
        meta: "Takım Lideri (3 Kişilik Mühendislik Ekibi) · Oca – Haz 2025",
        overview:
          "3 kişilik ekibe liderlik ederek kamera görüntüsü, ultrasonik mesafe ölçümü ve sensör füzyonunu birleştiren çift mikrodenetleyicili (ESP32-CAM + ATmega2560) engel algılama prototipi geliştirdik.",
        sections: [
          {
            heading: "Çift MCU Mimarisi",
            items: [
              "Uç görüntü işleme/ML çıkarımı (TensorFlow Lite & OpenCV) ESP32-CAM üzerinde, gerçek zamanlı ultrasonik ölçüm ve sürüş I/O yönetimi ATmega2560 üzerinde ayrıştırıldı.",
              "Araç kontrol veriyollarına modüler entegrasyona uygun UART/SPI mikrodenetleyici haberleşmesi kuruldu.",
            ],
          },
          {
            heading: "Laboratuvar Testi",
            items: [
              "Tekerlekli laboratuvar prototipinde farklı engel mesafeleri ve iç mekan aydınlatmalarında test edildi.",
              "Kontrollü kapalı alan/laboratuvar denemelerinde %85 tehlike algılama doğruluğu kaydedildi.",
            ],
          },
        ],
        tradeoffsHeading: "Saha Notları ve Tasarım Kararları",
        tradeoffs: [
          [
            "Neden tek ESP32 yerine çift mikrodenetleyici?",
            "Kamera kare yakalama ve TFLite çıkarımı değişken gecikme oluşturur. Ultrasonik mesafe zamanlaması ile motor/fren kontrolünü UART/SPI üzerinden ATmega2560'a ayırmak deterministik tepki sağladı.",
          ],
          [
            "Sensör füzyonu ile ışık kaynaklı yanlış alarmları azaltma",
            "Sadece kamera gölge ve parlamalardan etkilenir; görüntü uyarısını ultrasonik mesafe doğrulamasıyla birleştirmek değişken aydınlatmada %85 doğruluğa ulaşmayı sağladı.",
          ],
        ],
        specs: [
          ["Rol", "Takım Lideri (3 Kişilik Ekip)"],
          ["Mikrodenetleyiciler", "ESP32-CAM + ATmega2560"],
          ["MCU Haberleşmesi", "UART / SPI · Modüler Arayüz"],
          ["Uç Görüntü İşleme", "TensorFlow Lite · OpenCV · Sensör Füzyonu"],
          ["Doğruluk", "%85 Tehlike Algılama (Kontrollü Lab Testleri)"],
        ],
      },
    },
  };

  // State
  let currentLang = localStorage.getItem("kadir_lang") || "en";
  let currentTheme = localStorage.getItem("kadir_theme") || "light";
  let currentPcbView = "top";
  let currentCompView = "shell";
  let currentQrView = "pcb";
  let currentIpView = "utility";
  let openProjectId = null;

  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  // Switcher DOM refs
  const pcbFrame = document.getElementById("pcbFrame");
  const pcbImg = document.getElementById("pcbImage");
  const pcbLabel = document.getElementById("pcbLayerLabel");
  const pcbBtns = document.querySelectorAll("[data-pcb-view]");

  const compLabel = document.getElementById("compViewLabel");
  const compBtns = document.querySelectorAll("[data-comp-view]");
  const compPanels = document.querySelectorAll("[data-comp-panel]");

  const qrFrame = document.getElementById("qrFrame");
  const qrImg = document.getElementById("qrImage");
  const qrLabel = document.getElementById("qrViewLabel");
  const qrBtns = document.querySelectorAll("[data-qr-view]");

  const ipImg = document.getElementById("ipDocImage");
  const ipLabel = document.getElementById("ipDocLabel");
  const ipBtns = document.querySelectorAll("[data-ip-view]");

  // Drawer DOM refs
  const drawer = document.getElementById("detailDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerTag = document.getElementById("drawerTag");
  const drawerBody = document.getElementById("drawerBody");
  const drawerClose = document.getElementById("drawerClose");

  // Lightbox DOM refs
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  // Theme
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", currentTheme);
    localStorage.setItem("kadir_theme", currentTheme);
    if (themeIcon) {
      themeIcon.textContent = currentTheme === "dark" ? "☀" : "☾";
    }
  }

  // PRJ-01: Top / Bottom / Schematic Switcher
  function updatePcbView(view) {
    currentPcbView = ["top", "bottom", "schematic"].includes(view) ? view : "top";
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    if (pcbFrame) {
      pcbFrame.classList.toggle("is-schematic", currentPcbView === "schematic");
    }

    if (pcbImg) {
      if (currentPcbView === "top") {
        pcbImg.src = "assets/images/ev-pcb-top.png";
        pcbImg.alt = "Top layer 3D PCB render of the 72 V BLDC motor driver";
        pcbImg.setAttribute(
          "data-caption-en",
          "Top layer 3D PCB render: STM32F103C8T6 control core, flyback SMPS, DC-link capacitor bank, gate drivers, and CAN interface."
        );
        pcbImg.setAttribute(
          "data-caption-tr",
          "Üst katman 3D PCB render: STM32F103C8T6 kontrol çekirdeği, flyback SMPS, DC-link kapasitör bankası, kapı sürücüler ve CAN arayüzü."
        );
      } else if (currentPcbView === "bottom") {
        pcbImg.src = "assets/images/ev-pcb-bottom.png";
        pcbImg.alt = "Bottom layer 3D PCB render showing 3-phase IRF4668 MOSFET inverter bridge";
        pcbImg.setAttribute(
          "data-caption-en",
          "Bottom layer 3D PCB render: 3-phase IRF4668 MOSFET inverter bridge and heavy-copper power busbars."
        );
        pcbImg.setAttribute(
          "data-caption-tr",
          "Alt katman 3D PCB render: 3 fazlı IRF4668 MOSFET inverter köprüsü ve kalın bakır güç baraları."
        );
      } else {
        pcbImg.src = "assets/images/ev-schematic.png";
        pcbImg.alt = "Full EasyEDA schematic of the 72 V BLDC motor driver (REV 1.0)";
        pcbImg.setAttribute(
          "data-caption-en",
          "Full EasyEDA schematic (Mavera TT REV 1.0): isolated flyback SMPS, 3-phase IRF4668 bridge, AMC3302 phase current sensing, ACS770, MCP2551 CAN, and opto-isolated Hall inputs."
        );
        pcbImg.setAttribute(
          "data-caption-tr",
          "Tam EasyEDA şematiği (Mavera TT REV 1.0): izoleli flyback SMPS, 3 faz IRF4668 köprüsü, AMC3302 faz akım ölçümü, ACS770, MCP2551 CAN ve opto-izoleli Hall girişleri."
        );
      }
    }

    if (pcbLabel) {
      pcbLabel.textContent =
        currentPcbView === "top"
          ? dict["p1.topLabel"]
          : currentPcbView === "bottom"
          ? dict["p1.bottomLabel"]
          : dict["p1.schematicLabel"];
    }

    pcbBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-pcb-view") === currentPcbView);
    });
  }

  // PRJ-02: Competition Gallery Switcher (Shell '26 / Teknofest '25 / Certificate)
  function updateCompView(view) {
    currentCompView = ["shell", "teknofest", "cert"].includes(view) ? view : "shell";
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    compPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-comp-panel") !== currentCompView;
    });

    if (compLabel) {
      compLabel.textContent =
        currentCompView === "shell"
          ? dict["p2.shellLabel"]
          : currentCompView === "teknofest"
          ? dict["p2.teknoLabel"]
          : dict["p2.certLabel"];
    }

    compBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-comp-view") === currentCompView);
    });
  }

  // PRJ-03: QR Access Control Hardware Switcher (PCB / Bench / Schematic)
  function updateQrView(view) {
    currentQrView = ["pcb", "bench", "schematic"].includes(view) ? view : "pcb";
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    if (qrFrame) {
      qrFrame.classList.toggle("is-schematic", currentQrView === "schematic");
    }

    if (qrImg) {
      if (currentQrView === "pcb") {
        qrImg.src = "assets/images/qr-pcb-copper.jpg";
        qrImg.alt = "In-house toner/acetone etched copper PCB for ÇözümTR QR Reader Card V1.0.5";
        qrImg.setAttribute(
          "data-caption-en",
          "In-house etched copper board (toner/acetone transfer): COZUMTR QR Reader Card V1.0.5 designed by Kadir Önay, with 0.15–2.00 mm trace-width test strips."
        );
        qrImg.setAttribute(
          "data-caption-tr",
          "Şirket içi toner/aseton transferi ile üretilen bakır kart: COZUMTR QR Reader Card V1.0.5 (Kadir Önay), 0.15–2.00 mm yol genişliği test şeritleriyle."
        );
      } else if (currentQrView === "bench") {
        qrImg.src = "assets/images/qr-breadboard.jpg";
        qrImg.alt = "Live ESP32 QR access control breadboard test with electric lock and bell transformer";
        qrImg.setAttribute(
          "data-caption-en",
          "Live bench prototype: ESP32, GM65 QR scanner, DS3231 RTC, relay stage, 15 V AC bell transformer, and electromechanical door lock."
        );
        qrImg.setAttribute(
          "data-caption-tr",
          "Canlı tezgah prototipi: ESP32, GM65 QR okuyucu, DS3231 RTC, röle katı, 15 V AC zil trafosu ve elektromekanik kapı kilidi."
        );
      } else {
        qrImg.src = "assets/images/qr-schematic.jpg";
        qrImg.alt = "Full schematic of ESP32 QR Access Control Unit (LM2596, AMS1117, DS3231KM, GM65)";
        qrImg.setAttribute(
          "data-caption-en",
          "Full schematic: LM2596 5 V buck + AMS1117 3.3 V LDO power stage, NodeMCU-32S, DS3231KM RTC, GM65 UART reader, and relay output."
        );
        qrImg.setAttribute(
          "data-caption-tr",
          "Tam şematik: LM2596 5 V + AMS1117 3.3 V güç katı, NodeMCU-32S, DS3231KM RTC, GM65 UART okuyucu ve röle çıkışı."
        );
      }
    }

    if (qrLabel) {
      qrLabel.textContent =
        currentQrView === "pcb"
          ? dict["p3.pcbLabel"]
          : currentQrView === "bench"
          ? dict["p3.benchLabel"]
          : dict["p3.schemLabel"];
    }

    qrBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-qr-view") === currentQrView);
    });
  }

  // PRJ-04: IP Document View
  function updateIpView(view) {
    currentIpView = view === "patent" ? "patent" : "utility";
    if (ipImg) {
      if (currentIpView === "utility") {
        ipImg.src = "assets/images/utility-model.jpg";
        ipImg.alt = "TÜRKPATENT Utility Model Certificate TR 2025 000143 Y";
        ipImg.setAttribute(
          "data-caption-en",
          "TÜRKPATENT Utility Model Certificate No: TR 2025 000143 Y (Issued September 21, 2026)."
        );
        ipImg.setAttribute(
          "data-caption-tr",
          "TÜRKPATENT Faydalı Model Belgesi No: TR 2025 000143 Y (21 Eylül 2026)."
        );
      } else {
        ipImg.src = "assets/images/patent-receipt.png";
        ipImg.alt = "ePATS Patent Application Receipt filed November 23, 2026";
        ipImg.setAttribute(
          "data-caption-en",
          "ePATS Patent Application Receipt (Filed November 23, 2026): Tire-Integrated Piezoelectric Energy Harvesting & Road Anomaly Detection."
        );
        ipImg.setAttribute(
          "data-caption-tr",
          "ePATS Patent Başvuru Alındısı (23 Kasım 2026): Lastik Katmanları Arasına Entegre Piezoelektrik Enerji Üretimi ve Yol Anomalisi Tespiti."
        );
      }
    }

    if (ipLabel) {
      ipLabel.textContent =
        currentIpView === "utility"
          ? "TR 2025 000143 Y"
          : currentLang === "tr"
          ? "ePATS · Kas 2026"
          : "ePATS · Nov 2026";
    }

    ipBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-ip-view") === currentIpView);
    });
  }

  // Language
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

    if (langToggle) {
      langToggle.querySelectorAll("[data-lang-opt]").forEach((span) => {
        span.classList.toggle("is-active", span.getAttribute("data-lang-opt") === currentLang);
      });
    }

    updatePcbView(currentPcbView);
    updateCompView(currentCompView);
    updateQrView(currentQrView);
    updateIpView(currentIpView);

    if (openProjectId) {
      renderDrawer(openProjectId);
    }
  }

  // Filters
  const filterPills = document.querySelectorAll(".filter-pill");
  const projectItems = document.querySelectorAll(".project-item");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = pill.getAttribute("data-filter");
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", active ? "true" : "false");
      });

      projectItems.forEach((item) => {
        const cats = (item.getAttribute("data-category") || "").split(" ");
        const show = target === "all" || cats.includes(target);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Drawer
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDrawer(projectId) {
    const rec = DOSSIERS[projectId];
    if (!rec) return;
    const data = rec[currentLang] || rec.en;

    drawerTag.textContent = rec.tag;

    const sectionsHtml = data.sections
      .map(
        (sec) => `
      <div class="drawer-block">
        <h3>${escapeHtml(sec.heading)}</h3>
        <ul class="drawer-list">
          ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("");

    const tradeoffsHtml =
      data.tradeoffs && data.tradeoffs.length
        ? `
      <div class="drawer-notes-box">
        <h3>${escapeHtml(data.tradeoffsHeading)}</h3>
        <ul class="tradeoff-list">
          ${data.tradeoffs
            .map(([title, note]) => `<li><strong>${escapeHtml(title)}</strong>${escapeHtml(note)}</li>`)
            .join("")}
        </ul>
      </div>
    `
        : "";

    const specsHeading = currentLang === "tr" ? "Teknik Özellikler" : "Key Specifications";
    const specsHtml = `
      <div class="drawer-block">
        <h3>${specsHeading}</h3>
        <dl class="drawer-specs">
          ${data.specs
            .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
            .join("")}
        </dl>
      </div>
    `;

    drawerBody.innerHTML = `
      <h2 id="drawerTitle">${escapeHtml(data.title)}</h2>
      <p class="drawer-meta">${escapeHtml(data.meta)}</p>
      <p class="drawer-overview">${escapeHtml(data.overview)}</p>
      ${tradeoffsHtml}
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
    if (lightbox.hidden) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openDrawer(btn.getAttribute("data-open-project")));
  });

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  // Image Lightbox (both inline .zoomable-img and [data-lightbox-src] proof buttons)
  function openLightboxMedia(src, alt, caption) {
    if (!src || !lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightboxCaption.textContent = caption || alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    if (!openProjectId) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".zoomable-img").forEach((img) => {
    img.addEventListener("click", () => {
      const cap =
        img.getAttribute(currentLang === "tr" ? "data-caption-tr" : "data-caption-en") ||
        img.alt ||
        "";
      openLightboxMedia(img.src, img.alt, cap);
    });
  });

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-lightbox-src");
      const cap =
        btn.getAttribute(currentLang === "tr" ? "data-caption-tr" : "data-caption-en") ||
        btn.textContent ||
        "";
      openLightboxMedia(src, cap, cap);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (openProjectId) {
        closeDrawer();
      }
    }
  });

  // Copy Email
  const copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const val = copyBtn.getAttribute("data-copy");
      if (!val) return;
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      try {
        await navigator.clipboard.writeText(val);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = val;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyBtn.textContent = dict["btn.copied"];
      setTimeout(() => {
        copyBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en)["btn.copy"];
      }, 1800);
    });
  }

  // Switchers & Init
  pcbBtns.forEach((btn) => {
    btn.addEventListener("click", () => updatePcbView(btn.getAttribute("data-pcb-view")));
  });

  compBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateCompView(btn.getAttribute("data-comp-view")));
  });

  qrBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateQrView(btn.getAttribute("data-qr-view")));
  });

  ipBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateIpView(btn.getAttribute("data-ip-view")));
  });

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "tr" : "en");
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light");
    });
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);
})();

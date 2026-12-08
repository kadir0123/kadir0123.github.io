(() => {
  "use strict";

  const i18n = {
    en: {
      skip: "Skip to content",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.background": "Skills & Education",
      "nav.contact": "Contact",

      "hero.eyebrow": "Electrical & Electronics Engineering · Eskişehir, Türkiye",
      "hero.title": "Kadir Önay",
      "hero.subtitle": "Power electronics, BLDC motor drives, and embedded systems.",
      "hero.bio":
        "Electrical & Electronics Engineering student at Eskişehir Osmangazi University. I work across schematic design, PCB layout, STM32/ESP32 C/C++ firmware, and bench-to-track testing—from a 72 V / 100 A BLDC motor driver raced at Shell Eco-marathon Europe to industrial PLC panels and patented piezoelectric wheel prototypes.",
      "hero.focusLabel": "Where I'm heading:",
      "hero.focusText":
        "Focusing my career on power electronics, electric vehicle motor drives, and embedded hardware/firmware design—continuing to grow in inverter design, closed-loop motor control (FOC), and hardware reliability under real operating conditions.",
      "hero.ctaWork": "View Projects",
      "hero.ctaPdf": "Portfolio PDF ↓",
      "hero.caption": "Silesia Ring, Poland · Shell Eco-marathon Europe 2026",

      "hl.bldc": "Custom 3-phase BLDC motor driver",
      "hl.shell": "Shell Eco-marathon '26 · 25th place",
      "hl.teknoVal": "3rd Place",
      "hl.tekno": "Teknofest 2025 Efficiency Challenge",
      "hl.ip": "Utility Model & Patent Application",

      "projects.title": "Projects",
      "projects.lead": "Click any project to inspect schematics, PCB layers, field photos, and engineering notes.",
      "filter.all": "All",
      "filter.power": "Power & EV",
      "filter.embedded": "Embedded",
      "filter.rd": "R&D",
      "card.open": "Details →",

      "p1.mediaCount": "3 views · PCB & Schematic",
      "p1.title": "72 V / 100 A 3-Phase BLDC Motor Driver",
      "p1.summary":
        "Custom EV inverter PCB, EasyEDA schematic, and bare-metal STM32F103 C firmware with IRF4668 bridge, flyback SMPS, AMC3302 isolated shunts, and CAN bus.",

      "p2.mediaCount": "5 photos · Track & Certificate",
      "p2.title": "Track Validation: Silesia Ring & Teknofest",
      "p2.summary":
        "3rd Place & Visual Design Award at Teknofest 2025, followed by 37.86 km/kWh (25th place) at Shell Eco-marathon Poland—the only Turkish team to finish the track.",

      "p3.mediaCount": "4 views · PCB, Bench & Schematic",
      "p3.title": "Standalone ESP32 QR Access Control Unit",
      "p3.summary":
        "Redesigned an access controller around NodeMCU-32S, etched the V1.0.5 copper PCB in-house, and wrote 7-module C/C++ firmware with MQTT ACK, DS3231 RTC, and OTA.",

      "p4.mediaCount": "2 docs · Utility Model & Patent",
      "p4.meta": "R&D & Intellectual Property · 2021–Present",
      "p4.title": "Energy-Generating Wheels & Anomaly Detection",
      "p4.summary":
        "Tire-embedded piezoelectric harvesting (12 pairs/wheel) and road-surface anomaly sensing (~60% bicycle trial accuracy). Utility Model TR 2025 000143 Y + Patent Filing.",

      "p5.mediaCount": "App Screens · piaroute.com",
      "p5.title": "Piaroute: Hazard-Aware Navigation App",
      "p5.summary":
        "Pre-launch OpenStreetMap routing and road-hazard reporting app with 3-user pin verification, KVKK face/plate blur, and planned wheel-sensor telemetry integration.",

      "p6.mediaCount": "Lab Prototype · Dual-MCU",
      "p6.meta": "Team Lead (3-Person Team) · Jan–Jun 2025",
      "p6.title": "AI-Based Accident Prevention Prototype",
      "p6.summary":
        "Dual-MCU (ESP32-CAM + ATmega2560) wheeled prototype fusing camera input and ultrasonic ranging over UART/SPI, achieving 85% accuracy in indoor lab runs.",

      "exp.title": "Experience",
      "exp.lead": "Engineering internships, industrial PLC automation, CNC machining, and maintenance.",
      "exp.d1": "Aug – Sep 2026",
      "exp.r1Role": "Embedded Systems Intern",
      "exp.r1Desc":
        "Converted a QR prototype into a standalone ESP32 access control unit; designed schematic and etched PCB in-house, and built 7-module C/C++ firmware with MQTT ACK, DS3231 RTC-NTP sync, offline buffering, and OTA.",
      "exp.d2": "Jan – Feb 2026",
      "exp.r2Role": "Electrical & Electronics Intern",
      "exp.r2Desc":
        "Commissioned electrical panels and PLC automation across 20+ production machines (synchronous, asynchronous, and servo drives); built MOSFET/TRIAC test circuits and reduced average MTTR by ~5%.",
      "exp.p2Floor": "Factory floor photo ↗",
      "exp.p2Bench": "Motor drive teardown ↗",
      "exp.d3": "Jun – Aug 2025",
      "exp.r3Role": "CNC Machine Operator",
      "exp.r3Desc": "Prepared AutoCAD and DeskCNC drawings, tuned CNC toolpaths, and supported production setup and machine fault checks.",
      "exp.d4": "Jul – Sep 2024",
      "exp.r4Role": "CNC Machine Operator",
      "exp.r4Desc": "Handled CAD/CAM nesting and cutting parameters to reduce scrap while maintaining tight part tolerances.",
      "exp.d5": "Jun – Nov 2023",
      "exp.r5Role": "Maintenance & Repair Operator",
      "exp.r5Desc": "Diagnosed mechanical and electrical faults on shop-floor equipment and logged recurring issues to aid maintenance.",

      "bg.title": "Skills, Education & Credentials",
      "bg.edu": "Education",
      "bg.ipPub": "Intellectual Property & Publication",
      "bg.courses": "Courses & Training",
      "bg.compCert": "Competition Recognition",
      "skills.d1": "Embedded & Cloud",
      "skills.d2": "Power Electronics",
      "skills.d3": "Motor Control",
      "skills.d4": "PCB, CAD & Industrial",

      "ip.degTitle": "B.Sc. Electrical & Electronics Engineering",
      "ip.gpa": "Expected June 2027 · GPA 2.91 / 4.00",
      "ip.courseLabel": "Core Coursework:",
      "ip.courses":
        "Power Electronics & Switching Converters · Electrical Machines & Industrial Drives · Microcontrollers & Embedded C · Digital Control Systems & Circuit Analysis",
      "ip.umTitle": "Registered Utility Model — TR 2025 000143 Y",
      "ip.umDesc": "Energy-Generating Wheel System · TÜRKPATENT (ESOGÜ)",
      "ip.patTitle": "Patent Application — Tire-Integrated Piezo Sensing",
      "ip.patDesc": "Filed via ePATS covering piezoelectric harvesting and road anomaly detection.",
      "ip.pubTag": "Publication",
      "ip.pubDesc": "Comparative literature review on conversion efficiency, Curie temperature, and environmental impact.",
      "ip.t2Date": "Apr 2026 – Present",
      "ip.t2Sub": "Esas Social / Berlitz · Selected among ~5,000 applicants",
      "ip.shellSub": "37.86 km/kWh · 25th Place (Prototype Battery-Electric)",

      "btn.viewCert": "View certificate ↗",
      "btn.viewFiling": "View filing receipt ↗",
      "btn.readPaper": "Read on Academia.edu ↗",
      "btn.viewAccept": "View acceptance ↗",
      "btn.copyEmail": "Copy Email",
      "btn.copied": "Copied ✓",
      "btn.close": "Close ✕",
      "btn.zoom": "Full screen ↗",

      "contact.title": "Contact",
      "contact.lead":
        "Open to internships, R&D collaborations, and engineering roles in power electronics, motor drives, and embedded systems.",
      "contact.phone": "Phone",
      "contact.location": "Location",
      "footer.right": "Electrical & Electronics Engineering Portfolio",
    },
    tr: {
      skip: "İçeriğe geç",
      "nav.projects": "Projeler",
      "nav.experience": "Deneyim",
      "nav.background": "Yetkinlik & Eğitim",
      "nav.contact": "İletişim",

      "hero.eyebrow": "Elektrik-Elektronik Mühendisliği · Eskişehir, Türkiye",
      "hero.title": "Kadir Önay",
      "hero.subtitle": "Güç elektroniği, BLDC motor sürücüler ve gömülü sistemler.",
      "hero.bio":
        "Eskişehir Osmangazi Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisiyim. Şematik ve PCB tasarımından STM32/ESP32 C/C++ yazılımına, tezgah ve pist testlerine kadar çalışıyorum—Shell Eco-marathon Europe'ta piste çıkan 72 V / 100 A BLDC motor sürücüden endüstriyel PLC panolarına ve patentli piezoelektrik tekerlek prototiplerine kadar.",
      "hero.focusLabel": "Gelişmek istediğim alan:",
      "hero.focusText":
        "Kariyerimi güç elektroniği, elektrikli araç motor sürücüleri ve gömülü donanım/yazılım tasarımı üzerine kuruyorum; özellikle inverter tasarımı, kapalı çevrim motor kontrolü (FOC) ve gerçek saha koşullarında güvenilir donanım geliştirme konularında derinleşmek istiyorum.",
      "hero.ctaWork": "Projeleri İncele",
      "hero.ctaPdf": "Portfolyo PDF ↓",
      "hero.caption": "Silesia Ring, Polonya · Shell Eco-marathon Europe 2026",

      "hl.bldc": "Özel 3 fazlı BLDC motor sürücü",
      "hl.shell": "Shell Eco-marathon '26 · 25.'lik",
      "hl.teknoVal": "Türkiye 3.'lüğü",
      "hl.tekno": "Teknofest 2025 Efficiency Challenge",
      "hl.ip": "Faydalı Model & Patent Başvurusu",

      "projects.title": "Projeler",
      "projects.lead": "Şemaları, PCB katmanlarını, saha fotoğraflarını ve mühendislik notlarını görmek için herhangi bir projeye tıklayın.",
      "filter.all": "Tümü",
      "filter.power": "Güç & EV",
      "filter.embedded": "Gömülü",
      "filter.rd": "Ar-Ge",
      "card.open": "Detaylar →",

      "p1.mediaCount": "3 görsel · PCB & Şematik",
      "p1.title": "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
      "p1.summary":
        "Özel EV inverter PCB'si, EasyEDA tam şematiği ve IRF4668 köprüsü, flyback SMPS, AMC3302 izole şöntler ve CAN hattı için sıfırdan STM32F103 C yazılımı.",

      "p2.mediaCount": "5 görsel · Pist & Sertifika",
      "p2.title": "Pist Doğrulaması: Silesia Ring & Teknofest",
      "p2.summary":
        "Teknofest 2025'te Türkiye 3.'lüğü ve Görsel Tasarım Ödülü; ardından Shell Eco-marathon Polonya'da 37.86 km/kWh (25.'lik) ile pisti tamamlayan tek Türk takımı.",

      "p3.mediaCount": "4 görsel · PCB, Tezgah & Şematik",
      "p3.title": "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
      "p3.summary":
        "NodeMCU-32S tabanlı yeni kontrol kartı tasarlandı, V1.0.5 bakır PCB şirket içinde üretildi; MQTT ACK, DS3231 RTC ve OTA destekli 7 modüllü C/C++ yazılımı yazıldı.",

      "p4.mediaCount": "2 belge · Faydalı Model & Patent",
      "p4.meta": "Ar-Ge & Fikri Mülkiyet · 2021–Günümüz",
      "p4.title": "Enerji Üreten Tekerlekler & Yol Anomalisi Tespiti",
      "p4.summary":
        "Lastik katmanlarına gömülü piezoelektrik enerji hasadı (12 çift/tekerlek) ve yol anomalisi algılama (~%60 bisiklet testi). Faydalı Model TR 2025 000143 Y + Patent.",

      "p5.mediaCount": "Ekranlar · piaroute.com",
      "p5.title": "Piaroute: Tehlike Farkındalıklı Navigasyon",
      "p5.summary":
        "3 kullanıcı doğrulaması, KVKK yüz/plaka bulanıklaştırma ve planlanan tekerlek sensörü entegrasyonuyla OpenStreetMap tabanlı yol anomalisi ve rota uygulaması.",

      "p6.mediaCount": "Lab Prototipi · Çift MCU",
      "p6.meta": "Takım Lideri (3 Kişilik Ekip) · Oca–Haz 2025",
      "p6.title": "Yapay Zeka Tabanlı Kaza Önleme Prototipi",
      "p6.summary":
        "Kamera girdisi ve ultrasonik mesafe ölçümünü UART/SPI üzerinden birleştiren çift MCU'lu (ESP32-CAM + ATmega2560) prototip; iç mekan testlerinde %85 doğruluk.",

      "exp.title": "Deneyim",
      "exp.lead": "Mühendislik stajları, endüstriyel PLC otomasyon, CNC operatörlüğü ve bakım deneyimi.",
      "exp.d1": "Ağu – Eyl 2026",
      "exp.r1Role": "Gömülü Sistemler Stajyeri",
      "exp.r1Desc":
        "QR prototipini bağımsız ESP32 geçiş kontrol ünitesine dönüştürdüm; şema ve bakır PCB'yi şirket içinde ürettim, MQTT ACK, DS3231 RTC-NTP, çevrimdışı tampon ve OTA destekli 7 modüllü C/C++ yazılımı yazdım.",
      "exp.d2": "Oca – Şub 2026",
      "exp.r2Role": "Elektrik-Elektronik Stajyeri",
      "exp.r2Desc":
        "20+ üretim makinesinin (senkron, asenkron, servo) elektrik panosu ve PLC otomasyon devreye alımında çalıştım; MOSFET/TRIAC test devreleri kurarak ortalama MTTR'yi ~%5 azalttım.",
      "exp.p2Floor": "Üretim sahası fotoğrafı ↗",
      "exp.p2Bench": "Motor sürücü arıza incelemesi ↗",
      "exp.d3": "Haz – Ağu 2025",
      "exp.r3Role": "CNC Makine Operatörü",
      "exp.r3Desc": "AutoCAD ve DeskCNC çizimleri hazırladım, takım yollarını optimize ettim ve üretim kurulumu/arıza kontrollerine destek verdim.",
      "exp.d4": "Tem – Eyl 2024",
      "exp.r4Role": "CNC Makine Operatörü",
      "exp.r4Desc": "Ölçü toleranslarını koruyarak fireyi azaltmak için CAD/CAM yerleşim ve kesim parametrelerini yönettim.",
      "exp.d5": "Haz – Kas 2023",
      "exp.r5Role": "Bakım ve Onarım Operatörü",
      "exp.r5Desc": "Üretim sahası ekipmanlarındaki mekanik ve elektriksel arızaları teşhis ettim ve tekrarlayan sorunları kayıt altına aldım.",

      "bg.title": "Yetkinlikler, Eğitim & Belgeler",
      "bg.edu": "Eğitim",
      "bg.ipPub": "Fikri Mülkiyet & Yayın",
      "bg.courses": "Kurslar & Eğitimler",
      "bg.compCert": "Yarışma Derecesi",
      "skills.d1": "Gömülü & Bulut",
      "skills.d2": "Güç Elektroniği",
      "skills.d3": "Motor Kontrol",
      "skills.d4": "PCB, CAD & Endüstriyel",

      "ip.degTitle": "Elektrik-Elektronik Mühendisliği Lisans",
      "ip.gpa": "Beklenen Mezuniyet Haziran 2027 · GNO 2.91 / 4.00",
      "ip.courseLabel": "Temel Dersler:",
      "ip.courses":
        "Güç Elektroniği ve Anahtarlamalı Dönüştürücüler · Elektrik Makinaları ve Sürücüler · Mikrodenetleyiciler ve Gömülü C · Sayısal Kontrol Sistemleri ve Devre Analizi",
      "ip.umTitle": "Tescilli Faydalı Model — TR 2025 000143 Y",
      "ip.umDesc": "Tekerlekler İçin Bir Enerji Üretim Sistemi · TÜRKPATENT (ESOGÜ)",
      "ip.patTitle": "Patent Başvurusu — Lastik İçi Piezo Algılama",
      "ip.patDesc": "Lastik katmanlarına gömülü enerji hasadı ve yol anomalisi tespiti için ePATS başvurusu.",
      "ip.pubTag": "Yayın",
      "ip.pubDesc": "Kuvars, PZT ve PVDF malzemelerinin verimlilik, Curie sıcaklığı ve çevresel etki karşılaştırması.",
      "ip.t2Date": "Nis 2026 – Günümüz",
      "ip.t2Sub": "Esas Sosyal / Berlitz · ~5.000 aday arasından seçildi",
      "ip.shellSub": "37.86 km/kWh · 25.'lik (Prototip Batarya-Elektrik)",

      "btn.viewCert": "Belgeyi gör ↗",
      "btn.viewFiling": "Başvuru alındısı ↗",
      "btn.readPaper": "Academia.edu'da oku ↗",
      "btn.viewAccept": "Kabul belgesi ↗",
      "btn.copyEmail": "E-postayı Kopyala",
      "btn.copied": "Kopyalandı ✓",
      "btn.close": "Kapat ✕",
      "btn.zoom": "Tam ekran ↗",

      "contact.title": "İletişim",
      "contact.lead":
        "Güç elektroniği, motor sürücüler ve gömülü sistemler alanlarında staj, Ar-Ge iş birliği ve mühendislik fırsatlarına açığım.",
      "contact.phone": "Telefon",
      "contact.location": "Konum",
      "footer.right": "Elektrik-Elektronik Mühendisliği Portfolyosu",
    },
  };

  // All full project galleries, specs, and design notes live neatly inside the modal
  const projects = {
    "ev-driver": {
      kicker: "POWER ELECTRONICS · MAVERA TT REV 1.0",
      gallery: [
        {
          src: "assets/images/ev-pcb-top.png",
          dark: true,
          labelEn: "Top PCB",
          labelTr: "Üst PCB",
          capEn: "Top layer 3D PCB render: STM32F103C8T6, flyback SMPS, DC-link capacitors, gate drivers, and CAN.",
          capTr: "Üst katman 3D PCB: STM32F103C8T6, flyback SMPS, DC-link kapasitör bankası, kapı sürücüler ve CAN.",
        },
        {
          src: "assets/images/ev-pcb-bottom.png",
          dark: true,
          labelEn: "Bottom PCB",
          labelTr: "Alt PCB",
          capEn: "Bottom layer 3D PCB render: 3-phase IRF4668PBF inverter bridge and heavy-copper power busbars.",
          capTr: "Alt katman 3D PCB: 3 fazlı IRF4668PBF MOSFET inverter köprüsü ve kalın bakır güç baraları.",
        },
        {
          src: "assets/images/ev-schematic.png",
          dark: false,
          labelEn: "EasyEDA Schematic",
          labelTr: "Tam Şematik",
          capEn: "Full EasyEDA schematic (Mavera TT REV 1.0): flyback SMPS, IRF4668 bridge, AMC3302 shunts, ACS770, MCP2551 CAN, TLP281-4 Hall.",
          capTr: "EasyEDA tam şematik (Mavera TT REV 1.0): flyback SMPS, IRF4668 köprüsü, AMC3302 şöntler, ACS770, MCP2551 CAN, TLP281-4 Hall.",
        },
      ],
      en: {
        title: "72 V / 100 A 3-Phase BLDC Motor Driver",
        meta: "Mavera Technology Team · Motor Driver Captain · Sep 2024 – Jul 2026",
        overview:
          "Led schematic design, PCB layout, bare-metal C firmware, and bench/track testing for our competition EV's primary traction inverter.",
        bulletsTitle: "Hardware & Firmware Highlights",
        bullets: [
          "3-phase IRF4668PBF MOSFET bridge rated for 72 V nominal (84 V max), 100 A peak, 20 kHz PWM.",
          "Dual-winding isolated flyback SMPS generating clean control and gate-drive rails.",
          "AMC3302 isolated per-phase shunt amplifiers for FOC plus ACS770 DC bus current sensing.",
          "TLP281-4 optocouplers with 74HC14 Schmitt triggers on Hall inputs and MCP2551 CAN telemetry.",
          "STM32F103C8T6 bare-metal C firmware supporting independent and complementary PWM modes.",
        ],
        specs: [
          ["Battery Bus", "72 V nom / 84 V max"],
          ["Current & PWM", "100 A peak · 20 kHz"],
          ["Power Stage", "IRF4668PBF · Isolated Flyback SMPS"],
          ["Current Sensing", "AMC3302 Phase Shunts + ACS770 Bus"],
          ["MCU & Comms", "STM32F103C8T6 · MCP2551 CAN"],
        ],
        notesTitle: "Engineering Notes & Design Trade-offs",
        notes: [
          [
            "Power & logic galvanic isolation",
            "Separated the 72 V power bus from 3.3 V STM32 logic with a dual-winding flyback SMPS and segregated ground returns to eliminate ground bounce at 100 A switching edges.",
          ],
          [
            "Phase current & Hall noise immunity",
            "Used AMC3302 isolated shunt amplifiers for FOC phase feedback and TLP281-4 + 74HC14 Schmitt conditioning on Hall lines to reject inverter EMI.",
          ],
        ],
      },
      tr: {
        title: "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
        meta: "Mavera Teknoloji Takımı · Motor Sürücü Kaptanı · Eyl 2024 – Tem 2026",
        overview:
          "Yarışma elektrikli aracımızın ana tahrik inverteri için şematik, PCB tasarımı, sıfırdan C yazılımı ve tezgah/pist doğrulamasını yönettim.",
        bulletsTitle: "Donanım ve Yazılım Öne Çıkanlar",
        bullets: [
          "72 V nominal (84 V maks), 100 A pik ve 20 kHz PWM için 3 fazlı IRF4668PBF MOSFET köprüsü.",
          "Temiz kontrol ve kapı sürücü beslemeleri için çift sargılı izole flyback SMPS.",
          "FOC için AMC3302 izole faz şönt amplifikatörleri ve DC bara akımı için ACS770 sensörü.",
          "Hall girişlerinde TLP281-4 optokuplör + 74HC14 Schmitt tetikleyici ve MCP2551 CAN telemetri.",
          "Bağımsız ve tamamlayıcı PWM modlarını destekleyen sıfırdan STM32F103C8T6 C yazılımı.",
        ],
        specs: [
          ["Batarya Barası", "72 V nom / 84 V maks"],
          ["Akım & PWM", "100 A pik · 20 kHz"],
          ["Güç Katı", "IRF4668PBF · İzole Flyback SMPS"],
          ["Akım Ölçümü", "AMC3302 Faz Şönt + ACS770 Bara"],
          ["MCU & İletişim", "STM32F103C8T6 · MCP2551 CAN"],
        ],
        notesTitle: "Saha Notları ve Tasarım Kararları",
        notes: [
          [
            "Güç ve lojik galvanik izolasyonu",
            "100 A anahtarlama anlarında toprak sıçramasını önlemek için 72 V güç barası çift sargılı flyback SMPS ve ayrı toprak dönüşleriyle 3.3 V STM32 katından izole edildi.",
          ],
          [
            "Faz akımı ve Hall gürültü bağışıklığı",
            "FOC geri beslemesi için AMC3302 izole şöntler, Hall hatlarında ise inverter EMI gürültüsünü bastırmak için TLP281-4 + 74HC14 kullanıldı.",
          ],
        ],
      },
    },

    competition: {
      kicker: "FIELD VALIDATION · POLAND & TÜRKİYE",
      gallery: [
        {
          src: "assets/images/silesia-inspection.jpg",
          dark: false,
          labelEn: "Silesia Inspection",
          labelTr: "Silesia Teknik Kontrol",
          capEn: "Passed full technical inspection at Silesia Ring, Poland — Shell Eco-marathon Europe 2026.",
          capTr: "Silesia Ring, Polonya'da teknik kontrol geçildi — Shell Eco-marathon Europe 2026.",
        },
        {
          src: "assets/images/silesia-track.jpg",
          dark: false,
          labelEn: "Silesia Track Run",
          labelTr: "Silesia Pist Sürüşü",
          capEn: "Official track run at Shell Eco-marathon Europe 2026 (37.86 km/kWh, 25th place).",
          capTr: "Shell Eco-marathon Europe 2026 resmi pist sürüşü (37.86 km/kWh, 25.'lik).",
        },
        {
          src: "assets/images/cert-shell.jpg",
          dark: false,
          labelEn: "Shell Certificate",
          labelTr: "Shell Sertifikası",
          capEn: "Official Shell Eco-marathon Poland 2026 Certificate of Results: 37.86 km/kWh, 25th place (June 28, 2026).",
          capTr: "Shell Eco-marathon Polonya 2026 Resmi Sonuç Sertifikası: 37.86 km/kWh, 25.'lik (28 Haziran 2026).",
        },
        {
          src: "assets/images/teknofest-ev.jpg",
          dark: false,
          labelEn: "Teknofest EV #42",
          labelTr: "Teknofest Araç #42",
          capEn: "Teknofest 2025 Efficiency Challenge (TÜBİTAK Gebze) — 3rd Place Nationally & 50,000 TL Visual Design Award.",
          capTr: "Teknofest 2025 Efficiency Challenge (TÜBİTAK Gebze) — Türkiye 3.'lüğü ve 50.000 TL Görsel Tasarım Ödülü.",
        },
        {
          src: "assets/images/teknofest-team.jpg",
          dark: false,
          labelEn: "Teknofest Stage",
          labelTr: "Teknofest Sahne",
          capEn: "Mavera Technology Team on stage at Teknofest 2025 Efficiency Challenge.",
          capTr: "Mavera Teknoloji Takımı, Teknofest 2025 ödül sahnesinde.",
        },
      ],
      en: {
        title: "Track Validation: Silesia Ring & Teknofest",
        meta: "Mavera Technology Team · 2025 – 2026",
        overview:
          "Bench-to-track validation of our custom BLDC motor driver and vehicle electrical systems under national and European competition scrutineering.",
        bulletsTitle: "Results & Track Protocol",
        bullets: [
          "Shell Eco-marathon Europe 2026 (Poland): 37.86 km/kWh, 25th place in Prototype Battery-Electric — only Turkish team to finish the track among 134 teams from 28 countries.",
          "Teknofest 2025 Efficiency Challenge (TÜBİTAK Gebze): 3rd Place Nationally + Visual Design Award (50,000 TL).",
          "Pre-event bench verification of PWM dead-time, gate waveforms, over-current limits, and flyback rail stability.",
          "Live pit telemetry diagnostics between track stints to refine commutation timing and resolve faults quickly.",
        ],
        specs: [
          ["Shell '26 Efficiency", "37.86 km/kWh (25th Place)"],
          ["Competition Field", "134 Teams · 28 Countries"],
          ["Teknofest 2025", "3rd Place + Visual Design Award"],
          ["Category", "Prototype Battery-Electric"],
        ],
        notesTitle: "Scrutineering & Track Notes",
        notes: [
          [
            "Passing Silesia Ring electrical scrutineering",
            "High-voltage insulation, emergency shutoff behavior, and wire harness routing were validated ahead of travel, allowing clean sign-off under international safety rules.",
          ],
          [
            "Between-stint efficiency tuning",
            "Logged real-time motor and DC bus telemetry via CAN to trim PWM drive parameters and keep traction efficiency consistent across runs.",
          ],
        ],
      },
      tr: {
        title: "Pist Doğrulaması: Silesia Ring & Teknofest",
        meta: "Mavera Teknoloji Takımı · 2025 – 2026",
        overview:
          "Özel BLDC motor sürücümüz ve araç elektrik sistemlerimizin ulusal ve Avrupa yarışma kuralları altında tezgah ve pist doğrulaması.",
        bulletsTitle: "Dereceler ve Pist Protokolü",
        bullets: [
          "Shell Eco-marathon Europe 2026 (Polonya): 37.86 km/kWh, Prototip Batarya-Elektrik 25.'liği — 28 ülkeden 134 takım arasında pisti tamamlayan tek Türk takımı.",
          "Teknofest 2025 Efficiency Challenge (TÜBİTAK Gebze): Türkiye 3.'lüğü + 50.000 TL Görsel Tasarım Ödülü.",
          "Yarış öncesi ölü zaman, kapı sinyali, aşırı akım koruması ve flyback besleme kararlılığı testleri.",
          "Sürüş aralarında CAN telemetrisi ile komütasyon ve PWM parametrelerinin sahada ince ayarı.",
        ],
        specs: [
          ["Shell '26 Verimlilik", "37.86 km/kWh (25.'lik)"],
          ["Katılım", "134 Takım · 28 Ülke"],
          ["Teknofest 2025", "Türkiye 3.'lüğü + Görsel Tasarım"],
          ["Kategori", "Prototip Batarya-Elektrik"],
        ],
        notesTitle: "Teknik Kontrol ve Pist Notları",
        notes: [
          [
            "Silesia Ring elektrik teknik kontrolü",
            "Yüksek gerilim izolasyonu, acil durdurma davranışı ve kablo demeti düzeni yarış öncesi doğrulanarak uluslararası güvenlik denetiminden sorunsuz geçildi.",
          ],
          [
            "Sürüş aralarında verimlilik ayarı",
            "CAN üzerinden gerçek zamanlı motor ve DC bara verileri izlenerek sürüşler arasında PWM ayarları optimize edildi.",
          ],
        ],
      },
    },

    "qr-access": {
      kicker: "EMBEDDED SYSTEMS · ÇÖZÜMTR V1.0.5",
      gallery: [
        {
          src: "assets/images/qr-pcb-copper.jpg",
          dark: false,
          labelEn: "Etched Copper PCB",
          labelTr: "Bakır PCB (V1.0.5)",
          capEn: "In-house toner/acetone etched copper board (COZUMTR QR Reader Card V1.0.5) with 0.15–2.00 mm trace test strips.",
          capTr: "Şirket içi toner/aseton transferi ile üretilen bakır kart (COZUMTR QR Reader Card V1.0.5), 0.15–2.00 mm yol test şeritleriyle.",
        },
        {
          src: "assets/images/qr-breadboard.jpg",
          dark: false,
          labelEn: "Bench Lock Test",
          labelTr: "Kilit Masa Testi",
          capEn: "Live bench test: ESP32, GM65 QR scanner, DS3231 RTC, relay module, 15 V AC bell transformer, and electric door lock.",
          capTr: "Canlı masa testi: ESP32, GM65 QR okuyucu, DS3231 RTC, röle, 15 V AC zil trafosu ve elektrikli kapı kilidi.",
        },
        {
          src: "assets/images/qr-schematic.jpg",
          dark: false,
          labelEn: "Circuit Schematic",
          labelTr: "Devre Şematiği",
          capEn: "Power stage (LM2596 5 V + AMS1117 3.3 V) and control circuit (NodeMCU-32S, DS3231KM, GM65, relay output).",
          capTr: "Güç devresi (LM2596 5 V + AMS1117 3.3 V) ve kontrol devresi (NodeMCU-32S, DS3231KM, GM65, röle çıkışı).",
        },
        {
          src: "assets/images/qr-access-diagram.png",
          dark: false,
          labelEn: "Block Diagram",
          labelTr: "Blok Diyagram",
          capEn: "Hardware & 7-module C/C++ firmware architecture for the standalone ESP32 QR access controller.",
          capTr: "Bağımsız ESP32 QR geçiş kontrol ünitesi donanım ve 7 modüllü C/C++ yazılım mimarisi.",
        },
      ],
      en: {
        title: "Standalone ESP32 QR Access Control Unit",
        meta: "Embedded Systems Internship · ÇözümTR Payment System · Aug – Sep 2026",
        overview:
          "Converted an existing prototype into a standalone ESP32 access control unit during a 20-day internship—covering schematic capture, in-house copper PCB etching, bench lock testing, and 7-module C/C++ firmware.",
        bulletsTitle: "Hardware & Firmware Scope",
        bullets: [
          "Redesigned around NodeMCU-32S (ESP32) with LM2596 (5 V) + AMS1117 (3.3 V) power regulation.",
          "Fabricated V1.0.5 copper PCB in-house via toner/acetone transfer with 0.15–2.00 mm etching test strips.",
          "Structured firmware into 7 modular C/C++ components: GM65 UART scanning, encrypted token verification, QR provisioning, MQTT ACK door control, DS3231 RTC-NTP sync, flash offline queue, and OTA.",
          "Validated relay isolation and actuation on the bench with a 15 V AC bell transformer and electric door strike.",
        ],
        specs: [
          ["Main MCU", "NodeMCU-32S (ESP32, Wi-Fi)"],
          ["Power Stage", "LM2596 (5 V) → AMS1117 (3.3 V)"],
          ["Scanner & RTC", "GM65 UART · DS3231KM + NTP"],
          ["Connectivity", "MQTT with ACK · Offline Queue · OTA"],
        ],
        notesTitle: "Engineering Notes & Design Trade-offs",
        notes: [
          [
            "Calibrating in-house PCB etching tolerances",
            "Included 0.15–2.00 mm copper test strips right on V1.0.5 to verify the safe minimum trace width for toner/acetone fabrication before soldering.",
          ],
          [
            "Offline continuity without losing audit timestamps",
            "Paired flash event buffering with a battery-backed DS3231KM RTC so offline scans retain accurate timestamps and batch-sync once Wi-Fi returns.",
          ],
        ],
      },
      tr: {
        title: "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
        meta: "Gömülü Sistemler Stajı · ÇözümTR Ödeme Sistemleri · Ağu – Eyl 2026",
        overview:
          "20 günlük stajda mevcut prototipi şema, şirket içi bakır PCB üretimi, kilit masa testi ve 7 modüllü C/C++ yazılımıyla bağımsız ESP32 geçiş kontrol ünitesine dönüştürdüm.",
        bulletsTitle: "Donanım ve Yazılım Kapsamı",
        bullets: [
          "NodeMCU-32S (ESP32), LM2596 (5 V) + AMS1117 (3.3 V) güç katı ile kontrol kartı sıfırdan tasarlandı.",
          "V1.0.5 bakır kart 0.15–2.00 mm yol genişliği kalibrasyon şeritleriyle şirket içinde toner/aseton yöntemiyle üretildi.",
          "7 modüllü C/C++ yazılım: GM65 UART okuma, şifreli token doğrulama, QR ile yapılandırma, ACK'lı MQTT, DS3231 RTC-NTP, çevrimdışı flash kuyruğu ve OTA.",
          "15 V AC zil trafosu ve elektrikli kapı kilidiyle masa üstünde röle izolasyonu ve tetikleme testleri yapıldı.",
        ],
        specs: [
          ["Ana MCU", "NodeMCU-32S (ESP32, Wi-Fi)"],
          ["Güç Katı", "LM2596 (5 V) → AMS1117 (3.3 V)"],
          ["Okuyucu & RTC", "GM65 UART · DS3231KM + NTP"],
          ["Haberleşme", "ACK'lı MQTT · Çevrimdışı Kuyruk · OTA"],
        ],
        notesTitle: "Saha Notları ve Tasarım Kararları",
        notes: [
          [
            "Şirket içi PCB aşındırma tolerans kalibrasyonu",
            "Lehimleme öncesi güvenli minimum yol genişliğini doğrulamak için V1.0.5 kartına 0.15–2.00 mm bakır test şeritleri eklendi.",
          ],
          [
            "İnternet kesintisinde zaman damgası sürekliliği",
            "Flash olay tamponu pilli DS3231KM RTC ile eşleştirilerek çevrimdışı geçişlerin doğru zaman damgasıyla saklanıp bağlantı gelince toplu aktarılması sağlandı.",
          ],
        ],
      },
    },

    "piezo-wheels": {
      kicker: "R&D & INTELLECTUAL PROPERTY · TR 2025 000143 Y",
      gallery: [
        {
          src: "assets/images/utility-model.jpg",
          dark: false,
          labelEn: "Utility Model Certificate",
          labelTr: "Faydalı Model Belgesi",
          capEn: "TÜRKPATENT Utility Model Certificate No: TR 2025 000143 Y (Issued September 21, 2026).",
          capTr: "TÜRKPATENT Faydalı Model Belgesi No: TR 2025 000143 Y (21 Eylül 2026).",
        },
        {
          src: "assets/images/patent-receipt.png",
          dark: false,
          labelEn: "ePATS Patent Filing",
          labelTr: "ePATS Patent Başvurusu",
          capEn: "ePATS Patent Application Receipt (Filed November 23, 2026): Tire-Integrated Piezoelectric Energy Generation & Road Anomaly Detection.",
          capTr: "ePATS Patent Başvuru Alındısı (23 Kasım 2026): Lastik Katmanlarına Entegre Piezoelektrik Enerji Üretimi ve Yol Anomalisi Tespiti.",
        },
      ],
      en: {
        title: "Energy-Generating Wheels & Road Anomaly Detection",
        meta: "Independent & University R&D · Aug 2021 – Present",
        overview:
          "Embeds piezoelectric transducers inside wheel/tire layers to harvest energy from rolling deformation while reading road-surface anomaly signatures.",
        bulletsTitle: "System & Prototype Work",
        bullets: [
          "12 piezoelectric pairs per wheel coupled with bridge rectifier, MOSFET switching, DC-DC conversion, and BMS stage.",
          "Built lab rigs and an instrumented bicycle prototype; early-stage field trials reached ~60% accuracy distinguishing potholes from speed bumps.",
          "Granted Utility Model TR 2025 000143 Y (Sep 2026, ESOGÜ) and filed a separate ePATS patent application (Nov 2026).",
        ],
        specs: [
          ["Transducer Layout", "12 Piezo Pairs / Wheel"],
          ["Power Stage", "Rectifier · MOSFET · DC-DC · BMS"],
          ["Bicycle Trials", "~60% Pothole vs. Speed-Bump"],
          ["IP Records", "TR 2025 000143 Y + Patent Filing"],
        ],
        notesTitle: "Engineering Notes",
        notes: [
          [
            "Dual-use sensing & harvesting",
            "Tapping the voltage waveform through an ADC divider before energy storage lets the same embedded piezo array act as both a harvesting element and a road-impact sensor.",
          ],
        ],
      },
      tr: {
        title: "Enerji Üreten Tekerlekler & Yol Anomalisi Tespiti",
        meta: "Bağımsız ve Üniversite Ar-Ge · Ağu 2021 – Günümüz",
        overview:
          "Tekerlek/lastik katmanlarına yerleştirilen piezoelektrik elemanlarla deformasyondan elektrik enerjisi üretirken yol yüzeyi anomalilerini algılayan sistem.",
        bulletsTitle: "Sistem ve Prototip Çalışmaları",
        bullets: [
          "Tekerlek başına 12 piezoelektrik çifti; köprü doğrultucu, MOSFET anahtarlama, DC-DC dönüştürücü ve BMS katı.",
          "Laboratuvar düzenekleri ve bisiklet prototipi üretildi; erken saha denemelerinde çukur-kasis ayrımında ~%60 doğruluk kaydedildi.",
          "TR 2025 000143 Y Faydalı Model Tescili (Eyl 2026, ESOGÜ) alındı ve Kasım 2026'da ayrı patent başvurusu yapıldı.",
        ],
        specs: [
          ["Dönüştürücü Düzeni", "12 Piezo Çifti / Tekerlek"],
          ["Güç Katı", "Doğrultucu · MOSFET · DC-DC · BMS"],
          ["Bisiklet Testi", "~%60 Çukur / Kasis Ayrımı"],
          ["Fikri Mülkiyet", "TR 2025 000143 Y + Patent Başvurusu"],
        ],
        notesTitle: "Mühendislik Notu",
        notes: [
          [
            "Çift amaçlı algılama ve enerji hasadı",
            "Üretilen gerilim dalga formunun depolama öncesinde ADC bölücü ile okunması, aynı piezo dizisinin hem enerji hasadı hem yol darbe sensörü olarak çalışmasını sağladı.",
          ],
        ],
      },
    },

    piaroute: {
      kicker: "MOBILE & CLOUD · $5,000 AWS ACTIVATE",
      externalUrl: "https://piaroute.com/",
      externalLabelEn: "Visit piaroute.com ↗",
      externalLabelTr: "piaroute.com'u aç ↗",
      gallery: [
        {
          src: "assets/images/piaroute-screens.jpg",
          dark: false,
          labelEn: "App Screens",
          labelTr: "Uygulama Ekranları",
          capEn: "Hazard-aware OpenStreetMap route comparison, 1–5 severity manual reporting with KVKK consent, and street-level anomaly map.",
          capTr: "OpenStreetMap alternatif rota karşılaştırması, 1–5 şiddet ve KVKK onaylı bildirim, sokak seviyesi anomali haritası.",
        },
      ],
      en: {
        title: "Piaroute: Hazard-Aware Navigation App",
        meta: "Pre-Launch Platform (piaroute.com) · $5,000 AWS Credits · 2026",
        overview:
          "Road-anomaly reporting and hazard-aware navigation application built on OpenStreetMap and AWS, designed to integrate with wheel sensor hardware after R&D.",
        bulletsTitle: "Platform Architecture",
        bullets: [
          "Multi-modal OpenStreetMap routing comparing alternate paths across car, transit, bicycle, and walking modes.",
          "1–5 severity grading scale; reported pins start orange and require 3-user confirmation before turning verified green.",
          "KVKK privacy pipeline before upload: automatic face/license-plate blurring, EXIF metadata stripping, and explicit consent.",
        ],
        specs: [
          ["Website", "piaroute.com (Waitlist Open)"],
          ["Cloud Credits", "$5,000 AWS Activate"],
          ["Routing", "OpenStreetMap Multi-Modal"],
          ["Verification & Privacy", "3-User Pin · KVKK Blur & EXIF Strip"],
        ],
        notesTitle: "Design Notes",
        notes: [
          [
            "Filtering noisy crowd reports",
            "Requiring 3-user pin confirmation prevents single false reports from triggering unnecessary detours while still showing unverified reports transparently.",
          ],
        ],
      },
      tr: {
        title: "Piaroute: Tehlike Farkındalıklı Navigasyon",
        meta: "Ön Lansman Platformu (piaroute.com) · $5.000 AWS Kredisi · 2026",
        overview:
          "OpenStreetMap ve AWS üzerine kurulu, devam eden Ar-Ge sonrası tekerlek sensör donanımıyla entegre olacak yol anomalisi ve güvenli rota uygulaması.",
        bulletsTitle: "Platform Mimarisi",
        bullets: [
          "Araç, toplu taşıma, bisiklet ve yaya modlarında süre, mesafe ve tehlike karşılaştırmalı OpenStreetMap rotalama.",
          "1–5 şiddet ölçeği; yeni bildirimler turuncu başlar ve 3 kullanıcı onayıyla yeşil (doğrulanmış) duruma geçer.",
          "Yükleme öncesi KVKK gizlilik adımları: yüz/plaka bulanıklaştırma, EXIF temizliği ve açık rıza.",
        ],
        specs: [
          ["Web Sitesi", "piaroute.com (Bekleme Listesi)"],
          ["Bulut Kredisi", "$5.000 AWS Activate"],
          ["Rotalama", "OpenStreetMap Çok Modlu"],
          ["Doğrulama & Gizlilik", "3 Kullanıcı Onayı · KVKK & EXIF"],
        ],
        notesTitle: "Tasarım Notu",
        notes: [
          [
            "Yanlış bildirimleri filtrelemek",
            "3 kullanıcı onayı gereksinimi tekil hatalı ihbarların sürücüleri gereksiz dolaştırmasını önlerken yeni bildirimlerin haritada şeffaf görünmesini sağlar.",
          ],
        ],
      },
    },

    "accident-prevention": {
      kicker: "DUAL-MCU PROTOTYPE · TEAM LEAD",
      gallery: [
        {
          src: "assets/images/esp32-robot.jpg",
          dark: false,
          labelEn: "Lab Prototype",
          labelTr: "Lab Prototipi",
          capEn: "ESP32-CAM + ATmega2560 wheeled lab prototype combining camera input and ultrasonic distance sensing.",
          capTr: "Kamera girdisi ve ultrasonik mesafe ölçümünü birleştiren ESP32-CAM + ATmega2560 laboratuvar prototipi.",
        },
      ],
      en: {
        title: "AI-Based Accident Prevention Prototype",
        meta: "Team Lead (3-Person Engineering Team) · Jan – Jun 2025",
        overview:
          "Led a 3-person team building a dual-MCU wheeled prototype combining ESP32-CAM visual input with ATmega2560 ultrasonic ranging and sensor fusion.",
        bulletsTitle: "Architecture & Testing",
        bullets: [
          "Split responsibilities between ESP32-CAM (visual capture/processing) and ATmega2560 (deterministic ultrasonic ranging and actuation).",
          "Built UART/SPI inter-MCU communication structured for modular vehicle control integration.",
          "Recorded 85% hazard detection accuracy across varying obstacle distances and indoor lighting in controlled lab runs.",
        ],
        specs: [
          ["Role", "Team Lead (3-Person Team)"],
          ["MCUs", "ESP32-CAM + ATmega2560"],
          ["Interfaces", "UART / SPI · Sensor Fusion"],
          ["Lab Accuracy", "85% (Controlled Indoor Runs)"],
        ],
        notesTitle: "Engineering Notes",
        notes: [
          [
            "Why dual-MCU instead of a single ESP32?",
            "Offloading ultrasonic echo timing and motor/brake control to ATmega2560 over UART/SPI kept proximity response deterministic regardless of camera frame latency.",
          ],
        ],
      },
      tr: {
        title: "Yapay Zeka Tabanlı Kaza Önleme Prototipi",
        meta: "Takım Lideri (3 Kişilik Ekip) · Oca – Haz 2025",
        overview:
          "3 kişilik ekibe liderlik ederek ESP32-CAM kamera girdisi ile ATmega2560 ultrasonik mesafe ölçümünü birleştiren çift mikrodenetleyicili prototip geliştirdik.",
        bulletsTitle: "Mimari ve Testler",
        bullets: [
          "Görev paylaşımı: ESP32-CAM görüntü yakalama/işleme, ATmega2560 deterministik ultrasonik ölçüm ve sürüş kontrolü.",
          "Araç kontrol veriyollarına modüler entegrasyona uygun UART/SPI mikrodenetleyici haberleşmesi kuruldu.",
          "Farklı engel mesafeleri ve iç mekan aydınlatmalarında yapılan laboratuvar denemelerinde %85 doğruluk elde edildi.",
        ],
        specs: [
          ["Rol", "Takım Lideri (3 Kişilik Ekip)"],
          ["MCU'lar", "ESP32-CAM + ATmega2560"],
          ["Arayüzler", "UART / SPI · Sensör Füzyonu"],
          ["Lab Doğruluğu", "%85 (Kontrollü İç Mekan)"],
        ],
        notesTitle: "Mühendislik Notu",
        notes: [
          [
            "Neden tek ESP32 yerine çift MCU?",
            "Ultrasonik zamanlama ve motor/fren kontrolünü UART/SPI üzerinden ATmega2560'a ayırmak, kamera kare gecikmesinden bağımsız deterministik tepki sağladı.",
          ],
        ],
      },
    },
  };

  let currentLang = localStorage.getItem("kadir_lang") || "en";
  let currentTheme = localStorage.getItem("kadir_theme") || "light";
  let activeProjectId = null;
  let activeSlideIdx = 0;

  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const projectModal = document.getElementById("projectModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", currentTheme);
    localStorage.setItem("kadir_theme", currentTheme);
    if (themeIcon) themeIcon.textContent = currentTheme === "dark" ? "☀" : "☾";
  }

  function applyLang(lang) {
    currentLang = lang === "tr" ? "tr" : "en";
    htmlEl.setAttribute("lang", currentLang);
    localStorage.setItem("kadir_lang", currentLang);

    const dict = i18n[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    if (langToggle) {
      langToggle.querySelectorAll("[data-lang-opt]").forEach((span) => {
        span.classList.toggle("is-active", span.getAttribute("data-lang-opt") === currentLang);
      });
    }

    if (activeProjectId) renderModal(activeProjectId, activeSlideIdx);
  }

  // Filter Projects
  function initFilters() {
    const tabs = document.querySelectorAll(".filter-tab");
    const cards = document.querySelectorAll(".project-card");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-filter");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        cards.forEach((card) => {
          const cats = (card.getAttribute("data-category") || "").split(/\s+/);
          card.classList.toggle("is-hidden", filter !== "all" && !cats.includes(filter));
        });
      });
    });
  }

  // Lightbox
  function openLightbox(src, caption, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    if (!activeProjectId) document.body.style.overflow = "";
  }

  // Project Detail Modal
  function renderModal(id, slideIdx = 0) {
    const proj = projects[id];
    if (!proj) return;
    activeProjectId = id;
    activeSlideIdx = Math.min(Math.max(0, slideIdx), proj.gallery.length - 1);

    const data = proj[currentLang];
    const slide = proj.gallery[activeSlideIdx];
    const cap = currentLang === "tr" ? slide.capTr : slide.capEn;
    const dict = i18n[currentLang];

    modalKicker.textContent = proj.kicker;

    const thumbsHtml =
      proj.gallery.length > 1
        ? `<div class="modal-thumbs">${proj.gallery
            .map((g, idx) => {
              const lbl = currentLang === "tr" ? g.labelTr : g.labelEn;
              return `<button type="button" class="modal-thumb-btn${idx === activeSlideIdx ? " is-active" : ""}" data-slide-idx="${idx}">${escapeHtml(lbl)}</button>`;
            })
            .join("")}</div>`
        : "";

    const bulletsHtml = data.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
    const specsHtml = data.specs
      .map(([k, v]) => `<div class="modal-spec-row"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
      .join("");
    const notesHtml = data.notes
      .map(([t, d]) => `<div class="modal-note-item"><strong>${escapeHtml(t)}</strong><p>${escapeHtml(d)}</p></div>`)
      .join("");
    const extHtml = proj.externalUrl
      ? `<div class="modal-ext-link"><a href="${escapeHtml(proj.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${escapeHtml(currentLang === "tr" ? proj.externalLabelTr : proj.externalLabelEn)}</a></div>`
      : "";

    modalBody.innerHTML = `
      <h2 class="modal-title" id="modalTitle">${escapeHtml(data.title)}</h2>
      <p class="modal-meta">${escapeHtml(data.meta)}</p>
      <p class="modal-overview">${escapeHtml(data.overview)}</p>

      <div class="modal-gallery">
        <div class="modal-stage${slide.dark ? " is-dark" : ""}">
          <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(cap)}" id="modalStageImg">
        </div>
        <div class="modal-caption">
          <span>${escapeHtml(cap)}</span>
          <button type="button" class="text-link" id="modalZoomBtn">${escapeHtml(dict["btn.zoom"])}</button>
        </div>
        ${thumbsHtml}
      </div>

      <div class="modal-grid">
        <div>
          <h3 class="modal-section-title">${escapeHtml(data.bulletsTitle)}</h3>
          <ul class="modal-list">${bulletsHtml}</ul>
          ${extHtml}
        </div>
        <div>
          <h3 class="modal-section-title">${currentLang === "tr" ? "Teknik Özellikler" : "Key Specifications"}</h3>
          <div class="modal-specs">${specsHtml}</div>
        </div>
      </div>

      <div class="modal-notes">
        <h3 class="modal-section-title">${escapeHtml(data.notesTitle)}</h3>
        ${notesHtml}
      </div>
    `;

    modalBody.querySelectorAll("[data-slide-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderModal(id, Number(btn.getAttribute("data-slide-idx")));
      });
    });

    const stageImg = document.getElementById("modalStageImg");
    const zoomBtn = document.getElementById("modalZoomBtn");
    const triggerZoom = () => openLightbox(slide.src, cap, data.title);
    if (stageImg) stageImg.addEventListener("click", triggerZoom);
    if (zoomBtn) zoomBtn.addEventListener("click", triggerZoom);

    modalBackdrop.hidden = false;
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    activeProjectId = null;
    modalBackdrop.hidden = true;
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }

  function initCardsAndMedia() {
    document.querySelectorAll("[data-open-project]").forEach((card) => {
      const open = () => renderModal(card.getAttribute("data-open-project"), 0);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    document.querySelectorAll(".zoomable-img").forEach((img) => {
      img.addEventListener("click", () => {
        const cap =
          currentLang === "tr"
            ? img.getAttribute("data-caption-tr") || img.alt
            : img.getAttribute("data-caption-en") || img.alt;
        openLightbox(img.src, cap, img.alt);
      });
    });

    document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-lightbox-src");
        const cap =
          currentLang === "tr"
            ? btn.getAttribute("data-caption-tr") || ""
            : btn.getAttribute("data-caption-en") || "";
        openLightbox(src, cap, cap);
      });
    });

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", closeModal);
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!lightbox.hidden) closeLightbox();
        else if (activeProjectId) closeModal();
      }
    });
  }

  function initCopyEmail() {
    const btn = document.getElementById("copyEmail");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(val);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      btn.textContent = i18n[currentLang]["btn.copied"];
      setTimeout(() => {
        btn.textContent = i18n[currentLang]["btn.copyEmail"];
      }, 1800);
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => applyLang(currentLang === "en" ? "tr" : "en"));
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", () => applyTheme(currentTheme === "dark" ? "light" : "dark"));
  }

  applyTheme(currentTheme);
  applyLang(currentLang);
  initFilters();
  initCardsAndMedia();
  initCopyEmail();
})();

/* ==========================================================================
   Kadir Önay — Portfolio Interactions
   EN/TR i18n, Theme toggle, PCB Top/Bottom flip, IP Doc toggle,
   Project filters, Technical Breakdown drawer, Lightbox, Copy email.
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
      "hero.kicker": "Electrical & Electronics Engineering · Eskişehir, Türkiye",
      "hero.title": "Power electronics, motor drives, and embedded systems.",
      "hero.lead":
        "I'm Kadir Önay, an Electrical & Electronics Engineering student at ESOGÜ. I design hardware from schematic and PCB layout through C/C++ firmware to bench and track validation—including a 72 V / 100 A BLDC inverter raced at Shell Eco-marathon Europe, standalone ESP32 boards, and patented piezoelectric wheel prototypes.",
      "hero.ctaWork": "Explore projects",
      "hero.ctaContact": "Get in touch",
      "hero.capTrack": "Silesia Ring, Poland · Shell Eco-marathon '26",
      "hero.capPcb": "72 V / 100 A BLDC Inverter PCB",
      "hl.bldc": "Custom 3-phase BLDC driver, 20 kHz FOC",
      "hl.teknoVal": "3rd Place",
      "hl.teknoDesc": "Teknofest 2025 Efficiency Challenge EV",
      "hl.shellVal": "134 Teams",
      "hl.shellDesc": "Shell Eco-marathon '26 track finish, Poland",
      "hl.ipDesc": "Registered Utility Model & Patent Application",
      "work.eyebrow": "Selected Work",
      "work.title": "Hardware, firmware, and field validation.",
      "filter.all": "All",
      "filter.power": "Power & EV",
      "filter.embedded": "Embedded",
      "filter.rd": "R&D & App",
      "btn.details": "Read technical breakdown →",
      "btn.protocol": "Bench & scrutineering protocol →",
      "btn.close": "Close",
      "btn.copy": "Copy",
      "btn.copied": "Copied",
      "p1.topLabel": "Top Layer · STM32F103 & Flyback SMPS",
      "p1.bottomLabel": "Bottom Layer · 3-Phase IRF4668 Inverter Bridge",
      "p1.btnTop": "Top Layer",
      "p1.btnBottom": "Bottom Layer",
      "p1.role": "Motor Driver Captain · Sep 2024 – Jul 2026",
      "p1.title": "72 V / 100 A 3-Phase BLDC Motor Driver",
      "p1.desc":
        "Designed a custom 3-phase electric vehicle inverter PCB and bare-metal C control firmware from scratch. Combines an IRF4668 MOSFET bridge and heavy-copper power busbars with a flyback isolated SMPS, isolated per-phase shunt sensing for Field-Oriented Control (FOC), and an ACS770 DC bus sensor for fault protection.",
      "p2.title": "Competition Validation: Teknofest & Silesia Ring",
      "p2.desc":
        "Validated our custom STM32F103C8T6 motor driver and closed-loop firmware under international scrutineering and race conditions. Placed 3rd nationally at Teknofest 2025 Efficiency Challenge, then passed full safety inspection and completed the track at Silesia Ring, Poland among 134 teams from 28 countries—the only Turkish team to complete the track in 2026.",
      "p2.f1Title": "Teknofest 2025",
      "p2.f1Desc": "3rd Place Nationally (EV Efficiency Challenge)",
      "p2.f2Title": "Shell Eco-marathon '26",
      "p2.f2Desc": "Track finished · 134 teams, 28 countries",
      "p3.period": "Aug – Sep 2026",
      "p3.title": "Standalone ESP32 QR Access Control Unit",
      "p3.desc":
        "Converted an existing QR prototype into a standalone ESP32 access controller during a 20-day internship. Covered schematic capture, PCB layout, in-house toner/acetone board fabrication, and a 7-module C/C++ firmware architecture with encrypted QR verification, offline flash buffering, MQTT ACK, and OTA updates.",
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
      "exp.r2Role": "Electrical & Electronics Intern",
      "exp.r2Desc":
        "Commissioned electrical panels and PLC automation for 20+ production machines (synchronous, asynchronous, and servo drives); built MOSFET/TRIAC test circuits and reduced average MTTR by ~5%.",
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
      "ip.subTrain": "Courses & Programs",
      "ip.t2Date": "Apr 2026 – Present",
      "ip.t4Date": "Aug 2025 – Present",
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
      "hero.kicker": "Elektrik-Elektronik Mühendisliği · Eskişehir, Türkiye",
      "hero.title": "Güç elektroniği, motor sürücüler ve gömülü sistemler.",
      "hero.lead":
        "Ben Kadir Önay, ESOGÜ Elektrik-Elektronik Mühendisliği öğrencisiyim. Şematik ve PCB tasarımından C/C++ gömülü yazılıma, tezgah testinden pist doğrulamasına kadar donanım geliştiriyorum — Shell Eco-marathon Avrupa'da yarışan 72 V / 100 A BLDC inverter, bağımsız ESP32 kartları ve tescilli piezoelektrik tekerlek prototipleri dahil.",
      "hero.ctaWork": "Projeleri incele",
      "hero.ctaContact": "İletişime geç",
      "hero.capTrack": "Silesia Ring, Polonya · Shell Eco-marathon '26",
      "hero.capPcb": "72 V / 100 A BLDC İnverter PCB",
      "hl.bldc": "Özel 3 fazlı BLDC sürücü, 20 kHz FOC",
      "hl.teknoVal": "Türkiye 3.'lüğü",
      "hl.teknoDesc": "Teknofest 2025 Efficiency Challenge EV",
      "hl.shellVal": "134 Takım",
      "hl.shellDesc": "Shell Eco-marathon '26 pist tamamlama, Polonya",
      "hl.ipDesc": "Tescilli Faydalı Model & Patent Başvurusu",
      "work.eyebrow": "Seçili Çalışmalar",
      "work.title": "Donanım, gömülü yazılım ve saha doğrulaması.",
      "filter.all": "Tümü",
      "filter.power": "Güç & EV",
      "filter.embedded": "Gömülü",
      "filter.rd": "Ar-Ge & Uygulama",
      "btn.details": "Teknik detayları incele →",
      "btn.protocol": "Test ve teknik kontrol protokolü →",
      "btn.close": "Kapat",
      "btn.copy": "Kopyala",
      "btn.copied": "Kopyalandı",
      "p1.topLabel": "Üst Katman · STM32F103 & Flyback SMPS",
      "p1.bottomLabel": "Alt Katman · 3 Fazlı IRF4668 İnverter Köprüsü",
      "p1.btnTop": "Üst Katman",
      "p1.btnBottom": "Alt Katman",
      "p1.role": "Motor Sürücü Kaptanı · Eyl 2024 – Tem 2026",
      "p1.title": "72 V / 100 A 3 Fazlı BLDC Motor Sürücü",
      "p1.desc":
        "Yarışma elektrikli aracımız için 3 fazlı BLDC inverter PCB'sini ve C tabanlı kontrol yazılımını sıfırdan geliştirdim. IRF4668 MOSFET köprüsü ve kalın bakır güç baralarını, izoleli flyback SMPS, FOC için izoleli faz şönt ölçümü ve DC bara koruma için ACS770 sensörüyle birleştirir.",
      "p2.title": "Yarışma Doğrulaması: Teknofest & Silesia Ring",
      "p2.desc":
        "Özel STM32F103C8T6 motor sürücümüzü ve kapalı çevrim yazılımımızı uluslararası teknik kontrol ve pist koşullarında doğruladık. Teknofest 2025 Efficiency Challenge'da Türkiye 3.'sü olduk; ardından Polonya Silesia Ring'de 28 ülkeden 134 takım arasında teknik kontrolü geçip 2026'da pisti tamamlayan tek Türk takımı olduk.",
      "p2.f1Title": "Teknofest 2025",
      "p2.f1Desc": "Türkiye 3.'lüğü (Efficiency Challenge EV)",
      "p2.f2Title": "Shell Eco-marathon '26",
      "p2.f2Desc": "Pist tamamlandı · 134 takım, 28 ülke",
      "p3.period": "Ağu – Eyl 2026",
      "p3.title": "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
      "p3.desc":
        "20 günlük stajda mevcut QR prototipini bağımsız ESP32 geçiş kontrol cihazına dönüştürdüm. Şematik/PCB tasarımı, toner-aseton transferiyle atölye içi kart üretimi ve şifreli QR doğrulama, çevrimdışı flash kayıt, MQTT ACK ve OTA destekli 7 modüllü C/C++ yazılımı kapsar.",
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
      "exp.r2Role": "Elektrik-Elektronik Stajyeri",
      "exp.r2Desc":
        "20+ üretim makinesinin (senkron, asenkron ve servo sürücüler) elektrik panoları ve PLC otomasyonunu devreye aldım; MOSFET/TRIAC test devreleri kurarak ortalama MTTR süresini ~%5 azalttım.",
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
      "ip.subTrain": "Programlar ve Eğitimler",
      "ip.t2Date": "Nis 2026 – Devam",
      "ip.t4Date": "Ağu 2025 – Devam",
      "contact.eyebrow": "İletişim",
      "contact.title": "İletişime geçelim.",
      "contact.lead":
        "Güç elektroniği, motor sürücüler ve gömülü sistemler alanlarında staj, Ar-Ge iş birlikleri ve mühendislik fırsatlarına açığım.",
      "contact.email": "E-posta",
      "contact.phone": "Telefon",
      "footer.right": "Elektrik-Elektronik Mühendisliği Portfolyosu",
    },
  };

  // Detailed Technical Breakdown Drawer Data
  const DOSSIERS = {
    "ev-driver": {
      tag: "PRJ-01 · POWER ELECTRONICS",
      en: {
        title: "72 V / 100 A 3-Phase BLDC Motor Driver",
        meta: "Mavera Technology Team · Motor Driver Captain · Sep 2024 – Jul 2026",
        overview:
          "Custom electric vehicle traction inverter engineered for high-efficiency competition runs. Combines a 2-layer heavy-copper bottom power stage (IRF4668 MOSFET inverter bridge + power busbars) with an isolated STM32F103C8T6 control core, DC-link bulk capacitor bank, gate-drive circuitry, flyback SMPS, and CAN interface on the top layer.",
        sections: [
          {
            heading: "Power Stage & Isolation",
            items: [
              "72 V nominal / 84 V max battery bus rated for 100 A peak current at 20 kHz switching frequency.",
              "3-phase IRF4668 MOSFET inverter bridge with heavy-copper power busbars to cut conduction losses.",
              "Custom flyback-topology SMPS generating isolated supply rails for control and gate-drive stages.",
              "Isolated per-phase shunt sensing for FOC loops paired with an ACS770 DC bus current sensor for fault protection and logging.",
            ],
          },
          {
            heading: "Firmware & Control Architecture",
            items: [
              "Developed STM32F103C8T6 control firmware from scratch in C.",
              "Implemented both independent and complementary PWM switching modes with dead-time verification.",
              "Executed closed-loop Field-Oriented Control (FOC) using isolated per-phase shunt readings.",
              "Led hardware design, C firmware, bench/track testing, and vehicle integration as Motor Driver Captain.",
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
          "Yüksek verimlilik odaklı elektrikli yarış aracı için geliştirilmiş özel çekiş inverteri. Alt katmanda 3 fazlı IRF4668 MOSFET köprüsü ve kalın bakır güç baraları, üst katmanda STM32F103C8T6 kontrol çekirdeği, DC-link kapasitör bankası, kapı sürücüler, izoleli flyback SMPS ve CAN arayüzü bulunur.",
        sections: [
          {
            heading: "Güç Katı ve İzolasyon",
            items: [
              "72 V nominal / 84 V maksimum batarya barası, 20 kHz anahtarlama frekansında 100 A tepe akım.",
              "İletim kayıplarını azaltmak için IRF4668 MOSFET köprüsü ve kalın bakır güç baraları.",
              "Kontrol ve kapı sürücü katları için izoleli besleme rayları üreten flyback topolojili SMPS.",
              "FOC döngüsü için izoleli faz şönt akım ölçümü ve DC bara koruma/kayıt için ACS770 sensörü.",
            ],
          },
          {
            heading: "Yazılım ve Kontrol Mimarisi",
            items: [
              "STM32F103C8T6 kontrol yazılımı C dilinde sıfırdan yazıldı.",
              "Ölü zaman doğrulamalı bağımsız ve tümleyen (complementary) PWM sürüş modları geliştirildi.",
              "İzoleli faz şönt ölçümleriyle kapalı çevrim Alan Yönlendirmeli Kontrol (FOC) çalıştırıldı.",
              "Motor Sürücü Kaptanı olarak donanım, C yazılımı, tezgah/pist testleri ve araç entegrasyonu yönetildi.",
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
      tag: "PRJ-02 · TRACK VALIDATION",
      en: {
        title: "Competition Validation: Teknofest & Silesia Ring",
        meta: "Mavera Technology Team · 2025 – 2026 Seasons",
        overview:
          "Bench testing proves a circuit works; international technical scrutineering and race stints prove it survives real thermal and electrical loads.",
        sections: [
          {
            heading: "Competition Results",
            items: [
              "Teknofest 2025: Placed 3rd nationally in the International Efficiency Challenge Electric Vehicle Competition with our custom STM32F103C8T6 motor driver and closed-loop firmware.",
              "Shell Eco-marathon Europe 2026 (Silesia Ring, Poland): Passed technical inspection and completed the official track among 134 teams from 28 countries, as the only Turkish team to finish the track at the 2026 event.",
            ],
          },
          {
            heading: "Track Readiness & Bench Protocol",
            items: [
              "Pre-Event Bench Checks: Verified PWM dead-time, gate-drive signals, over-current limits, and flyback SMPS rail stability prior to vehicle installation.",
              "Scrutineering & Safety: Completed Silesia Ring technical safety inspection covering high-voltage insulation, emergency shutoff behavior, and harness routing.",
              "Track & Pit Diagnostics: Monitored real-time motor and DC bus telemetry during runs to tune commutation/PWM settings and resolve faults between stints.",
            ],
          },
        ],
        specs: [
          ["Teknofest 2025", "3rd Place Nationally (Efficiency Challenge EV)"],
          ["Shell Eco-marathon '26", "Silesia Ring, Poland · 134 Teams / 28 Countries"],
          ["Highlight", "Only Turkish team to complete the track in 2026"],
          ["Hardware Validated", "Custom 72 V / 100 A STM32F103C8T6 BLDC Drive"],
        ],
      },
      tr: {
        title: "Yarışma Doğrulaması: Teknofest & Silesia Ring",
        meta: "Mavera Teknoloji Takımı · 2025 – 2026 Sezonları",
        overview:
          "Tezgah testi devrenin çalıştığını gösterir; uluslararası teknik kontroller ve pist sürüşleri ise sistemin gerçek yükler altında ayakta kaldığını kanıtlar.",
        sections: [
          {
            heading: "Yarışma Sonuçları",
            items: [
              "Teknofest 2025: Özel STM32F103C8T6 motor sürücü donanımı ve kapalı çevrim yazılımıyla Uluslararası Efficiency Challenge'da Türkiye 3.'lüğü.",
              "Shell Eco-marathon Europe 2026 (Silesia Ring, Polonya): 28 ülkeden 134 takım arasında teknik kontrolü geçerek 2026 organizasyonunda pisti tamamlayan tek Türk takımı olduk.",
            ],
          },
          {
            heading: "Tezgah ve Pist Hazırlık Protokolü",
            items: [
              "Yarış Öncesi Tezgah Kontrolleri: Araç montajı öncesi PWM ölü zamanı, kapı sürücü sinyalleri, aşırı akım limitleri ve flyback SMPS kararlılığı doğrulandı.",
              "Teknik Kontrol & Güvenlik: Silesia Ring'de yüksek gerilim izolasyonu, acil durdurma davranışı ve kablo demeti düzeni denetimlerinden geçildi.",
              "Pist & Pit Tanılama: Sürüşlerde canlı motor ve DC bara telemetrisi izlenerek komütasyon/PWM ayarları optimize edildi ve sürüş aralarında arızalar giderildi.",
            ],
          },
        ],
        specs: [
          ["Teknofest 2025", "Türkiye 3.'lüğü (Efficiency Challenge EV)"],
          ["Shell Eco-marathon '26", "Silesia Ring, Polonya · 134 Takım / 28 Ülke"],
          ["Öne Çıkan", "2026'da pisti tamamlayan tek Türk takımı"],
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
          "Converted an existing QR prototype into a standalone, field-maintainable ESP32 access controller during a 20-day embedded systems internship—covering schematic, PCB, in-house fabrication, and modular C/C++ firmware.",
        sections: [
          {
            heading: "Hardware & In-House Fabrication",
            items: [
              "Redesigned the control board around dual-core ESP32 and selected power, door relay, and enclosure parts.",
              "Captured the schematic and routed the PCB layout from scratch.",
              "Fabricated and assembled the prototype board in-house via toner/acetone transfer.",
            ],
          },
          {
            heading: "7-Module C/C++ Firmware",
            items: [
              "Structured firmware into 7 modular C/C++ components for scanning, security, communications, storage, timekeeping, provisioning, and updates.",
              "GM65 optical scanner in UART Sensing Mode triggers read; ESP32 verifies the encrypted QR token and drives the door strike relay.",
              "Offline Continuity: Events are buffered locally to flash with hardware RTC timestamps (NTP-synced) and batch-synced automatically upon reconnect.",
              "Remote Fleet Ops: ACK-confirmed MQTT door commands, Configuration QR field setup, and Over-the-Air (OTA) firmware updates.",
            ],
          },
        ],
        specs: [
          ["Main MCU", "ESP32 (Dual-Core, Wi-Fi)"],
          ["Optical Reader", "GM65 QR Scanner (UART Sensing Mode)"],
          ["Authentication", "Encrypted QR Token + Configuration QR"],
          ["Comms & Clock", "MQTT Door Control (ACK) · HW RTC + NTP"],
          ["Maintenance", "Offline Flash Batch Sync · OTA Updates"],
        ],
      },
      tr: {
        title: "Bağımsız ESP32 QR Geçiş Kontrol Ünitesi",
        meta: "ÇözümTR Ödeme Sistemleri, Eskişehir · 20 Günlük Staj · Ağu – Eyl 2026",
        overview:
          "20 günlük gömülü sistemler stajında mevcut QR prototipini sahada yönetilebilir, bağımsız bir ESP32 geçiş kontrol ünitesine dönüştürdüm; şematik, PCB, atölye içi üretim ve 7 modüllü C/C++ yazılımı uçtan uca tamamladım.",
        sections: [
          {
            heading: "Donanım ve Şirket İçi Üretim",
            items: [
              "Kontrol kartı çift çekirdekli ESP32 etrafında yeniden tasarlandı; güç, röle ve kutu bileşenleri seçildi.",
              "Şematik çizimi ve PCB yönlendirmesi sıfırdan yapıldı.",
              "Prototip kart toner/aseton transferi ile şirket içinde basılıp dizildi.",
            ],
          },
          {
            heading: "7 Modüllü C/C++ Yazılım",
            items: [
              "Yazılım; okuma, güvenlik, haberleşme, depolama, saat, kurulum ve güncelleme için 7 modüler C/C++ bileşenine ayrıldı.",
              "UART Sensing Mode'daki GM65 okuyucu QR algıladığında ESP32 şifreli jetonu doğrular ve kapı rölesini sürer.",
              "Çevrimdışı Süreklilik: Kesintilerde olaylar donanımsal RTC (NTP senkronlu) damgasıyla yerel flash'ta tutulur, bağlantı dönünce toplu aktarılır.",
              "Uzaktan Yönetim: ACK onaylı MQTT kapı komutları, Kurulum QR kodu ile yapılandırma ve OTA uzaktan güncelleme.",
            ],
          },
        ],
        specs: [
          ["Ana MCU", "ESP32 (Çift Çekirdek, Wi-Fi)"],
          ["Optik Okuyucu", "GM65 QR Okuyucu (UART Sensing Mode)"],
          ["Doğrulama", "Şifreli QR Token + Kurulum QR'ı"],
          ["Haberleşme & Saat", "ACK Onaylı MQTT · Donanımsal RTC + NTP"],
          ["Bakım", "Çevrimdışı Flash Tampon · OTA Güncelleme"],
        ],
      },
    },

    "piezo-wheels": {
      tag: "PRJ-04 · R&D & IP",
      en: {
        title: "Energy-Generating Wheels & Road Anomaly Detection",
        meta: "R&D & Intellectual Property · Aug 2021 – Present",
        overview:
          "Dual-function system embedding piezoelectric transducers inside tire/wheel layers to harvest electrical energy from mechanical deformation while simultaneously reading road-surface anomaly signals.",
        sections: [
          {
            heading: "Prototype & Signal Trials",
            items: [
              "Built lab test setups and a bicycle wheel prototype instrumented with 12 piezo pairs per wheel.",
              "Designed MOSFET, DC-DC conversion, and BMS stages to condition and store harvested electrical output.",
              "In early-stage bicycle trials, pothole vs. speed-bump distinction reached ~60% classification accuracy.",
            ],
          },
          {
            heading: "Intellectual Property",
            items: [
              "Granted Registered Utility Model TR 2025 000143 Y by TÜRKPATENT (Issued September 21, 2026; applicant: Eskişehir Osmangazi University).",
              "Filed a separate patent application via ePATS on November 23, 2026 covering tire-integrated piezoelectric energy generation and road anomaly detection.",
            ],
          },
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
              "ePATS Patent Başvurusu: 23 Kasım 2026 tarihinde lastik içi piezoelektrik enerji üretimi ve yol anomalisi tespit sistemi için ayrı patent başvurusu yapıldı.",
            ],
          },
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
          "Hazard-aware navigation and road-anomaly reporting application currently in pre-launch testing (piaroute.com/waitlist), supported by $5,000 in AWS Activate credits and built to integrate with our wheel sensor hardware after R&D.",
        sections: [
          {
            heading: "Navigation & Verification",
            items: [
              "Computes alternate routes on OpenStreetMap across car, transit, bicycle, and walking modes comparing time, distance, and reported hazards.",
              "Uses a 1–5 severity grading scale; reported pins start orange and require 3-user confirmation before turning verified green.",
              "Cloud data ingestion and map processing backed by $5,000 in AWS Activate credits.",
            ],
          },
          {
            heading: "KVKK Privacy & Hardware Integration",
            items: [
              "Applies KVKK privacy steps before upload: face/license-plate blurring, EXIF metadata stripping, and explicit consent.",
              "Architected for automated sensor ingestion from tire-integrated piezoelectric hardware following ongoing R&D.",
            ],
          },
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
          "Led a 3-person team building a dual-MCU (ESP32-CAM + ATmega2560) prototype combining camera inference, ultrasonic ranging, and sensor fusion for obstacle detection.",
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
  let currentIpView = "utility";
  let openProjectId = null;

  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  // PCB Switcher Elements
  const pcbImg = document.getElementById("pcbImage");
  const pcbLabel = document.getElementById("pcbLayerLabel");
  const pcbBtns = document.querySelectorAll("[data-pcb-view]");

  // IP Document Switcher Elements
  const ipImg = document.getElementById("ipDocImage");
  const ipLabel = document.getElementById("ipDocLabel");
  const ipBtns = document.querySelectorAll("[data-ip-view]");

  // Drawer Elements
  const drawer = document.getElementById("detailDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerTag = document.getElementById("drawerTag");
  const drawerBody = document.getElementById("drawerBody");
  const drawerClose = document.getElementById("drawerClose");

  // Lightbox Elements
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

  // PCB Layer View
  function updatePcbView(view) {
    currentPcbView = view === "bottom" ? "bottom" : "top";
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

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
      } else {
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
      }
    }

    if (pcbLabel) {
      pcbLabel.textContent =
        currentPcbView === "top" ? dict["p1.topLabel"] : dict["p1.bottomLabel"];
    }

    pcbBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-pcb-view") === currentPcbView);
    });
  }

  // IP Document View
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

  // Image Lightbox
  function openLightbox(imgEl) {
    if (!imgEl || !lightbox || !lightboxImg) return;
    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt || "";
    const cap =
      imgEl.getAttribute(currentLang === "tr" ? "data-caption-tr" : "data-caption-en") ||
      imgEl.alt ||
      "";
    lightboxCaption.textContent = cap;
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
    img.addEventListener("click", () => openLightbox(img));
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

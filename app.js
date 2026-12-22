/* ==========================================================================
   Abdureshid Portfolio — Interactive Application Module
   Trilingual (TR / EN / UG RTL), View Transitions, Top-Layer Dialogs,
   Uyghur ULY↔UEY Transliterator, OCR Normalization Lab & WER Visualizer
   ========================================================================== */

const STORAGE_LANG_KEY = "portfolio-lang";
const STORAGE_THEME_KEY = "color-scheme";

/* --------------------------------------------------------------------------
   1. Trilingual UI Copy (Turkish default, English, Uyghur RTL)
   -------------------------------------------------------------------------- */
const I18N = {
  tr: {
    page_title: "Abdureshid — Yazılım Geliştirici & Dil Teknolojileri",
    skip_link: "İçeriğe geç",
    brand_role: "Dijital Zanaatkâr",
    nav_work: "Projeler",
    nav_lab: "Laboratuvar",
    nav_archive: "Arşiv",
    nav_about: "Hakkımda",
    nav_contact: "İletişim",
    cmd_btn: "Ara",
    cmd_placeholder: "Proje, bölüm veya eylem ara...",
    cmd_empty: "Eşleşen sonuç bulunamadı.",
    hero_eyebrow: "Yazılım Mühendisliği & Dil Teknolojileri",
    hero_title: "Kalıcı, <em>çevrimdışı</em> ve çok dilli yazılımlar tasarlıyorum.",
    hero_lead:
      "Rust çekirdekli Android okuyuculardan cihaz içi Uygurca ses tanımaya, masaüstü OCR stüdyosundan yerel öncelikli web uygulamalarına kadar; az temsil edilen alfabeler ve özenli okuma deneyimleri için yazılım üretiyorum.",
    hero_cta_work: "Seçilmiş Projeler",
    hero_cta_lab: "Canlı Dil Laboratuvarı",
    stat_repos_label: "Açık Kaynak Depo",
    stat_wer_label: "Cihaz İçi Uygurca WER",
    stat_langs_label: "Öncelikli Diller",
    specimen_label: "CANLI ÖRNEK · RTL",
    specimen_sub: "Oqu · Uyghur OCR Studio · Uygurca Klavye",
    hero_img_caption: "Abdureshid'in dijital zanaat anlayışını temsil eden çalışma masası fotoğrafı.",
    pillar_1_title: "Çevrimdışı & Mahremiyet",
    pillar_1_desc:
      "Belgeleriniz, sesiniz ve çalışma kayıtlarınız cihazınızda kalır. Sunucusuz PWA, SQLite ve yerel yapay zekâ modelleri.",
    pillar_2_title: "RTL & Alfabe Titizliği",
    pillar_2_desc:
      "Uygurca, Arapça ve Türkçe için gerçek çift yönlü düzen, HarfBuzz şekillendirmesi ve 11 kurallı metin normalizasyonu.",
    pillar_3_title: "Doğrudan Sistem Gücü",
    pillar_3_desc:
      "Kotlin + Rust çekirdek, Apple Silicon Metal üzerinde llama.cpp, nicemlenmiş ONNX ses modelleri ve derlemesiz WebAssembly.",
    work_eyebrow: "Seçilmiş Çalışmalar",
    work_title: "Özenle inşa edilmiş araçlar",
    filter_all: "Tümü",
    filter_language: "Uygurca & Dil",
    filter_native: "Mobil & Masaüstü",
    filter_web: "Web & PWA",
    card_open: "İncele",
    lab_eyebrow: "Mühendislik Laboratuvarı",
    lab_title: "Dil teknolojilerini burada deneyimle",
    lab_subtitle:
      "Gerçek projelerimde çalışan Uygurca dönüştürme, metin normalizasyonu ve konuşma tanıma ölçüm araçlarının tarayıcıda çalışan canlı kesitleri.",
    lab_tab_translit: "ULY ↔ UEY Dönüştürücü",
    lab_tab_norm: "OCR Normalizasyon",
    lab_tab_wer: "THUYG-20 Ses Ölçümü",
    translit_desc:
      "Uygurca Klavye'deki ses tanıma çıktısı Latin ULY'den Arap harfli UEY'ye aynı mantıkla dönüştürülür. Hemze yerleşimi, digraflar (ch, gh, sh, ng) ve noktalama anlık işlenir.",
    btn_clear: "Temizle",
    btn_copy: "Kopyala",
    btn_copied: "Kopyalandı",
    btn_reset: "Örneği yükle",
    norm_desc:
      "Uyghur OCR Studio taranmış kitaplardan çıkan kirli metinleri orijinaline dokunmadan temizler. Kuralları tek tek açıp kapatarak farkı inceleyin.",
    norm_raw_label: "HAM OCR ÇIKTISI",
    norm_clean_label: "NORMALİZE EDİLMİŞ",
    rule_persian: "ک / ی / ة → ك / ي / ە",
    rule_tatweel: "Tatvil (ـ) temizle",
    rule_diacritics: "Hareke temizle",
    rule_invisible: "Görünmez karakter",
    rule_digits: "Doğu rakamları → 0-9",
    rule_punct: "Noktalama & boşluk",
    wer_desc:
      "Uygurca Klavye'nin tamamen cihaz içinde çalışan ses tanıma motorunun THUYG-20 test setindeki (300 görülmemiş cümle) kelime hata oranı (WER) gelişimi. Düşük değer daha iyi doğruluğu gösterir.",
    archive_eyebrow: "Açık Kaynak Arşivi",
    archive_title: "Tüm depolar ve temel çalışmalar",
    col_year: "Yıl",
    col_project: "Proje",
    col_desc: "Kısa Açıklama",
    col_stack: "Teknoloji",
    col_link: "Bağlantı",
    about_eyebrow: "Hakkımda",
    about_title: "Küçük ayrıntıların büyük saygısı",
    about_p1:
      "Ben Abdureshid. Çoğunlukla insanların her gün açtığı — kitap okuduğu, yazı yazdığı, dil öğrendiği, arşiv taradığı — ama çoğu zaman sağdan sola alfabelerde veya çevrimdışı koşullarda yarım kalan yazılımları baştan, özenle inşa ediyorum.",
    about_p2:
      "Benim için iyi bir yazılım; kullanıcıdan hesap istemez, belgelerini gizlice bir buluta yüklemez, yavaşlamaz ve dilinin tipografik kurallarına saygı duyar. İster Android'de Rust + PDFium ile 600 sayfalık bir kitabı ters yönde çevirmek olsun, ister macOS'te Metal ile yerel OCR çalıştırmak — doğru problemi sade ve dayanıklı araçlarla çözmeye odaklanırım.",
    stack_systems: "MOBİL & SİSTEMLER",
    stack_ai: "YAPAY ZEKÂ & DİL TEKNOLOJİLERİ",
    stack_web: "WEB & YEREL ÖNCELİKLİ",
    stack_scripts: "ALFABE & TİPOGRAFİ",
    contact_eyebrow: "İletişim",
    contact_title: "Bir fikrin veya açık kaynak projen mi var?",
    contact_lead:
      "Dil teknolojileri, RTL arayüz mühendisliği, çevrimdışı mobil/masaüstü araçları veya açık kaynak iş birlikleri için GitHub üzerinden ulaşabilirsin.",
    contact_github: "GitHub Profilim",
    contact_copy: "@forgotten1432 kopyala",
    contact_copied: "Kopyalandı: @forgotten1432",
    back_top: "Yukarı ↑",
    case_highlights: "Öne Çıkan Mühendislik Kararları",
    case_repo: "GitHub Deposu",
    case_release: "Son Sürüm",
    case_live: "Canlı Uygulama",
    changes_suffix: "değişiklik",
    no_changes: "Temiz — değişiklik yok",
    char_count: "karakter",
    words_count: "kelime",
    theme_to_light: "Açık temaya geç",
    theme_to_dark: "Koyu temaya geç",
    cat_labels: { language: "Uygurca & Dil", native: "Mobil & Masaüstü", web: "Web & PWA" },
    spec_labels: { platform: "Platform", engine: "Çekirdek / Motor", release: "Sürüm", privacy: "Veri Modeli" },
    wer_spec_labels: { model: "Model Boyutu", speed: "Hız", decode: "Çözme" },
    cmd_groups: { section: "Bölüm", project: "Proje", action: "Eylem" },
  },
  en: {
    page_title: "Abdureshid — Software Engineer & Language Technology",
    skip_link: "Skip to content",
    brand_role: "Digital Craftsperson",
    nav_work: "Projects",
    nav_lab: "Lab",
    nav_archive: "Archive",
    nav_about: "About",
    nav_contact: "Contact",
    cmd_btn: "Search",
    cmd_placeholder: "Search projects, sections, or actions...",
    cmd_empty: "No matching results found.",
    hero_eyebrow: "Software Engineering & Language Tech",
    hero_title: "Building enduring, <em>offline-first</em> multilingual software.",
    hero_lead:
      "From Rust-core Android readers and on-device Uyghur speech recognition to native macOS OCR studios and local-first web apps — I craft software that respects under-served scripts and thoughtful reading.",
    hero_cta_work: "Selected Works",
    hero_cta_lab: "Live Language Lab",
    stat_repos_label: "Open Source Repos",
    stat_wer_label: "On-Device Uyghur WER",
    stat_langs_label: "Primary Languages",
    specimen_label: "LIVE SPECIMEN · RTL",
    specimen_sub: "Oqu · Uyghur OCR Studio · Uyghur Keyboard",
    hero_img_caption: "Quiet studio desk representing Abdureshid's software craftsmanship.",
    pillar_1_title: "Offline & Private",
    pillar_1_desc:
      "Your books, voice, and study logs stay on your device. Serverless PWAs, local SQLite, and on-device AI inference.",
    pillar_2_title: "RTL & Script Precision",
    pillar_2_desc:
      "True bidirectional layouts for Uyghur, Arabic, and Turkish, with HarfBuzz shaping and 11-rule text normalization.",
    pillar_3_title: "Native Systems Power",
    pillar_3_desc:
      "Kotlin + Rust core, llama.cpp on Apple Silicon Metal, quantized int8 ONNX speech models, and zero-build WebAssembly.",
    work_eyebrow: "Selected Works",
    work_title: "Tools built with patience",
    filter_all: "All",
    filter_language: "Uyghur & Language",
    filter_native: "Mobile & Desktop",
    filter_web: "Web & PWA",
    card_open: "Case Study",
    lab_eyebrow: "Engineering Lab",
    lab_title: "Try the language tech live",
    lab_subtitle:
      "Interactive browser excerpts of the Uyghur transliteration, OCR normalization, and speech recognition benchmarks running inside my real projects.",
    lab_tab_translit: "ULY ↔ UEY Converter",
    lab_tab_norm: "OCR Normalization",
    lab_tab_wer: "THUYG-20 Benchmark",
    translit_desc:
      "Voice output inside Uyghur Keyboard converts Latin ULY into Arabic-script UEY using this exact logic — handling hamza placement, digraphs (ch, gh, sh, ng), and punctuation live.",
    btn_clear: "Clear",
    btn_copy: "Copy",
    btn_copied: "Copied",
    btn_reset: "Load sample",
    norm_desc:
      "Uyghur OCR Studio cleans scanned book output without destroying the raw transcription. Toggle individual rules to inspect the exact difference.",
    norm_raw_label: "RAW OCR OUTPUT",
    norm_clean_label: "NORMALIZED OUTPUT",
    rule_persian: "ک / ی / ة → ك / ي / ە",
    rule_tatweel: "Strip tatweel (ـ)",
    rule_diacritics: "Strip diacritics",
    rule_invisible: "Invisible chars",
    rule_digits: "Eastern digits → 0-9",
    rule_punct: "Punctuation & spacing",
    wer_desc:
      "Word Error Rate (WER) progression of Uyghur Keyboard's fully offline speech engine on THUYG-20 (300 unseen sentences). Lower is better.",
    archive_eyebrow: "Open Source Archive",
    archive_title: "All repositories & foundations",
    col_year: "Year",
    col_project: "Project",
    col_desc: "Summary",
    col_stack: "Stack",
    col_link: "Link",
    about_eyebrow: "About",
    about_title: "Deep respect for small details",
    about_p1:
      "I'm Abdureshid. I rebuild everyday software — reading books, typing, learning languages, digitizing archives — that too often breaks down on right-to-left scripts or offline connections.",
    about_p2:
      "Good software doesn't demand an account, silently upload your files, feel sluggish, or ignore your script's typography. Whether flipping a 600-page RTL PDF with Rust + PDFium on Android or running local OCR on Metal on macOS, I favor durable, direct engineering.",
    stack_systems: "MOBILE & SYSTEMS",
    stack_ai: "AI & LANGUAGE TECH",
    stack_web: "WEB & LOCAL-FIRST",
    stack_scripts: "SCRIPTS & TYPOGRAPHY",
    contact_eyebrow: "Contact",
    contact_title: "Have an idea or open-source project?",
    contact_lead:
      "Reach out on GitHub for language technology, RTL interface engineering, offline mobile/desktop apps, or open-source collaboration.",
    contact_github: "GitHub Profile",
    contact_copy: "Copy @forgotten1432",
    contact_copied: "Copied: @forgotten1432",
    back_top: "Top ↑",
    case_highlights: "Key Engineering Decisions",
    case_repo: "GitHub Repository",
    case_release: "Latest Release",
    case_live: "Live App",
    changes_suffix: "changes",
    no_changes: "Clean — no changes",
    char_count: "chars",
    words_count: "words",
    theme_to_light: "Switch to light theme",
    theme_to_dark: "Switch to dark theme",
    cat_labels: { language: "Uyghur & Language", native: "Mobile & Desktop", web: "Web & PWA" },
    spec_labels: { platform: "Platform", engine: "Core / Engine", release: "Release", privacy: "Privacy Model" },
    wer_spec_labels: { model: "Model Size", speed: "Speed", decode: "Decoding" },
    cmd_groups: { section: "Section", project: "Project", action: "Action" },
  },
  ug: {
    page_title: "ئابدۇرەشىد — يۇمشاق دېتال ئىنژېنېرى ۋە تىل تېخنىكىسى",
    skip_link: "مەزمۇنغا ئاتلاش",
    brand_role: "رەقەملىك ھۈنەرۋەن",
    nav_work: "تۈرلەر",
    nav_lab: "تەجرىبىخانا",
    nav_archive: "ئارخىپ",
    nav_about: "ھەققىمدە",
    nav_contact: "ئالاقە",
    cmd_btn: "ئىزدەش",
    cmd_placeholder: "تۈر، بۆلۈم ياكى مەشغۇلات ئىزدەڭ...",
    cmd_empty: "ماس كېلىدىغان نەتىجە تېپىلمىدى.",
    hero_eyebrow: "يۇمشاق دېتال ئىنژېنېرلىقى ۋە تىل تېخنىكىسى",
    hero_title: "تورغا تايانمايدىغان، <em>چىداملىق</em> ۋە كۆپ تىللىق دېتاللارنى ياسايمەن.",
    hero_lead:
      "Rust يادرولۇق Android كىتاب ئوقۇغۇچتىن تارتىپ تېلېفون ئىچىدىكى ئۇيغۇرچە ئاۋاز تونۇش، macOS ئۈچۈن OCR ستۇدىيىسى ۋە يەرلىك تور ئەپلىرىغىچە؛ ئوڭدىن سولغا يېزىلىدىغان يېزىقلار ۋە سۈپەتلىك ئوقۇش تەجرىبىسى ئۈچۈن ئىشلەيمەن.",
    hero_cta_work: "تاللانغان تۈرلەر",
    hero_cta_lab: "تىرىك تىل تەجرىبىخانىسى",
    stat_repos_label: "ئوچۇق كودلۇق ئامبار",
    stat_wer_label: "ئۇيغۇرچە ئاۋاز خاتالىقى (WER)",
    stat_langs_label: "ئاساسلىق تىللار",
    specimen_label: "تىرىك ئۆرنەك · RTL",
    specimen_sub: "ئوقۇ · ئۇيغۇرچە OCR · ئۇيغۇرچە كۇنۇپكا",
    hero_img_caption: "ئابدۇرەشىدنىڭ رەقەملىك ھۈنەرۋەنچىلىك ئۇقۇمىنى ئىپادىلەيدىغان ئىش ئۈستىلى.",
    pillar_1_title: "تورسىز ۋە مەخپىيەتلىك",
    pillar_1_desc:
      "ھۆججەتلىرىڭىز، ئاۋازىڭىز ۋە ئۆگىنىش خاتىرىڭىز ئۆز ئۈسكۈنىڭىزدە ساقلىنىدۇ. مۇلازىمېتىرسىز PWA ۋە يەرلىك سۈنئىي ئەقىل مودېللىرى.",
    pillar_2_title: "RTL ۋە يېزىق ئىنچىكىلىكى",
    pillar_2_desc:
      "ئۇيغۇرچە، ئەرەبچە ۋە تۈركچە ئۈچۈن ھەقىقىي قوش يۆنىلىشلىك تىزىلىش، HarfBuzz شەكىللەندۈرۈشى ۋە 11 قائىدىلىك نورماللاشتۇرۇش.",
    pillar_3_title: "بىۋاسىتە سىستېما كۈچى",
    pillar_3_desc:
      "Kotlin + Rust يادروسى، Apple Silicon ئۈستىدىكى llama.cpp، int8 ONNX ئاۋاز مودېلى ۋە WebAssembly.",
    work_eyebrow: "تاللانغان ئىشلار",
    work_title: "ئىنچىكە ياسالغان قوراللار",
    filter_all: "ھەممىسى",
    filter_language: "ئۇيغۇرچە ۋە تىل",
    filter_native: "يانفون ۋە كومپيۇتېر",
    filter_web: "تور ۋە PWA",
    card_open: "كۆرۈش",
    lab_eyebrow: "ئىنژېنېرلىق تەجرىبىخانىسى",
    lab_title: "تىل تېخنىكىسىنى مۇشۇ يەردە سىناپ بېقىڭ",
    lab_subtitle:
      "ھەقىقىي تۈرلىرىمدە ئىشلەۋاتقان ئۇيغۇرچە يېزىق ئالماشتۇرۇش، OCR نورماللاشتۇرۇش ۋە ئاۋاز تونۇش ئۆلچىمىنىڭ توركۆرگۈچتىكى تىرىك نۇسخىسى.",
    lab_tab_translit: "ULY ↔ UEY ئالماشتۇرغۇچ",
    lab_tab_norm: "OCR نورماللاشتۇرۇش",
    lab_tab_wer: "THUYG-20 ئۆلچىمى",
    translit_desc:
      "ئۇيغۇرچە كۇنۇپكا تاختىسىدىكى ئاۋاز تونۇش نەتىجىسى لاتىنچە ULY دىن ئەرەب يېزىقىدىكى UEY غا مۇشۇ لوگىكا بىلەن ئۆزگەرتىلىدۇ.",
    btn_clear: "تازىلاش",
    btn_copy: "كۆچۈرۈش",
    btn_copied: "كۆچۈرۈلدى",
    btn_reset: "ئۆرنەك يۈكلەش",
    norm_desc:
      "Uyghur OCR Studio سىكاننېرلانغان كىتاب تېكىستىنى ئەسلى نۇسخىسىغا تەگمەي تازىلايدۇ. قائىدىلەرنى ئېچىپ-يېپىپ پەرقنى كۆرۈڭ.",
    norm_raw_label: "خام OCR نەتىجىسى",
    norm_clean_label: "نورماللاشتۇرۇلغان",
    rule_persian: "ک / ی / ة → ك / ي / ە",
    rule_tatweel: "سوزۇق سىزىق (ـ) ئۆچۈرۈش",
    rule_diacritics: "ھەرىكەتلەرنى ئۆچۈرۈش",
    rule_invisible: "كۆرۈنمەس بەلگىلەر",
    rule_digits: "شەرق رەقەملىرى → 0-9",
    rule_punct: "تىنىش بەلگە ۋە بوشلۇق",
    wer_desc:
      "ئۇيغۇرچە كۇنۇپكىنىڭ تورسىز ئاۋاز تونۇش ماتورىنىڭ THUYG-20 سىنىقىدىكى (300 جۈملە) سۆز خاتالىق نىسبىتى. تۆۋەن سان ياخشى نەتىجىنى كۆرسىتىدۇ.",
    archive_eyebrow: "ئوچۇق كودلۇق ئارخىپ",
    archive_title: "بارلىق ئامبارلار ۋە ئاساسىي ئىشلار",
    col_year: "يىل",
    col_project: "تۈر",
    col_desc: "قىسقىچە چۈشەندۈرۈش",
    col_stack: "تېخنىكا",
    col_link: "ئۇلانما",
    about_eyebrow: "ھەققىمدە",
    about_title: "كىچىك تەپسىلاتلارغا چوڭ ھۆرمەت",
    about_p1:
      "مەن ئابدۇرەشىد. كىشىلەر ھەر كۈنى ئىشلىتىدىغان — كىتاب ئوقۇيدىغان، خەت يازىدىغان، تىل ئۆگىنىدىغان — ئەمما ئوڭدىن سولغا يېزىقلاردا ياكى تورسىز شارائىتتا يېتىشمەي قالغان دېتاللارنى باشتىن ياسايمەن.",
    about_p2:
      "ياخشى يۇمشاق دېتال ئىشلەتكۈچىدىن ھېسابات تەلەپ قىلمايدۇ، ھۆججەتلىرىنى بۇلۇتقا يۈكلىمەيدۇ ۋە تىلىنىڭ تىپوگرافىك قائىدىلىرىگە ھۆرمەت قىلىدۇ.",
    stack_systems: "يانفون ۋە سىستېما",
    stack_ai: "سۈنئىي ئەقىل ۋە تىل تېخنىكىسى",
    stack_web: "تور ۋە يەرلىك ئەپلەر",
    stack_scripts: "يېزىق ۋە تىپوگرافىيە",
    contact_eyebrow: "ئالاقە",
    contact_title: "بىرەر پىكرىڭىز ياكى ئوچۇق كودلۇق تۈرىڭىز بارمۇ؟",
    contact_lead:
      "تىل تېخنىكىسى، RTL كۆرۈنمە يۈز ئىنژېنېرلىقى ياكى ئوچۇق كودلۇق ھەمكارلىق ئۈچۈن GitHub ئارقىلىق ئالاقىلىشىڭ.",
    contact_github: "GitHub بېتىم",
    contact_copy: "@forgotten1432 كۆچۈرۈش",
    contact_copied: "كۆچۈرۈلدى: @forgotten1432",
    back_top: "ئۈستىگە ↑",
    case_highlights: "ئاساسلىق ئىنژېنېرلىق قارارلار",
    case_repo: "GitHub ئامبىرى",
    case_release: "ئەڭ يېڭى نەشرى",
    case_live: "تىرىك ئەپ",
    changes_suffix: "ئۆزگىرىش",
    no_changes: "پاكىز — ئۆزگىرىش يوق",
    char_count: "ھەرپ",
    words_count: "سۆز",
    theme_to_light: "يورۇق تېمىغا ئالماشتۇرۇش",
    theme_to_dark: "قاراڭغۇ تېمىغا ئالماشتۇرۇش",
    cat_labels: { language: "ئۇيغۇرچە ۋە تىل", native: "يانفون ۋە كومپيۇتېر", web: "تور ۋە PWA" },
    spec_labels: { platform: "سۇپا", engine: "يادرو / ماتور", release: "نەشرى", privacy: "مەخپىيەتلىك" },
    wer_spec_labels: { model: "مودېل چوڭلۇقى", speed: "سۈرئىتى", decode: "يېشىش ئۇسۇلى" },
    cmd_groups: { section: "بۆلۈم", project: "تۈر", action: "مەشغۇلات" },
  },
};

/* --------------------------------------------------------------------------
   2. Authentic Project Data (sourced directly from forgotten1432 repos)
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "oqu",
    title: "Oqu — Sahifa Reader",
    native: "ئوقۇ",
    year: "2026",
    version: "v0.4.2",
    categories: ["language", "native"],
    image: "./assets/oqu.webp",
    imageAlt: {
      tr: "Ceviz masa üzerinde keten ciltli açık kitap ve pirinç ayraç",
      en: "Open linen-bound book with brass ribbon on dark walnut desk",
      ug: "ياغاچ ئۈستەلدىكى ئوچۇق كىتاب ۋە مىس خەتكۈچ",
    },
    stack: "Kotlin · Rust · PDFium · WebView",
    repoUrl: "https://github.com/forgotten1432/oqu",
    releaseUrl: "https://github.com/forgotten1432/oqu/releases/latest",
    liveUrl: null,
    summary: {
      tr: "Uygurca ve sağdan sola (RTL) yazılar için Rust çekirdekli Android belge okuyucu. PDF, EPUB, DOCX, ODT, FB2, HTML, MD, TXT ve CBZ açar; gerçek basılı kitap gibi sağdan sola çift sayfa görünümü sunar.",
      en: "Rust-core Android document reader built RTL-first for Uyghur and Arabic scripts. Supports PDF, EPUB, DOCX, ODT, FB2, HTML, MD, TXT, and CBZ with authentic right-to-left two-page spreads.",
      ug: "ئۇيغۇرچە ۋە RTL يېزىقلار ئۈچۈن Rust يادرولۇق Android ھۆججەت ئوقۇغۇچ. PDF، EPUB، DOCX، ODT ۋە باشقا 9 فورماتنى ئاچىدۇ.",
    },
    specs: {
      platform: "Android 8.0+ (arm64-v8a)",
      engine: "Rust + PDFium + HarfBuzz",
      release: "v0.4.2",
      privacy: "100% Local · No Telemetry",
    },
    highlights: {
      tr: [
        "PDF motoru olarak Chromium tabanlı PDFium (pdfium-render), kitap formatları için Rust ayrıştırıcıları + Android WebView (Blink + HarfBuzz + ICU) hibrit mimarisi.",
        "Sağdan sola kitaplarda 1. sayfa sağda, 2. sayfa solda durur; tek başına kalan kapaklar bile kitap düzenine göre yerleşir.",
        "Gerçek PDF açıklaması (annotation), Uygurca şekillendirmeli metin ekleme, parmakla çizilen imza ve sayfa döndürme/silme.",
        "WebView çökmelerine karşı çökme koruması ve SHA-256 doğrulamalı uygulama içi GitHub sürüm güncelleyici.",
      ],
      en: [
        "Hybrid architecture pairing Chromium's PDFium via Rust with Rust parsers feeding Android WebView (Blink + HarfBuzz + ICU) for accurate Arabic-script shaping.",
        "True RTL book spreads: page 1 sits on the right, page 2 on the left, with single covers aligned naturally to reading direction.",
        "Fill & Sign writes real PDF annotations, hand-drawn reusable signatures, and HarfBuzz-shaped Uyghur text directly into the document.",
        "Resilient WebView crash recovery screen and SHA-256-verified in-app GitHub Releases updater.",
      ],
      ug: [
        "PDF ئۈچۈن Chromium PDFium، كىتاب فورماتلىرى ئۈچۈن Rust + HarfBuzz قوش قۇرۇلمىسى.",
        "ئوڭدىن سولغا كىتاب تىزىلىشى: 1-بەت ئوڭدا، 2-بەت سولدا، قاپاق بېتىمۇ توغرا ئورۇنلىشىدۇ.",
        "PDF ئىچىگە بىۋاسىتە يېزىش، ئىمزا قويۇش ۋە ھەقىقىي ئىزاھات قوشۇش.",
        "SHA-256 تەكشۈرۈشلۈك ئەپ ئىچىدىكى ئاپتوماتىك يېڭىلاش سىستېمىسى.",
      ],
    },
  },
  {
    id: "uyghur-ocr-studio",
    title: "Uyghur OCR Studio",
    native: "ئۇيغۇرچە OCR ستۇدىيىسى",
    year: "2026",
    version: "v1.2.2",
    categories: ["language", "native"],
    image: "./assets/ocr-studio.webp",
    imageAlt: {
      tr: "Kireçtaşı üzerinde ince şeffaf kağıtlar, pirinç cetvel ve geometrik ışık çizgileri",
      en: "Translucent vellum sheets with fine brass drafting ruler and parallel light beams",
      ug: "شەفاف قەغەزلەر، مىس سىزغۇچ ۋە نۇر سىزىقلىرى",
    },
    stack: "Python · PySide6 · Metal · Gemini · Ollama",
    repoUrl: "https://github.com/forgotten1432/uyghur-ocr-studio",
    releaseUrl: "https://github.com/forgotten1432/uyghur-ocr-studio/releases/latest",
    liveUrl: null,
    summary: {
      tr: "500–1000+ sayfalık taranmış Uygurca PDF kitapları metne döken native macOS masaüstü uygulaması. Yerel Chandra OCR 2 (Metal), Gemini API ve Ollama arasında otomatik geçiş yapar.",
      en: "Native macOS desktop studio for digitizing 500–1000+ page scanned Uyghur PDF books. Combines local Chandra OCR 2 (Metal/llama.cpp), Google Gemini, and Ollama with automatic failover.",
      ug: "500–1000+ بەتلىك سىكاننېرلانغان ئۇيغۇرچە PDF كىتابلارنى تېكىستكە ئايلاندۇرىدىغان macOS دېتالى.",
    },
    specs: {
      platform: "macOS (Apple Silicon)",
      engine: "Chandra 2 + Gemini + Ollama",
      release: "v1.2.2",
      privacy: "SQLite Local · Raw Kept",
    },
    highlights: {
      tr: [
        "Hibrit motor: Önce hızlı Gemini API'sini dener; günlük kota dolunca yerel Chandra OCR 2 (llama.cpp + Metal) veya Ollama'ya kesintisiz geçer.",
        "Açık kitap taramalarında çift sayfayı ortadan böler ve RTL okuma düzenine göre önce sağ yarıyı işler.",
        "11 kurallı Uygurca normalizasyon motoru (sunum biçimleri, tatvil, hareke, ک/ی/ه/ة, rakamlar, hemze) fark önizlemesiyle; ham OCR çıktısı asla silinmez.",
        "Gerçek RTL .docx ve görünmez Uygurca metin katmanlı aranabilir PDF dışa aktarımı; 7 dilli arayüz (Uygurca, Türkçe, İngilizce, Arapça, Rusça, Kazakça, Kırgızca).",
      ],
      en: [
        "Hybrid failover pipeline: starts with Gemini API, backs off cleanly on 429 limits, and falls back seamlessly to local Chandra OCR 2 or Ollama.",
        "Splits double-page book scans down the spine and always reads the right-hand page first for RTL fidelity.",
        "11-rule Uyghur normalization engine with live diff previews while preserving raw OCR text untouched inside SQLite.",
        "Exports true RTL .docx and searchable PDFs with invisible text layers; localized into 7 UI languages.",
      ],
      ug: [
        "ئۈچ ماتورلۇق قۇرۇلما: يەرلىك Chandra OCR 2، Google Gemini ۋە Ollama ئارىسىدا ئاپتوماتىك ئالماشتۇرۇش.",
        "قوش بەتلىك سىكاننېرلارنى ئوتتۇرىدىن بۆلۈپ، ئاۋۋال ئوڭ بەتنى ئوقۇيدۇ.",
        "11 قائىدىلىك ئۇيغۇرچە نورماللاشتۇرۇش ۋە ئەسلى OCR تېكىستىنى SQLite دا قوغداش.",
        "ھەقىقىي RTL .docx ۋە ئىزدىگىلى بولىدىغان PDF چىقىرىش.",
      ],
    },
  },
  {
    id: "uyghur-keyboard",
    title: "Uyghur Keyboard & ASR",
    native: "ئۇيغۇرچە كۇنۇپكا تاختىسى",
    year: "2026",
    version: "v1.3.3",
    categories: ["language", "native"],
    image: "./assets/keyboard.webp",
    imageAlt: {
      tr: "Koyu bazalt taş üzerinde seramik tuş kapakları ve eş merkezli pirinç ses dalgaları",
      en: "Matte ceramic keycaps on dark basalt stone with concentric brass acoustic wave rings",
      ug: "قارا تاش ئۈستىدىكى كۇنۇپكىلار ۋە مىس ئاۋاز دولقۇنلىرى",
    },
    stack: "Kotlin · ONNX int8 · Beam Search · Python",
    repoUrl: "https://github.com/forgotten1432/uyghur-keyboard",
    releaseUrl: "https://github.com/forgotten1432/uyghur-keyboard/releases/latest",
    liveUrl: null,
    summary: {
      tr: "Android için Uygurca (Arap harfli) ve İngilizce klavye. Tamamen cihaz içinde, internetsiz çalışan Uygurca sesle yazma motoru (ONNX int8 + beam search + karakter dil modeli) içerir.",
      en: "Android keyboard for Uyghur (Arabic script) and English featuring fully offline, on-device Uyghur voice typing powered by an int8 quantized ONNX model and character language model.",
      ug: "Android ئۈچۈن ئۇيغۇرچە ۋە ئىنگلىزچە كۇنۇپكا تاختىسى. پۈتۈنلەي تورسىز ئىشلەيدىغان ئاۋاز بىلەن يېزىش ئىقتىدارى بار.",
    },
    specs: {
      platform: "Android IME",
      engine: "ONNX Runtime (int8, 80 MB)",
      release: "v1.3.3-build-15",
      privacy: "100% On-Device Voice",
    },
    highlights: {
      tr: [
        "THUYG-20 veri setinde (300 görülmemiş cümle) kelime hata oranı %34,2'den %11,6'ya düşürüldü; int8 nicemleme ile 279 MB → 80 MB (~3× hızlı, %12,0 WER).",
        "Konuşma hattı: 22050 Hz mikrofon → duraklama algılama → ONNX int8 → beam search + karakter dil modeli → ULY → Arap harfli UEY.",
        "Ses hiçbir sunucuya gönderilmez; kullanıcı yazdıkça kelime ve ikili sıraları yerelde öğrenip öneri sunar.",
        "Uzun basınca alternatif harfler, rakam satırı ve Türkçe/İngilizce tahmin iyileştirmeleri.",
      ],
      en: [
        "Reduced THUYG-20 Word Error Rate from 34.2% down to 11.6%; int8 quantization shrank the model from 279 MB to 80 MB (~3× faster at 12.0% WER).",
        "On-device pipeline: 22050 Hz audio → VAD pause detection → ONNX int8 → beam search + char LM → ULY → Arabic-script UEY.",
        "Zero cloud audio transmission; adaptive local word & bigram prediction learns from personal typing.",
        "Alternate character long-press popups, number row, and multilingual next-word prediction.",
      ],
      ug: [
        "THUYG-20 سىنىقىدا WER نى %34.2 دىن %11.6 كە چۈشۈردى؛ int8 بىلەن مودېل 80 MB غا كىچىكلىتىلدى.",
        "تېلېفون ئىچىدىكى پۈتۈن جەريان: 22050 Hz ئاۋاز → ONNX → beam search → ULY → UEY.",
        "ئاۋاز ھېچقانداق مۇلازىمېتىرغا ئەۋەتىلمەيدۇ؛ يەرلىك سۆز تەۋسىيەسى بار.",
      ],
    },
  },
  {
    id: "quran-app",
    title: "Quran Reader (Mushaf)",
    native: "قۇرئان كەرىم",
    year: "2026",
    version: "Web + App",
    categories: ["language", "native", "web"],
    image: "./assets/quran.webp",
    imageAlt: {
      tr: "Koyu ceviz rahle üzerinde altın gün ışığıyla aydınlanan açık krem mushaf sayfaları",
      en: "Open antique ivory manuscript on carved walnut lectern in warm golden light",
      ug: "ياغاچ رەھلىدە قۇياش نۇرى چۈشۈپ تۇرغان ئوچۇق كىتاب",
    },
    stack: "Flutter · Dart · SVG PDF · PWA",
    repoUrl: "https://github.com/forgotten1432/quran_app",
    releaseUrl: null,
    liveUrl: "https://forgotten1432.github.io/quran_app/",
    summary: {
      tr: "Flutter ile geliştirilmiş, Uygurca sağdan sola arayüzlü, çift mushaf destekli (Medine Kral Fahd vektörel 604 sayfa) ve tam çevrimdışı çalışan Kur'an-ı Kerim okuyucusu.",
      en: "Flutter mushaf reader with an RTL Uyghur interface, dual mushaf editions (including vector-crisp 604-page Madina edition), hatim progress tracking, and full offline PWA caching.",
      ug: "Flutter دا يېزىلغان، ئۇيغۇرچە RTL كۆرۈنمە يۈزلۈك، مەدىنە مۇسھەپىنى قوللايدىغان تورسىز قۇرئان ئوقۇغۇچ.",
    },
    specs: {
      platform: "Web PWA · Android · iOS · macOS",
      engine: "Flutter + Vector PDF Build",
      release: "Live on GitHub Pages",
      privacy: "Offline Cached · No Ads",
    },
    highlights: {
      tr: [
        "İki mushaf desteği: Asıl mushaf ve vektörel SVG kaynaklarından üretilen 604 sayfalık keskin Medine mushafı; yer imleri ve hatim her mushaf için ayrı tutulur.",
        "Masaüstünde ve yatay ekranda çift sayfa, dikeyde tek sayfa; klavye kısayolları (←/→, G, B, Esc) ve çift dokunuşla yakınlaştırma.",
        "Akıllı hatim takibi: Ekranda 3 saniye kalan sayfa okundu sayılır, ilerleme yüzdesi ve tamamlanan hatimler kaydedilir.",
        "Normal, sepya ve süsleme tonlarını koruyan özel gece okuma modu; Service Worker ile ilk açılıştan sonra internetsiz kullanım.",
      ],
      en: [
        "Dual mushaf editions including a crisp 604-page Madina PDF built directly from vector SVGs via CI; independent bookmarks and hatim state.",
        "Adaptive single/two-page spreads, keyboard shortcuts (←/→, G, B, Esc), and pinch/double-tap zoom.",
        "Automatic hatim tracker counting pages viewed for 3+ seconds with completion history.",
        "Normal, sepia, and ornament-preserving dark reading modes plus offline Service Worker caching.",
      ],
      ug: [
        "ئىككى خىل مۇسھەپ (ۋېكتورلۇق مەدىنە مۇسھەپى 604 بەت)؛ خەتكۈچ ۋە خەتمە ئايرىم ساقلىنىدۇ.",
        "يان ئېكراندا قوش بەت، كۇنۇپكا تېزلەتمىلىرى ۋە سىلكىپ چوڭايتىش.",
        "خەتمە ئىز قوغلاش ۋە كېچە / سېپىيا ئوقۇش ھالىتى.",
      ],
    },
  },
  {
    id: "engbridge",
    title: "EngBridge (A1 → C2)",
    native: "ئىنگلىزچە كۆۋرۈك",
    year: "2026",
    version: "PWA",
    categories: ["language", "web"],
    image: "./assets/engbridge.webp",
    imageAlt: {
      tr: "Krem, kiremit ve derin petrol mavisi pamuk kağıtlardan yapılmış mimari köprü heykeli",
      en: "Minimalist interlocking arched bridge crafted from textured cotton paper in cream, ochre, and teal",
      ug: "قاغىزدىن ياسالغان كۆۋرۈك شەكىللىك سەنئەت بۇيۇمى",
    },
    stack: "Vanilla JS · ES Modules · SM-2 · Gemini BYOK",
    repoUrl: "https://github.com/forgotten1432/engbridge",
    releaseUrl: null,
    liveUrl: "https://forgotten1432.github.io/engbridge/",
    summary: {
      tr: "Türkçe ve Uygurca konuşanlar için derlemesiz, çevrimdışı çalışan A1→C2 İngilizce öğrenme uygulaması. 8.648 kelimelik sözlük, SM-2 tekrar kartları, dikte ve BYOK Gemini öğretmen modu.",
      en: "Zero-build offline PWA helping Turkish and Uyghur speakers master English from A1 to C2. Includes an 8,648-word dictionary, SM-2 flashcards, dictation lab, and BYOK Gemini tutor.",
      ug: "تۈركچە ۋە ئۇيغۇرچە سۆزلىشىدىغانلار ئۈچۈن تورسىز ئىشلەيدىغان A1→C2 ئىنگلىزچە ئۆگىنىش ئەپى.",
    },
    specs: {
      platform: "Cross-Platform PWA",
      engine: "Vanilla ES Modules + SM-2",
      release: "Live on GitHub Pages",
      privacy: "BYOK Key · LocalStorage",
    },
    highlights: {
      tr: [
        "Derleme adımı yok: Düz HTML, CSS ve ES modülleriyle anında yüklenir; tüm içerik JSON olarak kolayca genişletilebilir.",
        "Okuma parçalarında altı çizili kelimelere dokununca IPA, Türkçe, sağdan sola Uygurca anlam ve kalıplar anında açılır.",
        "Dikte modu (0.8× / 1× / 1.15× hız) küçük atlanan kelimeleri (is, are, a, the…) kırmızıyla işaretler ve otomatik hata listesine ekler.",
        "Kendi Gemini anahtarınla çalışan kişisel öğretmen modu, öğrenci hafızası (.md dışa aktarım) ve Anki için .tsv kelime aktarımı.",
      ],
      en: [
        "Zero build step: pure HTML, CSS, and ES modules with JSON-driven curriculum content and instant offline caching.",
        "Tap any word in graded readers for IPA, Turkish, RTL Uyghur definitions, and collocations.",
        "Speed-controlled dictation (0.8×/1×/1.15×) diffs omitted function words and routes mistakes directly into SM-2 review.",
        "Optional bring-your-own Gemini key AI tutor, downloadable Markdown progress memory, and Anki .tsv export.",
      ],
      ug: [
        "8,648 سۆزلۈك لۇغەت، IPA، تۈركچە ۋە ئۇيغۇرچە چۈشەندۈرۈش.",
        "SM-2 تەكرارلاش كارتىسى ۋە Anki ئۈچۈن .tsv چىقىرىش.",
        "ئۆز Gemini ئاچقۇچى بىلەن شەخسىي ئوقۇتقۇچى ھالىتى.",
      ],
    },
  },
  {
    id: "kartlik",
    title: "Kartlık PWA",
    native: "Anki APKG → iOS",
    year: "2026",
    version: "WASM PWA",
    categories: ["web"],
    image: "./assets/kartlik.webp",
    imageAlt: {
      tr: "Traverten taş üzerinde altın kenarlı keten indeks kartları ve mat siyah dolma kalem",
      en: "Fanned stack of gilded-edge linen index cards beside a matte black fountain pen on travertine",
      ug: "تاش ئۈستىدىكى ئالتۇن قىرلىق كارتىلار ۋە قەلەم",
    },
    stack: "JavaScript · SQLite WASM · Zstd · SW",
    repoUrl: "https://github.com/forgotten1432/githubtest",
    releaseUrl: null,
    liveUrl: null,
    summary: {
      tr: "iPhone için tamamen cihaz içinde çalışan Anki .apkg kart uygulaması. ZIP, SQLite (WebAssembly), Zstandard ve medya dosyalarını sunucuya göndermeden tarayıcıda açar.",
      en: "Standalone iPhone PWA that unpacks Anki .apkg decks directly in the browser — decoding ZIP, SQLite (WebAssembly), Zstandard, and embedded media with zero server calls.",
      ug: "iPhone ئۈچۈن تورسىز Anki .apkg كارتا ئەپى. SQLite WebAssembly ۋە Zstandard ئارقىلىق ئۈسكۈنىدە ئىشلەيدۇ.",
    },
    specs: {
      platform: "iOS Safari / PWA",
      engine: "SQLite WASM + Zstd + SM-2",
      release: "Offline-Ready",
      privacy: "Zero Server · .kartlik Backup",
    },
    highlights: {
      tr: [
        "Hem eski .anki2 / .anki21 hem modern Zstandard sıkıştırmalı .anki21b veritabanlarını tarayıcı içinde çözer.",
        "Kart şablonu CSS'lerini arayüze sızdırmadan yalıtır; 11 dilde cihaz içi sesli okuma (TTS) ve dokun-oku kelime desteği sunar.",
        "Günlük yeni/tekrar sınırları, öğrenme adımları, istatistikler, geri alma ve tam .kartlik / CSV yedekleme.",
      ],
      en: [
        "Parses both legacy .anki2/.anki21 and modern Zstandard-compressed .anki21b databases completely client-side.",
        "Sandboxes Anki card template CSS from the app shell and supports 11-language on-device TTS including tap-to-pronounce.",
        "Daily limits, custom learning steps, undo stack, statistics, and portable .kartlik / CSV backups.",
      ],
      ug: [
        "كونا ۋە يېڭى Zstandard فورماتلىق .anki21b ساندانلىرىنى توركۆرگۈچتە ئاچىدۇ.",
        "11 تىلدا تېلېفون ئىچىدىكى ئاۋازلىق ئوقۇش ۋە تولۇق .kartlik زاپاسلاش.",
      ],
    },
  },
];

/* --------------------------------------------------------------------------
   3. Complete Archive Data
   -------------------------------------------------------------------------- */
const ARCHIVE_REPOS = [
  {
    year: "2026",
    name: "oqu",
    stack: "Kotlin · Rust",
    url: "https://github.com/forgotten1432/oqu",
    desc: {
      tr: "Uygurca ve RTL odaklı Android belge okuyucu (9 format, PDFium + HarfBuzz)",
      en: "Uyghur & RTL-first Android reader with Rust core (9 formats, PDFium + HarfBuzz)",
      ug: "ئۇيغۇرچە ۋە RTL ئۈچۈن Rust يادرولۇق Android كىتاب ئوقۇغۇچ",
    },
  },
  {
    year: "2026",
    name: "uyghur-ocr-studio",
    stack: "Python · PySide6",
    url: "https://github.com/forgotten1432/uyghur-ocr-studio",
    desc: {
      tr: "macOS için hibrit Chandra OCR 2 + Gemini + Ollama Uygurca kitap OCR uygulaması",
      en: "Native macOS hybrid Chandra OCR 2 + Gemini + Ollama Uyghur PDF OCR studio",
      ug: "macOS ئۈچۈن ئۇيغۇرچە PDF كىتابلارنى OCR قىلىش ستۇدىيىسى",
    },
  },
  {
    year: "2026",
    name: "uyghur-keyboard",
    stack: "Kotlin · ONNX",
    url: "https://github.com/forgotten1432/uyghur-keyboard",
    desc: {
      tr: "Çevrimdışı Uygurca sesle yazma destekli Android klavye (THUYG-20, %11.6 WER)",
      en: "Android keyboard with offline on-device Uyghur ASR (THUYG-20, 11.6% WER)",
      ug: "تورسىز ئاۋازلىق يېزىش ئىقتىدارلىق ئۇيغۇرچە Android كۇنۇپكا تاختىسى",
    },
  },
  {
    year: "2026",
    name: "uyghur-hunspell",
    stack: "Python · Hunspell",
    url: "https://github.com/forgotten1432/uyghur-hunspell",
    desc: {
      tr: "WordCraft / craft-proof için Uygurca (ug) yazım denetim sözlüğü",
      en: "Uyghur (ug) Hunspell spelling dictionary generated for WordCraft/craft-proof",
      ug: "WordCraft ئۈچۈن ئۇيغۇرچە ئىملا تەكشۈرۈش لۇغىتى (Hunspell)",
    },
  },
  {
    year: "2026",
    name: "craft-i18n",
    stack: "Localization · CI",
    url: "https://github.com/forgotten1432/craft-i18n",
    desc: {
      tr: "storytold Crafting Apps için paylaşılan çeviri katalogları ve doğrulama CI",
      en: "Shared TSV translation catalogs and CI verification for storytold Crafting Apps",
      ug: "storytold قوللانمىلىرى ئۈچۈن ئورتاق تەرجىمە ئامبىرى",
    },
  },
  {
    year: "2026",
    name: "quran_app",
    stack: "Flutter · Dart",
    url: "https://github.com/forgotten1432/quran_app",
    desc: {
      tr: "Çift mushaf ve hatim takipli, çevrimdışı Uygurca Kur'an-ı Kerim okuyucu",
      en: "Offline dual-mushaf Quran reader with RTL Uyghur UI and hatim tracking",
      ug: "ئىككى خىل مۇسھەپلىك، تورسىز ئۇيغۇرچە قۇرئان ئوقۇغۇچ",
    },
  },
  {
    year: "2026",
    name: "quran_pwa",
    stack: "Flutter Web",
    url: "https://github.com/forgotten1432/quran_pwa",
    desc: {
      tr: "Kur'an okuyucu için erken web/PWA prototip çalışması",
      en: "Progressive Web App iteration for offline Quran reading",
      ug: "قۇرئان ئوقۇغۇچنىڭ تور/PWA نۇسخىسى",
    },
  },
  {
    year: "2026",
    name: "engbridge",
    stack: "JavaScript · PWA",
    url: "https://github.com/forgotten1432/engbridge",
    desc: {
      tr: "Türkçe ve Uygurca konuşanlar için A1→C2 çevrimdışı İngilizce öğrenme uygulaması",
      en: "Offline A1→C2 English learning PWA for Turkish & Uyghur speakers",
      ug: "تۈركچە ۋە ئۇيغۇرچە سۆزلىشىدىغانلار ئۈچۈن A1→C2 ئىنگلىزچە ئەپى",
    },
  },
  {
    year: "2026",
    name: "ogrenci-takip-rapor",
    stack: "Flutter Web",
    url: "https://github.com/forgotten1432/ogrenci-takip-rapor",
    desc: {
      tr: "Sunucusuz, JSON yedeklemeli öğretmen paneli ve haftalık/aylık ders raporları",
      en: "Standalone serverless Flutter teacher dashboard with local JSON backups",
      ug: "مۇلازىمېتىرسىز ئوقۇتقۇچى باشقۇرۇش تاختىسى ۋە دەرس دوكلاتى",
    },
  },
  {
    year: "2026",
    name: "githubtest (Kartlık)",
    stack: "JS · SQLite WASM",
    url: "https://github.com/forgotten1432/githubtest",
    desc: {
      tr: "Anki .apkg paketlerini cihazda açan çevrimdışı iPhone kart uygulaması",
      en: "Client-side Anki .apkg flashcard PWA for iPhone using SQLite WASM & Zstd",
      ug: "iPhone ئۈچۈن تورسىز Anki .apkg كارتا ئەپى",
    },
  },
  {
    year: "2023",
    name: "hipotenus / kdvoran / NotOrtalamasi",
    stack: "Java",
    url: "https://github.com/forgotten1432/hipotenus",
    desc: {
      tr: "İlk algoritma ve nesne yönelimli programlama temel çalışmaları",
      en: "Early Java fundamentals & algorithmic exercises",
      ug: "دەسلەپكى Java ۋە ئالگورىزىم مەشىق تۈرلىرى",
    },
  },
];

/* --------------------------------------------------------------------------
   4. THUYG-20 Speech Recognition Benchmark Data (from uyghur-keyboard README)
   -------------------------------------------------------------------------- */
const WER_STEPS = [
  {
    id: "v1-0",
    version: "v1.0 · Baseline",
    wer: 34.2,
    size: "279 MB",
    speed: "1.0×",
    decode: "Greedy",
    title: {
      tr: "16 kHz kayıt + Greedy çözme",
      en: "16 kHz capture + Greedy decoding",
      ug: "16 kHz ئاۋاز + Greedy يېشىش",
    },
    body: {
      tr: "İlk çalışan cihaz içi sürüm. Doğrudan en yüksek olasılıklı karakteri seçtiği için hızlı ama ek ve bağlaç hatalarına açıktı.",
      en: "Initial working on-device baseline. Greedy argmax decoding was fast, but prone to suffix and morphological errors in Uyghur.",
      ug: "دەسلەپكى تورسىز نۇسخا. بىۋاسىتە ئەڭ يۇقىرى ئېھتىماللىقتىكى ھەرپنى تاللىغانلىقى ئۈچۈن خاتالىقى يۇقىرىراق ئىدى.",
    },
  },
  {
    id: "sr-22k",
    version: "Step 2 · Audio",
    wer: 15.8,
    size: "279 MB",
    speed: "1.0×",
    decode: "Greedy",
    title: {
      tr: "22050 Hz örnekleme oranı",
      en: "22050 Hz sampling alignment",
      ug: "22050 Hz ئاۋاز ئۆلچىمى",
    },
    body: {
      tr: "Mikrofon kayıt frekansının modelin eğitim profiliyle eşleştirilmesi hata oranını tek başına yarıdan fazla düşürdü (34.2% → 15.8%).",
      en: "Aligning live microphone capture to 22050 Hz cut Word Error Rate in half in a single change (34.2% → 15.8%).",
      ug: "مىكروفون چاستوتىسىنى 22050 Hz غا توغرىلاش ئارقىلىق خاتالىق بىراقلا يېرىمىدىن كۆپرەك ئازايدى.",
    },
  },
  {
    id: "beam-lm",
    version: "Step 3 · LM",
    wer: 11.6,
    size: "279 MB",
    speed: "1.0×",
    decode: "Beam + Char LM",
    title: {
      tr: "Beam search + karakter dil modeli",
      en: "Beam search + character LM",
      ug: "Beam search + ھەرپ تىل مودېلى",
    },
    body: {
      tr: "En olası hipotezleri birlikte değerlendiren beam search ve Uygurca karakter dil modeli ile en yüksek doğruluk elde edildi.",
      en: "Adding beam search rescored by a Uyghur character language model achieved peak recognition accuracy on studio test sentences.",
      ug: "Beam search بىلەن ئۇيغۇرچە ھەرپ تىل مودېلى قوشۇلغاندىن كېيىن ئەڭ يۇقىرى توغرىلىققا يەتتى.",
    },
  },
  {
    id: "v1-1-int8",
    version: "v1.1 · Shipped",
    wer: 12.0,
    size: "80 MB",
    speed: "~3.0×",
    decode: "Beam + LM (int8)",
    title: {
      tr: "int8 nicemlenmiş üretim modeli",
      en: "Quantized int8 production model",
      ug: "int8 قىسىلغان ئىشلەپچىقىرىش مودېلى",
    },
    body: {
      tr: "Yalnızca 0.4 puanlık doğruluk farkıyla model boyutu 279 MB'den 80 MB'ye indi ve telefonlarda yaklaşık 3 kat hızlandı.",
      en: "Trading only 0.4 points of WER shrank the shipped APK payload from 279 MB to 80 MB while running ~3× faster on mobile CPUs.",
      ug: "پەقەت 0.4 پەرق بىلەن مودېل 279 MB دىن 80 MB غا كىچىكلىتىلىپ، يانفوندا تەخمىنەن 3 ھەسسە تېزلەشتى.",
    },
  },
];

/* --------------------------------------------------------------------------
   5. Uyghur ULY ↔ UEY Transliteration Engine
   -------------------------------------------------------------------------- */
const ULY_DIGRAPHS = [
  ["ch", "چ"],
  ["gh", "غ"],
  ["sh", "ش"],
  ["ng", "ڭ"],
  ["zh", "ژ"],
];

const ULY_SINGLE = {
  a: "ا",
  b: "ب",
  d: "د",
  e: "ە",
  é: "ې",
  f: "ف",
  g: "گ",
  h: "ھ",
  i: "ى",
  j: "ج",
  k: "ك",
  l: "ل",
  m: "م",
  n: "ن",
  o: "و",
  ö: "ۆ",
  p: "پ",
  q: "ق",
  r: "ر",
  s: "س",
  t: "ت",
  u: "ۇ",
  ü: "ۈ",
  w: "ۋ",
  v: "ۋ",
  x: "خ",
  y: "ي",
  z: "ز",
  "?": "؟",
  ",": "،",
  ";": "؛",
};

const ULY_VOWELS = new Set(["a", "e", "é", "i", "o", "ö", "u", "ü"]);

function ulyToUey(text) {
  const input = text.toLowerCase();
  let out = "";
  let prevWasLetter = false;
  let prevWasVowel = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = input[i + 1] ?? "";

    // Explicit apostrophe acts as syllable separator / hamza before vowel
    if (ch === "'" || ch === "’") {
      if (ULY_VOWELS.has(next)) {
        out += "ئ";
        prevWasLetter = true;
        prevWasVowel = false;
      }
      continue;
    }

    // Check digraphs first
    const pair = ch + next;
    const digraphMatch = ULY_DIGRAPHS.find(([lat]) => lat === pair);
    if (digraphMatch) {
      out += digraphMatch[1];
      i++;
      prevWasLetter = true;
      prevWasVowel = false;
      continue;
    }

    if (ULY_VOWELS.has(ch)) {
      if (!prevWasLetter || prevWasVowel) {
        out += "ئ";
      }
      out += ULY_SINGLE[ch];
      prevWasLetter = true;
      prevWasVowel = true;
      continue;
    }

    if (Object.hasOwn(ULY_SINGLE, ch)) {
      const mapped = ULY_SINGLE[ch];
      out += mapped;
      const isPunct = ch === "?" || ch === "," || ch === ";";
      prevWasLetter = !isPunct;
      prevWasVowel = false;
      continue;
    }

    out += ch;
    prevWasLetter = false;
    prevWasVowel = false;
  }

  return out;
}

const UEY_TO_ULY = {
  ا: "a",
  ە: "e",
  ب: "b",
  پ: "p",
  ت: "t",
  ج: "j",
  چ: "ch",
  خ: "x",
  د: "d",
  ر: "r",
  ز: "z",
  ژ: "zh",
  س: "s",
  ش: "sh",
  غ: "gh",
  ف: "f",
  ق: "q",
  ك: "k",
  گ: "g",
  ڭ: "ng",
  ل: "l",
  م: "m",
  ن: "n",
  ھ: "h",
  و: "o",
  ۇ: "u",
  ۆ: "ö",
  ۈ: "ü",
  ۋ: "w",
  ې: "é",
  ى: "i",
  ي: "y",
  ک: "k",
  ی: "y",
  ة: "e",
  ه: "e",
  "؟": "?",
  "،": ",",
  "؛": ";",
};

function ueyToUly(text) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "ئ") {
      continue;
    }
    out += UEY_TO_ULY[ch] ?? ch;
  }
  return out;
}

/* --------------------------------------------------------------------------
   6. OCR Normalization Engine (inspired by uyghur-ocr-studio's rules)
   -------------------------------------------------------------------------- */
const SAMPLE_RAW_OCR = "ئـۇيغۇر\u200cچە   کـىتابلارنى\u064E رەقەملەشتۈرۈش — ٢٠٢٦ یىللىق   بەلگة  ،  ھەر بىر   سۆز\u200B  ئېنىق ۋە توغرا .";

const EASTERN_DIGITS = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
  "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
};

function applyNormalization(raw, activeRules) {
  let text = raw;
  const stats = [];

  if (activeRules.has("persian")) {
    let count = 0;
    text = text.replace(/[کیة]/g, (m) => {
      count++;
      if (m === "ک") return "ك";
      if (m === "ی") return "ي";
      if (m === "ة") return "ە";
      return m;
    });
    if (count > 0) stats.push({ key: "ک/ی/ة → ك/ي/ە", count });
  }

  if (activeRules.has("tatweel")) {
    const matches = text.match(/\u0640/g);
    if (matches) {
      text = text.replace(/\u0640/g, "");
      stats.push({ key: "Tatvil (ـ)", count: matches.length });
    }
  }

  if (activeRules.has("diacritics")) {
    const matches = text.match(/[\u064B-\u065F\u0670]/g);
    if (matches) {
      text = text.replace(/[\u064B-\u065F\u0670]/g, "");
      stats.push({ key: "Hareke", count: matches.length });
    }
  }

  if (activeRules.has("invisible")) {
    const matches = text.match(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g);
    if (matches) {
      text = text.replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, "");
      stats.push({ key: "ZWNJ / ZWSP", count: matches.length });
    }
  }

  if (activeRules.has("digits")) {
    let count = 0;
    text = text.replace(/[٠-٩۰-۹]/g, (m) => {
      count++;
      return EASTERN_DIGITS[m] ?? m;
    });
    if (count > 0) stats.push({ key: "٠-٩ → 0-9", count });
  }

  if (activeRules.has("punct")) {
    const before = text;
    text = text
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\s+([،؛؟.,!])/g, "$1")
      .trim();
    if (text !== before) {
      stats.push({ key: "Spacing", count: Math.max(1, before.length - text.length) });
    }
  }

  const totalChanges = stats.reduce((sum, s) => sum + s.count, 0);
  return { text, stats, totalChanges };
}

/* --------------------------------------------------------------------------
   7. State & Safe Top-Layer Dialog Helpers
   -------------------------------------------------------------------------- */
let currentLang = "tr";
try {
  const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
  if (savedLang && Object.hasOwn(I18N, savedLang)) currentLang = savedLang;
} catch (_) {}

let currentFilter = "all";
let translitDirection = "uly-to-uey";
let selectedWerId = "v1-1-int8";

function t() {
  return I18N[currentLang];
}

// Per Modern Web Guidance: probe discrete display transition support accurately
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialogEl) {
  if (!dialogEl.open) return;
  if (!supportsTopLayerExit()) {
    dialogEl.setAttribute("data-closing", "");
    const animations = dialogEl.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialogEl.hasAttribute("data-closing")) return;
    dialogEl.removeAttribute("data-closing");
  }
  dialogEl.close();
}

/* --------------------------------------------------------------------------
   8. Rendering Functions (safe DOM construction)
   -------------------------------------------------------------------------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const dict = t();
  grid.replaceChildren();

  for (const project of PROJECTS) {
    const visible = currentFilter === "all" || project.categories.includes(currentFilter);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "project-card scroll-reveal";
    btn.style.viewTransitionName = `proj-${project.id}`;
    btn.hidden = !visible;
    btn.dataset.projectId = project.id;

    const media = document.createElement("div");
    media.className = "project-media";
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt[currentLang];
    img.decoding = "async";
    img.width = 1152;
    img.height = 864;
    const ver = document.createElement("span");
    ver.className = "project-version mono";
    ver.textContent = project.version;
    media.append(img, ver);

    const body = document.createElement("div");
    body.className = "project-body";

    const metaRow = document.createElement("div");
    metaRow.className = "project-meta-row";
    const catSpan = document.createElement("span");
    catSpan.textContent = dict.cat_labels[project.categories[0]] ?? project.categories[0];
    const yearSpan = document.createElement("span");
    yearSpan.className = "project-year mono";
    yearSpan.textContent = project.year;
    metaRow.append(catSpan, yearSpan);

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title + " ";
    if (project.native) {
      const nat = document.createElement("span");
      nat.className = "project-native";
      nat.lang = project.id === "kartlik" ? "en" : "ug";
      nat.dir = project.id === "kartlik" ? "ltr" : "rtl";
      nat.textContent = project.native;
      title.append("· ", nat);
    }

    const summary = document.createElement("p");
    summary.className = "project-summary";
    summary.textContent = project.summary[currentLang];

    const footer = document.createElement("div");
    footer.className = "project-footer";
    const stack = document.createElement("span");
    stack.className = "project-stack";
    stack.textContent = project.stack;
    const openLbl = document.createElement("span");
    openLbl.className = "project-open-label";
    openLbl.textContent = `${dict.card_open} `;
    const arrow = document.createElement("span");
    arrow.className = "dir-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    openLbl.append(arrow);
    footer.append(stack, openLbl);

    body.append(metaRow, title, summary, footer);
    btn.append(media, body);
    btn.addEventListener("click", () => openCaseStudy(project.id));
    grid.append(btn);
  }
}

function applyFilter(filterKey) {
  currentFilter = filterKey;
  document.querySelectorAll(".filter-btn").forEach((el) => {
    el.setAttribute("aria-selected", String(el.dataset.filter === filterKey));
  });

  const updateDOM = () => {
    document.querySelectorAll(".project-card").forEach((card) => {
      const project = PROJECTS.find((p) => p.id === card.dataset.projectId);
      card.hidden = !(filterKey === "all" || project?.categories.includes(filterKey));
    });
  };

  if (
    document.startViewTransition &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    document.startViewTransition(updateDOM);
  } else {
    updateDOM();
  }
}

function renderArchive() {
  const tbody = document.getElementById("archive-tbody");
  tbody.replaceChildren();

  for (const repo of ARCHIVE_REPOS) {
    const tr = document.createElement("tr");

    const tdYear = document.createElement("td");
    tdYear.className = "archive-year";
    tdYear.textContent = repo.year;

    const tdName = document.createElement("td");
    tdName.className = "archive-name mono";
    tdName.textContent = repo.name;

    const tdDesc = document.createElement("td");
    tdDesc.className = "archive-desc col-desc";
    tdDesc.textContent = repo.desc[currentLang];

    const tdStack = document.createElement("td");
    tdStack.className = "archive-stack";
    tdStack.textContent = repo.stack;

    const tdLink = document.createElement("td");
    tdLink.className = "col-link";
    const a = document.createElement("a");
    a.href = repo.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "archive-link";
    a.textContent = "GitHub ↗";
    tdLink.append(a);

    tr.append(tdYear, tdName, tdDesc, tdStack, tdLink);
    tbody.append(tr);
  }
}

function renderWerChart() {
  const chart = document.getElementById("wer-chart");
  chart.replaceChildren();
  const maxWer = 38;

  for (const step of WER_STEPS) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "wer-row";
    row.setAttribute("aria-pressed", String(step.id === selectedWerId));

    const head = document.createElement("div");
    head.className = "wer-row-head";
    const lbl = document.createElement("span");
    lbl.className = "wer-row-label";
    lbl.textContent = step.title[currentLang];
    const val = document.createElement("span");
    val.className = "wer-row-val mono";
    val.textContent = `${step.wer.toFixed(1)}%`;
    head.append(lbl, val);

    const track = document.createElement("div");
    track.className = "wer-track";
    const fill = document.createElement("div");
    fill.className = "wer-fill";
    fill.style.width = `${(step.wer / maxWer) * 100}%`;
    track.append(fill);

    row.append(head, track);
    row.addEventListener("click", () => {
      selectedWerId = step.id;
      renderWerChart();
      renderWerDetail();
    });
    chart.append(row);
  }
}

function renderWerDetail() {
  const step = WER_STEPS.find((s) => s.id === selectedWerId) ?? WER_STEPS[3];
  const dict = t();
  document.getElementById("wer-detail-version").textContent = step.version;
  document.getElementById("wer-detail-title").textContent = step.title[currentLang];
  document.getElementById("wer-detail-value").textContent = `${step.wer.toFixed(1)}% WER`;
  document.getElementById("wer-detail-body").textContent = step.body[currentLang];

  const specs = document.getElementById("wer-detail-specs");
  specs.replaceChildren();
  const pairs = [
    [dict.wer_spec_labels.model, step.size],
    [dict.wer_spec_labels.speed, step.speed],
    [dict.wer_spec_labels.decode, step.decode],
  ];
  for (const [k, v] of pairs) {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = k;
    const dd = document.createElement("dd");
    dd.textContent = v;
    wrap.append(dt, dd);
    specs.append(wrap);
  }
}

function openCaseStudy(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;
  const dict = t();

  document.getElementById("case-category").textContent =
    `${dict.cat_labels[project.categories[0]] ?? "PROJE"} · ${project.year}`;

  const body = document.getElementById("case-body");
  body.replaceChildren();

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt[currentLang];
  img.className = "case-hero-img";

  const header = document.createElement("div");
  header.className = "case-header";
  const titleWrap = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.id = "case-title";
  h2.className = "case-title";
  h2.textContent = project.title;
  titleWrap.append(h2);
  if (project.native) {
    const nat = document.createElement("span");
    nat.className = "case-native";
    nat.lang = project.id === "kartlik" ? "en" : "ug";
    nat.dir = project.id === "kartlik" ? "ltr" : "rtl";
    nat.textContent = project.native;
    titleWrap.append(nat);
  }

  const badges = document.createElement("div");
  badges.className = "case-badges";
  project.stack.split(" · ").forEach((tag) => {
    const b = document.createElement("span");
    b.className = "case-badge";
    b.textContent = tag;
    badges.append(b);
  });
  header.append(titleWrap, badges);

  const lead = document.createElement("p");
  lead.className = "case-lead";
  lead.textContent = project.summary[currentLang];

  const dl = document.createElement("dl");
  dl.className = "case-specs-grid";
  for (const [key, val] of Object.entries(project.specs)) {
    const box = document.createElement("div");
    box.className = "case-spec";
    const dt = document.createElement("dt");
    dt.textContent = dict.spec_labels[key] ?? key;
    const dd = document.createElement("dd");
    dd.textContent = val;
    box.append(dt, dd);
    dl.append(box);
  }

  const h3 = document.createElement("h3");
  h3.className = "case-section-title";
  h3.textContent = dict.case_highlights;

  const ul = document.createElement("ul");
  ul.className = "case-highlights";
  for (const item of project.highlights[currentLang]) {
    const li = document.createElement("li");
    li.textContent = item;
    ul.append(li);
  }

  const actions = document.createElement("div");
  actions.className = "case-actions";

  const repoBtn = document.createElement("a");
  repoBtn.href = project.repoUrl;
  repoBtn.target = "_blank";
  repoBtn.rel = "noopener noreferrer";
  repoBtn.className = "btn btn-primary";
  repoBtn.textContent = `${dict.case_repo} ↗`;
  actions.append(repoBtn);

  if (project.releaseUrl) {
    const relBtn = document.createElement("a");
    relBtn.href = project.releaseUrl;
    relBtn.target = "_blank";
    relBtn.rel = "noopener noreferrer";
    relBtn.className = "btn btn-ghost";
    relBtn.textContent = `${dict.case_release} (${project.version}) ↗`;
    actions.append(relBtn);
  }

  if (project.liveUrl) {
    const liveBtn = document.createElement("a");
    liveBtn.href = project.liveUrl;
    liveBtn.target = "_blank";
    liveBtn.rel = "noopener noreferrer";
    liveBtn.className = "btn btn-ghost";
    liveBtn.textContent = `${dict.case_live} ↗`;
    actions.append(liveBtn);
  }

  body.append(img, header, lead, dl, h3, ul, actions);

  const dialog = document.getElementById("project-dialog");
  dialog.scrollTop = 0;
  dialog.showModal();
}

/* --------------------------------------------------------------------------
   9. Transliterator & Normalization Event Updates
   -------------------------------------------------------------------------- */
function updateTransliterator() {
  const inputEl = document.getElementById("translit-input");
  const outputEl = document.getElementById("translit-output");
  const inputLabel = document.getElementById("translit-input-label");
  const outputLabel = document.getElementById("translit-output-label");
  const metaEl = document.getElementById("translit-meta");

  const isForward = translitDirection === "uly-to-uey";
  inputLabel.textContent = isForward ? "LATIN · ULY" : "ARABIC · UEY (RTL)";
  outputLabel.textContent = isForward ? "ARABIC · UEY (RTL)" : "LATIN · ULY";
  inputEl.dir = isForward ? "ltr" : "rtl";
  inputEl.lang = isForward ? "en" : "ug";
  outputEl.dir = isForward ? "rtl" : "ltr";
  outputEl.lang = isForward ? "ug" : "en";

  const result = isForward ? ulyToUey(inputEl.value) : ueyToUly(inputEl.value);
  outputEl.textContent = result;

  const dict = t();
  const words = inputEl.value.trim() ? inputEl.value.trim().split(/\s+/).length : 0;
  metaEl.textContent = `${words} ${dict.words_count} · ${result.length} ${dict.char_count}`;
}

function updateNormalization() {
  const inputEl = document.getElementById("norm-input");
  const outputEl = document.getElementById("norm-output");
  const diffBadge = document.getElementById("norm-diff-count");
  const changesEl = document.getElementById("norm-changes");
  const dict = t();

  const active = new Set();
  document.querySelectorAll('#norm-rules input[type="checkbox"]:checked').forEach((cb) => {
    active.add(cb.dataset.rule);
  });

  const { text, stats, totalChanges } = applyNormalization(inputEl.value, active);
  outputEl.textContent = text;
  diffBadge.textContent =
    totalChanges > 0 ? `${totalChanges} ${dict.changes_suffix}` : dict.no_changes;

  changesEl.replaceChildren();
  for (const s of stats) {
    const pill = document.createElement("span");
    pill.className = "change-pill";
    pill.textContent = `${s.key}: ${s.count}`;
    changesEl.append(pill);
  }
}

/* --------------------------------------------------------------------------
   10. Language Switching (TR / EN / UG RTL)
   -------------------------------------------------------------------------- */
function applyLanguage(lang) {
  if (!Object.hasOwn(I18N, lang)) return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch (_) {}

  const dict = t();
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ug" ? "rtl" : "ltr";
  document.title = dict.page_title;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key === "hero_title") {
      // Safe: hero_title contains only static <em> markup from our own I18N dictionary
      el.innerHTML = dict[key];
    } else if (typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  const cmdInput = document.getElementById("cmd-input");
  if (cmdInput) cmdInput.placeholder = dict.cmd_placeholder;

  renderProjects();
  renderArchive();
  renderWerChart();
  renderWerDetail();
  updateTransliterator();
  updateNormalization();
  updateThemeLabel();
}

/* --------------------------------------------------------------------------
   11. Theme Toggle (Two-State per Modern Web Guidance)
   -------------------------------------------------------------------------- */
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getRenderedScheme() {
  const metaVal = colorSchemeMeta.content;
  if (metaVal === "light" || metaVal === "dark") return metaVal;
  return systemDarkQuery.matches ? "dark" : "light";
}

function updateThemeLabel() {
  const label = document.getElementById("theme-toggle-label");
  if (!label) return;
  const rendered = getRenderedScheme();
  label.textContent = rendered === "dark" ? t().theme_to_light : t().theme_to_dark;
}

function toggleTheme() {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const systemPref = systemDarkQuery.matches ? "dark" : "light";

  try {
    if (target === systemPref) {
      localStorage.removeItem(STORAGE_THEME_KEY);
      colorSchemeMeta.content = "light dark";
    } else {
      localStorage.setItem(STORAGE_THEME_KEY, target);
      colorSchemeMeta.content = target;
    }
  } catch (_) {
    colorSchemeMeta.content = target;
  }
  updateThemeLabel();
}

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_THEME_KEY) {
    colorSchemeMeta.content =
      event.newValue === "light" || event.newValue === "dark"
        ? event.newValue
        : "light dark";
    updateThemeLabel();
  }
});

systemDarkQuery.addEventListener("change", updateThemeLabel);

/* --------------------------------------------------------------------------
   12. Command Palette (⌘K / Ctrl+K)
   -------------------------------------------------------------------------- */
function getCommandItems() {
  const dict = t();
  return [
    { label: dict.nav_work, meta: dict.cmd_groups.section, action: () => (location.hash = "#work") },
    { label: dict.nav_lab, meta: dict.cmd_groups.section, action: () => (location.hash = "#lab") },
    { label: dict.nav_archive, meta: dict.cmd_groups.section, action: () => (location.hash = "#archive") },
    { label: dict.nav_about, meta: dict.cmd_groups.section, action: () => (location.hash = "#about") },
    ...PROJECTS.map((p) => ({
      label: `${p.title} ${p.native ? `· ${p.native}` : ""}`,
      meta: dict.cmd_groups.project,
      action: () => openCaseStudy(p.id),
    })),
    { label: dict.theme_to_dark + " / " + dict.theme_to_light, meta: dict.cmd_groups.action, action: toggleTheme },
    { label: "Türkçe (TR)", meta: "Lang", action: () => applyLanguage("tr") },
    { label: "English (EN)", meta: "Lang", action: () => applyLanguage("en") },
    { label: "ئۇيغۇرچە (UG · RTL)", meta: "Lang", action: () => applyLanguage("ug") },
  ];
}

function renderCmdList(query = "") {
  const list = document.getElementById("cmd-list");
  list.replaceChildren();
  const q = query.trim().toLowerCase();
  const items = getCommandItems().filter(
    (item) => !q || item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
  );

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "cmd-empty";
    empty.textContent = t().cmd_empty;
    list.append(empty);
    return;
  }

  for (const item of items) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cmd-item-btn";
    const title = document.createElement("span");
    title.className = "cmd-item-title";
    title.textContent = item.label;
    const meta = document.createElement("span");
    meta.className = "cmd-item-meta";
    meta.textContent = item.meta;
    btn.append(title, meta);
    btn.addEventListener("click", async () => {
      await closeTopLayer(document.getElementById("cmd-dialog"));
      item.action();
    });
    li.append(btn);
    list.append(li);
  }
}

function openCmdPalette() {
  const dialog = document.getElementById("cmd-dialog");
  const input = document.getElementById("cmd-input");
  input.value = "";
  renderCmdList("");
  dialog.showModal();
  input.focus();
}

/* --------------------------------------------------------------------------
   13. Initialization & Event Wiring
   -------------------------------------------------------------------------- */
function init() {
  // Header scroll state
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll progress fallback when CSS scroll-timeline isn't supported
  if (!CSS.supports?.("animation-timeline", "scroll()")) {
    const bar = document.getElementById("scroll-progress");
    window.addEventListener(
      "scroll",
      () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? window.scrollY / scrollable : 0;
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
      },
      { passive: true }
    );
  }

  // Language switcher buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Theme toggle
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

  // Mobile nav drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobilePanel = document.getElementById("mobile-nav-panel");
  mobileBtn.addEventListener("click", () => {
    const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
    mobileBtn.setAttribute("aria-expanded", String(!expanded));
    mobilePanel.hidden = expanded;
  });
  mobilePanel.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileBtn.setAttribute("aria-expanded", "false");
      mobilePanel.hidden = true;
    });
  });

  // Project filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  // Lab tabs
  document.querySelectorAll(".lab-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.labTab;
      document.querySelectorAll(".lab-tab").forEach((tBtn) => {
        tBtn.setAttribute("aria-selected", String(tBtn === tab));
      });
      document.querySelectorAll(".lab-panel").forEach((panel) => {
        panel.hidden = panel.id !== `panel-${target}`;
      });
    });
  });

  // Transliterator bindings
  document.getElementById("translit-input").addEventListener("input", updateTransliterator);
  document.getElementById("translit-clear").addEventListener("click", () => {
    const el = document.getElementById("translit-input");
    el.value = "";
    updateTransliterator();
    el.focus();
  });
  document.getElementById("translit-swap").addEventListener("click", () => {
    const inputEl = document.getElementById("translit-input");
    const currentOutput = document.getElementById("translit-output").textContent;
    translitDirection = translitDirection === "uly-to-uey" ? "uey-to-uly" : "uly-to-uey";
    inputEl.value = currentOutput;
    updateTransliterator();
  });
  document.getElementById("translit-copy").addEventListener("click", async (e) => {
    const text = document.getElementById("translit-output").textContent;
    try {
      await navigator.clipboard.writeText(text);
      const orig = t().btn_copy;
      e.currentTarget.textContent = t().btn_copied;
      setTimeout(() => {
        e.currentTarget.textContent = orig;
      }, 1500);
    } catch (_) {}
  });
  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      translitDirection = "uly-to-uey";
      document.getElementById("translit-input").value = chip.dataset.preset;
      updateTransliterator();
    });
  });

  // Normalization bindings
  const normInput = document.getElementById("norm-input");
  normInput.value = SAMPLE_RAW_OCR;
  normInput.addEventListener("input", updateNormalization);
  document.getElementById("norm-reset").addEventListener("click", () => {
    normInput.value = SAMPLE_RAW_OCR;
    updateNormalization();
  });
  document.querySelectorAll('#norm-rules input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", updateNormalization);
  });

  // Copy GitHub handle
  document.getElementById("copy-handle-btn").addEventListener("click", async () => {
    const lbl = document.getElementById("copy-handle-label");
    try {
      await navigator.clipboard.writeText("@forgotten1432");
      lbl.textContent = t().contact_copied;
      setTimeout(() => {
        lbl.textContent = t().contact_copy;
      }, 2000);
    } catch (_) {}
  });

  // Back to top
  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Dialog close buttons, backdrop light dismiss & animated Esc
  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      if (target) closeTopLayer(target);
    });
  });

  document.querySelectorAll("dialog.modal-dialog").forEach((dlg) => {
    dlg.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dlg);
    });
    dlg.addEventListener("click", (event) => {
      if (event.target === dlg) {
        closeTopLayer(dlg);
      }
    });
  });

  // Command palette triggers
  document.getElementById("cmd-open-btn").addEventListener("click", openCmdPalette);
  document.getElementById("cmd-input").addEventListener("input", (e) => {
    renderCmdList(e.target.value);
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      const cmdDlg = document.getElementById("cmd-dialog");
      if (cmdDlg.open) closeTopLayer(cmdDlg);
      else openCmdPalette();
    }
  });

  // Initial render
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  applyLanguage(currentLang);
}

init();

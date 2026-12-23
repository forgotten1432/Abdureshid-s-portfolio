/* ==========================================================================
   ئابدۇرەشىد — تاللانغان ئەپلەر
   Sitede göstermek istediğiniz uygulamaları aşağıdaki APPS listesinde
   `featured: true` / `false` yaparak kolayca seçebilirsiniz.
   ========================================================================== */

const STORAGE_LANG_KEY = "portfolio-lang-v2";
const STORAGE_THEME_KEY = "color-scheme";

/* --------------------------------------------------------------------------
   1. Seçilmiş Uygulamalar Listesi (Düzenlemesi kolay yapı)
   -------------------------------------------------------------------------- */
const APPS = [
  {
    id: "oqu",
    featured: true,
    categories: ["mobile"],
    badge: "v0.4.2",
    platform: "Android",
    image: "./assets/oqu.webp",
    imageAlt: {
      ug: "ياغاچ ئۈستەلدىكى ئوچۇق كىتاب ۋە مىس خەتكۈچ",
      tr: "Ceviz masa üzerinde keten ciltli açık kitap ve pirinç ayraç",
      en: "Open linen-bound book with brass ribbon on walnut desk",
    },
    title: {
      ug: "ئوقۇ",
      tr: "Oqu — Sahifa Okuyucu",
      en: "Oqu — Sahifa Reader",
    },
    subtitle: {
      ug: "Oqu",
      tr: "ئوقۇ",
      en: "ئوقۇ",
    },
    desc: {
      ug: "ئۇيغۇرچە ۋە ئوڭدىن سولغا يېزىلىدىغان كىتابلار ئۈچۈن Android ئوقۇغۇچ. PDF، EPUB، DOCX، ODT ۋە باشقا 9 فورماتنى ئاچىدۇ.",
      tr: "Uygurca ve sağdan sola (RTL) kitaplar için Rust çekirdekli Android okuyucu. PDF, EPUB, DOCX, ODT ve 9 farklı formatı açar.",
      en: "Rust-core Android document reader built RTL-first for Uyghur and Arabic scripts. Opens PDF, EPUB, DOCX, ODT, and 9 formats.",
    },
    features: {
      ug: [
        "بېسىلغان كىتابقا ئوخشاش ئوڭدىن سولغا قوش بەتلىك ئوقۇش ھالىتى.",
        "PDF ئۈچۈن PDFium، كىتاب فورماتلىرى ئۈچۈن Rust + HarfBuzz ئىشلىتىدۇ.",
        "PDF ئۈستىگە ئۇيغۇرچە يېزىش، ئىمزا قويۇش، بەلگە سېلىش ۋە ئىزاھات قوشۇش.",
        "ئالتە خىل ئوقۇش تېمىسى ۋە SHA-256 تەكشۈرۈشلۈك ئاپتوماتىك يېڭىلاش.",
      ],
      tr: [
        "Gerçek basılı kitap gibi sağdan sola iki sayfa görünümü.",
        "PDF için PDFium, kitap formatları için Rust + HarfBuzz hibrit motoru.",
        "PDF üzerine Uygurca metin ekleme, imza, vurgu ve not yazma.",
        "Altı okuma teması ve SHA-256 doğrulamalı uygulama içi güncelleyici.",
      ],
      en: [
        "Authentic right-to-left two-page book spreads.",
        "Hybrid PDFium + Rust/HarfBuzz rendering for crisp Arabic-script shaping.",
        "Fill & Sign PDFs with shaped Uyghur text, reusable signatures, and annotations.",
        "Six reading themes and SHA-256-verified in-app updates.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/oqu",
    releaseUrl: "https://github.com/forgotten1432/oqu/releases/latest",
    liveUrl: null,
  },
  {
    id: "uyghur-ocr-studio",
    featured: true,
    categories: ["desktop"],
    badge: "v1.2.2",
    platform: "macOS · Apple Silicon",
    image: "./assets/ocr-studio.webp",
    imageAlt: {
      ug: "شەفاف قەغەزلەر، مىس سىزغۇچ ۋە نۇر سىزىقلىرى",
      tr: "Şeffaf arşiv kâğıtları, pirinç cetvel ve ışık çizgileri",
      en: "Translucent vellum sheets with brass drafting ruler and light rays",
    },
    title: {
      ug: "ئۇيغۇرچە OCR ستۇدىيىسى",
      tr: "Uyghur OCR Studio",
      en: "Uyghur OCR Studio",
    },
    subtitle: {
      ug: "Uyghur OCR Studio",
      tr: "ئۇيغۇرچە OCR ستۇدىيىسى",
      en: "ئۇيغۇرچە OCR ستۇدىيىسى",
    },
    desc: {
      ug: "سىكاننېرلانغان ئۇيغۇرچە PDF كىتابلارنى تېكىستكە ئايلاندۇرىدىغان macOS دېتالى. Chandra OCR، Gemini ۋە Ollama نى قوللايدۇ.",
      tr: "Taranmış Uygurca PDF kitapları metne döken native macOS uygulaması. Yerel Chandra OCR 2, Gemini ve Ollama destekler.",
      en: "Native macOS app to digitize scanned Uyghur PDF books using local Chandra OCR 2, Gemini, and Ollama.",
    },
    features: {
      ug: [
        "تورسىز Chandra OCR 2، تېز Gemini API ۋە Ollama ئارىسىدا ئاپتوماتىك ئالماشتۇرىدۇ.",
        "قوش بەتلىك سىكاننېرلارنى ئوتتۇرىدىن بۆلۈپ ئاۋۋال ئوڭ بەتنى ئوقۇيدۇ.",
        "11 قائىدىلىك ئۇيغۇرچە نورماللاشتۇرۇش؛ ئەسلى تېكىست ئۆچۈرۈلمەي ساقلىنىدۇ.",
        "ھەقىقىي RTL .docx ۋە ئىزدىگىلى بولىدىغان PDF چىقىرىدۇ؛ 7 تىللىق كۆرۈنمە يۈز.",
      ],
      tr: [
        "Yerel Chandra OCR 2, Gemini ve Ollama arasında otomatik geçiş yapar.",
        "Çift sayfa taramaları ortadan bölüp önce sağ yarıyı okur.",
        "11 kurallı Uygurca normalizasyon; ham OCR çıktısı asla silinmez.",
        "Gerçek RTL .docx ve aranabilir PDF dışa aktarımı; 7 dilli arayüz.",
      ],
      en: [
        "Automatic failover between local Chandra OCR 2, Gemini API, and Ollama.",
        "Splits double-page book scans and reads the right-hand page first.",
        "11-rule Uyghur normalization while preserving raw OCR text in SQLite.",
        "Exports true RTL .docx and searchable PDFs in 7 UI languages.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/uyghur-ocr-studio",
    releaseUrl: "https://github.com/forgotten1432/uyghur-ocr-studio/releases/latest",
    liveUrl: null,
  },
  {
    id: "uyghur-keyboard",
    featured: true,
    categories: ["mobile"],
    badge: "v1.3.3",
    platform: "Android",
    image: "./assets/keyboard.webp",
    imageAlt: {
      ug: "قارا تاش ئۈستىدىكى كۇنۇپكىلار ۋە مىس ئاۋاز دولقۇنلىرى",
      tr: "Bazalt taş üzerinde tuş kapakları ve pirinç ses dalgaları",
      en: "Ceramic keycaps on dark basalt stone with brass acoustic waves",
    },
    title: {
      ug: "ئۇيغۇرچە كۇنۇپكا تاختىسى",
      tr: "Uygurca Klavye",
      en: "Uyghur Keyboard",
    },
    subtitle: {
      ug: "Uyghur Keyboard",
      tr: "ئۇيغۇرچە كۇنۇپكا تاختىسى",
      en: "ئۇيغۇرچە كۇنۇپكا تاختىسى",
    },
    desc: {
      ug: "پۈتۈنلەي تورسىز ئىشلەيدىغان ئۇيغۇرچە ئاۋازلىق يېزىش ئىقتىدارى بار Android كۇنۇپكا تاختىسى.",
      tr: "Tamamen cihaz içinde, internetsiz çalışan Uygurca sesle yazma destekli Android klavye.",
      en: "Android keyboard for Uyghur and English with fully offline, on-device voice typing.",
    },
    features: {
      ug: [
        "ئاۋاز تېلېفون ئىچىدە تونۇلىدۇ، ھېچقانداق مۇلازىمېتىرغا ئەۋەتىلمەيدۇ.",
        "THUYG-20 سىنىقىدا %11.6–%12.0 WER (80 MB int8 مودېل).",
        "ئۇيغۇرچە ئەرەب يېزىقى ۋە ئىنگلىزچە QWERTY ئارىسىدا تېز ئالمىشىش.",
        "يازغان سۆزلەرنى ئۆگىنىپ يەرلىك تەۋسىيە بېرىدۇ.",
      ],
      tr: [
        "Ses telefonun üzerinde tanınır; hiçbir sunucuya gönderilmez.",
        "THUYG-20 testinde %11,6–%12,0 WER (80 MB int8 ONNX model).",
        "Uygurca Arap harfli ve İngilizce QWERTY düzenleri arasında tek tuşla geçiş.",
        "Yazdığın kelimeleri yerelde öğrenip öneri sunar.",
      ],
      en: [
        "100% on-device voice recognition — audio never leaves your phone.",
        "11.6%–12.0% WER on THUYG-20 with an 80 MB int8 ONNX model.",
        "Instant toggle between Uyghur Arabic layout and English QWERTY.",
        "Adaptive local word prediction that learns from your typing.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/uyghur-keyboard",
    releaseUrl: "https://github.com/forgotten1432/uyghur-keyboard/releases/latest",
    liveUrl: null,
  },
  {
    id: "quran-recitation",
    featured: true,
    categories: ["mobile"],
    badge: "v0.3.0",
    platform: "Android",
    image: "./assets/quran-recitation.webp",
    imageAlt: {
      ug: "ياغاچ ئۈستەلدىكى مۇسھەپ ۋە مىس مىكروفون",
      tr: "Ceviz masa üzerinde keten ciltli mushaf ve pirinç mikrofon",
      en: "Linen-bound manuscript beside a vintage brass condenser microphone on walnut desk",
    },
    title: {
      ug: "قۇرئان يادلاش ستۇدىيىسى",
      tr: "Kur’an Ezber Stüdyosu",
      en: "Quran Recitation Studio",
    },
    subtitle: {
      ug: "Quran Recitation Studio",
      tr: "قۇرئان يادلاش ستۇدىيىسى",
      en: "قۇرئان يادلاش ستۇدىيىسى",
    },
    desc: {
      ug: "پۈتۈنلەي تورسىز، ئاۋاز تونۇپ ئايەت ئەگىشىدىغان قۇرئان يادلاش Android ئەپى. Amiri مۇسھەپ خېتى ۋە 3 خىل كۆرۈنۈش تېمىسى بار.",
      tr: "Tamamen çevrimdışı çalışan, ses tanıyarak ayet takip eden Kur’an ezber Android uygulaması. Amiri Mushaf hattı ve 3 tema içerir.",
      en: "Fully offline Android Quran memorization tracker with on-device Arabic speech recognition, Amiri Mushaf typography, and 3 themes.",
    },
    features: {
      ug: [
        "ئۈسكۈنە ئىچىدە sherpa-onnx (36 MB INT8) بىلەن تورسىز تىلاۋەت تونۇش؛ ئاۋاز ھېچيەرگە ئەۋەتىلمەيدۇ.",
        "3 ئوقۇش ھالىتى: ئەقلىي يادلاش، بىرىنچى سۆز ئوچۇق ۋە ئوچۇق مۇسھەپ.",
        "114 سۈرە، خەتكۈچ، كۈنلۈك نىشان، خاتالاشقان ئايەتلەرنى تەكرارلاش ستاتىستىكىسى.",
        "Amiri خەت نۇسخىسى، 3 تېما (پارسومېن، كېچە AMOLED، يورۇق) ۋە ئەپ ئىچىدە يېڭىلاش تەكشۈرۈش.",
      ],
      tr: [
        "Cihaz içinde sherpa-onnx (36 MB INT8) ile çevrimdışı tilavet takibi; ses asla sunucuya gönderilmez.",
        "3 çalışma modu: Akıllı Ezber, İlk Kelime Açık ve Açık Mushaf.",
        "114 sure kütüphanesi, yer imleri, günlük hedef, seri ve zayıf ayet tekrar istatistikleri.",
        "Gömülü Amiri Mushaf hattı, 3 tema (Parşömen, Gece AMOLED, Açık) ve uygulama içi güncelleme kontrolü.",
      ],
      en: [
        "On-device offline recitation tracking via sherpa-onnx (36 MB INT8); audio never leaves the phone.",
        "3 study modes: Smart Memorize, First-Word Hint, and Open Mushaf.",
        "114-surah library, bookmarks, daily goals, streaks, and weak-ayah drill stats.",
        "Bundled Amiri Mushaf font, 3 themes (Parchment, AMOLED Dark, Light), and in-app update checker.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/quran-recitation-tracker",
    releaseUrl: "https://github.com/forgotten1432/quran-recitation-tracker/releases/latest",
    privacyUrl: "https://github.com/forgotten1432/quran-recitation-tracker/blob/main/PRIVACY_POLICY.md",
    liveUrl: null,
  },
  {
    id: "quran-app",
    featured: true,
    categories: ["mobile", "web"],
    badge: "Web · App",
    platform: "PWA · Android · iOS",
    image: "./assets/quran.webp",
    imageAlt: {
      ug: "ياغاچ رەھلىدە قۇياش نۇرى چۈشۈپ تۇرغان ئوچۇق مۇسھەپ",
      tr: "Ceviz rahle üzerinde gün ışığıyla aydınlanan açık mushaf",
      en: "Open manuscript on carved walnut lectern in warm sunlight",
    },
    title: {
      ug: "قۇرئان كەرىم",
      tr: "Kur'an Okuyucu",
      en: "Quran Reader",
    },
    subtitle: {
      ug: "Quran App",
      tr: "قۇرئان كەرىم",
      en: "قۇرئان كەرىم",
    },
    desc: {
      ug: "ئۇيغۇرچە RTL كۆرۈنمە يۈزلۈك، مەدىنە مۇسھەپىنى قوللايدىغان ۋە خەتمە خاتىرىلەيدىغان تورسىز قۇرئان ئوقۇغۇچ.",
      tr: "Uygurca arayüzlü, Medine mushafı destekli, hatim takipli ve çevrimdışı çalışan Kur'an-ı Kerim okuyucu.",
      en: "Offline dual-mushaf Quran reader with RTL Uyghur interface and automatic hatim tracking.",
    },
    features: {
      ug: [
        "ئەسلى مۇسھەپ ۋە 604 بەتلىك سۈزۈك مەدىنە مۇسھەپى.",
        "كېچە، سېپىيا ۋە ئادەتتىكى ئوقۇش ھالىتى؛ كۇنۇپكا تېزلەتمىلىرى.",
        "خەتكۈچ، سۈرە-جۈز ئىزدەش ۋە ئاپتوماتىك خەتمە ھېسابلاش.",
        "بىرىنچى قېتىم ئېچىلغاندىن كېيىن تورسىز ئىشلەيدۇ.",
      ],
      tr: [
        "Asıl mushaf ve vektörel 604 sayfalık Medine mushafı.",
        "Normal, sepya ve süsleme koruyan gece modu; klavye kısayolları.",
        "Yer imleri, sure/cüz arama ve otomatik hatim takibi.",
        "İlk açılıştan sonra internetsiz çalışır.",
      ],
      en: [
        "Original and vector-crisp 604-page Madina mushaf editions.",
        "Normal, sepia, and ornament-preserving night modes with keyboard shortcuts.",
        "Bookmarks, surah/juz search, and automatic hatim progress.",
        "Works completely offline after the first visit.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/quran_app",
    releaseUrl: null,
    liveUrl: "https://forgotten1432.github.io/quran_app/",
  },
  {
    id: "engbridge",
    featured: true,
    categories: ["web"],
    badge: "PWA",
    platform: "Web · iOS · Android",
    image: "./assets/engbridge.webp",
    imageAlt: {
      ug: "قەغەزدىن ياسالغان رەڭلىك كۆۋرۈك شەكىللىك سەنئەت بۇيۇمى",
      tr: "Pamuk kâğıttan yapılmış minimalist köprü heykeli",
      en: "Minimalist interlocking cotton paper bridge sculpture",
    },
    title: {
      ug: "EngBridge",
      tr: "EngBridge (A1 → C2)",
      en: "EngBridge (A1 → C2)",
    },
    subtitle: {
      ug: "A1 → C2",
      tr: "ئىنگلىزچە كۆۋرۈك",
      en: "ئىنگلىزچە كۆۋرۈك",
    },
    desc: {
      ug: "ئۇيغۇرچە ۋە تۈركچە سۆزلىشىدىغانلار ئۈچۈن تورسىز ئىشلەيدىغان A1 دىن C2 گىچە ئىنگلىزچە ئۆگىنىش ئەپى.",
      tr: "Türkçe ve Uygurca konuşanlar için çevrimdışı çalışan A1→C2 İngilizce öğrenme uygulaması.",
      en: "Offline A1→C2 English learning PWA tailored for Uyghur and Turkish speakers.",
    },
    features: {
      ug: [
        "8,648 سۆزلۈك لۇغەت، IPA، تۈركچە ۋە ئۇيغۇرچە مەنىلىرى.",
        "سۆز بېسىپ كۆرۈش، دىكتە، خاتالىق دەپتىرى ۋە SM-2 تەكرارلاش كارتىسى.",
        "خالىسىڭىز ئۆز Gemini ئاچقۇچىڭىز بىلەن شەخسىي ئوقۇتقۇچى ھالىتى.",
        "Anki ئۈچۈن .tsv شەكلىدە چىقىرىش.",
      ],
      tr: [
        "8.648 kelimelik sözlük; IPA, Türkçe ve Uygurca anlamlar.",
        "Dokun-öğren okuma parçaları, dikte, hata defteri ve SM-2 kartlar.",
        "İsteğe bağlı kendi Gemini anahtarınla kişisel öğretmen modu.",
        "Anki için .tsv kelime dışa aktarımı.",
      ],
      en: [
        "8,648-word dictionary with IPA, Turkish, and RTL Uyghur meanings.",
        "Tap-to-define graded readings, dictation, mistake log, and SM-2 cards.",
        "Optional bring-your-own Gemini key AI tutor mode.",
        "Anki .tsv flashcard export.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/engbridge",
    releaseUrl: null,
    liveUrl: "https://forgotten1432.github.io/engbridge/",
  },
  {
    id: "kartlik",
    featured: true,
    categories: ["web"],
    badge: "WASM PWA",
    platform: "iOS Safari",
    image: "./assets/kartlik.webp",
    imageAlt: {
      ug: "تاش ئۈستىدىكى ئالتۇن قىرلىق كارتىلار ۋە قەلەم",
      tr: "Traverten taş üzerinde altın kenarlı indeks kartları ve kalem",
      en: "Fanned gilded-edge linen index cards beside a fountain pen",
    },
    title: {
      ug: "Kartlık PWA",
      tr: "Kartlık PWA",
      en: "Kartlık PWA",
    },
    subtitle: {
      ug: "Anki APKG → iOS",
      tr: "Anki APKG → iOS",
      en: "Anki APKG → iOS",
    },
    desc: {
      ug: "iPhone ئۈچۈن تورسىز Anki .apkg كارتا ئەپى. ھېسابات ياكى مۇلازىمېتىر تەلەپ قىلماي يەرلىكتە ئىشلەيدۇ.",
      tr: "iPhone için tamamen cihaz içinde çalışan Anki .apkg kart uygulaması. Hesap veya sunucu gerektirmez.",
      en: "Client-side Anki .apkg flashcard PWA for iPhone using SQLite WebAssembly and Zstandard.",
    },
    features: {
      ug: [
        "كونا .anki2 ۋە يېڭى .anki21b (Zstandard) بولاقلىرىنى ئۈسكۈنىدە ئاچىدۇ.",
        "11 تىلدا تېلېفون ئىچىدىكى ئاۋازلىق ئوقۇش (TTS).",
        "ئىلگىرىلەش ستاتىستىكىسى، قايتۇرۇش ۋە .kartlik / CSV زاپاسلاش.",
      ],
      tr: [
        "Eski .anki2 ve modern .anki21b (Zstandard) paketlerini cihazda açar.",
        "11 dilde yerleşik sesli okuma (TTS) ve dokun-oku desteği.",
        "İstatistikler, geri alma ve tam .kartlik / CSV yedekleme.",
      ],
      en: [
        "Parses legacy .anki2 and modern Zstandard .anki21b decks locally.",
        "11-language on-device TTS with tap-to-pronounce.",
        "Stats, undo stack, and full .kartlik / CSV backup export.",
      ],
    },
    repoUrl: "https://github.com/forgotten1432/githubtest",
    releaseUrl: null,
    liveUrl: null,
  },
];

/* --------------------------------------------------------------------------
   2. UI Copy — Uyghur (default), Turkish, English
   -------------------------------------------------------------------------- */
const I18N = {
  ug: {
    page_title: "ئابدۇرەشىد — تاللانغان ئەپلەر",
    skip_link: "مەزمۇنغا ئاتلاش",
    brand_name: "ئابدۇرەشىد",
    nav_apps: "ئەپلەر",
    nav_contact: "ئالاقە",
    hero_title: "تاللانغان <em>ئەپلەر</em>",
    hero_lead:
      "مەن ياسىغان ئۇيغۇرچە، تورسىز ۋە ئىشلىتىشكە قولايلىق يانفون، كومپيۇتېر ۋە تور ئەپلىرى.",
    filter_all: "ھەممىسى",
    filter_mobile: "يانفون",
    filter_desktop: "كومپيۇتېر",
    filter_web: "تور",
    btn_download: "چۈشۈرۈش",
    btn_open: "ئېچىش",
    btn_details: "تەپسىلات",
    btn_github: "GitHub",
    btn_repo: "كود ئامبىرى",
    btn_privacy: "مەخپىيەتلىك سىياسىتى",
    footer_note: "تېخىمۇ كۆپ تۈر، چۈشۈرۈش ۋە ئالاقە ئۈچۈن:",
    footer_github: "GitHub بېتىم",
    footer_copy: "@forgotten1432 كۆچۈرۈش",
    footer_copied: "كۆچۈرۈلدى: @forgotten1432",
    back_top: "ئۈستىگە ↑",
    theme_to_light: "يورۇق تېما",
    theme_to_dark: "قاراڭغۇ تېما",
    cat_labels: { mobile: "يانفون", desktop: "كومپيۇتېر", web: "تور" },
  },
  tr: {
    page_title: "Abdureshid — Seçilmiş Uygulamalar",
    skip_link: "İçeriğe geç",
    brand_name: "Abdureshid",
    nav_apps: "Uygulamalar",
    nav_contact: "İletişim",
    hero_title: "Seçilmiş <em>Uygulamalar</em>",
    hero_lead:
      "Geliştirdiğim Uygurca, çevrimdışı ve sade mobil, masaüstü ve web uygulamaları.",
    filter_all: "Tümü",
    filter_mobile: "Mobil",
    filter_desktop: "Masaüstü",
    filter_web: "Web",
    btn_download: "İndir",
    btn_open: "Aç",
    btn_details: "Detay",
    btn_github: "GitHub",
    btn_repo: "Kaynak Kod",
    btn_privacy: "Gizlilik Politikası",
    footer_note: "Daha fazla proje, sürüm ve iletişim için:",
    footer_github: "GitHub Profilim",
    footer_copy: "@forgotten1432 kopyala",
    footer_copied: "Kopyalandı: @forgotten1432",
    back_top: "Yukarı ↑",
    theme_to_light: "Açık tema",
    theme_to_dark: "Koyu tema",
    cat_labels: { mobile: "Mobil", desktop: "Masaüstü", web: "Web" },
  },
  en: {
    page_title: "Abdureshid — Selected Apps",
    skip_link: "Skip to content",
    brand_name: "Abdureshid",
    nav_apps: "Apps",
    nav_contact: "Contact",
    hero_title: "Selected <em>Apps</em>",
    hero_lead:
      "A curated collection of Uyghur, offline-first apps I built for mobile, desktop, and the web.",
    filter_all: "All",
    filter_mobile: "Mobile",
    filter_desktop: "Desktop",
    filter_web: "Web",
    btn_download: "Download",
    btn_open: "Open App",
    btn_details: "Details",
    btn_github: "GitHub",
    btn_repo: "Source Code",
    btn_privacy: "Privacy Policy",
    footer_note: "For more projects, releases, and contact:",
    footer_github: "GitHub Profile",
    footer_copy: "Copy @forgotten1432",
    footer_copied: "Copied: @forgotten1432",
    back_top: "Top ↑",
    theme_to_light: "Light theme",
    theme_to_dark: "Dark theme",
    cat_labels: { mobile: "Mobile", desktop: "Desktop", web: "Web" },
  },
};

/* --------------------------------------------------------------------------
   3. State & Helpers
   -------------------------------------------------------------------------- */
let currentLang = "ug";
try {
  const saved = localStorage.getItem(STORAGE_LANG_KEY);
  if (saved && Object.hasOwn(I18N, saved)) currentLang = saved;
} catch (_) {}

let currentFilter = "all";

function t() {
  return I18N[currentLang];
}

function getFeaturedApps() {
  return APPS.filter((app) => app.featured);
}

// Top-layer dialog close helper with fallback for browsers lacking overlay/discrete display transition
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
   4. Render Curated Apps & Modal
   -------------------------------------------------------------------------- */
function getPrimaryAction(app, dict) {
  if (app.liveUrl) {
    return { label: dict.btn_open, url: app.liveUrl };
  }
  if (app.releaseUrl) {
    return { label: dict.btn_download, url: app.releaseUrl };
  }
  return { label: dict.btn_github, url: app.repoUrl };
}

function renderApps() {
  const grid = document.getElementById("apps-grid");
  const dict = t();
  grid.replaceChildren();

  for (const app of getFeaturedApps()) {
    const visible = currentFilter === "all" || app.categories.includes(currentFilter);

    const card = document.createElement("article");
    card.className = "app-card scroll-reveal";
    card.style.viewTransitionName = `app-${app.id}`;
    card.hidden = !visible;
    card.dataset.appId = app.id;

    // Clickable image opens details modal
    const mediaBtn = document.createElement("button");
    mediaBtn.type = "button";
    mediaBtn.className = "app-media-btn";
    mediaBtn.setAttribute("aria-label", `${app.title[currentLang]} — ${dict.btn_details}`);
    const img = document.createElement("img");
    img.src = app.image;
    img.alt = app.imageAlt[currentLang];
    img.decoding = "async";
    img.width = 1152;
    img.height = 864;
    const badge = document.createElement("span");
    badge.className = "app-badge";
    badge.textContent = app.badge;
    mediaBtn.append(img, badge);
    mediaBtn.addEventListener("click", () => openAppDetail(app.id));

    const body = document.createElement("div");
    body.className = "app-body";

    const meta = document.createElement("div");
    meta.className = "app-meta";
    const cat = document.createElement("span");
    cat.textContent = app.categories.map((c) => dict.cat_labels[c] ?? c).join(" · ");
    const plat = document.createElement("span");
    plat.className = "app-platform";
    plat.textContent = app.platform;
    meta.append(cat, plat);

    const h2 = document.createElement("h2");
    h2.className = "app-title";
    h2.textContent = app.title[currentLang];
    const subText = app.subtitle[currentLang];
    if (subText && subText !== app.title[currentLang]) {
      const sub = document.createElement("span");
      sub.className = "app-subtitle";
      sub.dir = currentLang === "ug" ? "ltr" : "rtl";
      sub.textContent = subText;
      h2.append(" ", sub);
    }

    const desc = document.createElement("p");
    desc.className = "app-desc";
    desc.textContent = app.desc[currentLang];

    const actions = document.createElement("div");
    actions.className = "app-actions";

    const primary = getPrimaryAction(app, dict);
    const primaryLink = document.createElement("a");
    primaryLink.href = primary.url;
    primaryLink.target = "_blank";
    primaryLink.rel = "noopener noreferrer";
    primaryLink.className = "btn btn-primary btn-sm";
    primaryLink.textContent = `${primary.label} ↗`;

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-ghost btn-sm";
    detailsBtn.textContent = dict.btn_details;
    detailsBtn.addEventListener("click", () => openAppDetail(app.id));

    actions.append(primaryLink, detailsBtn);

    if (primary.url !== app.repoUrl) {
      const gh = document.createElement("a");
      gh.href = app.repoUrl;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.className = "link-subtle";
      gh.textContent = "GitHub ↗";
      actions.append(gh);
    }

    body.append(meta, h2, desc, actions);
    card.append(mediaBtn, body);
    grid.append(card);
  }
}

function applyFilter(filterKey) {
  currentFilter = filterKey;
  document.querySelectorAll(".filter-btn").forEach((el) => {
    el.setAttribute("aria-selected", String(el.dataset.filter === filterKey));
  });

  const updateDOM = () => {
    document.querySelectorAll(".app-card").forEach((card) => {
      const app = APPS.find((a) => a.id === card.dataset.appId);
      card.hidden = !(filterKey === "all" || app?.categories.includes(filterKey));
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

function openAppDetail(appId) {
  const app = APPS.find((a) => a.id === appId);
  if (!app) return;
  const dict = t();

  document.getElementById("detail-platform").textContent = `${app.platform} · ${app.badge}`;

  const body = document.getElementById("detail-body");
  body.replaceChildren();

  const img = document.createElement("img");
  img.src = app.image;
  img.alt = app.imageAlt[currentLang];
  img.className = "detail-img";

  const h2 = document.createElement("h2");
  h2.id = "detail-title";
  h2.className = "detail-title";
  h2.textContent = app.title[currentLang];

  const sub = document.createElement("p");
  sub.className = "detail-subtitle";
  const subSpan = document.createElement("span");
  subSpan.dir = currentLang === "ug" ? "ltr" : "rtl";
  subSpan.style.unicodeBidi = "isolate";
  subSpan.textContent = app.subtitle[currentLang];
  sub.append(subSpan);

  const desc = document.createElement("p");
  desc.className = "detail-desc";
  desc.textContent = app.desc[currentLang];

  const ul = document.createElement("ul");
  ul.className = "detail-features";
  for (const item of app.features[currentLang]) {
    const li = document.createElement("li");
    li.textContent = item;
    ul.append(li);
  }

  const actions = document.createElement("div");
  actions.className = "detail-actions";

  if (app.liveUrl) {
    const liveBtn = document.createElement("a");
    liveBtn.href = app.liveUrl;
    liveBtn.target = "_blank";
    liveBtn.rel = "noopener noreferrer";
    liveBtn.className = "btn btn-primary";
    liveBtn.textContent = `${dict.btn_open} ↗`;
    actions.append(liveBtn);
  }

  if (app.releaseUrl) {
    const relBtn = document.createElement("a");
    relBtn.href = app.releaseUrl;
    relBtn.target = "_blank";
    relBtn.rel = "noopener noreferrer";
    relBtn.className = app.liveUrl ? "btn btn-ghost" : "btn btn-primary";
    relBtn.textContent = `${dict.btn_download} (${app.badge}) ↗`;
    actions.append(relBtn);
  }

  const repoBtn = document.createElement("a");
  repoBtn.href = app.repoUrl;
  repoBtn.target = "_blank";
  repoBtn.rel = "noopener noreferrer";
  repoBtn.className = app.liveUrl || app.releaseUrl ? "btn btn-ghost" : "btn btn-primary";
  repoBtn.textContent = `${dict.btn_repo} (GitHub) ↗`;
  actions.append(repoBtn);

  if (app.privacyUrl) {
    const privBtn = document.createElement("a");
    privBtn.href = app.privacyUrl;
    privBtn.target = "_blank";
    privBtn.rel = "noopener noreferrer";
    privBtn.className = "link-subtle";
    privBtn.textContent = `${dict.btn_privacy} ↗`;
    actions.append(privBtn);
  }

  body.append(img, h2, sub, desc, ul, actions);

  const dialog = document.getElementById("app-dialog");
  dialog.scrollTop = 0;
  dialog.showModal();
}

/* --------------------------------------------------------------------------
   5. Language & Theme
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
      // Static trusted <em> markup from local I18N dictionary
      el.innerHTML = dict[key];
    } else if (typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  renderApps();
  updateThemeLabel();
}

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
  label.textContent = getRenderedScheme() === "dark" ? t().theme_to_light : t().theme_to_dark;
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
      event.newValue === "light" || event.newValue === "dark" ? event.newValue : "light dark";
    updateThemeLabel();
  }
});

systemDarkQuery.addEventListener("change", updateThemeLabel);

/* --------------------------------------------------------------------------
   6. Init
   -------------------------------------------------------------------------- */
function init() {
  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  document.getElementById("copy-handle-btn").addEventListener("click", async () => {
    const lbl = document.getElementById("copy-handle-label");
    try {
      await navigator.clipboard.writeText("@forgotten1432");
      lbl.textContent = t().footer_copied;
      setTimeout(() => {
        lbl.textContent = t().footer_copy;
      }, 2000);
    } catch (_) {}
  });

  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      if (target) closeTopLayer(target);
    });
  });

  const dlg = document.getElementById("app-dialog");
  dlg.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(dlg);
  });
  dlg.addEventListener("click", (event) => {
    if (event.target === dlg) closeTopLayer(dlg);
  });

  document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  applyLanguage(currentLang);
}

init();

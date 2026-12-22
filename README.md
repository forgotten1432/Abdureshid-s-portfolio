# Abdureshid — Kişisel Portfolyo

Rust çekirdekli RTL okuyucu **Oqu (ئوقۇ)**, çevrimdışı sesle yazma destekli **Uygurca Klavye**, **Uyghur OCR Studio**, **Kur'an Okuyucu**, **EngBridge** ve **Kartlık PWA** gibi projelerimi sergileyen, derlemesiz (zero-build) statik portfolyo sitesi.

## Özellikler

- **Üç Dilli & Gerçek Çift Yönlü (TR / EN / ئۇيغۇرچە RTL):** Tek tıkla tüm sayfa düzeni, yönü (`dir="rtl"`) ve tipografisi Uygurcaya geçer.
- **Canlı Mühendislik Laboratuvarı:**
  - **ULY ↔ UEY Dönüştürücü:** Latin Uygurcadan Arap harfli Uygurcaya (ve tersine) anlık çeviri.
  - **OCR Normalizasyon İnceleyici:** Uygurca OCR çıktı temizleme kurallarını tek tek açıp kapatarak canlı fark analizi.
  - **THUYG-20 Ses Ölçümü:** Cihaz içi konuşma tanıma modelinin WER gelişim grafiği.
- **Açık / Koyu Tema:** Sistem tercihine saygılı `color-scheme: light dark` ve kalıcı tema geçişi.
- **Klavye Komut Paleti:** `⌘K` / `Ctrl+K` ile projelere, bölümlere ve ayarlara hızlı erişim.
- **Özel Görseller & Yüksek Performans:** WebP formatında optimize edilmiş görseller, sıfır derleme adımı, GitHub Pages'e doğrudan hazır.

## Yerelde Çalıştırma

```bash
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

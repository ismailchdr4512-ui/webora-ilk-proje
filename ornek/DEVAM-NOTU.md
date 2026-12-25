# Reels birebir kopya işi: devam notu

İsmail'in isteği (24 Aralık 2026, 00:44): gönderdiği Reels videolarındaki sitelerin tasarımının **birebir aynısı** yapılacak. Sadece isim ve yazılar bize ait olacak. Kendi kafamıza göre düzen kurmak ya da 3D eklemek yok.

Kullanım hakkı biterse iş durur, hak gelince kaldığı yerden devam edilir.

## Reels listesi
- Kuaför: https://www.instagram.com/reel/DehcI9jKpzL/ ("FIXED" salon)
  - Duyuru şeridi
  - Ortada büyük ince serif başlık; slaytlar arası geçişte altın ışık çizgileri ve savrulan saç telleri
  - "Services"
  - Model portreli kayan "Signature Services" kartları
  - "Signature Transformation" mozaiği
  - Oklu "Studio Experience" galerisi
  - "Your Signature Look Awaits" bölümü, yanında altın kurdele süs
  - Koyu alt bilgi
- Emlak: https://www.instagram.com/reel/DOQpt79EZ55/
  - Tam ekran villa, arkasında dev logo yazısı
  - Cam görünümlü menü, solda sosyal ikonlar
  - Koyu bölümde büyük proje isimleri listesi
  - Arama çubuğu ve havada duran ilan kartı
- Diş: https://www.instagram.com/reel/Df-djFvNM0m/
  - Açık mavi medikal site
  - 4.8 puan kartı ve yorumlar
  - Kaydırınca koyulaşan büyük metin
  - "Healthcare solutions": solda görsel, sağda anahtarlı liste
  - "Medical professionals" doktor kartları
- Parfüm: https://www.instagram.com/reel/DgYSh-GTDDT/ ("AURA Rose Noir")
- Ayakkabı ve dondurma onaylandı, dokunulmayacak.

## Durum (24 Aralık 01:05)
- [x] Kuaför
  - Yapı birebir kuruldu ve commit'lendi.
  - Yapay zekâ görselleri: h1, h2 ve h3 açılış görselleri.
  - Slaytlar arasında canvas ile altın ışık çizgisi efekti var.
  - 24 Aralık 14:15: p1–p6, t1–t3 ve s1–s3 eklendi. t4 yok, yerine h3 gösteriliyor.
  - (eski not) EKSİK görseller:
    - p1–p6: 3:4 model portreleri (imza kesim, saç rengi, cilt ritüeli, gelin, özel gün, komple bakım)
    - t1–t4: dönüşüm mozaiği
    - s1–s3: stüdyo galerisi
- [x] Emlak
  - Villanın arkasında dev "Avlu" yazısı var.
  - Arama bandı ve havada duran ilan kartı var.
  - Koyu bölümde ortalı proje isimleri var; üzerine gelince bulanıklaşıyor ve görsel çıkıyor.
- [x] Diş
  - Animasyonlu kat planı açılışı var.
  - EKSİK görseller: dr1–dr4 doktor portreleri (`ornek/dis/img/webora-dis-dr1..4.jpg`). Yoksa ikonlu kartlar görünür.
- [x] Parfüm: tam ekran yapay zekâ sahnesi ve 4 koku.
- [ ] YENİ (İsmail istedi): satış potansiyeli yüksek 2–3 sektörde aynı kalitede yeni demo. Öneri: kafe/restoran, oto galeri/kiralama, düğün salonu ya da otel.

## Engel
- Gemini'nin günlük görsel üretme limiti 24 Aralık 00:50'de doldu. Limit yenilenince eksik görseller üretilecek.
- Bing Image Creator giriş istiyor.

## Teknik
- Repo: C:\Users\user\webora-ilk-proje, klasörler ornek/<site>/
- Görseller Gemini'de üretilir. Chrome'da gemini.google.com açılır, görseller tek paket .bin olarak Downloads klasörüne indirilir ve açılır.
- İsmail `git push`'u kendisi yapar.

## 25 Aralık
- Diş sitesine dr1–dr4 doktor portreleri eklendi.
- Yeni demolar yapıldı: kafe (Çekirdek & Fincan, dondurma iskeleti) ve oto galeri (Vites, ayakkabı iskeleti). İkisi de ana sayfadaki Demolar bölümüne eklendi.
- Kalan iş: düğün salonu demosu (Gemini görselleri gerekiyor).

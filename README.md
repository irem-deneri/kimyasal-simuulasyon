# Kimyasal Simülasyon: Gray-Scott Modeli

Bu proje, reaksiyon-difüzyon sistemlerini modelleyen Gray-Scott denklemlerinin web tabanlı, gerçek zamanlı bir simülasyonudur. Simülasyon, "U" ve "V" adlı iki sanal kimyasalın etkileşimini, belirlenen difüzyon katsayıları, besleme (feed) ve öldürme (kill) oranları çerçevesinde hesaplar.

## Proje Planı ve Adımları

1. **Adım 1: Proje Klasörü Hazırlığı (Local)**
   - Masaüstünde "kimyasal-simulasyon" klasörü ve temel dosyalar (index.html, style.css, script.js, README.md) oluşturuldu.

2. **Adım 2: Dökümantasyon (README.md)**
   - Projenin teorik arka planını ve amacını bilimsel bir yaklaşımla açıklayan bu dosya hazırlandı. Özen ve sorumluluk prensibi gereği projenin sürdürülebilirliği güvence altına alındı.

3. **Adım 3: Arayüz (index.html)**
   - Simülasyonun çizileceği `<canvas>` alanı entegre edildi.
   - Kontrol edilebilir faktörler (Feed Rate, Kill Rate slider'ları) eklendi.
   - Analiz edilebilir veri çıktısı için "CSV Olarak İndir" butonu yerleştirildi.

4. **Adım 4: Simülasyon Motoru (script.js)**
   - Gray-Scott diferansiyel denklemleri çözümlendi.
   - Literatürdeki standart mitoz bölünme değerleri olan `F=0.0367` ve `k=0.0649` default olarak atandı.
   - Her 100 adımda bir konsantrasyon değerlerini diziye kaydeden algoritma geliştirildi.

5. **Adım 5: Görselleştirme (style.css)**
   - Simülasyonun rahat incelenebilmesi için tam ekran, karanlık laboratuvar (dark mode) temasına sahip arayüz kodlandı.

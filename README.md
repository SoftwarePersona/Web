# Adım — Görev Takibi

Software Persona Web Geliştirme / JavaScript projesi. React ve sade CSS ile geliştirilmiş, kişisel görev takip uygulaması.

## Bağlantılar

- Kaynak kod: https://github.com/gecekodu/adim-web
- Uygulama: https://gecekodu.github.io/adim-web/

## Özellikler

- Görev ekleme, listeleme, başlık ve öncelik düzenleme
- Onay adımıyla silme
- Tamamlandı / devam ediyor durumunu değiştirme
- Türkçe metin araması ve durum filtreleri
- Toplam, tamamlanan ve devam eden görev sayıları
- LocalStorage ile tarayıcıda kalıcı saklama
- Telefon ekranına uyarlanan düzen

## Yerelde çalıştırma

Bu klasörde terminal açın:

```sh
npm install
npm run dev
```

Terminalin yazdığı yerel adresi tarayıcıda açın. Yayın dosyalarını `npm run build` üretir. Çıktı klasörü `dist` olur.

## Dosyaları tanıyalım

- `index.html`: Tarayıcının açtığı başlangıç dosyası.
- `src/main.jsx`: Form, görev listesi ve işlemler. `useState`, ekrandaki güncel veriyi tutar.
- `src/style.css`: Görünüm ve farklı ekran genişliklerine uyum.
- `package.json`: Kullanılan paketler ve çalıştırma komutları.

Ekleme yeni bir nesne oluşturur. Düzenleme, `map` ile ilgili görevi değiştirir. Silme, `filter` ile o görevi listeden çıkarır. İşlem başarılı olduğunda yeni liste LocalStorage'a yazılır ve React ekranı günceller.

Veriler yalnızca kullanılan tarayıcıda saklanır; cihazlar arasında eşitlenmez. Tarayıcı verileri temizlenirse görevler de silinir. Depolama engellenirse uygulama hata mesajı gösterir.

## Doğrulama

6 Aralık 2026 tarihinde üretim derlemesi başarıyla tamamlandı. Gerçek tarayıcıda ekleme, düzenleme, tamamlanma durumu, silme onayı, arama, durum filtresi ve sayfa yenilemesinden sonra kalıcılık kontrol edildi. Yenilenen arayüzde ekleme, düzenleme ve silme tekrar denendi. 390 piksel telefon ve 1280 piksel masaüstü görünümü kontrol edildi. Tarayıcı konsolunda hata görülmedi. GitHub Pages üzerindeki canlı sürümde ekleme, düzenleme, tamamlama, sayfa yenilemesinden sonra kalıcılık, silme ve geri alma ayrıca doğrulandı.

## Ekran görüntüsü

Görüntüdeki görevler örnektir; yeni tarayıcıda liste boş açılır.

![Adım görev takip ekranı](docs/ekran-goruntusu.jpg)

## Teslim durumu

- [x] React ile dört temel işlem
- [x] Tarayıcıda işlev kontrolü
- [x] Gerçek ekran görüntüsü
- [x] Public GitHub deposu
- [x] Çalışan yayın bağlantısı

GitHub'a yalnızca bu klasörün içeriği yüklenmelidir. Ders dosyaları ve backend projesi bu projeye dahil değildir.

## Tasarım yaklaşımı

Beyaz liste yüzeyi, açık gri kenar çubuğu ve mavi vurgu kullanılır. Yazı tipi Arial / Helvetica'dır. Görev ekleme ve düzenleme, klavye odağını içinde tutan yerel dialog penceresinde yapılır. Escape ile kapatılabilir. Liste satırına tıklamak düzenleyiciyi açar.


## Liste kontrolleri

Görevler eklenme sırası, öncelik veya Türkçe başlık sırasına göre gösterilebilir. Tüm görevler görünümünde tamamlananlar gizlenebilir. Görünüm seçimleri sayfa yenilendiğinde sıfırlanır; görevler korunur.

Silme işleminden sonra `Son silmeyi geri al` düğmesi son silinen görevi geri getirir. Bu olanak yalnızca açık oturumda geçerlidir; sayfa yenilendiğinde sıfırlanır. Sıralama, tamamlananları gizleme ve geçici bir görevi silip geri alma gerçek tarayıcıda doğrulandı.



## Yayınlama

GitHub Pages, `gh-pages` dalındaki hazır `dist` çıktısını sunar. Kaynak kod `main` dalındadır. Hesaptaki Actions faturalandırma kilidi nedeniyle otomatik derleme kullanılmamaktadır. Yerelde `npm run build` ile derleyin; `dist` içeriğini `.nojekyll` dosyasıyla birlikte `gh-pages` dalına yükleyin. `netlify.toml`, istenirse Netlify'a geçiş için korunmuştur.



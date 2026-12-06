# Adım

React ile geliştirdiğim kişisel görev takip uygulaması. Görev ekleme, düzenleme, silme, öncelik belirleme ve tamamlanma durumunu takip etme işlemlerini destekler.

[Canlı demo](https://gecekodu.github.io/adim-web/)

![Adım uygulaması](docs/ekran-goruntusu.jpg)

## Özellikler

- Görev ekleme, düzenleme ve onaylı silme
- Son silinen görevi geri alma
- Tamamlanan ve devam eden görevleri filtreleme
- Görev başlığına göre arama
- Öncelik ve başlığa göre sıralama
- Tamamlanan görevleri gizleme
- LocalStorage ile kalıcı kayıt
- Mobil ekranlara uyumlu arayüz

## Kullanılan teknolojiler

- React
- JavaScript
- CSS
- Vite
- LocalStorage
- GitHub Pages

## Kurulum

Node.js 22 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Uygulamayı terminalde belirtilen yerel adresten açabilirsiniz.

## Üretim derlemesi

```bash
npm run build
npm run preview
```

Yayın dosyaları `dist` klasöründe oluşturulur. Proje GitHub Pages veya Netlify gibi statik site servislerinde yayınlanabilir.

## Proje yapısı

```text
src/
  main.jsx       # Uygulama bileşeni ve görev işlemleri
  style.css      # Arayüz stilleri
docs/
  ekran-goruntusu.jpg
index.html
vite.config.js
```

## Veri saklama

Görevler kullanılan tarayıcının LocalStorage alanında saklanır. Farklı cihazlar ve adresler arasında eşitleme yapılmaz. Tarayıcı verilerinin temizlenmesi görevleri de siler. Son silmeyi geri alma özelliği sayfa yenilenene kadar kullanılabilir.

Software Persona Web Geliştirme / JavaScript projesi.

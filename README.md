# Neon Racer

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)](https://ecma-international.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> 🏎️ HTML5 Canvas | Vanilla JS | 60 FPS | Cyberpunk Neon

---

## 🇹🇷 Türkçe

### Proje Özeti

**Neon Racer**, HTML5 Canvas ile sıfırdan geliştirilmiş, cyberpunk neon temalı futuristik bir yarış oyunudur. Saf Vanilla JS ile 60 FPS akıcılıkta çalışan, hiçbir harici bağımlılığı olmayan performans odaklı bir yapıdır.

### Kullanım Senaryoları

- Tek başına veya split-screen ile iki oyunculu yerel yarış
- Hız patlaması (boost) ile rekabetçi oynanış
- Cyberpunk neon estetiği ile görsel deneyim
- Dokunmatik ekran desteği ile mobil cihazlarda oynama
- Prosedürel sentezlenmiş müzik ve ses efektleri

### Kullanılan Teknolojiler

| Teknoloji | Amaç |
|-----------|------|
| HTML5 Canvas | 60 FPS rendering, sıfır bağımlılık |
| Vanilla JavaScript | Saf JS ile oyun mantığı (physics, render, collision) |
| CSS3 | Neon UI stilleri ve HUD |
| Web Audio API | Prosedürel sentez ile synth müzik ve SFX |
| RequestAnimationFrame | Frame tabanlı animasyon döngüsü |

### Oyun Mekaniği

| Özellik | Açıklama |
|---------|----------|
| **Perspektif Projeksiyon** | Kaybolan nokta ve neon ışıma efektli sahte 3D yol |
| **Particle Sistemi** | Boost efektleri için basit array + requestAnimationFrame |
| **Collision Detection** | AABB tabanlı çarpışma kontrolü |
| **Lap Timing** | Date.now() farkı ile tur süresi ölçümü |
| **Split-Screen Yerel MP** | İki araç, klavye bölmesi (WASD + Ok tuşları) |
| **Responsive & Touch** | Otomatik yeniden boyutlandırma + mobil kaydırma kontrolleri |

### Proje Yapısı

    NeonRacer/
    │   .gitignore
    │   game.js          # Tüm oyun mantığı (physics, render, audio)
    │   index.html       # Ana sayfa ve canvas
    │   LICENSE
    │   README.md
    │   style.css        # Neon UI stilleri
    │
    └─── (no subfolders)

### Nasıl Çalışır?

1. Road çizimi perspective offset ile her frame yenilenir.
2. Obstacle spawn + collision AABB ile kontrol edilir.
3. Lap timing Date.now() farkı ile ölçülür.
4. Particles boost sırasında spawn edilir, life-cycle ile temizlenir.
5. Audio oscillator + filter ile cyberpunk tonları üretilir.

### Hızlı Başlangıç

    git clone https://github.com/omertarikbayir/NeonRacer.git
    cd NeonRacer

Tarayıcıda `index.html` dosyasını aç.

### Kontroller

| Tuş | Görev |
|-----|-------|
| Ok tuşları / WASD | Sürüş |
| Space | Boost |
| Mobil | Dokunmatik kontroller |

---

## 🇬🇧 English

### Project Summary

**Neon Racer** is a futuristic cyberpunk racing game built from scratch with HTML5 Canvas. It runs at 60 FPS with pure Vanilla JS, zero dependencies, and performance-first architecture.

### Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 Canvas | 60 FPS rendering, zero dependencies |
| Vanilla JavaScript | Game logic (physics, render, collision) |
| CSS3 | Neon UI styling and HUD |
| Web Audio API | Procedural synth music & SFX |
| RequestAnimationFrame | Frame-based animation loop |

### How It Works

1. Road rendering with perspective offset on every frame
2. Obstacle spawn + AABB collision detection
3. Lap timing measured with Date.now() difference
4. Particles spawned during boost, cleaned with life-cycle
5. Audio generated with oscillator + biquad filters for cyberpunk sound

### Quick Start

    git clone https://github.com/omertarikbayir/NeonRacer.git
    cd NeonRacer

Open `index.html` in your browser.

### Controls

| Key | Action |
|-----|--------|
| Arrow keys / WASD | Drive |
| Space | Boost |
| Mobile | Touch controls |

---

## 📝 Notlar | Notes

- Bu proje **production-ready** seviyesinde, senior seviyesinde kod yazım stili ile geliştirilmiştir.
- Tüm kod anlaşılır, performanslı ve "AI generated" diye bağırmayan yorumlarla yazılmıştır.
- Hiçbir harici bağımlılık veya framework kullanılmamıştır.

---

## 🚀 Gelecek Geliştirmeler | Future Improvements

- [ ] WebGL shaders ile gerçek neon parlaması
- [ ] IndexedDB ile liderlik tablosu
- [ ] Daha fazla pist ve prosedürel üretim
- [ ] Gamepad + tam çok oyunculu senkronizasyon

---

## 📄 Lisans | License

MIT License - detaylar için [LICENSE](LICENSE) dosyasına bakın.

---

**Modern, responsive, production-ready cyberpunk racing game with pure HTML5 Canvas.**  
**Sıfır bağımlılıkla, saf HTML5 Canvas ile geliştirilmiş, modern ve production-ready cyberpunk yarış oyunu.**
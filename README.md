# Aqua Dent Turizmo — Faqe Demo

Faqe demo profesionale me një faqe (single-page) për klinikën dentare **Aqua Dent Turizmo**, Belsh, Shqipëri.
Ndërtuar me **HTML/CSS/JS të pastër** (pa framework), plotësisht responsive dhe mobile-first.

## 📁 Struktura e skedarëve

```
aqua-dent-turizmo/
├── index.html    → Përmbajtja e faqes (të gjitha seksionet)
├── style.css     → Stili (paleta aqua/teal, valë, animacione)
├── script.js     → Menuja mobile, scroll-reveal, formulari → WhatsApp
└── README.md     → Ky skedar
```

## 🚀 Si ta shohësh lokalisht

Thjesht hap `index.html` me shfletuesin (double-click), ose për një server lokal:

```bash
# Python
python -m http.server 8000
# pastaj hap http://localhost:8000
```

---

## ✏️ Ç'duhet zëvendësuar me të dhëna reale

### 1. Numri i telefonit / WhatsApp
Numri demo është **+355 69 123 4567**. Zëvendësoje kudo:

- **`index.html`** — kërko `355691234567` (linqe `tel:` dhe `wa.me`) dhe teksti i shfaqur `+355 69 123 4567`.
- **`script.js`** — ndrysho konstanten në krye:
  ```js
  const WHATSAPP_NUMBER = '355691234567'; // ← numri real, pa "+" dhe pa hapësira
  ```
  > Formati i WhatsApp: kodi i shtetit + numri, pa `+`, pa `0` fillestar, pa hapësira. P.sh. `355691234567`.

### 2. Fotot (placeholder → foto reale)
Të gjitha fotot aktuale janë nga Unsplash (placeholder). Zëvendëso `src`-in e `<img>`/`iframe` me fotot e tua:

| Vendi në `index.html` | Çfarë të vendosësh |
|---|---|
| `.hero-bg img` | Foto e jashtme/brendshme e klinikës (e gjerë, min. 1600px) |
| `.about-media img` | Foto e ekipit ose e mjekut |
| `.gallery-grid figure img` (×6) | 6 foto reale të klinikës/pajisjeve |

Këshillë: vendosi fotot në një dosje `images/` dhe përdor `src="images/hero.jpg"`.

### 3. Logo
Logoja aktuale është një SVG placeholder brenda `.logo-mark` në `index.html`.
Zëvendësoje me:
```html
<img src="images/logo.png" alt="Aqua Dent Turizmo" height="42">
```

### 4. Harta (Google Maps)
Harta përdor koordinatat e Belshit `41.1167, 19.8833`. Për vendndodhjen e saktë:
- Hap Google Maps → gjej klinikën → **Share → Embed a map** → kopjo `src`-in e `<iframe>` dhe zëvendësoje tek seksioni `#kontakt`.

### 5. Rrjetet sociale
Në footer, linqet Facebook/Instagram janë `href="#"`. Vendos URL-të reale.

### 6. Adresa dhe orari
- Adresa: kërko `Rruga Kryesore, Belsh` në `index.html`.
- Orari: seksioni `.hours` (te "Na Gjeni") dhe `.footer-col` (footer).

---

## 📱 Si funksionon formulari (pa backend)

Formulari **nuk ruan të dhëna** dhe **nuk ka nevojë për server**. Kur pacienti klikon "Dërgo në WhatsApp":
1. JS-i mbledh të dhënat (emër, telefon, shërbim, datë, mesazh),
2. ndërton një mesazh të formatuar,
3. hap `wa.me` me mesazhin e para-mbushur, gati për t'u dërguar te klinika.

---

## 🎨 Paleta e ngjyrave

| Ngjyra | Kodi | Përdorimi |
|---|---|---|
| Teal e errët | `#0a5f63` | Tituj, footer, hero |
| Teal | `#0e8a8f` | Butona, theks |
| Krem/rërë | `#fbf8f2` / `#f5eede` | Sfond |
| Korali | `#ff7a59` | Aksent i ngrohtë |

Ngjyrat janë variabla CSS në krye të `style.css` (`:root`) — ndryshoji një herë, aplikohen kudo.

---

## 🌐 Deploy

Faqja është statike, pra mund të vihet online kudo (GitHub Pages, Vercel, Netlify).
Për Vercel: importo repo-n → build command bosh → output directory `.` (rrënja).

# snakegame

**Iloncha** — eski knopkali telefonlardagi Snake o'yini, retro LCD uslubida. Bitta HTML fayl (HTML, CSS, JavaScript, Canvas), tashqi kutubxonalarsiz. PWA: telefon yoki kompyuterga ilova qilib o'rnatish mumkin va internetsiz ham ishlaydi.

## Boshqaruv

| Kompyuter | Telefon | Amal |
|---|---|---|
| ↑ ↓ ← → yoki W A S D | 2 8 4 6 yoki ekranni surish | Harakat |
| Space | 5 | Pauza |
| Enter | 5 | Boshlash / tanlash |
| Esc | # | Menyu |
| R | 0 | Qaytadan |
| M | * | Ovoz |

## Qoidalar

- Har ovqat +10 ochko.
- Har 50 ochkoda daraja va tezlik oshadi.
- Devorga yoki o'ziga urilsa, o'yin tugaydi.

## Fayllar

- `index.html` — o'yinning o'zi.
- `manifest.json`, `sw.js`, `icons/` — PWA (o'rnatish va offline ishlash).
- `vercel.json` — Vercel uchun sarlavhalar.

## Ishga tushirish

Build kerak emas. Lokal sinash uchun:

```bash
python3 -m http.server 8000
```

So'ng brauzerda `http://localhost:8000` ni oching. Service worker faqat http/https orqali ishlaydi.

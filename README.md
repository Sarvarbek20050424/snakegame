# snakegame

**Retro o'yinlar** — knopkali telefon uslubidagi o'yinlar to'plami. Ochilganda telefonning "O'YINLAR" menyusi chiqadi, undan o'yin tanlanadi. Hammasi oddiy HTML, CSS, JavaScript va Canvas'da yozilgan, tashqi kutubxonalarsiz.

To'plam PWA sifatida ishlaydi: telefon yoki kompyuterga ilova qilib o'rnatish mumkin, internetsiz ham ochiladi.

## O'yinlar

| O'yin | Papka | Qisqacha |
|---|---|---|
| Iloncha | `iloncha/` | Iloncha ovqat yeb uzayadi. Har ovqat +10 ochko, har 50 ochkoda tezlik oshadi. |
| Devor | `devor/` | Tushayotgan g'ishtlardan to'liq qator yig'iladi. 2-darajadan boshlab bomba g'isht 3x3 maydonni portlatadi. |
| Koptok | `koptok/` | Koptok sakrab tikan va qo'riqchilardan o'tadi, barcha yulduzlarni yig'ib eshikka yetadi. 5 ta daraja, batut va nazorat bayroqlari bor. |
| Jangchi kema | `kema/` | Pastdagi kema tepadan tushayotgan dushman to'lqinlarini qaytaradi. Har 5-to'lqinda boshliq keladi; qalqon, ikkita o'q va tez o'q sovg'alari bor. |
| Mina qidiruvchi | `mina/` | Raqamlar yordamida yashirin minalarni topib, qolgan barcha kataklarni ochish. 3 daraja (9×9, 12×12, 16×16), birinchi katak doim xavfsiz. |

## Boshqaruv

**Telefon menyusi:**
- Kompyuterda: ↑ ↓ — tanlash, Enter — ochish, 1 … 5 — tezkor ochish.
- Telefonda: 2 / 8 — tanlash, 5 — ochish, 0 — musiqani yoqish/o'chirish, # — keyingi kuy, * — ovoz.
- Kompyuterda musiqa: 0 — yoqish/o'chirish, N — keyingi kuy, M — butun ovoz.

**Menyu musiqasi:** telefon menyusida eski qo'ng'iroq kuylari uslubidagi bir ovozli 8-bit musiqa yangraydi (Web Audio, fayl yuklanmaydi). Kuylar: Betxoven "Elizaga", Motsart "Turk marshi", Grig "Tog' qiroli saroyida" (mualliflik muddati tugagan asarlar, o'zimizning moslashtirishimiz) va o'zimizning "Retro" kuyi. Har kuy ikki marta chalinib, keyingisiga o'tadi. Brauzer qoidasiga ko'ra musiqa birinchi tugma bosilgandan keyin boshlanadi; o'yin ochilganda to'xtaydi.

**O'yinlar ichidagi musiqa:** har o'yinning o'z kuylari bor va ular faqat o'yin jarayonida chalinadi (pauza, menyu va o'yin tugaganda to'xtaydi, davom ettirilganda to'xtagan joyidan davom etadi). Musiqa o'yin tovushlaridan pastroq.

| O'yin | Kuylar |
|---|---|
| Iloncha | Retro, Turk marshi |
| Devor | Turk marshi, Qadam |
| Koptok | Sakrash, Kan-kan (Offenbax) |
| Jangchi kema | Jang, Retro; boshliq kelganda — tezlashgan "Tog' qiroli saroyida" |
| Mina qidiruvchi | Qadam, Elizaga |

Musiqani o'chirish: o'yin sozlamalaridagi "Musiqa" bandi yoki N tugmasi. Sozlama telefon menyusi bilan umumiy. Kuylar `music.js` da (barcha o'yinlar uchun bitta fayl).

**O'yinlar ichida:**
- Har bir o'yinning boshqaruvi uning yon panelida va telefon klaviaturasida yozilgan.
- O'yin menyusidagi "Chiqish" yoki Esc / # tugmasi telefon menyusiga qaytaradi.

## Fikr bildirish

Telefon menyusi ro'yxatining oxirida "Fikr bildirish" bandi bor (kompyuterda F tugmasi). O'yinchi o'yinni tanlaydi, xohlasa baho qo'yadi va fikrini yozadi. Xabar `api/fikr.js` funksiyasi orqali Telegram botga, u yerdan muallifga boradi. Internet bo'lmasa fikr qurilmada saqlanadi va keyinroq o'zi yuboriladi.

Ishlashi uchun Vercel loyihasining Settings → Environment Variables bo'limida ikkita o'zgaruvchi bo'lishi kerak:

- `TELEGRAM_BOT_TOKEN` — @BotFather bergan token;
- `TELEGRAM_CHAT_ID` — fikrlar boradigan chat ID.

Token faqat serverda saqlanadi, sahifa kodida ko'rinmaydi. Spamga qarshi yashirin tuzoq maydoni bor, xabar uzunligi va yuborish soni cheklangan.

## Fayllar

- `index.html` — telefon menyusi (o'yinlar ro'yxati).
- `iloncha/index.html`, `devor/index.html`, `koptok/index.html`, `kema/index.html`, `mina/index.html` — o'yinlar.
- `music.js` — o'yinlar ichidagi umumiy 8-bit musiqa.
- `api/fikr.js` — fikrlarni Telegram botga yuboruvchi server funksiyasi.
- `manifest.json`, `sw.js`, `icons/` — umumiy PWA. `sw.js` dagi `CACHE` raqamini har yangilanishda oshiring.
- `vercel.json` — Vercel uchun sarlavhalar.

## Yangi o'yin qo'shish

1. O'yinni yangi papkaga joylang, masalan `yangi/index.html`.
2. `index.html` dagi `GAMES` massiviga yozuv qo'shing.
3. `sw.js` dagi `SHELL` ro'yxatiga sahifani qo'shing va `CACHE` raqamini oshiring.

## Ishga tushirish

Build kerak emas. Lokal sinash uchun:

```bash
python3 -m http.server 8000
```

So'ng brauzerda `http://localhost:8000` ni oching. Service worker faqat http/https orqali ishlaydi.

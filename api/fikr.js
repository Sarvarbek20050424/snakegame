/* =========================================================
   Retro o'yinlar - fikr-mulohazalarni Telegram botga yuborish.
   Telefon menyusidagi "Fikr bildirish" formasi shu yerga POST qiladi,
   funksiya esa xabarni bot orqali egasiga jo'natadi.

   Vercel loyihasida ikkita muhit o'zgaruvchisi kerak:
     TELEGRAM_BOT_TOKEN - @BotFather bergan token
     TELEGRAM_CHAT_ID   - fikrlar boradigan chat (egasining ID raqami)
   Token faqat serverda turadi, sahifa kodiga hech qachon tushmaydi.
   ========================================================= */
const GAMES = {
  umumiy:  'Umumiy',
  iloncha: 'Iloncha',
  devor:   'Devor',
  koptok:  'Koptok',
  kema:    'Jangchi kema',
  mina:    'Mina qidiruvchi'
};
const MAX_TEXT = 1000, MAX_NAME = 60;

// Tez-tez yuborishga cheklov (bir manzildan 10 daqiqada 5 ta). Funksiya
// nusxasi ichida saqlanadi - to'liq himoya emas, lekin oddiy spamni to'xtatadi.
const WINDOW = 10 * 60 * 1000, LIMIT = 5;
const hits = new Map();
function limited(ip){
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW);
  if (list.length >= LIMIT){ hits.set(ip, list); return true; }
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

module.exports = async function handler(req, res){
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST'){
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok:false, error:'method' });
  }

  // Faqat o'z saytimizdan kelgan so'rovlar (boshqa saytlar bu manzilni ishlata olmasin)
  const origin = req.headers.origin;
  if (origin){
    let host = '';
    try { host = new URL(origin).host; } catch {}
    if (host !== req.headers.host) return res.status(403).json({ ok:false, error:'origin' });
  }

  let body = req.body;
  if (typeof body === 'string'){ try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok:false, error:'body' });

  // Yashirin "tuzoq" maydon: odam ko'rmaydi, botlar to'ldiradi. Jim qabul qilib, hech narsa yubormaymiz
  if (body.web) return res.status(200).json({ ok:true });

  const text = clean(body.text, MAX_TEXT);
  const name = clean(body.name, MAX_NAME);
  const game = Object.prototype.hasOwnProperty.call(GAMES, body.game) ? body.game : 'umumiy';
  const rating = Number.isInteger(body.rating) && body.rating >= 1 && body.rating <= 5 ? body.rating : 0;
  if (text.length < 3) return res.status(400).json({ ok:false, error:'text' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'noma\'lum';
  if (limited(ip)) return res.status(429).json({ ok:false, error:'limit' });

  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return res.status(503).json({ ok:false, error:'config' });

  const ua = String(req.headers['user-agent'] || '');
  const device = /Mobi|Android|iPhone|iPad/i.test(ua) ? 'telefon' : 'kompyuter';
  const time = new Date().toLocaleString('uz-UZ', { timeZone:'Asia/Tashkent', dateStyle:'short', timeStyle:'short' });

  // Oddiy matn (parse_mode yo'q) - foydalanuvchi yozgan belgilar formatlashni buzmaydi
  const msg = [
    '🎮 Yangi fikr · ' + GAMES[game] + (rating ? ' · ' + '★'.repeat(rating) + '☆'.repeat(5 - rating) : ''),
    '',
    text,
    '',
    (name ? '👤 ' + name + ' · ' : '') + '📱 ' + device + ' · 🕒 ' + time
  ].join('\n');

  try {
    const r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method:'POST',
      headers:{ 'Content-Type':'application/json' },
      body:JSON.stringify({ chat_id:chat, text:msg, disable_web_page_preview:true }),
      signal:AbortSignal.timeout(8000)
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.ok){
      console.error('Telegram xatosi:', r.status, data && data.description);
      return res.status(502).json({ ok:false, error:'telegram' });
    }
    return res.status(200).json({ ok:true });
  } catch (e){
    console.error('Telegramga ulanib bo\'lmadi:', e && e.message);
    return res.status(502).json({ ok:false, error:'network' });
  }
};

import { createHash } from 'node:crypto';

interface VisitPayload {
  type: 'enter' | 'summary';
  sid: string;
  path?: string;
  ref?: string;
  referrer?: string;
  screen?: string;
  visitCount?: number;
  isTest?: boolean;
  durationSec?: number;
  maxScroll?: number;
  sections?: string[];
  actions?: string[];
}

const BOT_UA_RE =
  /bot|crawl|spider|slurp|mediapartners|whatsapp|facebookexternalhit|facebot|telegrambot|slackbot|twitterbot|discordbot|linkedinbot|pinterest|preview|headlesschrome|lighthouse|pagespeed|curl|wget|python-requests|go-http-client|uptime|pingdom|datadog|vercel/i;

const ID_REGIONS: Record<string, string> = {
  AC: 'Aceh',
  BA: 'Bali',
  BB: 'Bangka Belitung',
  BE: 'Bengkulu',
  BT: 'Banten',
  GO: 'Gorontalo',
  JA: 'Jambi',
  JB: 'Jawa Barat',
  JI: 'Jawa Timur',
  JK: 'DKI Jakarta',
  JT: 'Jawa Tengah',
  KB: 'Kalimantan Barat',
  KI: 'Kalimantan Timur',
  KR: 'Kepulauan Riau',
  KS: 'Kalimantan Selatan',
  KT: 'Kalimantan Tengah',
  KU: 'Kalimantan Utara',
  LA: 'Lampung',
  MA: 'Maluku',
  MU: 'Maluku Utara',
  NB: 'NTB',
  NT: 'NTT',
  PA: 'Papua',
  PB: 'Papua Barat',
  RI: 'Riau',
  SA: 'Sulawesi Utara',
  SB: 'Sumatera Barat',
  SG: 'Sulawesi Tenggara',
  SN: 'Sulawesi Selatan',
  SR: 'Sulawesi Barat',
  SS: 'Sumatera Selatan',
  ST: 'Sulawesi Tengah',
  SU: 'Sumatera Utara',
  YO: 'DI Yogyakarta',
};

function safeDecode(value: string | null): string {
  if (!value) return '';
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return value.trim();
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function cleanText(value: unknown, maxLen = 120): string {
  if (typeof value !== 'string') return '';
  return value.replaceAll(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function cleanStringList(value: unknown, maxItems = 10, maxLen = 48): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of value) {
    const cleaned = cleanText(item, maxLen);
    if (cleaned && !seen.has(cleaned)) {
      seen.add(cleaned);
      out.push(cleaned);
      if (out.length >= maxItems) break;
    }
  }
  return out;
}

function formatWibTime(date = new Date()): string {
  const formatted = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
  return `${formatted.replaceAll('.', ':')} WIB`;
}

function formatDuration(totalSeconds: number): string {
  const sec = Math.max(0, Math.round(totalSeconds));
  if (sec < 60) return `${sec} detik`;
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return rem > 0 ? `${mins} menit ${rem} detik` : `${mins} menit`;
}

function parseDeviceAndApp(ua: string): { device: string; app: string } {
  let device = 'Perangkat Lain';
  if (/iPhone/i.test(ua)) device = 'iPhone';
  else if (/iPad/i.test(ua)) device = 'iPad';
  else if (/Android/i.test(ua)) device = 'Android';
  else if (/Windows/i.test(ua)) device = 'Windows';
  else if (/Macintosh|Mac OS X/i.test(ua)) device = 'Mac';
  else if (/Linux/i.test(ua)) device = 'Linux';

  let app = 'Browser';
  if (/Instagram/i.test(ua)) app = 'Instagram App';
  else if (/WhatsApp/i.test(ua)) app = 'WhatsApp App';
  else if (/FBAN|FBAV|Messenger/i.test(ua)) app = 'Facebook / Messenger';
  else if (/BytedanceWebview|musical_ly|TikTok/i.test(ua)) app = 'TikTok App';
  else if (/Line\//i.test(ua)) app = 'LINE App';
  else if (/SamsungBrowser/i.test(ua)) app = 'Samsung Browser';
  else if (/EdgA?|EdgiOS/i.test(ua)) app = 'Edge';
  else if (/OPR\//i.test(ua)) app = 'Opera';
  else if (/CriOS|Chrome\//i.test(ua)) app = 'Chrome';
  else if (/FxiOS|Firefox\//i.test(ua)) app = 'Firefox';
  else if (/Safari\//i.test(ua)) app = 'Safari';

  return { device, app };
}

function formatLocation(headers: Headers): { label: string; mapUrl?: string } {
  const city = safeDecode(headers.get('x-vercel-ip-city'));
  const regionCode = safeDecode(headers.get('x-vercel-ip-country-region'));
  const countryCode = safeDecode(headers.get('x-vercel-ip-country'));
  const lat = safeDecode(headers.get('x-vercel-ip-latitude'));
  const lon = safeDecode(headers.get('x-vercel-ip-longitude'));

  const region =
    countryCode === 'ID' && regionCode && ID_REGIONS[regionCode]
      ? ID_REGIONS[regionCode]
      : regionCode;
  const country = countryCode === 'ID' ? 'Indonesia' : countryCode;

  const parts = [city, region, country].filter(Boolean);
  const label = parts.length > 0 ? parts.join(', ') : 'Tidak terdeteksi';

  const hasValidCoords =
    /^-?\d+(\.\d+)?$/.test(lat) && /^-?\d+(\.\d+)?$/.test(lon);
  const mapUrl = hasValidCoords
    ? `https://maps.google.com/?q=${encodeURIComponent(`${lat},${lon}`)}`
    : undefined;

  return { label, mapUrl };
}

function getNetworkTag(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for') ?? headers.get('x-real-ip') ?? '';
  const clientIp = forwarded.split(',')[0]?.trim();
  if (!clientIp) return '';
  return createHash('sha256').update(clientIp).digest('hex').slice(0, 4).toUpperCase();
}

function isAllowedOrigin(request: Request): boolean {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).hostname.toLowerCase();
    if (!host) return true;
    return (
      originHost === host ||
      originHost.endsWith('.vercel.app') ||
      originHost === 'localhost' ||
      originHost === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

function isSuspiciousScreen(screen: string): boolean {
  const match = /^(\d{1,5})x(\d{1,5})$/i.exec(screen);
  if (!match) return false;
  const width = Number.parseInt(match[1], 10);
  const height = Number.parseInt(match[2], 10);
  if (width < 240 || height < 320) return true;
  if (width === height && width <= 600) return true;
  return false;
}

function silentOk(): Response {
  return new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function sendTelegramMessage(token: string, chatId: string, htmlText: string): Promise<void> {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: htmlText,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('[api/v] Telegram API returned non-OK status:', res.status, detail.slice(0, 200));
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    if (!isAllowedOrigin(request)) {
      return silentOk();
    }

    const ua = request.headers.get('user-agent') ?? '';
    if (!ua || BOT_UA_RE.test(ua)) {
      return silentOk();
    }

    const purpose = `${request.headers.get('purpose') ?? ''} ${request.headers.get('sec-purpose') ?? ''}`;
    if (/prefetch|preview/i.test(purpose)) {
      return silentOk();
    }

    const rawBody = await request.text();
    if (!rawBody || rawBody.length > 4096) {
      return silentOk();
    }

    const payload = JSON.parse(rawBody) as Partial<VisitPayload>;
    if (payload.type !== 'enter' && payload.type !== 'summary') {
      return silentOk();
    }

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
    if (!token || !chatId) {
      console.error('[api/v] Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variables');
      return silentOk();
    }

    const sid = cleanText(payload.sid, 12) || '----';
    const isTest = payload.isTest === true;
    const testBadge = isTest ? '🧪 [TEST] ' : '';
    const timeWib = formatWibTime();
    const { label: locationLabel, mapUrl } = formatLocation(request.headers);
    const { device, app } = parseDeviceAndApp(ua);
    const netTag = getNetworkTag(request.headers);

    let message = '';

    if (payload.type === 'enter') {
      const ref = cleanText(payload.ref, 80);
      const referrer = cleanText(payload.referrer, 120);
      const screen = cleanText(payload.screen, 24);
      if (!isTest && isSuspiciousScreen(screen)) {
        return silentOk();
      }
      const path = cleanText(payload.path, 80) || '/';
      const visitCount =
        typeof payload.visitCount === 'number' && Number.isFinite(payload.visitCount)
          ? Math.max(1, Math.min(999, Math.round(payload.visitCount)))
          : 1;

      const sourceParts: string[] = [];
      if (ref) sourceParts.push(`tag: <code>${escapeHtml(ref)}</code>`);
      if (referrer) sourceParts.push(escapeHtml(referrer));
      const sourceText =
        sourceParts.length > 0 ? sourceParts.join(' · ') : 'Langsung / Chat (WA / DM)';

      const locationLine = mapUrl
        ? `📍 <b>Lokasi IP:</b> ${escapeHtml(locationLabel)} (<a href="${escapeHtml(mapUrl)}">peta area</a>)`
        : `📍 <b>Lokasi IP:</b> ${escapeHtml(locationLabel)}`;

      const lines = [
        `${testBadge}👀 <b>Pengunjung Buka hyāng.</b>  <code>#${escapeHtml(sid)}</code>`,
        `🕒 <b>Waktu:</b> ${escapeHtml(timeWib)}`,
        locationLine,
        `📱 <b>Perangkat:</b> ${escapeHtml(device)} · ${escapeHtml(app)}${screen ? ` (${escapeHtml(screen)})` : ''}`,
        `🔗 <b>Sumber:</b> ${sourceText}`,
        `🔁 <b>Kunjungan:</b> ke-${visitCount}${netTag ? ` · Jaringan <code>#${netTag}</code>` : ''}`,
      ];

      if (path !== '/') {
        lines.push(`📄 <b>Halaman:</b> <code>${escapeHtml(path)}</code>`);
      }

      message = lines.join('\n');
    } else {
      const durationSec =
        typeof payload.durationSec === 'number' && Number.isFinite(payload.durationSec)
          ? Math.max(0, Math.min(7200, payload.durationSec))
          : 0;
      const maxScroll =
        typeof payload.maxScroll === 'number' && Number.isFinite(payload.maxScroll)
          ? Math.max(0, Math.min(100, Math.round(payload.maxScroll)))
          : 0;
      const sections = cleanStringList(payload.sections, 8, 32);
      const actions = cleanStringList(payload.actions, 12, 48);

      if (!isTest && durationSec < 3 && maxScroll < 15 && actions.length === 0) {
        return silentOk();
      }

      const lines = [
        `${testBadge}📖 <b>Ringkasan Cek Web hyāng.</b>  <code>#${escapeHtml(sid)}</code>`,
        `🕒 <b>Selesai:</b> ${escapeHtml(timeWib)}`,
        `📍 <b>Lokasi IP:</b> ${escapeHtml(locationLabel)}`,
        `⏱️ <b>Durasi lihat:</b> ${escapeHtml(formatDuration(durationSec))} · <b>Scroll:</b> ${maxScroll}%`,
      ];

      if (sections.length > 0) {
        lines.push(`🧭 <b>Bagian dilihat:</b> ${escapeHtml(sections.join(' → '))}`);
      }
      if (actions.length > 0) {
        lines.push(`🖱️ <b>Yang diklik:</b> ${escapeHtml(actions.join(', '))}`);
      }

      message = lines.join('\n');
    }

    await sendTelegramMessage(token, chatId, message);
  } catch (error) {
    console.error('[api/v] Unexpected handler error:', error);
  }

  return silentOk();
}

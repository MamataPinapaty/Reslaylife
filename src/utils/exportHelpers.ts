import type { DailyQuote } from '../types/reslay';

export function downloadICS(params: {
  title: string;
  description: string;
  location: string;
  dateLabel: string;
  durationMinutes?: number;
}) {
  const start = new Date();
  start.setDate(start.getDate() + 7);
  start.setHours(10, 0, 0, 0);
  const end = new Date(start.getTime() + (params.durationMinutes ?? 90) * 60000);

  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ReSlay Life//Events//EN',
    'BEGIN:VEVENT',
    `UID:reslay-${Date.now()}@reslaylife.org`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${params.title.replace(/\n/g, ' ')}`,
    `DESCRIPTION:${params.description.replace(/\n/g, ' ')} (${params.dateLabel})`,
    `LOCATION:${params.location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${params.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

const PALETTE_MAP: Record<DailyQuote['palette'], { bg: string; accent: string; ink: string }> = {
  magenta: { bg: '#FDF2F8', accent: '#C2185B', ink: '#4A044E' },
  royal: { bg: '#F5F3FF', accent: '#5B21B6', ink: '#2E1065' },
  sunshine: { bg: '#FFFBEB', accent: '#D97706', ink: '#451A03' },
  coral: { bg: '#FFF7ED', accent: '#EA580C', ink: '#431407' },
  turquoise: { bg: '#F0FDFA', accent: '#0D9488', ink: '#134E4A' },
  emerald: { bg: '#ECFDF5', accent: '#059669', ink: '#064E3B' },
};

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = w;
    } else {
      current = `${current} ${w}`;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadQuoteCardSVG(quote: DailyQuote) {
  const colors = PALETTE_MAP[quote.palette];
  const lines = wrapLines(`“${quote.message}”`, 36);
  const tspans = lines
    .map(
      (line, idx) =>
        `<tspan x="80" dy="${idx === 0 ? 0 : 46}">${escapeXml(line)}</tspan>`
    )
    .join('');

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
  <rect width="1080" height="1080" fill="${colors.bg}"/>
  <rect x="44" y="44" width="992" height="992" rx="32" fill="none" stroke="${colors.accent}" stroke-opacity="0.25" stroke-width="2"/>
  <circle cx="920" cy="180" r="110" fill="${colors.accent}" fill-opacity="0.08"/>
  <circle cx="170" cy="900" r="140" fill="${colors.accent}" fill-opacity="0.06"/>
  <text x="80" y="135" font-family="sans-serif" font-size="24" font-weight="600" letter-spacing="3" fill="${colors.accent}">${escapeXml(quote.kind.toUpperCase())}</text>
  <text x="80" y="360" font-family="Georgia, serif" font-size="44" font-weight="600" fill="${colors.ink}">${tspans}</text>
  <text x="80" y="840" font-family="sans-serif" font-size="28" font-weight="500" fill="${colors.ink}" opacity="0.8">— ${escapeXml(quote.author)}</text>
  <line x1="80" y1="900" x2="1000" y2="900" stroke="${colors.accent}" stroke-opacity="0.2" stroke-width="2"/>
  <text x="80" y="965" font-family="Georgia, serif" font-size="30" font-weight="700" fill="${colors.accent}">ReSlay Life</text>
  <text x="1000" y="965" text-anchor="end" font-family="sans-serif" font-size="22" fill="${colors.ink}" opacity="0.65">Because Her Story Isn’t Over Yet.</text>
</svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `reslay-life-${quote.id}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function downloadCertificateSVG(params: {
  participantName: string;
  trainingTitle: string;
  trainerName: string;
  date: string;
}) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850">
  <rect width="1200" height="850" fill="#FBF8F3"/>
  <rect x="36" y="36" width="1128" height="778" fill="none" stroke="#5B21B6" stroke-width="3"/>
  <rect x="52" y="52" width="1096" height="746" fill="none" stroke="#C2185B" stroke-width="1" stroke-opacity="0.45"/>
  <text x="600" y="135" text-anchor="middle" font-family="sans-serif" font-size="18" letter-spacing="5" fill="#C2185B" font-weight="700">RESLAY LEARNING HUB · CERTIFICATE OF COMPLETION</text>
  <text x="600" y="210" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#1C1917" font-weight="700">Rediscover. Reinvent. Rise.</text>
  <text x="600" y="295" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#57534E">This certifies that</text>
  <text x="600" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="52" fill="#5B21B6" font-weight="700">${escapeXml(params.participantName)}</text>
  <line x1="280" y1="395" x2="920" y2="395" stroke="#D6CEBE" stroke-width="2"/>
  <text x="600" y="460" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#57534E">has successfully completed all defined requirements for</text>
  <text x="600" y="525" text-anchor="middle" font-family="Georgia, serif" font-size="32" fill="#1C1917" font-weight="600">${escapeXml(params.trainingTitle)}</text>
  <text x="600" y="580" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#78716C">Completed on ${escapeXml(params.date)}</text>
  <line x1="180" y1="705" x2="460" y2="705" stroke="#1C1917" stroke-width="1.5"/>
  <text x="320" y="738" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#1C1917" font-weight="600">${escapeXml(params.trainerName)}</text>
  <text x="320" y="764" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#78716C">Lead Workshop Trainer</text>
  <line x1="740" y1="705" x2="1020" y2="705" stroke="#1C1917" stroke-width="1.5"/>
  <text x="880" y="738" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#1C1917" font-weight="600">Mamata Pinapaty</text>
  <text x="880" y="764" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#78716C">Founder, ReSlay Life</text>
</svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `reslay-certificate-${params.participantName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Contact card and public keys, generated from cv-data.jsx:
//   /contact.vcf                vCard 3.0 (name, title, email, site, profiles, photo)
//   /.well-known/keys/ssh.pub   ssh public keys, authorized_keys format
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const VCARD_PHOTO = fileURLToPath(new URL('../../public/assets/portrait-vcard.jpg', import.meta.url));

// X-SOCIALPROFILE types Apple / Google Contacts recognise
const SOCIAL_TYPES = { linkedin: 'linkedin', x: 'twitter', github: 'github', bluesky: 'bluesky', telegram: 'telegram' };

// vCard TEXT escaping: backslash, comma, semicolon, newline
const esc = (s) => String(s).replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');

// fold lines at 75 octets: continuation lines start with a space
function fold(line) {
  const bytes = Buffer.from(line, 'utf8');
  if (bytes.length <= 75) return line;
  const parts = [];
  let start = 0;
  while (start < bytes.length) {
    let end = Math.min(start + (parts.length ? 74 : 75), bytes.length);
    while (end < bytes.length && (bytes[end] & 0xc0) === 0x80) end--; // don't split a UTF-8 char
    parts.push(bytes.subarray(start, end).toString('utf8'));
    start = end;
  }
  return parts.join('\r\n ');
}

export function renderVcard(cv) {
  const [first, ...rest] = cv.name.split(' ');
  const employer = cv.flagships.find((f) => f.job)?.org;
  const [city, country] = cv.location.split(',').map((s) => s.trim());
  const ens = cv.keys.find((k) => k.k === 'ens' && k.v);
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(rest.join(' '))};${esc(first)};;;`,
    `FN:${esc(cv.name)}`,
    `NICKNAME:${esc(cv.handle)}`,
    `TITLE:${esc(cv.title)}`,
    employer ? `ORG:${esc(employer)}` : null,
    `EMAIL;TYPE=INTERNET,PREF:${cv.email}`,
    `URL:${cv.seo.url}`,
    `ADR;TYPE=WORK:;;;${esc(city)};;;${esc(country ?? '')}`,
    ...cv.contacts
      .filter((c) => SOCIAL_TYPES[c.k])
      .map((c) => `X-SOCIALPROFILE;TYPE=${SOCIAL_TYPES[c.k]};X-USER=${esc(c.v.replace(/^@/, ''))}:${c.href}`),
    ens ? `NOTE:${esc(`ENS: ${ens.v}`)}` : null,
    `PHOTO;ENCODING=b;TYPE=JPEG:${readFileSync(VCARD_PHOTO).toString('base64')}`,
    'END:VCARD',
  ];
  return lines.filter(Boolean).map(fold).join('\r\n') + '\r\n';
}

export function renderSshKeys(cv) {
  const host = new URL(cv.seo.url).hostname;
  const keys = cv.keys.filter((k) => k.k === 'ssh' && k.v);
  return keys.map((k) => `${k.v.trim().split(/\s+/).slice(0, 2).join(' ')} ${cv.handle}@${host}`).join('\n') + '\n';
}

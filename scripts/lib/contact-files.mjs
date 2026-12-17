// Contact card and public keys, generated from cv-data.jsx:
//   /contact.vcf                vCard 3.0 (name, title, email, site, profiles, photo)
//   /.well-known/keys/ssh.pub   ssh public keys, authorized_keys format
//   /.well-known/keys/pgp.asc   OpenPGP public key, ASCII-armored
import { createHash } from 'node:crypto';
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

// base64 body of an ASCII-armored block (no headers, no CRC line)
function dearmor(armored) {
  const body = armored.split(/\r?\n\r?\n/)[1] ?? '';
  return body.split(/\r?\n/).filter((l) => l && !l.startsWith('=') && !l.startsWith('-----')).join('');
}

/** OpenPGP v4 fingerprint: SHA-1 over 0x99, 2-byte length, primary key packet body. */
function pgpFingerprint(armored) {
  const bin = Buffer.from(dearmor(armored), 'base64');
  const tag = bin[0];
  let len;
  let start;
  if (tag & 0x40) {
    // new-format header: one- or two-octet length is all a public key needs
    if (bin[1] < 192) [len, start] = [bin[1], 2];
    else [len, start] = [((bin[1] - 192) << 8) + bin[2] + 192, 3];
  } else {
    const lenType = tag & 0x03;
    [len, start] = lenType === 0 ? [bin[1], 2] : [bin.readUInt16BE(1), 3];
  }
  const body = bin.subarray(start, start + len);
  const head = Buffer.from([0x99, len >> 8, len & 0xff]);
  return createHash('sha1').update(head).update(body).digest('hex').toUpperCase();
}

/** The pgp entry of CV.keys, with its fingerprint checked against the key. */
function pgpKey(cv) {
  const key = cv.keys.find((k) => k.k === 'pgp' && k.v);
  if (!key) return null;
  const actual = pgpFingerprint(key.v);
  if (actual !== key.fingerprint.replace(/\s+/g, '').toUpperCase()) {
    throw new Error(`CV.keys pgp: fingerprint ${key.fingerprint} does not match the key (${actual})`);
  }
  return key;
}

export function renderVcard(cv) {
  const [first, ...rest] = cv.name.split(' ');
  const employer = cv.flagships.find((f) => f.job)?.org;
  const [city, country] = cv.location.split(',').map((s) => s.trim());
  const ens = cv.keys.find((k) => k.k === 'ens' && k.v);
  const eth = cv.keys.find((k) => k.k === 'eth' && k.v);
  const pgp = pgpKey(cv);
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
    ens || eth ? `NOTE:${esc([ens && `ENS: ${ens.v}`, eth && `Ethereum: ${eth.v}`].filter(Boolean).join('\n'))}` : null,
    pgp ? `KEY;TYPE=PGP;ENCODING=b:${dearmor(pgp.v)}` : null,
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

export function renderPgpKey(cv) {
  const key = pgpKey(cv);
  return key ? key.v.trim() + '\n' : '';
}

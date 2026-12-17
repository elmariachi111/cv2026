import { useEffect, useState } from 'react';
import { CV, type KeyEntry } from '../../../data/cv';

const SHOW_PLACEHOLDERS = import.meta.env.DEV;

/** OpenSSH-style fingerprint: SHA256 of the key blob, unpadded base64. */
async function sshFingerprint(pubkey: string): Promise<string> {
  const blob = Uint8Array.from(atob(pubkey.split(/\s+/)[1] ?? ''), (c) => c.charCodeAt(0));
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', blob));
  return 'SHA256:' + btoa(String.fromCharCode(...hash)).replace(/=+$/, '');
}

function CopyButton({ text, what }: { text: string; what: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const id = setTimeout(() => setState('idle'), 1600);
    return () => clearTimeout(id);
  }, [state]);
  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setState('copied'),
      () => setState('failed'),
    );
  return (
    <button type="button" className={`t-copy is-${state}`} onClick={copy} aria-label={`copy ${what}`}>
      {state === 'copied' ? 'copied' : state === 'failed' ? 'failed' : 'copy'}
    </button>
  );
}

/** published key files (see scripts/lib/contact-files.mjs) */
const KEY_FILES: Record<string, string> = {
  ssh: '/.well-known/keys/ssh.pub',
  pgp: '/.well-known/keys/pgp.asc',
};

const short = (addr: string) => `${addr.slice(0, 6)}…${addr.slice(-4)}`;

function KeyRow({ entry }: { entry: KeyEntry }) {
  const [fp, setFp] = useState('');
  useEffect(() => {
    if (entry.k === 'ssh' && entry.v) sshFingerprint(entry.v).then(setFp, () => setFp(''));
  }, [entry]);

  if (!entry.v) {
    if (!SHOW_PLACEHOLDERS) return null;
    return (
      <div className="t-key-row is-placeholder">
        <span className="k">{entry.k}</span>
        <span className="v">pending</span>
      </div>
    );
  }

  let shown: React.ReactNode = entry.v;
  let what = entry.k;
  if (entry.k === 'eth') {
    shown = <span title={entry.v}>{short(entry.v)}</span>;
    what = 'ethereum address';
  } else if (entry.k === 'ssh') {
    const type = entry.v.split(/\s+/)[0].replace(/^ssh-/, '');
    shown = (
      <span title={fp}>
        {type}
        {fp && <span className="fp"> {fp.slice(7, 15)}…</span>}
      </span>
    );
    what = 'ssh public key';
  } else if (entry.k === 'pgp') {
    const fpr = entry.fingerprint ?? '';
    shown = (
      <span title={fpr}>
        {entry.algo ?? 'key'}
        <span className="fp"> {fpr.replace(/\s+/g, '').slice(-8).replace(/(.{4})(?=.)/g, '$1 ')}</span>
      </span>
    );
    what = 'pgp public key';
  }

  return (
    <div className="t-key-row">
      <span className="k">{entry.k}</span>
      <span className="v">
        {KEY_FILES[entry.k] ? (
          <a href={KEY_FILES[entry.k]} target="_blank" rel="noreferrer">{shown}</a>
        ) : entry.href ? (
          <a href={entry.href} target="_blank" rel="noreferrer">{shown}</a>
        ) : (
          shown
        )}
      </span>
      <CopyButton text={entry.v} what={what} />
    </div>
  );
}

export function IdCard() {
  return (
    <aside className="t-neofetch">
      <div className="portrait">
        <img src="/portrait.jpg" alt="Stefan Adolf" />
      </div>
      <div className="t-neo-row">
        <span className="k">cares</span>
        <span className="v">{CV.values.join(' · ')}</span>
      </div>
      <div className="t-keys">
        <div className="t-keys-head">// keys</div>
        {CV.keys.map((entry) => (
          <KeyRow entry={entry} key={entry.k} />
        ))}
      </div>
    </aside>
  );
}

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

const WHAT: Record<string, string> = {
  ens: 'ens name',
  eth: 'ethereum address',
  ssh: 'ssh public key',
  pgp: 'pgp public key',
};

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

  // keys show type + full fingerprint; the copy button gives the key itself
  let shown: React.ReactNode = entry.v;
  if (entry.k === 'ssh') {
    shown = (
      <>
        {entry.v.split(/\s+/)[0].replace(/^ssh-/, '')}
        {fp && <span className="fp"> {fp}</span>}
      </>
    );
  } else if (entry.k === 'pgp') {
    shown = (
      <>
        {entry.algo ?? 'key'}
        <span className="fp"> {entry.fingerprint}</span>
      </>
    );
  }

  return (
    <div className="t-key-row">
      <span className="k">{entry.k}</span>
      <span className="v" title={entry.k === 'pgp' ? entry.fingerprint : entry.k === 'ssh' ? fp : entry.v}>
        {shown}
      </span>
      <CopyButton text={entry.v} what={WHAT[entry.k] ?? entry.k} />
    </div>
  );
}

/** Public key material (CV.keys): one row each, value + copy button. */
export function KeysPanel() {
  return (
    <div className="t-keys">
      <div className="t-keys-head">// keys</div>
      {CV.keys.map((entry) => (
        <KeyRow entry={entry} key={entry.k} />
      ))}
    </div>
  );
}

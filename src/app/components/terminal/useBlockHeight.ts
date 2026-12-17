import { useEffect, useState } from 'react';

// Public Ethereum JSON-RPC endpoints that allow browser (CORS) requests, tried in order.
const RPC_URLS = ['https://ethereum-rpc.publicnode.com', 'https://eth.llamarpc.com'];
const TIMEOUT_MS = 8000;

async function fetchBlockNumber(url: string): Promise<number> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] }),
      signal: ctrl.signal,
    });
    const { result } = await res.json();
    const n = parseInt(result, 16);
    if (!Number.isFinite(n)) throw new Error('bad eth_blockNumber result');
    return n;
  } finally {
    clearTimeout(timer);
  }
}

/** Latest Ethereum mainnet block, polled every `intervalMs`; paused while the tab is hidden. */
export function useBlockHeight(intervalMs = 20_000) {
  const [block, setBlock] = useState<number | null>(null);
  const [live, setLive] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const tick = async () => {
      if (!document.hidden) {
        let n: number | null = null;
        for (const url of RPC_URLS) {
          try {
            n = await fetchBlockNumber(url);
            break;
          } catch {
            // try the next endpoint
          }
        }
        if (cancelled) return;
        if (n !== null) setBlock(n);
        setLive(n !== null);
      }
      if (!cancelled) timer = setTimeout(tick, intervalMs);
    };
    // back from a hidden tab: refresh right away
    const onVisible = () => {
      if (document.hidden) return;
      clearTimeout(timer);
      tick();
    };

    tick();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [intervalMs]);

  return { block, live };
}

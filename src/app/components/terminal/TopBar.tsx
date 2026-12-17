import { useBlockHeight } from './useBlockHeight';

// injected by vite.config.ts at build time
declare const __GIT_BRANCH__: string;
declare const __GIT_SHA__: string;

function BranchIcon() {
  return (
    <svg className="t-meta-icon" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
      <circle cx="4" cy="3" r="1.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="4" cy="13" r="1.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="5" r="1.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 4.75v6.5M12 6.75c0 3-8 2-8 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** The Ethereum diamond: upper and lower facets, the far side a shade lighter. */
function EthIcon() {
  return (
    <svg className="t-meta-icon" viewBox="0 0 12 18" width="8" height="12" aria-hidden="true">
      <path d="M6 0 0 9.2 6 12.6Z" fill="currentColor" />
      <path d="M6 0 12 9.2 6 12.6Z" fill="currentColor" opacity="0.6" />
      <path d="M0 10.4 6 18 6 13.9Z" fill="currentColor" />
      <path d="M12 10.4 6 18 6 13.9Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function TopBar() {
  const { block, live } = useBlockHeight(20_000);
  return (
    <div className="t-topbar">
      <div className="t-dots">
        <span className="t-dot t-dot-a" />
        <span className="t-dot t-dot-b" />
        <span className="t-dot t-dot-c" />
      </div>
      <span className="t-path">
        <span className="seg">~</span> / <span className="seg">cv</span> / <span className="file">stefan-adolf.html</span>
      </span>
      <span className="t-spacer" />
      <span className="t-meta">
        <span className={live ? 'acc' : 'off'} title={live ? 'mainnet reachable' : 'mainnet unreachable'}>●</span> zsh
        <span className="sep">·</span>
        <span className="t-meta-item" title={`built from ${__GIT_BRANCH__}@${__GIT_SHA__}`}>
          <BranchIcon />
          <span className="ref">
            <span className="branch">{__GIT_BRANCH__.split('/').pop()}</span>
            {__GIT_SHA__ && <span className="sha">@{__GIT_SHA__}</span>}
          </span>
        </span>
        <span className="t-chain">
          <span className="sep">·</span>
          <span className="t-meta-item" title="latest Ethereum mainnet block, refreshed every 20 s">
            <EthIcon />
            <span className="blk">{block === null ? '…' : block.toLocaleString('en-US')}</span>
          </span>
        </span>
      </span>
    </div>
  );
}

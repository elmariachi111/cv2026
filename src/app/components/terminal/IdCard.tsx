import { CV } from '../../../data/cv';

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
    </aside>
  );
}

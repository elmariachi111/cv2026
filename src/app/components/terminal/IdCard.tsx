import { CV } from '../../../data/cv';

// cv.ts is a loader shim and stays untouched, so its type is extended here
declare module '../../../data/cv' {
  interface CVData {
    /** roles and place I'm open to */
    openTo: string;
  }
}

export function IdCard() {
  return (
    <aside className="t-neofetch">
      <div className="portrait">
        <img src="/portrait.jpg" alt="Stefan Adolf" />
      </div>
      <div className="t-neo-row">
        <span className="k">open to</span>
        <span className="v">{CV.openTo}</span>
      </div>
      <div className="t-neo-row">
        <span className="k">cares</span>
        <span className="v">{CV.values.join(' · ')}</span>
      </div>
    </aside>
  );
}

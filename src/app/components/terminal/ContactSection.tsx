import { CV, type ContactEntry } from '../../../data/cv';
import { SecHead } from './SecHead';
import { IdCard } from './IdCard';
import { KeysPanel } from './KeysPanel';

function Cell({ c }: { c: ContactEntry }) {
  return (
    <a className={`t-c-cell${c.primary ? ' is-primary' : ''}`} href={c.href} target="_blank" rel="noreferrer">
      <span className="k">{c.k}</span>
      <span className="v">{c.v}</span>
    </a>
  );
}

export function ContactSection() {
  const primary = CV.contacts.filter((c) => c.primary);
  const rest = CV.contacts.filter((c) => !c.primary);
  return (
    <section className="t-section">
      <SecHead num="03" marker="//" title="contact.sock" />
      <div className="t-contact">
        <div className="t-contact-with-card">
          <div>
            <div className="t-contact-primary">
              {primary.map((c) => <Cell key={c.k} c={c} />)}
            </div>
            <div className="t-contact-grid">
              {rest.map((c) => <Cell key={c.k} c={c} />)}
              <a className="t-c-cell is-file" href="/contact.vcf" download="stefan-adolf.vcf">
                <span className="k">vcard</span>
                <span className="v">save contact (.vcf)</span>
              </a>
            </div>
            <KeysPanel />
          </div>
          <IdCard />
        </div>
      </div>
    </section>
  );
}

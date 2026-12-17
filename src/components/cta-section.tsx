"use client";

import { Reveal } from "@/components/motion";
import { useLanguage } from "@/lib/i18n";

export function CtaSection() {
  const { t } = useLanguage();

  return (
    <section className="rule-t" id="contact" style={{ padding: "12vh 0" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <Reveal>
          <div className="eyebrow">{t.contact.eyebrow}</div>
          <h2 className="display section-title" style={{ margin: "18px auto 16px", maxWidth: 860 }}>
            {t.contact.title}
          </h2>
          <p className="section-subhead" style={{ margin: "0 auto 32px" }}>
            {t.contact.desc}
          </p>
          <a className="btn btn-gold" href={`mailto:${t.contact.email}`}>
            {t.contact.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

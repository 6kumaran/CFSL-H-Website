import Link from "next/link";
import { ArrowUpRight, Landmark, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getLang } from "../lib/i18n-server";
import { footerText as f, policyLabels, nationalPortalLabel, policyNavAria } from "../data/ui-text";
import { policyLinks } from "../data/policies";
import { siteConfig } from "../lib/site-config";
import { ExternalLink } from "./layout/external-link";

export async function SiteFooter() {
  const lang = await getLang();

  return (
    <footer className="site-footer" aria-label={f.aria[lang]}>
      <div className="site-container footer-grid">
        <section aria-labelledby="footer-about-heading">
          <div className="footer-brand" id="footer-about-heading">
            <span className="footer-brand-mark" aria-hidden="true">
              <Landmark size={19} strokeWidth={1.7} />
            </span>
            <span>{f.brand[lang]}</span>
          </div>
          <p className="footer-copy">{f.copy[lang]}</p>
        </section>

        <nav aria-label={f.quickAria[lang]}>
          <h2 className="footer-heading">{f.quickLinks[lang]}</h2>
          <div className="footer-links">
            <Link href="/about">{f.about[lang]}</Link>
            <Link href="/divisions">{f.divisions[lang]}</Link>
            <Link href="/services">{f.services[lang]}</Link>
            <Link href="/notices/latest-news">{f.notices[lang]}</Link>
            <Link href="/rti">{f.rti[lang]}</Link>
            <Link href="/contact">{f.contact[lang]}</Link>
          </div>
        </nav>

        <section aria-labelledby="footer-information-heading">
          <h2 className="footer-heading" id="footer-information-heading">{f.contactInfo[lang]}</h2>
          <ul className="footer-contact-list">
            <li><MapPin size={16} aria-hidden="true" /><span>{f.location[lang]}</span></li>
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${siteConfig.email}`}>{f.email[lang]}</a></li>
            <li><ShieldCheck size={16} aria-hidden="true" /><Link href="/rti"><div className="flex">{f.rti[lang]} <ArrowUpRight size={13} aria-hidden="true" /></div></Link></li>
            <li><Phone size={16} aria-hidden="true" /><a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>{siteConfig.phone}</a></li>
          </ul>
        </section>

        <section className="footer-map-section" aria-labelledby="footer-map-heading">
          <h2 className="footer-heading" id="footer-map-heading">{f.findUs[lang]}</h2>
          <div className="footer-map-frame">
            <iframe
              title={f.mapTitle[lang]}
              src="https://www.google.com/maps?q=Central+Forensic+Science+Laboratory+Hyderabad&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <ExternalLink
              className="footer-map-link"
              lang={lang}
              href="https://www.google.com/maps/search/?api=1&query=Central+Forensic+Science+Laboratory+Hyderabad"
            >
              {f.openMaps[lang]}
            </ExternalLink>
          </div>
        </section>
      </div>

      <nav className="site-container footer-policies" aria-label={policyNavAria[lang]}>
        {policyLinks.map((slug) => (
          <Link key={slug} href={`/policies/${slug}`}>{policyLabels[slug][lang]}</Link>
        ))}
        <Link href="/feedback">{policyLabels.feedback[lang]}</Link>
        <ExternalLink href={siteConfig.nationalPortal} lang={lang}>{nationalPortalLabel[lang]}</ExternalLink>
      </nav>

      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} {f.org[lang]} | JNTUH</span>
        <span className="footer-bottom-note">{f.lastUpdated[lang]}{siteConfig.lastReviewed}</span>
        <a href="#top" aria-label={f.backToTopAria[lang]}>{f.backToTop[lang]}</a>
      </div>
    </footer>
  );
}
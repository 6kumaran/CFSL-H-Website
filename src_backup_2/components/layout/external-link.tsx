import { ExternalLink as ExternalIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { Lang } from "../../lib/i18n";

const notice: Record<Lang, string> = {
  en: "(opens in a new tab; external website)",
  hi: "(नए टैब में खुलता है; बाहरी वेबसाइट)",
  te: "(కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది; బాహ్య వెబ్‌సైట్)",
};

// GIGW: links that lead to another website must say so. Use this for every
// link that leaves this site.
export function ExternalLink({
  href,
  lang,
  className,
  children,
}: {
  href: string;
  lang: Lang;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ExternalIcon size={13} aria-hidden="true" style={{ marginLeft: 4, verticalAlign: "-1px" }} />
      <span className="sr-only">{notice[lang]}</span>
    </a>
  );
}

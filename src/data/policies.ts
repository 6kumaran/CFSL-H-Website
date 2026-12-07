import { siteConfig } from "../lib/site-config";

export type PolicySection = { heading: string; body: string[] };
export type Policy = { slug: string; title: string; intro: string; sections: PolicySection[] };

const email = siteConfig.email;

// English text based on the standard website-policy templates used for GIGW
// certification. The Web Information Manager (WIM) must approve each policy
// before it is treated as final.
export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    intro: "How this website handles information about its visitors.",
    sections: [
      { heading: "Information we collect", body: [
        "This website does not require you to register or to give personal information to browse it.",
        "If you write to us by e-mail or through the feedback page, we use the details you provide (such as your name and e-mail address) only to reply to you.",
        "Standard server logs (for example IP address, browser type, pages visited and time of visit) may be recorded for security and to improve the site.",
      ]},
      { heading: "How information is used", body: [
        "Personal information is not sold or shared with any private party. It may be disclosed only where required by law or to a government agency in the course of its duties.",
      ]},
      { heading: "Cookies", body: [
        "The site stores one cookie to remember your language choice. It contains no personal information.",
      ]},
      { heading: "Questions", body: [`Write to the Web Information Manager at ${email}.`] },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    intro: "Conditions for using this website.",
    sections: [
      { heading: "Ownership and content", body: [
        "This website is owned and maintained by the Central Forensic Science Laboratory, Hyderabad, Directorate of Forensic Science Services, Ministry of Home Affairs, Government of India.",
        "Every effort is made to keep the information accurate and current, but it is not a statement of law and should not be relied on for legal purposes. Verify important details with the Laboratory.",
      ]},
      { heading: "Links to other websites", body: [
        "Links to non-government sites are provided for convenience. The Laboratory is not responsible for their content or availability, and a link does not imply endorsement.",
      ]},
      { heading: "Applicable law", body: [
        "These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the courts in India.",
      ]},
    ],
  },
  {
    slug: "copyright-policy",
    title: "Copyright Policy",
    intro: "Rules for reusing material from this website.",
    sections: [
      { heading: "Reuse of content", body: [
        "Material on this website may be reproduced free of charge in any format or medium, provided it is reproduced accurately, is not used in a misleading context, and the source is acknowledged with the title of the document.",
        "This permission does not extend to material identified as the copyright of a third party. Permission must be obtained from that party.",
      ]},
      { heading: "Emblem and logos", body: [
        "The State Emblem of India is protected under the State Emblem of India (Prohibition of Improper Use) Act, 2005 and may not be used except as the Act allows.",
      ]},
    ],
  },
  {
    slug: "hyperlinking-policy",
    title: "Hyperlinking Policy",
    intro: "How this website links to, and may be linked from, other websites.",
    sections: [
      { heading: "Links to external sites", body: [
        "Links that leave this website are marked and open in a new tab. We do not guarantee that linked pages stay available or accurate.",
      ]},
      { heading: "Links to this site", body: [
        "You may link to the pages of this site without prior permission. Please do not load our pages inside frames on another site; they should open in a new browser window.",
      ]},
    ],
  },
  {
    slug: "security-policy",
    title: "Security Policy",
    intro: "How this website is protected.",
    sections: [
      { heading: "Safeguards", body: [
        "The site is served over HTTPS. Software is kept up to date and the site is security-audited before major changes go live.",
        "Unauthorised attempts to change information or damage the site are prohibited and may be punishable under the Information Technology Act, 2000.",
      ]},
      { heading: "Reporting a problem", body: [`To report a security concern, write to ${email}.`] },
    ],
  },
  {
    slug: "accessibility-statement",
    title: "Accessibility Statement",
    intro: "Our commitment to making this website usable by everyone.",
    sections: [
      { heading: "Our aim", body: [
        "This website aims to conform to the Guidelines for Indian Government Websites and Apps (GIGW 3.0) and WCAG 2.1 Level AA.",
      ]},
      { heading: "Features", body: [
        "Skip to main content link; text size and high-contrast controls; keyboard navigation; text alternatives for images; content in English, Hindi and Telugu.",
      ]},
      { heading: "Known limitations", body: [
        "Some documents linked from external sites, such as PDFs, may not be fully accessible.",
      ]},
      { heading: "Feedback", body: [`If you cannot use any part of this site, write to ${email} or use the feedback page and we will provide the information in an accessible form.`] },
    ],
  },
  {
    slug: "screen-reader-access",
    title: "Screen Reader Access",
    intro: "Using this website with assistive technology.",
    sections: [
      { heading: "Supported software", body: [
        "The site can be read with screen readers such as NVDA (free), JAWS, VoiceOver and TalkBack. Free screen readers are listed on the National Portal of India's accessibility page.",
      ]},
      { heading: "Tips", body: [
        "Use the “Skip to main content” link at the top of every page. Headings and landmarks (header, navigation, main, footer) are provided on every page.",
      ]},
    ],
  },
  {
    slug: "help",
    title: "Help",
    intro: "How to find your way around this website.",
    sections: [
      { heading: "Navigating", body: [
        "Use the main menu to reach About Us, Divisions, Services, Notice Board, RTI and Contact Us. The Sitemap link at the top lists every page.",
        "Use the search box at the top to search the whole website.",
      ]},
      { heading: "Change how the site looks", body: [
        "Open the Accessibility menu to make text larger or smaller, reset it, or switch high contrast on or off. Use the language menu to switch between English, Hindi and Telugu.",
      ]},
      { heading: "Documents", body: [
        "Documents are provided with title, format and size where available. PDF files need a PDF reader to open.",
      ]},
      { heading: "Still need help?", body: [`Write to ${email} or use the feedback page.`] },
    ],
  },
];

export const policyLinks = [
  "privacy-policy", "terms-and-conditions", "copyright-policy", "hyperlinking-policy",
  "security-policy", "accessibility-statement", "screen-reader-access", "help",
];

import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa6";

import { profile } from "@/lib/portfolio-data";

const socialItems = [
  { label: "GitHub", href: profile.github, icon: FaGithub, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedin, external: true },
  { label: `Email ${profile.name}`, href: `mailto:${profile.email}`, icon: FaEnvelope, external: false },
  { label: `Call ${profile.name}`, href: profile.phoneHref, icon: FaPhone, external: false },
];

export function SocialLinks() {
  return (
    <div className="my-6 flex items-center justify-around gap-5 text-3xl">
      {socialItems.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="text-on-dark transition-colors hover:text-gold"
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

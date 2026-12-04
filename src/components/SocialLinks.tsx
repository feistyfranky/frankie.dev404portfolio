import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  WhatsappIcon,
  MailIcon,
} from "./SocialIcons";

const PLACEHOLDER_URLS = new Set([
  "https://linkedin.com",
  "https://www.linkedin.com",
  "https://x.com",
  "https://twitter.com",
  "https://wa.me",
]);

function isValidProfileUrl(url: string | undefined): url is string {
  if (!url) return false;
  const normalized = url.trim().replace(/\/+$/, "");
  return normalized.length > 0 && !PLACEHOLDER_URLS.has(normalized);
}

export interface SocialLinksProps {
  includeEmail?: boolean;
}

/**
 * Renders configured developer social links (LinkedIn, GitHub, WhatsApp, and
 * optional direct mailto action) using one consistent 20px icon set.
 */
export default function SocialLinks({
  includeEmail = true,
}: SocialLinksProps) {
  const { socials, email } = PORTFOLIO_DATA.developer;

  const items = [
    isValidProfileUrl(socials.github)
      ? {
          label: "GitHub",
          href: socials.github,
          external: true,
          Icon: GithubIcon,
        }
      : null,
    isValidProfileUrl(socials.linkedin)
      ? {
          label: "LinkedIn",
          href: socials.linkedin,
          external: true,
          Icon: LinkedinIcon,
        }
      : null,
    isValidProfileUrl(socials.whatsapp)
      ? {
          label: "WhatsApp",
          href: socials.whatsapp,
          external: true,
          Icon: WhatsappIcon,
        }
      : null,
    isValidProfileUrl(socials.twitter)
      ? {
          label: "X",
          href: socials.twitter,
          external: true,
          Icon: TwitterIcon,
        }
      : null,
    includeEmail && email
      ? {
          label: "Email",
          href: `mailto:${email}`,
          external: false,
          Icon: MailIcon,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {items.map(({ label, href, external, Icon }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="inline-flex items-center gap-2 min-h-[44px] py-1 font-mono text-xs md:text-sm tracking-wide text-text hover:text-accent transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label={label}
        >
          <Icon className="w-5 h-5 shrink-0" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

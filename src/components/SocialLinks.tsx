import { Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  WhatsappIcon,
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
  size?: "sm" | "md";
  includeEmail?: boolean;
}

/**
 * Renders configured developer social links (LinkedIn, GitHub, WhatsApp, and
 * optional direct mailto action).
 */
export default function SocialLinks({
  size = "sm",
  includeEmail = true,
}: SocialLinksProps) {
  const { socials, email } = PORTFOLIO_DATA.developer;

  const items = [
    isValidProfileUrl(socials.linkedin)
      ? {
          label: "LinkedIn",
          href: socials.linkedin,
          external: true,
          Icon: LinkedinIcon,
        }
      : null,
    isValidProfileUrl(socials.github)
      ? {
          label: "GitHub",
          href: socials.github,
          external: true,
          Icon: GithubIcon,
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
          Icon: Mail,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const buttonClass =
    size === "md"
      ? "min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-3 rounded-full bg-white/[0.04] border border-white/[0.08] text-ink hover:text-sky-300 hover:border-sky-400/45 hover:bg-white/[0.08] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
      : "w-11 h-11 sm:w-9 sm:h-9 rounded-full border border-white/[0.08] bg-white/[0.04] inline-flex items-center justify-center text-ink-muted hover:text-sky-300 hover:border-sky-400/45 hover:bg-white/[0.08] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent";

  const iconClass = size === "md" ? "w-5 h-5" : "w-4 h-4";

  return (
    <div className="flex items-center gap-3">
      {items.map(({ label, href, external, Icon }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className={buttonClass}
          aria-label={label}
          title={label}
        >
          <Icon className={iconClass} />
        </a>
      ))}
    </div>
  );
}

import type { SocialLink } from "@/types";

/**
 * `href: null` = not provided yet. Hidden in production, flagged in development.
 * A phone entry is also supported: { platform: "phone", label: "Phone", href: "tel:+…" }.
 */
export const socials: SocialLink[] = [
  {
    platform: "email",
    label: "Email",
    href: "mailto:souhaibsellab7@gmail.com",
    handle: "souhaibsellab7@gmail.com",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/souhaib-s-837888254",
    handle: "Souhaib Sellab",
  },
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/souhaib-coder",
    handle: "souhaib-coder",
  },
];

/** GitHub username used by the "Building in public" section. */
export const githubUsername: string | null = "souhaib-coder";

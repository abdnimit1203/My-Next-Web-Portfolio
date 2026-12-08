import { FiLinkedin, FiGithub, FiFacebook, FiTwitter, FiInstagram, FiMail, FiLink, FiYoutube } from "react-icons/fi";
import { SiFiverr, SiUpwork, SiX, SiWhatsapp, SiBehance, SiDribbble } from "react-icons/si";
import type { IconType } from "react-icons";

// The dashboard's icon dropdown is built from this list, so adding a row here
// is all it takes to offer a new platform.
export const SOCIAL_ICONS: { value: string; label: string; icon: IconType }[] = [
  { value: "linkedin", label: "LinkedIn", icon: FiLinkedin },
  { value: "github", label: "GitHub", icon: FiGithub },
  { value: "fiverr", label: "Fiverr", icon: SiFiverr },
  { value: "upwork", label: "Upwork", icon: SiUpwork },
  { value: "facebook", label: "Facebook", icon: FiFacebook },
  { value: "x", label: "X", icon: SiX },
  { value: "twitter", label: "Twitter (old bird)", icon: FiTwitter },
  { value: "instagram", label: "Instagram", icon: FiInstagram },
  { value: "youtube", label: "YouTube", icon: FiYoutube },
  { value: "whatsapp", label: "WhatsApp", icon: SiWhatsapp },
  { value: "behance", label: "Behance", icon: SiBehance },
  { value: "dribbble", label: "Dribbble", icon: SiDribbble },
  { value: "email", label: "Email", icon: FiMail },
];

const ICONS: Record<string, IconType> = Object.fromEntries(SOCIAL_ICONS.map((s) => [s.value, s.icon]));

export function SocialIcon({ iconKey, className }: { iconKey: string; className?: string }) {
  const Icon = ICONS[iconKey] ?? FiLink;
  return <Icon className={className} />;
}

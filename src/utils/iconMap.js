import {
  Award,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calculator,
  Code,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Landmark,
  Laptop,
  Layers,
  Monitor,
  Palette,
  Printer,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Trophy,
  Video,
} from "lucide-react";

/**
 * Maps string icon names (from API / JSON data) to Lucide React icon components.
 * This keeps our data layer pure JSON, just like a real backend response.
 */
const ICON_MAP = {
  Award,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calculator,
  Code,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Landmark,
  Laptop,
  Layers,
  Monitor,
  Palette,
  Printer,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Trophy,
  Video,
};

export function getIconByName(iconName, fallback = BookOpen) {
  return ICON_MAP[iconName] || fallback;
}

import { CalendarDays, Globe, LayoutDashboard, Rocket, Smartphone, Sparkles, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconKey } from "@/data/hero-examples";

export const ICONS: Record<IconKey, LucideIcon> = {
  automation: Workflow,
  calendar: CalendarDays,
  globe: Globe,
  phone: Smartphone,
  mvp: Rocket,
  sparkle: Sparkles,
  software: LayoutDashboard,
};

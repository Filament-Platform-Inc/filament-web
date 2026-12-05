import {
  CalendarCheck,
  Clock,
  Ear,
  FileText,
  Hammer,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  PencilRuler,
  PhoneCall,
  Ruler,
  Search,
  ShoppingBag,
  Sparkles,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/content";

const ICONS: Record<IconName, LucideIcon> = {
  clock: Clock,
  ruler: Ruler,
  pin: MapPin,
  zap: Zap,
  calendar: CalendarCheck,
  bag: ShoppingBag,
  file: FileText,
  dashboard: LayoutDashboard,
  users: Users,
  sparkles: Sparkles,
  pencil: PencilRuler,
  message: MessageCircle,
  search: Search,
  ear: Ear,
  hammer: Hammer,
  phone: PhoneCall,
};

/** Decorative stroke icon (spec §7: Lucide, 1.75 stroke, --accent-text). */
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const Cmp = ICONS[name];
  return <Cmp size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" />;
}

/** 40px tile holding an icon, used at the top of cards. */
export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="icon-tile card-icon">
      <Icon name={name} />
    </span>
  );
}

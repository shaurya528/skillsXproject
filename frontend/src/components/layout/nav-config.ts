import { Compass, LayoutDashboard, Plus, Settings, Users, type LucideIcon } from 'lucide-react';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

// Links in the top bar on desktop
export const DESKTOP_NAV: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Discover', icon: Compass },
  { href: '/talent', label: 'Talent', icon: Users },
];

// Tabs in the bottom bar on phones
export const MOBILE_TABS: NavItem[] = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/projects', label: 'Discover', icon: Compass },
  { href: '/projects/new', label: 'New', icon: Plus },
  { href: '/talent', label: 'Talent', icon: Users },
  { href: '/settings', label: 'Profile', icon: Settings },
];

// The link that matches the current address best, so "/projects/new"
// highlights "New" and not also "Discover"
export function getActiveHref(items: NavItem[], pathname: string) {
  const matches = items.filter(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  return matches.sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

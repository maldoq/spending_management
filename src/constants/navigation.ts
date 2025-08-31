import { NavigationItem } from '../types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { icon: "/home.svg", label: "Dashboard", active: true },
  { icon: "/status-up.svg", label: "Insight", active: false },
  { icon: "/document-text.svg", label: "Invoices", active: false },
  { icon: "/box.svg", label: "Products", active: false },
  { icon: "/empty-wallet-change.svg", label: "Reimburse", active: false },
  { icon: "/message.svg", label: "Inbox", active: false },
  { icon: "/message.svg", label: "People & Teams", active: false },
];

export const PREFERENCES_ITEMS: NavigationItem[] = [
  { icon: "/setting.svg", label: "Settings" },
  { icon: "/info-circle.svg", label: "Help & Center" },
  { icon: "/briefcase.svg", label: "Dark Mode", hasSwitch: true },
];
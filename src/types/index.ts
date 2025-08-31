export interface NavigationItem {
  icon: string;
  label: string;
  active?: boolean;
  hasDropdown?: boolean;
  hasSwitch?: boolean;
}

export interface Transaction {
  icon: string;
  iconBg?: string;
  title: string;
  date: string;
  amount: string;
  status: string;
  statusColor: string;
  statusDot: string;
}

export interface CategoryData {
  color: string;
  label: string;
  amount: string;
}

export interface ChartData {
  labels: string[];
  monthLabels: string[];
}

export interface UserProfile {
  name: string;
  avatar: string;
  initials: string;
}
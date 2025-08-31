import React from "react";
import { NavigationItem } from "../../../types";
import { Logo } from "./Logo";
import { NavigationMenu } from "./NavigationMenu";
import { PreferencesMenu } from "./PreferencesMenu";
import { LogoutButton } from "./LogoutButton";

interface SidebarProps {
  navigationItems: NavigationItem[];
  preferencesItems: NavigationItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  navigationItems,
  preferencesItems,
}) => {
  return (
    <aside className="w-[238px] h-full bg-white border-r-[0.83px] border-[#f2f4f6] absolute top-0 left-0">
      <Logo />
      <nav className="px-[13px] pt-[107px]">
        <NavigationMenu items={navigationItems} />
        <PreferencesMenu items={preferencesItems} />
      </nav>
      <LogoutButton />
    </aside>
  );
};
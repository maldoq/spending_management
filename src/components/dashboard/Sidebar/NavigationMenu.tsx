import React from "react";
import { NavigationItem } from "../../../types";

interface NavigationMenuProps {
  items: NavigationItem[];
}

export const NavigationMenu: React.FC<NavigationMenuProps> = ({ items }) => {
  return (
    <div className="mb-[46.67px]">
      <div className="text-secondary-300 text-[11.7px] font-medium mb-5 ml-[13px] [font-family:'Plus_Jakarta_Sans',Helvetica]">
        Main Menu
      </div>
      <div className="space-y-[26.67px]">
        {items.map((item, index) => (
          <div key={index} className="relative">
            {item.active && (
              <div className="absolute inset-0 bg-[#7c5cfc] rounded-[8.33px]" />
            )}
            <div className="relative flex items-center gap-[11.67px] px-[13px] py-[11.67px] cursor-pointer hover:bg-gray-50 transition-colors rounded-[8.33px]">
              <img
                src={item.icon}
                alt={`${item.label} icon`}
                className="w-[18.33px] h-[18.33px]"
              />
              <div
                className={`text-[15px] font-${item.active ? "semibold" : "medium"} ${
                  item.active ? "text-white" : "text-secondary-400"
                } [font-family:'Plus_Jakarta_Sans',Helvetica]`}
              >
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
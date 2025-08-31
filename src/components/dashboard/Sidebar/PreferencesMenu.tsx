import React from "react";
import { NavigationItem } from "../../../types";

interface PreferencesMenuProps {
  items: NavigationItem[];
}

export const PreferencesMenu: React.FC<PreferencesMenuProps> = ({ items }) => {
  return (
    <div>
      <div className="text-secondary-300 text-[11.7px] font-medium mb-5 ml-[13px] [font-family:'Plus_Jakarta_Sans',Helvetica]">
        Preferences
      </div>
      <div className="space-y-[26.67px]">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between px-[13px] cursor-pointer hover:bg-gray-50 transition-colors py-2 rounded-md"
          >
            <div className="flex items-center gap-[11.67px]">
              <img
                src={item.icon}
                alt={`${item.label} icon`}
                className="w-[18.33px] h-[18.33px]"
              />
              <div className="text-secondary-400 text-[15px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
                {item.label}
              </div>
            </div>
            {item.hasSwitch && (
              <div className="relative w-[56.67px] h-[28.33px] bg-[#f6f7f9] rounded-[41.56px] cursor-pointer hover:bg-[#e5e7ea] transition-colors">
                <div className="absolute w-[23px] h-[23px] top-[3px] left-[3px] bg-[#7c5cfc] rounded-[41.56px] transition-transform duration-200" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
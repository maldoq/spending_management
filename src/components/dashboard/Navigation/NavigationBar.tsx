import { ChevronDownIcon } from "lucide-react";
import React from "react";
import { Button } from "../../ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../ui/navigation-menu";
import { NavigationItem } from "../../../types";

interface NavigationBarProps {
  navigationItems: NavigationItem[];
}

export const NavigationBar: React.FC<NavigationBarProps> = ({ navigationItems }) => {
  return (
    <nav className="w-full h-[100px] border-b border-[#ffffff29] relative">
      <div className="flex items-center justify-between h-full px-[120px]">
        <div className="flex items-center gap-[14px]">
          <img className="w-8 h-8" alt="Spend.In Logo" src="/logo.svg" />
          <div className="[font-family:'Space_Grotesk',Helvetica] font-bold text-primary-100 text-2xl tracking-[-0.72px] leading-[19.2px] whitespace-nowrap">
            Spend.In
          </div>
        </div>

        <NavigationMenu>
          <NavigationMenuList className="flex items-center gap-10">
            {navigationItems.map((item, index) => (
              <NavigationMenuItem key={index}>
                {item.hasDropdown ? (
                  <>
                    <NavigationMenuTrigger className="flex items-center gap-1.5 bg-transparent hover:bg-transparent focus:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent font-medium-type-18 font-[number:var(--medium-type-18-font-weight)] text-white text-[length:var(--medium-type-18-font-size)] tracking-[var(--medium-type-18-letter-spacing)] leading-[var(--medium-type-18-line-height)] [font-style:var(--medium-type-18-font-style)] p-0 h-auto">
                      {item.label}
                      <ChevronDownIcon className="w-[18px] h-[18px]" />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="p-4">
                        <p>Dropdown content for {item.label}</p>
                      </div>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <button className="font-medium-type-18 font-[number:var(--medium-type-18-font-weight)] text-white text-[length:var(--medium-type-18-font-size)] tracking-[var(--medium-type-18-letter-spacing)] leading-[var(--medium-type-18-line-height)] [font-style:var(--medium-type-18-font-style)] whitespace-nowrap hover:text-primary-100 transition-colors">
                    {item.label}
                  </button>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-8">
          <button className="font-medium-type-18 font-[number:var(--medium-type-18-font-weight)] text-secondary-200 text-[length:var(--medium-type-18-font-size)] tracking-[var(--medium-type-18-letter-spacing)] leading-[var(--medium-type-18-line-height)] [font-style:var(--medium-type-18-font-style)] whitespace-nowrap hover:text-white transition-colors">
            Login
          </button>

          <Button className="w-[125px] h-[52px] bg-primary-500 hover:bg-primary-500/90 rounded-[30px] px-6 py-[13px] font-semibold-type-16 font-[number:var(--semibold-type-16-font-weight)] text-primary-0 text-[length:var(--semibold-type-16-font-size)] tracking-[var(--semibold-type-16-letter-spacing)] leading-[var(--semibold-type-16-line-height)] [font-style:var(--semibold-type-16-font-style)]">
            Get Demo
          </Button>
        </div>
      </div>
    </nav>
  );
};
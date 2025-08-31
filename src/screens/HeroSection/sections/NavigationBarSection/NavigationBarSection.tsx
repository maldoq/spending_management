import React from "react";
import { NavigationBar } from "../../../../components/dashboard/Navigation/NavigationBar";

const navigationItems = [
  { label: "Products", hasDropdown: true },
  { label: "Benefit", hasDropdown: false },
  { label: "How it Works", hasDropdown: false },
  { label: "Pricing", hasDropdown: false },
  { label: "Company", hasDropdown: true },
];

export const NavigationBarSection = (): JSX.Element => {
  return (
    <NavigationBar navigationItems={navigationItems} />
  );
};

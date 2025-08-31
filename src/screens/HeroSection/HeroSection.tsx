import React from "react";
import { Button } from "../../components/ui/button";
import { DashboardSection } from "./sections/DashboardSection/DashboardSection";
import { NavigationBarSection } from "./sections/NavigationBarSection/NavigationBarSection";

export const HeroSection = (): JSX.Element => {
  return (
    <div className="bg-[#0d121f] flex flex-col w-full min-h-screen relative overflow-hidden">
      <div className="absolute w-[914px] h-[914px] top-[-457px] right-[-457px] rounded-[457px] border-[100px] border-solid border-white opacity-5" />

      <div className="absolute w-[914px] h-[914px] bottom-[-457px] left-[-457px] rounded-[457px] border-[100px] border-solid border-white opacity-5" />

      <div className="absolute w-[887px] h-[887px] top-[-443px] left-[-443px] bg-white rounded-[443.5px] border border-solid blur-[100px] opacity-5" />

      <div className="absolute w-[967px] h-[967px] bottom-[-483px] right-[-483px] bg-white rounded-[483.5px] border border-solid blur-[100px] opacity-5" />

      <NavigationBarSection />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-bold-type-72 font-[number:var(--bold-type-72-font-weight)] text-white text-[length:var(--bold-type-72-font-size)] tracking-[var(--bold-type-72-letter-spacing)] leading-[var(--bold-type-72-line-height)] [font-style:var(--bold-type-72-font-style)] mb-6">
            All your business
            <br />
            expenses in one place.
          </h1>

          <p className="font-regular-type-24 font-[number:var(--regular-type-24-font-weight)] text-secondary-300 text-[length:var(--regular-type-24-font-size)] tracking-[var(--regular-type-24-letter-spacing)] leading-[var(--regular-type-24-line-height)] [font-style:var(--regular-type-24-font-style)] mb-8">
            Your one-stop finance empower platform.
            <br />
            Manage all your business expenses with our supafast app.
          </p>

          <div className="flex items-center justify-center gap-6">
            <Button className="w-[187px] h-[52px] bg-primary-500 hover:bg-primary-500/90 rounded-[30px] font-semibold-type-16 font-[number:var(--semibold-type-16-font-weight)] text-primary-0 text-[length:var(--semibold-type-16-font-size)] tracking-[var(--semibold-type-16-letter-spacing)] leading-[var(--semibold-type-16-line-height)] [font-style:var(--semibold-type-16-font-style)]">
              Get a Free Demo
            </Button>

            <Button className="w-[141px] h-[52px] bg-secondary-500 hover:bg-secondary-500/90 rounded-[30px] font-semibold-type-16 font-[number:var(--semibold-type-16-font-weight)] text-secondary-200 text-[length:var(--semibold-type-16-font-size)] tracking-[var(--semibold-type-16-letter-spacing)] leading-[var(--semibold-type-16-line-height)] [font-style:var(--semibold-type-16-font-style)]">
              See Pricing
            </Button>
          </div>
        </div>
      </main>

      <DashboardSection />
    </div>
  );
};

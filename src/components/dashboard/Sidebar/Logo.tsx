import React from "react";

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-[11px] pt-[33px] pl-12">
      <img src="/logo.svg" alt="Spend.In Logo" className="w-[27px] h-[27px]" />
      <div className="text-black text-xl font-bold [font-family:'Space_Grotesk',Helvetica]">
        Spend.In
      </div>
    </div>
  );
};
import React from "react";

export const LogoutButton: React.FC = () => {
  return (
    <div className="absolute bottom-[60px] left-[27px] flex items-center gap-[11.67px] cursor-pointer hover:opacity-80 transition-opacity">
      <img src="/logout.svg" alt="Logout" className="w-5 h-5" />
      <div className="text-secondary-400 text-[15px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
        Log Out
      </div>
    </div>
  );
};
import { ChevronDownIcon, SearchIcon } from "lucide-react";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Input } from "../../ui/input";
import { UserProfile } from "../../../types";

interface HeaderProps {
  user: UserProfile;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="h-[67px] ml-[238px] bg-white border-b-[0.83px] border-[#f2f4f6] flex items-center px-[27px] justify-between">
      {/* Search Bar */}
      <div className="relative w-[410px]">
        <div className="absolute inset-0 bg-white rounded-[58.33px] border-[0.83px] border-[#c3d4e9] opacity-80" />
        <div className="relative flex items-center h-[37px] px-5">
          <SearchIcon className="w-[18px] h-[18px] text-secondary-400 mr-[42px]" />
          <Input
            placeholder="Search something here"
            className="border-0 bg-transparent p-0 h-auto text-[11.7px] font-medium text-secondary-400 placeholder:text-secondary-400 [font-family:'Plus_Jakarta_Sans',Helvetica]"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-[26px]">
        {/* Notification */}
        <div className="relative">
          <div className="w-[37px] h-[37px] bg-white rounded-[75px] border-[0.83px] border-[#c3d4e9] opacity-80 flex items-center justify-center">
            <img
              src="/notification.svg"
              alt="Notification"
              className="w-5 h-5"
            />
          </div>
          <div className="absolute w-[9px] h-[9px] top-0.5 right-[2px] bg-error-500 rounded-[4.58px]" />
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-[10px]">
          <Avatar className="w-[37px] h-[37px]">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
          <div className="text-secondary-500 text-[13.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            {user.name}
          </div>
          <ChevronDownIcon className="w-[17px] h-[17px]" />
        </div>
      </div>
    </header>
  );
};
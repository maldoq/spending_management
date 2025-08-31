import { MoreHorizontalIcon } from "lucide-react";
import React from "react";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";

interface BalanceCardProps {
  balance: string;
  currency?: string;
  dateRange?: string;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  balance,
  currency = "USD",
  dateRange = "From Jan 01, 2022 to Jan 31, 2022",
}) => {
  return (
    <Card className="w-[283px] h-[226px] bg-white rounded-[8.33px]">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-[20px]">
          <h3 className="text-secondary-500 text-[13.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            Your balance
          </h3>
          <MoreHorizontalIcon className="w-5 h-5 cursor-pointer hover:text-secondary-400 transition-colors" />
        </div>

        <div className="mb-[20px]">
          <div className="text-secondary-500 text-[26.7px] font-bold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            {balance}
          </div>
          <div className="text-secondary-300 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            ( {currency} )
          </div>
        </div>

        <div className="text-secondary-300 text-[10px] font-semibold mb-[20px] [font-family:'Plus_Jakarta_Sans',Helvetica]">
          {dateRange}
        </div>

        <div className="flex gap-[18px]">
          <Button className="flex-1 h-[46px] bg-[#7c5cfc] hover:bg-[#6b4ce6] text-white rounded-[8.33px] text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica] transition-colors">
            <img
              src="/money-recive.svg"
              alt="Top up"
              className="w-[19px] h-[19px] mr-2"
            />
            Top Up
          </Button>
          <Button
            variant="outline"
            className="flex-1 h-[46px] border-[1.67px] border-[#7c5cfc] text-secondary-500 hover:bg-[#7c5cfc] hover:text-white rounded-[8.33px] text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica] transition-colors"
          >
            <img
              src="/money-send.svg"
              alt="Transfer"
              className="w-[19px] h-[19px] mr-2"
            />
            Transfer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
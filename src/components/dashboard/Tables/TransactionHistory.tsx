import { CalendarIcon, ChevronDownIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../ui/card";
import { Transaction } from "../../../types";

interface TransactionHistoryProps {
  transactions: Transaction[];
  dateRange?: string;
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({
  transactions,
  dateRange = "1 Jan - 1 Feb 2022",
}) => {
  return (
    <Card className="w-[605px] h-[272px] bg-white rounded-[8.33px]">
      <CardContent className="p-0">
        <div className="flex items-center justify-between p-5 pb-0">
          <h3 className="text-secondary-500 text-[13.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            Transaction History
          </h3>
          <div className="flex items-center gap-[6.67px] px-[13.33px] py-[6.67px] rounded-[5px] border-[0.83px] border-[#c3d4e9] cursor-pointer hover:bg-gray-50 transition-colors">
            <CalendarIcon className="w-[15px] h-[15px]" />
            <div className="text-secondary-500 text-[10px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
              {dateRange}
            </div>
          </div>
        </div>

        {/* Table Header */}
        <div className="h-[29px] border-t-[0.83px] border-b-[0.83px] border-[#f2f4f6] flex items-center px-5 mt-[37px]">
          <div className="text-secondary-300 text-[10px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
            Transactions
          </div>
          <div className="flex items-center gap-[8.33px] ml-[205px] cursor-pointer hover:text-secondary-500 transition-colors">
            <div className="text-secondary-300 text-[10px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
              Date
            </div>
            <ChevronDownIcon className="w-2.5 h-2.5" />
          </div>
          <div className="flex items-center gap-[8.33px] ml-[122px] cursor-pointer hover:text-secondary-500 transition-colors">
            <div className="text-secondary-300 text-[10px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
              Amount
            </div>
            <ChevronDownIcon className="w-2.5 h-2.5" />
          </div>
          <div className="flex items-center gap-[8.33px] ml-[122px] cursor-pointer hover:text-secondary-500 transition-colors">
            <div className="text-secondary-300 text-[10px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
              Status
            </div>
            <ChevronDownIcon className="w-2.5 h-2.5" />
          </div>
        </div>

        {/* Transaction Rows */}
        <div className="px-[17px] pt-[39px] space-y-[11.67px]">
          {transactions.map((transaction, index) => (
            <div key={index}>
              <div className="flex items-center h-[30px] hover:bg-gray-50 transition-colors rounded-md px-2 py-1 cursor-pointer">
                <div
                  className={`w-[30px] h-[30px] ${
                    transaction.iconBg || ""
                  } rounded-[15px] flex items-center justify-center mr-[8px]`}
                >
                  <img
                    src={transaction.icon}
                    alt={`${transaction.title} icon`}
                    className="w-3.5 h-3.5"
                  />
                </div>
                <div className="text-secondary-500 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica] w-[168px]">
                  {transaction.title}
                </div>
                <div className="text-secondary-500 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica] w-[141px]">
                  {transaction.date}
                </div>
                <div className="text-secondary-500 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica] w-[120px]">
                  {transaction.amount}
                </div>
                <div className="flex items-center">
                  <div
                    className={`inline-flex items-center justify-center p-[3.33px] ${transaction.statusColor} rounded-[58.33px] mr-[7px]`}
                  >
                    <div
                      className={`w-[6.67px] h-[6.67px] ${transaction.statusDot} rounded-[3.33px]`}
                    />
                  </div>
                  <div className="text-secondary-500 text-[10px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
                    {transaction.status}
                  </div>
                </div>
              </div>
              {index < transactions.length - 1 && (
                <img
                  src="/vector-9.svg"
                  alt="Divider"
                  className="w-[554.17px] h-px mt-[11.67px]"
                />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
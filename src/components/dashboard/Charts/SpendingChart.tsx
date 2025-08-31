import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { ChartData } from "../../../types";

interface SpendingChartProps {
  data: ChartData;
  year?: string;
}

export const SpendingChart: React.FC<SpendingChartProps> = ({ 
  data, 
  year = "2024" 
}) => {
  return (
    <Card className="w-[605px] h-[282px] bg-white rounded-[8.33px] overflow-hidden">
      <CardContent className="p-0">
        <div className="flex items-center justify-between p-5 pb-0">
          <h3 className="text-secondary-500 text-[13.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            Spending Statistics
          </h3>
          <div className="flex items-center gap-[20px]">
            <div className="text-secondary-500 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
              {year}
            </div>
            <div className="flex gap-[9px]">
              <Button
                variant="ghost"
                size="sm"
                className="w-5 h-5 p-0 bg-[#f6f7f9] rounded-[5px] hover:bg-[#e5e7ea]"
              >
                <ArrowLeftIcon className="w-2.5 h-2.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-5 h-5 p-0 bg-[#f6f7f9] rounded-[5px] hover:bg-[#e5e7ea]"
              >
                <ArrowRightIcon className="w-2.5 h-2.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Chart Area */}
        <div className="px-5 py-[20px]">
          <div className="relative h-[157px]">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-[142px] flex flex-col justify-between">
              {data.labels.map((label, index) => (
                <div
                  key={index}
                  className="text-[#14171f99] text-[10px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]"
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Grid lines */}
            <div className="absolute left-[37px] top-0 w-[528px] h-[142px]">
              {[7, 39, 70, 102, 134].map((top, index) => (
                <img
                  key={index}
                  src="/vector-9.svg"
                  alt="Grid line"
                  className="absolute w-full h-px"
                  style={{ top: `${top}px` }}
                />
              ))}
            </div>

            {/* Chart */}
            <img
              src="/group-427320548.png"
              alt="Spending chart visualization"
              className="absolute left-14 top-[7px] w-[487px] h-[150px]"
            />

            {/* Expense tooltip */}
            <div className="absolute top-0 left-[183px] w-[91px] h-10">
              <div className="relative w-[127px] h-20 -top-0.5 -left-5 bg-[url(/union.svg)] bg-[100%_100%]">
                <div className="absolute top-[5px] left-9 text-white text-[8.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
                  Expense
                </div>
                <div className="absolute top-[19px] left-9 text-white text-[11.7px] font-normal [font-family:'Plus_Jakarta_Sans',Helvetica]">
                  $15.030
                </div>
              </div>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="flex justify-between mt-[12px] px-[46px]">
            {data.monthLabels.map((month, index) => (
              <div
                key={index}
                className={`text-[10px] font-${
                  month === "Jun" ? "bold" : "semibold"
                } ${
                  month === "Jun"
                    ? "text-[#14171f] bg-[#3232321a] rounded-[3.33px] px-2"
                    : "text-[#14171f99]"
                } [font-family:'Plus_Jakarta_Sans',Helvetica] cursor-pointer hover:bg-[#3232321a] transition-colors`}
              >
                {month}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
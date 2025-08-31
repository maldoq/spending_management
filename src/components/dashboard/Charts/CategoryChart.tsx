import { MoreHorizontalIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../ui/card";
import { CategoryData } from "../../../types";

interface CategoryChartProps {
  categories: CategoryData[];
  totalSpending?: string;
}

export const CategoryChart: React.FC<CategoryChartProps> = ({
  categories,
  totalSpending = "$19,760,00",
}) => {
  return (
    <Card className="w-[283px] h-[488px] bg-white rounded-[8.33px]">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-[20px]">
          <h3 className="text-secondary-500 text-[13.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            Spend by category
          </h3>
          <MoreHorizontalIcon className="w-5 h-5 cursor-pointer hover:text-secondary-400 transition-colors" />
        </div>

        {/* Pie Chart Placeholder */}
        <div className="relative w-[183px] h-[183px] mx-auto mb-[20px]">
          <img
            src="/ellipse-27.svg"
            alt="Chart segment"
            className="absolute inset-0 w-full h-full"
          />
          <img
            src="/ellipse-28.svg"
            alt="Chart segment"
            className="absolute inset-0 w-full h-full"
          />
          <img
            src="/ellipse-29.svg"
            alt="Chart segment"
            className="absolute inset-0 w-full h-full"
          />
          <img
            src="/ellipse-31.svg"
            alt="Chart segment"
            className="absolute inset-0 w-full h-full"
          />
          <img
            src="/ellipse-32.svg"
            alt="Chart segment"
            className="absolute inset-0 w-full h-full"
          />
          <img
            src="/ellipse-33.svg"
            alt="Chart segment"
            className="absolute inset-0 w-full h-full"
          />
        </div>

        {/* Center Text */}
        <div className="text-center mb-[40px]">
          <div className="text-secondary-400 text-[11.7px] font-medium [font-family:'Plus_Jakarta_Sans',Helvetica]">
            Overall Spending
          </div>
          <div className="text-secondary-500 text-xl font-bold [font-family:'Plus_Jakarta_Sans',Helvetica]">
            {totalSpending}
          </div>
        </div>

        {/* Category List */}
        <div className="space-y-[14.17px]">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex items-center justify-between hover:bg-gray-50 transition-colors rounded-md px-2 py-1 cursor-pointer"
            >
              <div className="flex items-center gap-5">
                <div
                  className={`w-2.5 h-2.5 ${category.color} rounded-[58.33px]`}
                />
                <div className="text-secondary-400 text-[10px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
                  {category.label}
                </div>
              </div>
              <div className="text-secondary-500 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
                {category.amount}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
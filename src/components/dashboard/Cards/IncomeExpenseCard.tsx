import React from "react";
import { Card, CardContent } from "../../ui/card";

interface FinancialMetric {
  title: string;
  amount: string;
  currency: string;
  percentage: string;
  percentageColor: string;
  description: string;
  icon: string;
}

interface IncomeExpenseCardProps {
  income: FinancialMetric;
  expense: FinancialMetric;
}

export const IncomeExpenseCard: React.FC<IncomeExpenseCardProps> = ({
  income,
  expense,
}) => {
  const MetricSection: React.FC<{ metric: FinancialMetric }> = ({ metric }) => (
    <div className="flex-1">
      <div className="flex items-center justify-between mb-[16px]">
        <h3 className="text-secondary-500 text-[13.3px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
          {metric.title}
        </h3>
        <div className="w-[35px] h-[35px] bg-[#f6f7f9] rounded-[6.67px] flex items-center justify-center hover:bg-[#e5e7ea] transition-colors cursor-pointer">
          <img
            src={metric.icon}
            alt={`${metric.title} icon`}
            className="w-5 h-5"
          />
        </div>
      </div>
      <div className="mb-[12px]">
        <div className="text-secondary-500 text-[26.7px] font-bold [font-family:'Plus_Jakarta_Sans',Helvetica]">
          {metric.amount}
        </div>
        <div className="text-secondary-300 text-[11.7px] font-semibold [font-family:'Plus_Jakarta_Sans',Helvetica]">
          ( {metric.currency} )
        </div>
      </div>
      <div className="text-[10px] [font-family:'Plus_Jakarta_Sans',Helvetica]">
        <span className={`font-bold ${metric.percentageColor}`}>
          {metric.percentage}
        </span>
        <span className="font-semibold text-[#90a3bf]"> {metric.description}</span>
      </div>
    </div>
  );

  return (
    <Card className="w-[605px] h-[140px] bg-white rounded-[8.33px]">
      <CardContent className="p-5">
        <div className="flex">
          <MetricSection metric={income} />
          {/* Divider */}
          <div className="w-px bg-[#f2f4f6] mx-[20px]" />
          <MetricSection metric={expense} />
        </div>
      </CardContent>
    </Card>
  );
};
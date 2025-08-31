import React from "react";
import { Header } from "../../../../components/dashboard/Header/Header";
import { Sidebar } from "../../../../components/dashboard/Sidebar/Sidebar";
import { SpendingChart } from "../../../../components/dashboard/Charts/SpendingChart";
import { BalanceCard } from "../../../../components/dashboard/Cards/BalanceCard";
import { IncomeExpenseCard } from "../../../../components/dashboard/Cards/IncomeExpenseCard";
import { TransactionHistory } from "../../../../components/dashboard/Tables/TransactionHistory";
import { CategoryChart } from "../../../../components/dashboard/Charts/CategoryChart";
import { useDashboardData } from "../../../../hooks/useDashboardData";
import { NAVIGATION_ITEMS, PREFERENCES_ITEMS } from "../../../../constants/navigation";
import { CHART_DATA } from "../../../../constants/dashboard";

export const DashboardSection = (): JSX.Element => {
  const { 
    transactions, 
    categories, 
    user, 
    balance, 
    totalIncome, 
    totalExpense, 
    loading 
  } = useDashboardData();

  if (loading) {
    return (
      <div className="w-full h-full bg-[#f5f6f8] rounded-[11.79px] overflow-hidden relative flex items-center justify-center">
        <div className="text-secondary-400 text-lg">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#f5f6f8] rounded-[11.79px] overflow-hidden relative">
      <Header user={user} />
      <Sidebar 
        navigationItems={NAVIGATION_ITEMS} 
        preferencesItems={PREFERENCES_ITEMS} 
      />

      {/* Main Content */}
      <main className="ml-[238px] p-[27px] space-y-[20px]">
        {/* Top Row */}
        <div className="flex gap-[20px]">
          <SpendingChart data={CHART_DATA} />
          <BalanceCard balance={balance} />
        </div>

        {/* Middle Row */}
        <IncomeExpenseCard
          income={{
            title: "Total Income",
            amount: totalIncome,
            currency: "USD",
            percentage: "20%",
            percentageColor: "text-[#7fb519]",
            description: "increase compared to last week",
            icon: "/arrow-up.svg",
          }}
          expense={{
            title: "Total Expense",
            amount: totalExpense,
            currency: "USD",
            percentage: "10%",
            percentageColor: "text-[#ff4423]",
            description: "decrease compared to last week",
            icon: "/arrow-down-5.svg",
          }}
        />

        {/* Bottom Row */}
        <div className="flex gap-[20px]">
          <TransactionHistory transactions={transactions} />
          <CategoryChart categories={categories} />
        </div>
      </main>
    </div>
  );
};

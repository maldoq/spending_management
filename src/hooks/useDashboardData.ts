import { useState, useEffect } from 'react';
import { Transaction, CategoryData, UserProfile } from '../types';
import { MOCK_TRANSACTIONS, CATEGORY_DATA } from '../constants/dashboard';

interface DashboardData {
  transactions: Transaction[];
  categories: CategoryData[];
  user: UserProfile;
  balance: string;
  totalIncome: string;
  totalExpense: string;
  loading: boolean;
}

export const useDashboardData = (): DashboardData => {
  const [loading, setLoading] = useState(true);

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return {
    transactions: MOCK_TRANSACTIONS,
    categories: CATEGORY_DATA,
    user: {
      name: "John Cornors",
      avatar: "/rectangle-17.png",
      initials: "JC",
    },
    balance: "$120,435.00",
    totalIncome: "$50,530.00",
    totalExpense: "$19,760.00",
    loading,
  };
};
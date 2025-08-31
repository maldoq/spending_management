import { Transaction, CategoryData, ChartData } from '../types';

export const CHART_DATA: ChartData = {
  labels: ["$15k", "$10k", "$5k", "$1k", "$500"],
  monthLabels: [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Des",
  ],
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    icon: "/bank.svg",
    iconBg: "bg-[#32b8381a]",
    title: "Bank Transfer",
    date: "Jan 01,2022",
    amount: "$2,000.00",
    status: "Completed",
    statusColor: "bg-[#bce4554c]",
    statusDot: "bg-success-600",
  },
  {
    icon: "/group-33696.png",
    iconBg: "",
    title: "Paypal Account",
    date: "Jan 04,2022",
    amount: "$2,000.00",
    status: "Pending",
    statusColor: "bg-[#dba32a24]",
    statusDot: "bg-warning-600",
  },
  {
    icon: "/group-33696-1.png",
    iconBg: "",
    title: "Bank Transfer",
    date: "Jan 06,2022",
    amount: "$2,000.00",
    status: "On Hold",
    statusColor: "bg-[#db27194c]",
    statusDot: "bg-error-600",
  },
];

export const CATEGORY_DATA: CategoryData[] = [
  { color: "bg-[#eb7ca6]", label: "Employees Salary", amount: "$8.000.00" },
  { color: "bg-[#ffacc8]", label: "Material Supplies", amount: "$2.130.00" },
  { color: "bg-[#cc6ff8]", label: "Company tax", amount: "$1.510.00" },
  { color: "bg-[#7c5cfc]", label: "Maintenance system", amount: "$2.245.00" },
  { color: "bg-[#5caffb]", label: "Development System", amount: "$4.385.00" },
  { color: "bg-[#a1a9fe]", label: "Production Tools", amount: "$1.000.00" },
];
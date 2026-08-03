"use client";

import { useState } from "react";
import { Expense } from "@/lib/types";
import SalaryInputForm from "@/components/SalaryInputForm";
import MetricsGrid from "@/components/MetricsGrid";
import ExpenseList from "@/components/ExpenseList";
import TipsDashboard from "@/components/TipsDashboard";

// ——— Demo Data ———
const DEMO_EXPENSES: Expense[] = [
  {
    id: "1",
    category: "dining",
    description: "Bistro Monocle",
    amount: 42.5,
    date: "Today, 1:30 PM",
    overBudget: true,
  },
  {
    id: "2",
    category: "transport",
    description: "Uber Ride",
    amount: 18.2,
    date: "Yesterday",
    overBudget: false,
  },
  {
    id: "3",
    category: "groceries",
    description: "Whole Foods Market",
    amount: 114.85,
    date: "Aug 1",
    overBudget: false,
  },
  {
    id: "4",
    category: "entertainment",
    description: "Netflix Subscription",
    amount: 15.99,
    date: "Aug 1",
    overBudget: false,
  },
  {
    id: "5",
    category: "bills",
    description: "Electric Bill",
    amount: 89.0,
    date: "Jul 31",
    overBudget: false,
  },
];

export default function DashboardPage() {
  const [salary, setSalary] = useState(5000);
  const [expenses, setExpenses] = useState<Expense[]>(DEMO_EXPENSES);

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const handleAddExpense = (newExpense: Omit<Expense, "id">) => {
    const expense: Expense = {
      ...newExpense,
      id: Date.now().toString(),
    };
    setExpenses((prev) => [expense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <div className="px-4 md:px-10 py-8 max-w-[1440px] mx-auto">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h2 className="font-headline text-headline-lg text-on-surface tracking-tight">
          Overview
        </h2>
        <p className="font-body text-body-md text-on-surface-variant mt-1">
          Your financial health at a glance.
        </p>
      </div>

      {/* Salary Input */}
      <div className="mb-8">
        <SalaryInputForm salary={salary} onSalaryChange={setSalary} />
      </div>

      {/* Metrics Grid */}
      <MetricsGrid salary={salary} totalSpent={totalSpent} />

      {/* Lower Section: Expenses + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ExpenseList
          expenses={expenses}
          onAddExpense={handleAddExpense}
          onDeleteExpense={handleDeleteExpense}
        />
        <TipsDashboard salary={salary} expenses={expenses} />
      </div>
    </div>
  );
}

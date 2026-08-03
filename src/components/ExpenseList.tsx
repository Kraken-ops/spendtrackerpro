"use client";

import { useState } from "react";
import { Expense, ExpenseCategory } from "@/lib/types";
import ExpenseItem from "./ExpenseItem";

const CATEGORIES: ExpenseCategory[] = [
  "dining",
  "transport",
  "groceries",
  "entertainment",
  "bills",
  "shopping",
  "health",
  "education",
  "rent",
  "other",
];

interface ExpenseListProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, "id">) => void;
  onDeleteExpense: (id: string) => void;
}

export default function ExpenseList({
  expenses,
  onAddExpense,
  onDeleteExpense,
}: ExpenseListProps) {
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState<ExpenseCategory>("dining");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;

    const today = new Date();
    const dateStr = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

    onAddExpense({
      category,
      description: description.trim(),
      amount: parseFloat(amount),
      date: dateStr,
      overBudget: false,
    });

    setDescription("");
    setAmount("");
    setCategory("dining");
    setShowForm(false);
  };

  return (
    <div className="lg:col-span-2 bg-surface border border-outline-variant rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-headline-md text-on-surface">Recent Spends</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="font-label text-label-md text-primary hover:underline cursor-pointer flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[18px]">
            {showForm ? "close" : "add"}
          </span>
          {showForm ? "Cancel" : "Add Expense"}
        </button>
      </div>

      {/* Add Expense Form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 p-4 bg-surface-container-low rounded-lg border border-outline-variant space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block font-label text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className="w-full bg-input-bg border border-outline-variant rounded-lg px-3 py-2 text-on-surface text-body-sm font-body focus:border-primary focus:ring-1 focus:ring-primary outline-none capitalize"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="capitalize">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-label text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                Description
              </label>
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Bistro Monocle"
                className="w-full bg-input-bg border border-outline-variant rounded-lg px-3 py-2 text-on-surface text-body-sm font-body focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                Amount ($)
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="42.50"
                className="w-full bg-input-bg border border-outline-variant rounded-lg px-3 py-2 text-on-surface text-body-sm font-body focus:border-primary focus:ring-1 focus:ring-primary outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-primary text-on-primary py-2 px-6 rounded-lg font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer"
          >
            Add Expense
          </button>
        </form>
      )}

      {/* Expense Items */}
      <div className="space-y-3">
        {expenses.length === 0 ? (
          <div className="text-center py-12 text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] mb-4 block opacity-30">
              receipt_long
            </span>
            <p className="font-body text-body-md">No expenses yet</p>
            <p className="font-body text-body-sm mt-1">
              Click &quot;Add Expense&quot; to start tracking
            </p>
          </div>
        ) : (
          expenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onDelete={onDeleteExpense}
            />
          ))
        )}
      </div>
    </div>
  );
}

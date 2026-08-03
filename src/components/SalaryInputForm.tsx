"use client";

import { useState } from "react";

interface SalaryInputFormProps {
  salary: number;
  onSalaryChange: (salary: number) => void;
}

export default function SalaryInputForm({ salary, onSalaryChange }: SalaryInputFormProps) {
  const [inputValue, setInputValue] = useState(salary > 0 ? salary.toString() : "");
  const [isEditing, setIsEditing] = useState(salary === 0);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = parseFloat(inputValue);
    if (value > 0) {
      onSalaryChange(value);
      setIsEditing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
  };

  if (!isEditing && salary > 0) {
    return (
      <div className="bg-surface border border-outline-variant rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">payments</span>
            </div>
            <div>
              <p className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                Monthly Salary
              </p>
              <p className="font-headline text-headline-lg text-on-surface tracking-tight">
                ${salary.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="text-primary font-label text-label-md hover:underline cursor-pointer"
          >
            Edit
          </button>
        </div>
        {showSuccess && (
          <div className="mt-4 flex items-center gap-2 text-secondary text-body-sm font-body animate-pulse">
            <span className="material-symbols-outlined text-[16px]">check_circle</span>
            Salary updated successfully
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-surface border border-outline-variant rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-primary text-[24px]">account_balance</span>
        <h3 className="font-headline text-headline-md text-on-surface">Set Your Monthly Salary</h3>
      </div>
      <p className="font-body text-body-sm text-on-surface-variant mb-6">
        Enter your monthly salary to get personalized spending insights and budget recommendations.
      </p>
      <form onSubmit={handleSubmit} className="flex gap-4 items-end">
        <div className="flex-1">
          <label className="block font-label text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">
            Monthly Income
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl font-semibold">
              $
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="5,000.00"
              className="w-full bg-input-bg border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-on-surface text-xl font-headline font-semibold tracking-tight focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-primary text-on-primary py-3 px-8 rounded-lg font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
        >
          Save Salary
        </button>
      </form>
    </div>
  );
}

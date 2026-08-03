// ——— Expense Category Types ———
export type ExpenseCategory =
  | "dining"
  | "transport"
  | "groceries"
  | "entertainment"
  | "bills"
  | "shopping"
  | "health"
  | "education"
  | "rent"
  | "other";

// ——— Category-to-Icon mapping ———
export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  dining: "restaurant",
  transport: "directions_car",
  groceries: "shopping_cart",
  entertainment: "movie",
  bills: "receipt_long",
  shopping: "shopping_bag",
  health: "health_and_safety",
  education: "school",
  rent: "home",
  other: "more_horiz",
};

// ——— Core Data Models ———
export interface Expense {
  id: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  date: string;
  overBudget?: boolean;
}

// ——— API Types ———
export interface AnalyzeRequest {
  salary: number;
  expenses: Expense[];
}

export interface Tip {
  title: string;
  description: string;
  type: "insight" | "warning" | "positive";
}

export interface AnalyzeResponse {
  tips: Tip[];
  summary: string;
  totalSpent: number;
  projectedSavings: number;
}

import { Expense, CATEGORY_ICONS } from "@/lib/types";

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

export default function ExpenseItem({ expense, onDelete }: ExpenseItemProps) {
  const icon = CATEGORY_ICONS[expense.category] || "more_horiz";

  return (
    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg border border-surface-variant hover:border-outline-variant transition-colors group">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-surface-bright flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div>
          <p className="font-body text-body-md font-medium text-on-surface">
            {expense.description}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant capitalize">
            {expense.category} • {expense.date}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-body text-body-md font-medium text-on-surface">
            -${expense.amount.toFixed(2)}
          </p>
          {expense.overBudget && (
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-error-container text-error text-[10px] font-medium tracking-wide uppercase">
              Over budget
            </span>
          )}
        </div>
        <button
          onClick={() => onDelete(expense.id)}
          className="opacity-0 group-hover:opacity-100 text-on-surface-variant hover:text-tertiary-container transition-all cursor-pointer"
          aria-label="Delete expense"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  );
}

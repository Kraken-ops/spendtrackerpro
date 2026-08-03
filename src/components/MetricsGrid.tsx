interface MetricsGridProps {
  salary: number;
  totalSpent: number;
}

export default function MetricsGrid({ salary, totalSpent }: MetricsGridProps) {
  const percentSpent = salary > 0 ? Math.round((totalSpent / salary) * 100) : 0;
  const remaining = salary - totalSpent;
  const projectedSavings = remaining > 0 ? remaining : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {/* Monthly Budget */}
      <div className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-label text-label-md text-on-surface-variant uppercase tracking-wider">
            Monthly Budget
          </h3>
          <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">
            account_balance_wallet
          </span>
        </div>
        <div className="mt-auto">
          <div className="text-[40px] leading-tight font-bold text-on-surface tracking-tight font-headline">
            ${Math.floor(salary).toLocaleString()}
            <span className="text-on-surface-variant text-xl font-normal">
              .{((salary % 1) * 100).toFixed(0).padStart(2, "0")}
            </span>
          </div>
          <div className="w-full bg-surface-container-low rounded-full h-2 mt-4 mb-2">
            <div
              className={`h-2 rounded-full transition-all duration-700 ${
                percentSpent > 90 ? "bg-tertiary-container" : "bg-primary"
              }`}
              style={{ width: `${Math.min(percentSpent, 100)}%` }}
            />
          </div>
          <p className="font-body text-body-sm text-on-surface-variant flex justify-between">
            <span>${totalSpent.toLocaleString("en-US", { minimumFractionDigits: 2 })} Spent</span>
            <span>{percentSpent}%</span>
          </p>
        </div>
      </div>

      {/* Total Spends */}
      <div className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-label text-label-md text-on-surface-variant uppercase tracking-wider">
            Total Spends
          </h3>
          <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-lg">
            trending_down
          </span>
        </div>
        <div className="mt-auto">
          <div className="text-[40px] leading-tight font-bold text-on-surface tracking-tight font-headline">
            ${Math.floor(totalSpent).toLocaleString()}
            <span className="text-on-surface-variant text-xl font-normal">
              .{((totalSpent % 1) * 100).toFixed(0).padStart(2, "0")}
            </span>
          </div>
          <p className="font-body text-body-sm text-secondary flex items-center gap-1 mt-2">
            <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
            12% vs last month
          </p>
        </div>
      </div>

      {/* Projected Savings — AI Glow */}
      <div className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col relative overflow-hidden ai-glow-card">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h3 className="font-label text-label-md text-primary uppercase tracking-wider flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">psychology</span>
            Projected Savings
          </h3>
        </div>
        <div className="mt-auto relative z-10">
          <div className="text-[40px] leading-tight font-bold text-on-surface tracking-tight font-headline">
            ${Math.floor(projectedSavings).toLocaleString()}
            <span className="text-on-surface-variant text-xl font-normal">
              .{((projectedSavings % 1) * 100).toFixed(0).padStart(2, "0")}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant mt-2">
            {projectedSavings > 0
              ? "AI predicts you will save 15% more this month if you maintain current spending velocity."
              : "Set your salary and add expenses to see AI-powered savings projections."}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Expense, Tip } from "@/lib/types";

interface TipsDashboardProps {
  salary: number;
  expenses: Expense[];
}

export default function TipsDashboard({ salary, expenses }: TipsDashboardProps) {
  const [tips, setTips] = useState<Tip[]>([]);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleAnalyze = async () => {
    if (salary <= 0 || expenses.length === 0) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/analyze-expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ salary, expenses }),
      });

      if (!res.ok) throw new Error("Analysis failed");

      const data = await res.json();
      setTips(data.tips || []);
      setSummary(data.summary || "");
      setHasAnalyzed(true);
    } catch (error) {
      console.error("Analysis error:", error);
      setTips([
        {
          title: "Analysis Unavailable",
          description: "Could not connect to the AI service. Please try again later.",
          type: "warning",
        },
      ]);
      setHasAnalyzed(true);
    } finally {
      setIsLoading(false);
    }
  };

  const dotColor = (type: Tip["type"]) => {
    switch (type) {
      case "positive":
        return "bg-secondary";
      case "warning":
        return "bg-tertiary-container";
      default:
        return "bg-primary";
    }
  };

  const canAnalyze = salary > 0 && expenses.length > 0;

  return (
    <div className="bg-surface border border-primary/30 rounded-xl p-6 ai-glow-card flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6 text-primary">
        <span className="material-symbols-outlined text-[24px]">lightbulb</span>
        <h3 className="font-headline text-headline-md">AI Insights</h3>
      </div>

      {/* Tips Content */}
      <div className="space-y-5 flex-grow">
        {!hasAnalyzed && !isLoading && (
          <>
            {/* Default placeholder tips */}
            <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full">
              <h4 className="font-label text-label-md text-on-surface mb-1">
                Smart Budget Analysis
              </h4>
              <p className="font-body text-body-sm text-on-surface-variant">
                Click &quot;Analyze My Spending&quot; to get personalized AI-powered insights about
                your spending patterns and savings opportunities.
              </p>
            </div>
            <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-secondary before:rounded-full">
              <h4 className="font-label text-label-md text-on-surface mb-1">
                Spending Optimization
              </h4>
              <p className="font-body text-body-sm text-on-surface-variant">
                Add your salary and some expenses first, then let AI identify where you can cut
                costs and maximize your savings.
              </p>
            </div>
          </>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <span
              className="material-symbols-outlined text-primary text-[32px] animate-spin"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              sync
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              Analyzing your spending patterns...
            </p>
          </div>
        )}

        {hasAnalyzed && !isLoading && (
          <>
            {summary && (
              <p className="font-body text-body-sm text-on-surface-variant mb-4 pb-4 border-b border-outline-variant">
                {summary}
              </p>
            )}
            {tips.map((tip, i) => (
              <div
                key={i}
                className={`relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full ${
                  "before:" + dotColor(tip.type)
                }`}
                style={{
                  ["--tw-before-bg" as string]: undefined,
                }}
              >
                <div className={`absolute left-0 top-2 w-2 h-2 rounded-full ${dotColor(tip.type)}`} />
                <h4 className="font-label text-label-md text-on-surface mb-1">
                  {tip.title}
                </h4>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {tip.description}
                </p>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={handleAnalyze}
        disabled={!canAnalyze || isLoading}
        className={`w-full mt-6 py-3 px-4 rounded-lg font-label text-label-md flex items-center justify-center gap-2 transition-colors cursor-pointer ${
          canAnalyze && !isLoading
            ? "bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-bright"
            : "bg-surface-container border border-surface-variant text-on-surface-variant cursor-not-allowed opacity-50"
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">
          {isLoading ? "sync" : "auto_awesome"}
        </span>
        {isLoading ? "Analyzing..." : "Analyze My Spending"}
      </button>

      {!canAnalyze && !isLoading && (
        <p className="text-center mt-2 font-body text-label-sm text-on-surface-variant">
          {salary <= 0
            ? "Set your salary first"
            : "Add at least one expense to analyze"}
        </p>
      )}
    </div>
  );
}

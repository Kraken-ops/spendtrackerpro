//import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/analyze-expenses
 *
 * Accepts a salary and list of expenses, returns AI-generated savings tips.
 *
 * Request body:
 * {
 *   salary: number,
 *   expenses: Array<{ category: string, description: string, amount: number }>
 * }
 *
 * TODO: Integrate Gemini API
 * ──────────────────────────────────────────────────────────────────
 * 1. Install the package:
 *    npm install @google/generative-ai
 *
 * 2. Set environment variable:
 *    GEMINI_API_KEY=your_api_key_here
 *
 * 3. Replace the placeholder response below with:
 *
 *    import { GoogleGenerativeAI } from "@google/generative-ai";
 *
 *    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
 *    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
 *
 *    const prompt = `You are a financial advisor AI. Analyze this spending data:
 *      Monthly Salary: $${salary}
 *      Expenses: ${JSON.stringify(expenses)}
 *
 *      Provide 3-5 actionable savings tips. Return as JSON:
 *      {
 *        "tips": [{ "title": "...", "description": "...", "type": "insight|warning|positive" }],
 *        "summary": "...",
 *        "totalSpent": number,
 *        "projectedSavings": number
 *      }`;
 *
 *    const result = await model.generateContent(prompt);
 *    const text = result.response.text();
 *    const data = JSON.parse(text);
 *    return NextResponse.json(data);
 * ──────────────────────────────────────────────────────────────────
 */

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();
//     const { salary, expenses } = body;

//     // ——— Validation ———
//     if (!salary || typeof salary !== "number" || salary <= 0) {
//       return NextResponse.json(
//         { error: "Invalid salary. Must be a positive number." },
//         { status: 400 }
//       );
//     }

//     if (!expenses || !Array.isArray(expenses) || expenses.length === 0) {
//       return NextResponse.json(
//         { error: "Invalid expenses. Must be a non-empty array." },
//         { status: 400 }
//       );
//     }

//     // ——— Calculate basic metrics ———
//     const totalSpent = expenses.reduce(
//       (sum: number, exp: { amount: number }) => sum + exp.amount,
//       0
//     );
//     const percentSpent = Math.round((totalSpent / salary) * 100);
//     const projectedSavings = salary - totalSpent;

//     // ——— Category breakdown ———
//     const categoryTotals: Record<string, number> = {};
//     for (const exp of expenses) {
//       categoryTotals[exp.category] =
//         (categoryTotals[exp.category] || 0) + exp.amount;
//     }

//     const topCategory = Object.entries(categoryTotals).sort(
//       ([, a], [, b]) => b - a
//     )[0];

//     // ——— Placeholder tips (replace with Gemini API) ———
//     const tips = [];

//     // Tip 1: Budget health
//     if (percentSpent > 80) {
//       tips.push({
//         title: "High Spending Alert",
//         description: `You've spent ${percentSpent}% of your monthly salary ($${totalSpent.toFixed(2)} of $${salary.toFixed(2)}). Consider reviewing discretionary expenses to stay within budget.`,
//         type: "warning" as const,
//       });
//     } else {
//       tips.push({
//         title: "Budget On Track",
//         description: `Great job! You've only spent ${percentSpent}% of your monthly budget. You're on pace to save $${projectedSavings.toFixed(2)} this month.`,
//         type: "positive" as const,
//       });
//     }

//     // Tip 2: Top spending category
//     if (topCategory) {
//       const [catName, catAmount] = topCategory;
//       const catPercent = Math.round((catAmount / totalSpent) * 100);
//       tips.push({
//         title: `Top Category: ${catName.charAt(0).toUpperCase() + catName.slice(1)}`,
//         description: `${catPercent}% of your spending ($${catAmount.toFixed(2)}) goes to ${catName}. ${catPercent > 40 ? "This is a significant portion — look for ways to optimize." : "This is a reasonable allocation."}`,
//         type: catPercent > 40 ? ("warning" as const) : ("insight" as const),
//       });
//     }

//     // Tip 3: Savings opportunity
//     tips.push({
//       title: "Savings Opportunity",
//       description:
//         projectedSavings > 0
//           ? `At your current pace, you could save $${projectedSavings.toFixed(2)} this month. Consider setting up automatic transfers to a savings account.`
//           : `You're currently over budget by $${Math.abs(projectedSavings).toFixed(2)}. Review recent expenses and identify items you can cut back on.`,
//       type: projectedSavings > 0 ? ("positive" as const) : ("warning" as const),
//     });

//     // Tip 4: Diversification insight
//     const categoryCount = Object.keys(categoryTotals).length;
//     tips.push({
//       title: "Spending Diversity",
//       description: `Your spending spans ${categoryCount} ${categoryCount === 1 ? "category" : "categories"}. ${categoryCount <= 2 ? "Track more categories for better insights." : "Good variety — this helps identify specific optimization areas."}`,
//       type: "insight" as const,
//     });

//     return NextResponse.json({
//       tips,
//       summary: `Based on your $${salary.toLocaleString()} monthly salary and $${totalSpent.toFixed(2)} in expenses across ${categoryCount} categories, here are your personalized insights.`,
//       totalSpent,
//       projectedSavings,
//     });
//   } catch (error) {
//     console.error("Analyze expenses error:", error);
//     return NextResponse.json(
//       { error: "Failed to analyze expenses." },
//       { status: 500 }
//     );
//   }
// }

import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { salary, expenses } = await req.json();

    if (!salary || typeof salary !== "number" || salary <= 0) {
      return NextResponse.json(
        { error: "Invalid salary. Must be a positive number." },
        { status: 400 }
      );
    }

    if (!expenses || !Array.isArray(expenses) || expenses.length === 0) {
      return NextResponse.json(
        { error: "Invalid expenses. Must be a non-empty array." },
        { status: 400 }
      );
    }

    const totalSpent = expenses.reduce(
      (sum: number, exp: { amount: number }) => sum + exp.amount,
      0
    );

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `You are a financial advisor AI. Analyze this spending data:

Monthly Salary: $${salary}
Total Spent: $${totalSpent.toFixed(2)}
Expenses: ${JSON.stringify(expenses.map((e: { category: string; description: string; amount: number }) => ({ category: e.category, description: e.description, amount: e.amount })))}

Provide 3-5 actionable, personalized savings tips based on the actual expenses above.
Also write a brief 1-2 sentence summary of the user's financial health.

You MUST respond with ONLY valid JSON (no markdown, no code fences) in this exact format:
{
  "tips": [
    { "title": "Short Title", "description": "Detailed actionable advice", "type": "insight" },
    { "title": "Short Title", "description": "Detailed actionable advice", "type": "warning" },
    { "title": "Short Title", "description": "Detailed actionable advice", "type": "positive" }
  ],
  "summary": "Brief overall financial health summary.",
  "totalSpent": ${totalSpent.toFixed(2)},
  "projectedSavings": ${(salary - totalSpent).toFixed(2)}
}

Rules for the "type" field:
- "positive" = good spending habits or encouraging news
- "warning" = overspending or areas of concern
- "insight" = neutral optimization suggestions`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    // Strip markdown code fences if Gemini wraps the response
    let text = response.text ?? "";
    text = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();

    const aiData = JSON.parse(text);
    return NextResponse.json(aiData);

  } catch (error) {
    console.error("Analyze expenses error:", error);
    return NextResponse.json(
      { error: "Failed to analyze expenses." },
      { status: 500 }
    );
  }
}

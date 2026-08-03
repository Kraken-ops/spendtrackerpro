"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", icon: "dashboard", label: "Dashboard" },
  { href: "/calendar", icon: "calendar_month", label: "Calendar" },
  { href: "/analytics", icon: "analytics", label: "Analytics" },
];

const BOTTOM_ITEMS = [
  { href: "/saved", icon: "forum", label: "Saved Chats" },
  { href: "/settings", icon: "settings", label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex bg-surface fixed h-full w-[280px] left-0 top-0 border-r border-outline-variant flex-col py-6 z-50">
      {/* Logo / Brand */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-on-primary-container text-[20px]">
            account_balance_wallet
          </span>
        </div>
        <div>
          <h1 className="font-headline text-headline-md font-bold text-primary">
            SpendTrackerPro
          </h1>
          <p className="font-label text-label-sm text-on-surface-variant">
            Intelligent Finance
          </p>
        </div>
      </div>

      {/* New Expense CTA */}
      <div className="px-4 mb-6">
        <button className="w-full bg-primary text-on-primary py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">add</span>
          New Expense
        </button>
      </div>

      {/* Main Navigation */}
      <ul className="flex flex-col gap-1 flex-grow">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 transition-colors mx-2 rounded-lg ${
                  isActive
                    ? "text-primary border-l-2 border-primary bg-surface-container-high"
                    : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Bottom Section */}
      <div className="mt-auto flex flex-col gap-1 px-2 border-t border-outline-variant pt-4 mx-4">
        <p className="px-4 py-2 font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
          Saved
        </p>
        {BOTTOM_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container transition-colors rounded-lg"
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

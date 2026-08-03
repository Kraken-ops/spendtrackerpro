"use client";

export default function TopBar() {
  return (
    <header className="bg-surface/80 backdrop-blur-md fixed top-0 right-0 w-full md:w-[calc(100%-280px)] h-16 border-b border-outline-variant flex justify-between items-center px-4 md:px-10 z-40">
      {/* Left: Search */}
      <div className="flex-1 flex items-center">
        <div className="relative w-64 hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search expenses..."
            className="w-full bg-input-bg border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-on-surface text-body-sm font-body focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-6">
        <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">notifications</span>
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
          <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
            person
          </span>
        </div>
      </div>
    </header>
  );
}

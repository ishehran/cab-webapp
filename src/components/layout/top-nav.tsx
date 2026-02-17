import Link from "next/link";

import { PageContainer } from "@/components/layout/page-container";

const navItems = [
  { href: "/dashboard", label: "Quests" },
  { href: "/mock-test", label: "Leaderboard" },
  { href: "#", label: "Mentors" },
  { href: "#", label: "Pricing" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-cat-black bg-cat-white">
      <PageContainer className="flex h-[72px] items-center justify-between py-1">
        <Link href="/" className="flex items-center gap-3">
          <div className="brutal-panel flex h-9 w-9 items-center justify-center bg-cat-yellow text-sm font-black">
            <span className="mono">%</span>
          </div>
          <p className="text-2xl font-black tracking-tight text-cat-black">
            CATapult.
          </p>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item, index) => (
            <Link
              key={`${item.href}-${item.label}-${index}`}
              href={item.href}
              className="text-sm font-semibold text-cat-black transition hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="brutal-button btn-white px-5 py-2 text-sm"
          >
            Sign Up
          </button>
          <button
            type="button"
            className="brutal-button btn-black px-5 py-2 text-sm"
          >
            Log In
          </button>
        </div>
      </PageContainer>
    </header>
  );
}

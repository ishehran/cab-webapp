"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { PageContainer } from "@/shared/layout/page-container";

const navItems = [
  { href: "/dashboard", label: "Quests" },
  { href: "/exam", label: "CAT Attempt" },
  { href: "#", label: "Mentors" },
  { href: "#", label: "Pricing" },
];

export function TopNav() {
  const pathname = usePathname();
  const isDashboard = pathname === "/dashboard";
  const isExamRoute = pathname.startsWith("/exam");

  if (isExamRoute) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-cat-black bg-cat-white">
      <PageContainer className="flex h-[72px] items-center justify-between py-1">
        <Link href="/" className="flex items-center gap-1.5">
          <Image
            src="/logo/cat-town-logo-main.png"
            alt="CAT Town logo"
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
            priority
          />
          <div className="flex items-center gap-1">
            <span className="text-2xl font-black tracking-tight text-cat-black">
              CAT
            </span>
            <span className="bg-cat-black px-2.5 py-1 text-2xl font-black leading-none tracking-tight text-cat-white">
              Town
            </span>
          </div>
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

        {isDashboard ? (
          <div className="flex items-center gap-3">
            <div className="border-[3px] border-cat-yellow bg-cat-black px-4 py-1.5 shadow-[3px_3px_0_#4b5563]">
              <p className="mono text-base font-bold text-cat-yellow">$ 2,450 XP</p>
            </div>
            <button
              type="button"
              aria-label="Profile"
              className="brutal-button btn-blue h-10 w-10 rounded-full px-0 py-0 text-sm leading-none"
            >
              JS
            </button>
          </div>
        ) : (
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
        )}
      </PageContainer>
    </header>
  );
}

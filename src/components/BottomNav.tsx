"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/home", label: "홈", icon: "♡" },
  { href: "/fortune", label: "운세", icon: "✦" },
  { href: "/chat", label: "채팅", icon: "…" },
  { href: "/my", label: "나", icon: "☆" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm safe-bottom z-50 px-3 pb-2">
      <div className="grid grid-cols-4 rounded-[28px] border border-white/70 bg-white/85 px-2 py-2 shadow-xl shadow-pink-100/80 backdrop-blur-xl">
        {NAV.map(({ href, label, icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-[20px] py-2 text-[11px] font-black transition-all ${
                active ? "bg-primary text-white shadow-lg shadow-pink-200/70" : "text-muted"
              }`}
            >
              <span className="text-sm leading-none">{icon}</span>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

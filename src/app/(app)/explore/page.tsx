"use client";

import Link from "next/link";
import { useState } from "react";
import { PROFILES, COMPATIBILITY } from "@/lib/mock-data";
import OhaengBar from "@/components/OhaengBar";

export default function ExplorePage() {
  const [index, setIndex] = useState(0);
  const [animation, setAnimation] = useState<"" | "left" | "right">("");

  const current = PROFILES[index % PROFILES.length];
  const next = PROFILES[(index + 1) % PROFILES.length];
  const compat = COMPATIBILITY[current.id];

  const handleSwipe = (dir: "left" | "right") => {
    setAnimation(dir);
    setTimeout(() => {
      setIndex((i) => i + 1);
      setAnimation("");
    }, 300);
  };

  return (
    <main className="w-full max-w-sm mx-auto flex flex-col h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 flex-shrink-0">
        <h1 className="text-ink text-xl font-bold">탐색</h1>
        <button className="flex items-center gap-1.5 text-sm text-muted border border-paper-dark rounded-xl px-3 py-1.5">
          🎛️ 필터
        </button>
      </div>

      {/* Card stack */}
      <div className="flex-1 flex flex-col px-4 gap-4 overflow-hidden">
        <div className="relative flex-1">
          {/* Background card (next) */}
          <div className="absolute inset-0 scale-95 origin-bottom rounded-3xl overflow-hidden bg-secondary/30">
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl opacity-30">👤</span>
            </div>
          </div>

          {/* Main card */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden bg-white shadow-lg transition-all duration-300"
            style={{
              transform:
                animation === "left"
                  ? "translateX(-120%) rotate(-15deg)"
                  : animation === "right"
                  ? "translateX(120%) rotate(15deg)"
                  : "translateX(0) rotate(0deg)",
              opacity: animation ? 0 : 1,
            }}
          >
            {/* Photo area */}
            <div className="relative h-2/3 bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center">
              <span className="text-7xl">👤</span>

              {/* Compat badge */}
              {compat && (
                <div className="absolute top-4 right-4 bg-primary text-white rounded-xl px-3 py-1.5">
                  <p className="text-xs font-medium opacity-80">궁합</p>
                  <p className="text-xl font-bold leading-none">{compat.score}점</p>
                </div>
              )}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Name over photo */}
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-bold text-xl">{current.name}</p>
                <p className="text-white/80 text-sm">{current.age}세 · {current.location}</p>
              </div>
            </div>

            {/* Card bottom */}
            <div className="h-1/3 p-4 overflow-y-auto">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold">
                  {current.iljuHanja}
                </span>
                <span className="text-sm text-ink font-medium">{current.tagline}</span>
              </div>
              <div className="text-xs text-muted mb-3">{current.bio}</div>
              <OhaengBar ohaeng={current.ohaeng} />
            </div>
          </div>
        </div>

        {/* Swipe buttons */}
        <div className="flex items-center justify-center gap-6 pb-4 flex-shrink-0">
          <button
            onClick={() => handleSwipe("left")}
            className="w-14 h-14 rounded-full bg-white shadow-md border border-paper-dark flex items-center justify-center text-xl transition-transform active:scale-90"
          >
            ✕
          </button>
          <Link
            href={`/chat/${current.id}`}
            className="w-14 h-14 rounded-full bg-white shadow-md border border-paper-dark flex items-center justify-center text-xl transition-transform active:scale-90"
          >
            💬
          </Link>
          <button
            onClick={() => handleSwipe("right")}
            className="w-14 h-14 rounded-full bg-primary shadow-md flex items-center justify-center text-white text-xl transition-transform active:scale-90"
          >
            ♥
          </button>
        </div>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SajuCard from "@/components/SajuCard";
import { MY_PROFILE } from "@/lib/mock-data";

export default function SignupDonePage() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <div className="w-full max-w-sm mx-auto flex flex-col flex-1 px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/signup/saju" className="text-muted text-sm">← 뒤로</Link>
          <div className="flex gap-1.5">
            <span className="w-6 h-1.5 rounded-full bg-primary" />
            <span className="w-6 h-1.5 rounded-full bg-primary" />
            <span className="w-6 h-1.5 rounded-full bg-primary" />
          </div>
          <span className="text-muted text-sm">3/3</span>
        </div>

        <div className="text-center mb-6">
          <span className="text-3xl">✨</span>
          <h2 className="text-ink text-xl font-bold mt-2">당신의 사주 카드예요</h2>
          <p className="text-muted text-sm mt-1">이 카드로 인연을 찾아드릴게요</p>
        </div>

        {/* Saju card with reveal animation */}
        <div
          className="transition-all duration-700"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0) scale(1)" : "translateY(20px) scale(0.96)",
          }}
        >
          <SajuCard profile={MY_PROFILE} />
        </div>

        {/* Love style */}
        <div
          className="mt-6 bg-white rounded-2xl p-5 shadow-sm transition-all duration-700 delay-300"
          style={{ opacity: revealed ? 1 : 0, transform: revealed ? "translateY(0)" : "translateY(10px)" }}
        >
          <h3 className="text-ink font-bold mb-3">내 연애 스타일</h3>
          <ul className="space-y-2">
            {MY_PROFILE.loveStyle.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink/80">
                <span className="text-primary mt-0.5">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="mt-4 bg-primary/5 rounded-2xl p-4 transition-all duration-700 delay-500"
          style={{ opacity: revealed ? 1 : 0 }}
        >
          <p className="text-muted text-xs text-center">
            잘 맞는 유형{" "}
            <span className="text-primary font-bold">{MY_PROFILE.goodMatch.join(" · ")}</span>
            인 분들을 우선 추천해드려요
          </p>
        </div>

        <Link
          href="/home"
          className="w-full py-4 rounded-2xl font-bold text-base mt-8 bg-primary text-white text-center block"
        >
          인연 찾으러 가기 →
        </Link>
      </div>
    </main>
  );
}

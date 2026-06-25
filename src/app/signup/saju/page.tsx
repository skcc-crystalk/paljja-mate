"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const HOURS = ["모름", "자시(0)", "축시(2)", "인시(4)", "묘시(6)", "진시(8)", "사시(10)", "오시(12)", "미시(14)", "신시(16)", "유시(18)", "술시(20)", "해시(22)"];

export default function SignupSajuPage() {
  const router = useRouter();
  const [year, setYear] = useState("1995");
  const [month, setMonth] = useState("03");
  const [day, setDay] = useState("15");
  const [hour, setHour] = useState("모름");

  const years = Array.from({ length: 60 }, (_, i) => String(1966 + i));
  const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <div className="w-full max-w-sm mx-auto flex flex-col flex-1 px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/signup/info" className="text-muted text-sm">← 뒤로</Link>
          <div className="flex gap-1.5">
            <span className="w-6 h-1.5 rounded-full bg-primary" />
            <span className="w-6 h-1.5 rounded-full bg-primary" />
            <span className="w-6 h-1.5 rounded-full bg-paper-dark" />
          </div>
          <span className="text-muted text-sm">2/3</span>
        </div>

        <h2 className="text-ink text-xl font-bold mb-1">사주를 입력해주세요</h2>
        <p className="text-muted text-sm mb-8">생년월일시로 운명을 분석해요</p>

        <div className="space-y-6 flex-1">
          {/* Birth date */}
          <div>
            <label className="text-ink text-sm font-medium block mb-2">생년월일</label>
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1">
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="bg-white border border-paper-dark rounded-xl px-3 py-3 text-ink text-sm focus:outline-none focus:border-primary text-center"
                >
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
                <span className="text-center text-muted text-xs">년</span>
              </div>
              <div className="flex flex-col gap-1">
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="bg-white border border-paper-dark rounded-xl px-3 py-3 text-ink text-sm focus:outline-none focus:border-primary text-center"
                >
                  {months.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
                <span className="text-center text-muted text-xs">월</span>
              </div>
              <div className="flex flex-col gap-1">
                <select
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="bg-white border border-paper-dark rounded-xl px-3 py-3 text-ink text-sm focus:outline-none focus:border-primary text-center"
                >
                  {days.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                <span className="text-center text-muted text-xs">일</span>
              </div>
            </div>
          </div>

          {/* Birth hour */}
          <div>
            <label className="text-ink text-sm font-medium block mb-2">태어난 시간</label>
            <select
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="w-full bg-white border border-paper-dark rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-primary"
            >
              {HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>

          {/* Info box */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
            <div className="flex gap-2">
              <span className="text-primary">💡</span>
              <div>
                <p className="text-ink text-sm font-medium mb-1">태어난 시간을 모른다면?</p>
                <p className="text-muted text-xs leading-relaxed">
                  시(時)를 &apos;모름&apos;으로 설정하면 연·월·일 3주만으로 사주를 분석해요.
                  나중에 알게 되면 언제든 수정 가능해요.
                </p>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-4">
            <p className="text-muted text-xs mb-1">입력 중인 생년월일시</p>
            <p className="text-ink font-bold text-lg">
              {year}년 {month}월 {day}일{hour !== "모름" ? ` ${hour}` : ""}
            </p>
          </div>
        </div>

        <button
          onClick={() => router.push("/signup/done")}
          className="w-full py-4 rounded-2xl font-bold text-base mt-8 bg-primary text-white"
        >
          내 사주 분석하기 →
        </button>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import SajuCard from "@/components/SajuCard";
import { calculateManselyeokSaju, Pillar } from "@/lib/mock-saju";

const years = Array.from({ length: 61 }, (_, i) => 1966 + i);
const months = Array.from({ length: 12 }, (_, i) => i + 1);
const days = Array.from({ length: 31 }, (_, i) => i + 1);
const hours = [
  { label: "시간 모름", value: "" },
  { label: "자시 00:00", value: "0" },
  { label: "축시 02:00", value: "2" },
  { label: "인시 04:00", value: "4" },
  { label: "묘시 06:00", value: "6" },
  { label: "진시 08:00", value: "8" },
  { label: "사시 10:00", value: "10" },
  { label: "오시 12:00", value: "12" },
  { label: "미시 14:00", value: "14" },
  { label: "신시 16:00", value: "16" },
  { label: "유시 18:00", value: "18" },
  { label: "술시 20:00", value: "20" },
  { label: "해시 22:00", value: "22" },
];

export default function SajuTestPage() {
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(3);
  const [day, setDay] = useState(15);
  const [hour, setHour] = useState("");
  const [gender, setGender] = useState<"male" | "female">("female");

  const result = useMemo(
    () =>
      calculateManselyeokSaju({
        year,
        month,
        day,
        hour: hour === "" ? null : Number(hour),
        gender,
      }),
    [day, gender, hour, month, year],
  );

  return (
    <main className="w-full max-w-sm mx-auto px-4 pb-6 kitsch-bg min-h-screen">
      <div className="flex items-center justify-between py-5">
        <Link href="/my" className="sticker px-3 py-2 text-xs font-black text-muted">← 나</Link>
        <h1 className="gradient-text text-xl font-black">만세력 테스트</h1>
      </div>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-muted text-xs font-bold">manselyeok lab</p>
            <h2 className="text-ink text-lg font-black mt-1">생년월일시 입력</h2>
          </div>
          <span className="tape px-3 py-1 text-xs font-black">MVP</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <label className="block">
            <span className="text-muted text-[11px] font-bold block mb-1">년</span>
            <select
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
              className="w-full rounded-[18px] border border-paper-dark bg-white px-3 py-3 text-sm font-black text-ink outline-none"
            >
              {years.map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-muted text-[11px] font-bold block mb-1">월</span>
            <select
              value={month}
              onChange={(event) => setMonth(Number(event.target.value))}
              className="w-full rounded-[18px] border border-paper-dark bg-white px-3 py-3 text-sm font-black text-ink outline-none"
            >
              {months.map((value) => (
                <option key={value} value={value}>{String(value).padStart(2, "0")}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-muted text-[11px] font-bold block mb-1">일</span>
            <select
              value={day}
              onChange={(event) => setDay(Number(event.target.value))}
              className="w-full rounded-[18px] border border-paper-dark bg-white px-3 py-3 text-sm font-black text-ink outline-none"
            >
              {days.map((value) => (
                <option key={value} value={value}>{String(value).padStart(2, "0")}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <label className="block">
            <span className="text-muted text-[11px] font-bold block mb-1">태어난 시간</span>
            <select
              value={hour}
              onChange={(event) => setHour(event.target.value)}
              className="w-full rounded-[18px] border border-paper-dark bg-white px-3 py-3 text-sm font-black text-ink outline-none"
            >
              {hours.map((item) => (
                <option key={item.label} value={item.value}>{item.label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-muted text-[11px] font-bold block mb-1">성별</span>
            <select
              value={gender}
              onChange={(event) => setGender(event.target.value as "male" | "female")}
              className="w-full rounded-[18px] border border-paper-dark bg-white px-3 py-3 text-sm font-black text-ink outline-none"
            >
              <option value="female">여성</option>
              <option value="male">남성</option>
            </select>
          </label>
        </div>

        <div className="rounded-[22px] bg-paper px-4 py-3">
          <p className="text-primary text-xs font-black mb-1">계산 방식</p>
          <p className="text-muted text-xs font-bold leading-relaxed">
            양력/KST 기준 만세력 MVP예요. 연주는 입춘, 월주는 12절기 경계, 일주는 60갑자 순환, 시주는 태어난 시간으로 계산해요.
          </p>
        </div>
      </section>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-muted text-xs font-bold">four pillars</p>
            <h2 className="text-ink font-black text-base mt-1">사주팔자</h2>
          </div>
          <span className="sticker px-3 py-1 text-xs font-black text-primary">
            {result.pillars.day.hanja}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <PillarTile label="연주" pillar={result.pillars.year} />
          <PillarTile label="월주" pillar={result.pillars.month} />
          <PillarTile label="일주" pillar={result.pillars.day} highlight />
          <PillarTile label="시주" pillar={result.pillars.hour} />
        </div>
      </section>

      <section className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">일간 요약</h2>
          <span className="sticker px-3 py-1 text-xs font-black text-primary">
            {result.iljuHanja}
          </span>
        </div>
        <SajuCard profile={result} />
      </section>

      <section className="soft-card p-4">
        <h2 className="text-ink font-black text-base mb-3">일간 기반 성향</h2>
        <div className="space-y-2">
          {result.loveStyle.map((style) => (
            <div key={style} className="rounded-[20px] bg-white px-4 py-3 text-sm font-bold text-muted">
              {style}
            </div>
          ))}
        </div>
      </section>

      <section className="soft-card p-4 mt-5">
        <h2 className="text-ink font-black text-base mb-3">계산 기준</h2>
        <p className="rounded-[20px] bg-white px-4 py-3 text-xs font-bold leading-relaxed text-muted">
          {result.basis}
        </p>
        <div className="mt-2 space-y-2">
          {result.notices.map((notice) => (
            <p key={notice} className="rounded-[20px] bg-paper px-4 py-3 text-xs font-bold leading-relaxed text-muted">
              {notice}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}

function PillarTile({ label, pillar, highlight = false }: { label: string; pillar: Pillar | null; highlight?: boolean }) {
  return (
    <div className={`rounded-[22px] px-2 py-3 text-center ${highlight ? "bg-primary text-white" : "bg-white text-ink"}`}>
      <p className={`text-[10px] font-black mb-1 ${highlight ? "text-white/70" : "text-muted"}`}>{label}</p>
      <p className="text-xl font-black leading-none">{pillar?.hanja ?? "時?"}</p>
      <p className={`mt-2 min-h-8 text-[10px] font-bold leading-tight ${highlight ? "text-white/75" : "text-muted"}`}>
        {pillar?.label ?? "시간 미상"}
      </p>
    </div>
  );
}

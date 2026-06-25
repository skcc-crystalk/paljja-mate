"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import SajuCard from "@/components/SajuCard";
import { calculateMockSaju } from "@/lib/mock-saju";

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
      calculateMockSaju({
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
        <h1 className="gradient-text text-xl font-black">사주 테스트</h1>
      </div>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-muted text-xs font-bold">mock saju lab</p>
            <h2 className="text-ink text-lg font-black mt-1">생년월일시 입력</h2>
          </div>
          <span className="tape px-3 py-1 text-xs font-black">테스트용</span>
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
          <p className="text-primary text-xs font-black mb-1">중요</p>
          <p className="text-muted text-xs font-bold leading-relaxed">
            이 화면은 목업 계산기예요. 실제 만세력, 절기, 음력 보정은 아직 적용되지 않았고 입력값에 따라 결과가 바뀌는 테스트용 로직입니다.
          </p>
        </div>
      </section>

      <section className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">테스트 결과</h2>
          <span className="sticker px-3 py-1 text-xs font-black text-primary">
            {result.iljuHanja}
          </span>
        </div>
        <SajuCard profile={result} />
      </section>

      <section className="soft-card p-4">
        <h2 className="text-ink font-black text-base mb-3">연애 성향 목업</h2>
        <div className="space-y-2">
          {result.loveStyle.map((style) => (
            <div key={style} className="rounded-[20px] bg-white px-4 py-3 text-sm font-bold text-muted">
              {style}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

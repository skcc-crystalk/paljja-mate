"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const REGIONS = ["서울", "경기", "인천", "부산", "대구", "대전", "광주", "울산", "세종", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주"];

export default function SignupInfoPage() {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "">("");
  const [interest, setInterest] = useState<"male" | "female" | "both" | "">("");
  const [region, setRegion] = useState("서울");

  const canProceed = nickname.trim().length > 0 && gender !== "" && interest !== "";

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <div className="w-full max-w-sm mx-auto flex flex-col flex-1 px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="text-muted text-sm">← 뒤로</Link>
          <div className="flex gap-1.5">
            <span className="w-6 h-1.5 rounded-full bg-primary" />
            <span className="w-6 h-1.5 rounded-full bg-paper-dark" />
            <span className="w-6 h-1.5 rounded-full bg-paper-dark" />
          </div>
          <span className="text-muted text-sm">1/3</span>
        </div>

        <h2 className="text-ink text-xl font-bold mb-1">기본 정보를 입력해주세요</h2>
        <p className="text-muted text-sm mb-8">나중에 수정할 수 있어요</p>

        <div className="space-y-6 flex-1">
          {/* Nickname */}
          <div>
            <label className="text-ink text-sm font-medium block mb-2">닉네임</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="사용할 닉네임을 입력해주세요"
              maxLength={10}
              className="w-full bg-white border border-paper-dark rounded-xl px-4 py-3 text-ink placeholder:text-muted/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-ink text-sm font-medium block mb-2">성별</label>
            <div className="grid grid-cols-2 gap-3">
              {[{ val: "male", label: "남성" }, { val: "female", label: "여성" }].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setGender(val as "male" | "female")}
                  className={`py-3 rounded-xl border font-medium transition-all ${
                    gender === val
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-paper-dark text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Interest */}
          <div>
            <label className="text-ink text-sm font-medium block mb-2">관심 있는 성별</label>
            <div className="grid grid-cols-3 gap-2">
              {[{ val: "male", label: "남성" }, { val: "female", label: "여성" }, { val: "both", label: "모두" }].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setInterest(val as "male" | "female" | "both")}
                  className={`py-3 rounded-xl border font-medium text-sm transition-all ${
                    interest === val
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-paper-dark text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Region */}
          <div>
            <label className="text-ink text-sm font-medium block mb-2">지역</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-white border border-paper-dark rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-primary transition-colors"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={() => canProceed && router.push("/signup/saju")}
          disabled={!canProceed}
          className={`w-full py-4 rounded-2xl font-bold text-base mt-8 transition-all ${
            canProceed ? "bg-primary text-white" : "bg-paper-dark text-muted"
          }`}
        >
          다음 →
        </button>
      </div>
    </main>
  );
}

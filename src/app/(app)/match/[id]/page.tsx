import Link from "next/link";
import { notFound } from "next/navigation";
import { PROFILES, COMPATIBILITY, MY_PROFILE } from "@/lib/mock-data";

const COLOR_MAP = {
  green: "text-green-600 bg-green-50 border-green-200",
  yellow: "text-yellow-600 bg-yellow-50 border-yellow-200",
  red: "text-red-600 bg-red-50 border-red-200",
};

export default async function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = PROFILES.find((p) => p.id === id);
  const compat = COMPATIBILITY[id];

  if (!profile || !compat) notFound();

  const scoreColor =
    compat.score >= 85 ? "text-green-500" : compat.score >= 70 ? "text-yellow-500" : "text-red-500";

  return (
    <main className="w-full max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-paper-dark">
        <Link href="/explore" className="text-muted text-sm">←</Link>
        <h1 className="text-ink font-bold">궁합 리포트</h1>
      </div>

      <div className="px-5 py-6 space-y-6">
        {/* Score hero */}
        <div className="flex items-center justify-center gap-4">
          {/* Me */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
              <span className="text-3xl">👤</span>
            </div>
            <span className="text-xs text-muted">{MY_PROFILE.iljuHanja}</span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-1">
            <div className={`text-4xl font-bold ${scoreColor}`}>{compat.score}</div>
            <div className="text-muted text-xs">궁합 점수</div>
            <div className="flex">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={i < Math.round(compat.score / 20) ? "text-accent text-sm" : "text-paper-dark text-sm"}>★</span>
              ))}
            </div>
          </div>

          {/* Partner */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
              <span className="text-3xl">👤</span>
            </div>
            <span className="text-xs text-muted">{profile.iljuHanja}</span>
          </div>
        </div>

        {/* Summary */}
        <div className={`rounded-xl border p-4 ${COLOR_MAP[compat.summaryColor]}`}>
          <p className="text-sm font-medium">{compat.summary}</p>
        </div>

        {/* Detail scores */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-paper-dark/50">
          <h3 className="text-ink font-bold mb-4">궁합 세부 분석</h3>
          <div className="space-y-3">
            {compat.detail.map(({ label, score }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-ink">{label}</span>
                  <span className="text-primary font-bold">{score}%</span>
                </div>
                <div className="h-2 bg-paper-dark rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Good points */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-paper-dark/50">
          <h3 className="text-ink font-bold mb-3">✅ 잘 맞는 점</h3>
          <ul className="space-y-2">
            {compat.goodPoints.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink/80">
                <span className="text-green-500 mt-0.5 flex-shrink-0">•</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Care points */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-paper-dark/50">
          <h3 className="text-ink font-bold mb-3">⚠️ 주의할 점</h3>
          <ul className="space-y-2">
            {compat.carePoints.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink/80">
                <span className="text-yellow-500 mt-0.5 flex-shrink-0">•</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Icebreaker */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span>💬</span>
            <h3 className="text-ink font-bold text-sm">AI 추천 대화 주제</h3>
          </div>
          <p className="text-ink/80 text-sm italic">"{compat.icebreaker}"</p>
        </div>

        {/* CTA */}
        <Link
          href={`/chat/${id}`}
          className="w-full py-4 rounded-2xl font-bold text-base bg-primary text-white text-center block"
        >
          {profile.name}님에게 말 걸기 →
        </Link>
      </div>
    </main>
  );
}

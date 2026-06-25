import Link from "next/link";
import { notFound } from "next/navigation";
import { PROFILES, COMPATIBILITY, MY_PROFILE, WEEKLY_MATCHING } from "@/lib/mock-data";
import OhaengBar from "@/components/OhaengBar";

const COLOR_MAP = {
  green: "text-green-700 bg-green-50 border-green-100",
  yellow: "text-yellow-700 bg-yellow-50 border-yellow-100",
  red: "text-red-700 bg-red-50 border-red-100",
};

export default async function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = PROFILES.find((p) => p.id === id);
  const compat = COMPATIBILITY[id];

  if (!profile || !compat) notFound();

  return (
    <main className="w-full max-w-sm mx-auto px-4 pb-6 kitsch-bg min-h-screen">
      <div className="flex items-center justify-between py-5">
        <Link href="/home" className="sticker px-3 py-2 text-xs font-black text-muted">← 홈</Link>
        <h1 className="gradient-text text-xl font-black">매칭 카드</h1>
      </div>

      <section className="overflow-hidden rounded-[34px] bg-white shadow-xl shadow-pink-200/60 mb-5">
        <div className="relative h-80 gradient-main flex items-end">
          <div className="absolute left-5 top-5 rounded-full bg-white/25 px-3 py-1 text-xs font-black text-white rotate-[-4deg]">
            matched
          </div>
          <div className="absolute right-5 top-5 rounded-[22px] bg-white/90 px-4 py-3 shadow-lg shadow-pink-200/70 rotate-3">
            <p className="text-[10px] text-muted font-black">궁합</p>
            <p className="text-primary text-3xl font-black leading-none">{compat.score}</p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <div className="relative z-10 p-5 text-white">
            <p className="text-3xl font-black">{profile.name}</p>
            <p className="text-white/85 text-sm font-bold mt-1">{profile.age}세 · {profile.location}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black">{profile.iljuHanja}</span>
              <span className="text-sm font-bold">{profile.tagline}</span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className={`rounded-[24px] border p-4 mb-4 ${COLOR_MAP[compat.summaryColor]}`}>
            <p className="text-sm font-bold leading-relaxed">{compat.summary}</p>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-ink text-sm font-black">상대 오행</h2>
              <span className="sticker px-3 py-1 text-xs font-black text-secondary">{profile.ilju}</span>
            </div>
            <OhaengBar ohaeng={profile.ohaeng} />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="rounded-[22px] bg-primary py-3 text-center text-sm font-black text-white shadow-lg shadow-pink-200/80"
            >
              호감 표시
            </button>
            <Link
              href="/home"
              className="rounded-[22px] border border-primary/20 bg-white py-3 text-center text-sm font-black text-primary"
            >
              나중에 보기
            </Link>
          </div>
          <div className="mt-3 rounded-[22px] bg-paper px-4 py-3">
            <p className="text-primary text-xs font-black mb-1">{WEEKLY_MATCHING.cycle} 매칭 규칙</p>
            <p className="text-muted text-xs font-bold leading-relaxed">
              {WEEKLY_MATCHING.rule} 마감은 {WEEKLY_MATCHING.likeDeadline}까지예요.
            </p>
          </div>
        </div>
      </section>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-ink font-black">궁합 세부 분석</h2>
          <span className="tape px-3 py-1 text-xs font-black">with {MY_PROFILE.iljuHanja}</span>
        </div>
        <div className="space-y-3">
          {compat.detail.map(({ label, score }) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-ink font-bold">{label}</span>
                <span className="text-primary font-black">{score}%</span>
              </div>
              <div className="h-2.5 bg-paper-dark/70 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-700"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 mb-5">
        <div className="soft-card p-4">
          <h3 className="text-ink font-black mb-3">잘 맞는 점</h3>
          <ul className="space-y-2">
            {compat.goodPoints.map((p) => (
              <li key={p} className="text-sm text-muted font-bold leading-relaxed">
                <span className="text-primary mr-1">♡</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="soft-card p-4">
          <h3 className="text-ink font-black mb-3">조심할 점</h3>
          <ul className="space-y-2">
            {compat.carePoints.map((p) => (
              <li key={p} className="text-sm text-muted font-bold leading-relaxed">
                <span className="text-secondary mr-1">✦</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="soft-card p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-ink font-black text-sm">추천 대화 주제</h3>
          <span className="sticker px-3 py-1 text-xs font-black text-primary">AI pick</span>
        </div>
        <p className="text-muted text-sm font-bold leading-relaxed">&quot;{compat.icebreaker}&quot;</p>
      </section>
    </main>
  );
}

import Link from "next/link";
import { PROFILES, DAILY_FORTUNE, COMPATIBILITY, MY_PROFILE } from "@/lib/mock-data";

const STARS = (n: number) =>
  Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < n ? "text-accent" : "text-paper-dark"}>★</span>
  ));

export default function HomePage() {
  const todayMatch = PROFILES[1]; // 지민 - 궁합 94점
  const viewers = PROFILES;

  return (
    <main className="w-full max-w-sm mx-auto px-4 pb-6">
      {/* Top bar */}
      <div className="flex items-center justify-between py-5">
        <span className="text-ink text-xl font-bold tracking-wide">팔자메이트</span>
        <div className="flex items-center gap-3">
          <button className="text-2xl">🔔</button>
          <Link href="/my" className="text-2xl">👤</Link>
        </div>
      </div>

      {/* Daily fortune banner */}
      <div className="bg-secondary rounded-2xl p-4 mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 select-none pointer-events-none">
          <span className="text-8xl text-white font-bold">運</span>
        </div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-white/50 text-xs">{DAILY_FORTUNE.date}</p>
              <p className="text-accent font-bold">{DAILY_FORTUNE.ilggan}</p>
            </div>
            <div className="text-right">
              <p className="text-white/50 text-xs mb-0.5">내 연애운</p>
              <div className="flex">{STARS(DAILY_FORTUNE.score)}</div>
            </div>
          </div>
          <p className="text-white text-sm leading-relaxed">{DAILY_FORTUNE.message}</p>
        </div>
      </div>

      {/* Today's match */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-bold text-base">🔥 오늘의 인연</h2>
          <Link href="/explore" className="text-primary text-sm">더 보기</Link>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-paper-dark/50">
          <div className="bg-gradient-to-br from-secondary to-secondary/80 h-32 flex items-center justify-center">
            <span className="text-6xl">👤</span>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-ink font-bold text-lg">{todayMatch.name}</p>
                <p className="text-muted text-sm">{todayMatch.age}세 · {todayMatch.location}</p>
              </div>
              <div className="text-right">
                <p className="text-muted text-xs mb-0.5">궁합</p>
                <p className="text-primary font-bold text-lg">{COMPATIBILITY["2"].score}점</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-medium">
                {todayMatch.iljuHanja} {todayMatch.ilju}
              </span>
              <span className="text-xs text-muted">{todayMatch.tagline}</span>
            </div>
            <p className="text-muted text-sm mb-4 line-clamp-2">{todayMatch.bio}</p>
            <div className="flex gap-2">
              <Link
                href={`/match/${todayMatch.id}`}
                className="flex-1 py-2.5 rounded-xl border border-primary text-primary text-sm font-medium text-center"
              >
                궁합 보기
              </Link>
              <Link
                href={`/chat/${todayMatch.id}`}
                className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium text-center"
              >
                ♥ 좋아요
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Who viewed me */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-bold text-base">💫 나를 찾아온 사람</h2>
          <span className="text-muted text-sm">오늘 {viewers.length}명</span>
        </div>
        <div className="flex gap-3">
          {viewers.map((p) => (
            <Link key={p.id} href={`/match/${p.id}`} className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center relative">
                <span className="text-2xl">👤</span>
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {COMPATIBILITY[p.id]?.score ?? "--"}
                </span>
              </div>
              <span className="text-xs text-ink font-medium">{p.name}</span>
            </Link>
          ))}
          <div className="flex flex-col items-center gap-1">
            <div className="w-14 h-14 rounded-2xl bg-paper-dark flex items-center justify-center">
              <span className="text-muted text-sm font-bold">+5</span>
            </div>
            <span className="text-xs text-muted">더보기</span>
          </div>
        </div>
      </div>

      {/* Saju insight */}
      <div className="bg-white rounded-2xl p-4 border border-paper-dark/50">
        <div className="flex items-center gap-2 mb-2">
          <span>📌</span>
          <h3 className="text-ink font-bold text-sm">이번 달 사주 한마디</h3>
        </div>
        <p className="text-muted text-sm leading-relaxed">{DAILY_FORTUNE.loveMessage}</p>
        <div className="mt-3 pt-3 border-t border-paper-dark flex items-center gap-2">
          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
            {MY_PROFILE.iljuHanja} {MY_PROFILE.ilju}
          </span>
          <span className="text-xs text-muted">내 일주 기준</span>
        </div>
      </div>
    </main>
  );
}

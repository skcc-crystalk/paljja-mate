import Link from "next/link";
import {
  PROFILES,
  DAILY_FORTUNE,
  MONTHLY_FORTUNE,
  WEEKLY_MATCHING,
  FEATURE_LIST,
  COMPATIBILITY,
  MY_PROFILE,
} from "@/lib/mock-data";

const STARS = (n: number) =>
  Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < n ? "text-accent" : "text-white/30"} style={{ fontSize: "14px" }}>★</span>
  ));

export default function HomePage() {
  const todayMatch = PROFILES[1];
  const viewers = PROFILES;

  return (
    <main className="w-full max-w-sm mx-auto px-4 pb-6 kitsch-bg min-h-screen">
      <div className="flex items-center justify-between py-5">
        <div>
          <span className="gradient-text text-xl font-black tracking-tight">팔자메이트</span>
          <p className="text-[11px] font-bold text-muted">daily setlog</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="sticker h-9 px-3 text-xs font-black text-primary">알림</button>
          <Link href="/my" className="sticker h-9 px-3 text-xs font-black text-ink flex items-center">MY</Link>
        </div>
      </div>

      <div className="gradient-card rounded-[30px] p-4 mb-5 text-white relative overflow-hidden shadow-xl shadow-pink-200/50">
        <div className="absolute -right-3 -top-3 rounded-full bg-white/20 px-5 py-4 text-2xl font-black rotate-12">♡</div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-white/55 text-xs font-medium mb-1">{DAILY_FORTUNE.date}</p>
              <p className="text-accent font-black text-lg">{DAILY_FORTUNE.ilggan}</p>
            </div>
            <div className="text-right">
              <p className="text-white/55 text-xs mb-1">연애운</p>
              <div className="flex">{STARS(DAILY_FORTUNE.score)}</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed font-semibold">{DAILY_FORTUNE.message}</p>
        </div>
      </div>

      <div className="soft-card p-4 mb-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-muted text-xs font-bold">{WEEKLY_MATCHING.cycle}</p>
            <h2 className="text-ink text-lg font-black mt-1">{WEEKLY_MATCHING.status}</h2>
          </div>
          <span className="tape px-3 py-1 text-xs font-black">D-{WEEKLY_MATCHING.daysToLike}</span>
        </div>
        <p className="text-muted text-sm font-bold leading-relaxed mb-3">{WEEKLY_MATCHING.rule}</p>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[22px] bg-paper px-3 py-3">
            <p className="text-muted text-[11px] font-bold">공개일</p>
            <p className="text-ink text-xs font-black mt-1">{WEEKLY_MATCHING.releaseDate}</p>
          </div>
          <div className="rounded-[22px] bg-paper px-3 py-3">
            <p className="text-muted text-[11px] font-bold">호감 마감</p>
            <p className="text-ink text-xs font-black mt-1">{WEEKLY_MATCHING.likeDeadline}</p>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">기능 목록</h2>
          <Link href="/fortune" className="sticker px-3 py-1.5 text-xs text-primary font-black">운세 보기</Link>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {FEATURE_LIST.map((feature) => (
            <div key={feature.title} className="rounded-[24px] border border-primary/10 bg-white/90 p-3 shadow-md shadow-pink-100/60">
              <p className="text-ink text-sm font-black">{feature.title}</p>
              <p className="text-muted text-xs font-bold mt-1 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">나와 매칭된 사람</h2>
          <span className="sticker px-3 py-1.5 text-xs text-primary font-black">목요 매칭</span>
        </div>

        <div className="soft-card p-4 relative bg-white/95">
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-black text-ink shadow-md shadow-pink-100 rotate-3">
            {COMPATIBILITY["2"].score}점
          </span>
          <div className="p-4">
            <div className="flex items-start justify-between gap-3 mb-3 pr-16">
              <div>
                <p className="text-ink font-black text-lg">{todayMatch.name}</p>
                <p className="text-muted text-sm">{todayMatch.age}세 · {todayMatch.location}</p>
              </div>
            </div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-muted flex-wrap">
              <span className="sticker px-3 py-1 text-secondary font-black">{todayMatch.iljuHanja}</span>
              <span>{todayMatch.tagline}</span>
            </div>
            <p className="text-muted text-sm mb-4 line-clamp-2">{todayMatch.bio}</p>
            <div className="flex gap-2">
              <Link
                href={`/match/${todayMatch.id}`}
                className="flex-1 py-3 rounded-[20px] border border-primary/30 bg-white text-primary text-sm font-black text-center active:scale-[0.98] transition-transform"
              >
                궁합 보기
              </Link>
              <button
                type="button"
                className="flex-1 py-3 rounded-[20px] bg-primary text-white text-sm font-black text-center shadow-lg shadow-pink-200/70 active:scale-[0.98] transition-transform"
              >
                호감 표시
              </button>
            </div>
            <p className="mt-3 text-center text-xs font-bold text-muted">
              호감 표시가 성사되면 채팅방이 열려요.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">매칭 리스트</h2>
          <span className="sticker px-3 py-1 text-muted text-xs font-black">이번 주 {viewers.length}명</span>
        </div>
        <div className="space-y-2">
          {viewers.map((p) => (
            <Link key={p.id} href={`/match/${p.id}`} className="soft-card flex items-center justify-between gap-3 p-3 shadow-none">
              <div className="flex items-center gap-3 min-w-0">
                <div className="gradient-card h-12 w-12 rounded-[18px] flex items-center justify-center text-white text-sm font-black shrink-0">
                  {p.name.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <p className="text-ink text-sm font-black">{p.name} · {p.age}세</p>
                  <p className="text-muted text-xs font-bold truncate">{p.tagline}</p>
                </div>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-black text-ink shrink-0">
                {COMPATIBILITY[p.id]?.score ?? "--"}점
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">나를 본 사람</h2>
          <span className="sticker px-3 py-1 text-muted text-xs font-black">오늘 {viewers.length}명</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {viewers.map((p) => (
            <Link key={p.id} href={`/match/${p.id}`} className="rounded-[22px] border border-primary/10 bg-white px-2 py-3 text-center shadow-md shadow-pink-100/60">
              <span className="mx-auto mb-1 block w-fit rounded-full bg-paper-dark px-2 py-0.5 text-xs text-primary font-black">{COMPATIBILITY[p.id]?.score ?? "--"}</span>
              <span className="block text-xs text-ink font-bold truncate">{p.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="soft-card p-4 mb-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-ink font-black text-sm">내 사주 한마디</h3>
          <span className="sticker px-3 py-1 text-xs text-primary font-black">
            {MY_PROFILE.iljuHanja} {MY_PROFILE.ilju}
          </span>
        </div>
        <p className="text-muted text-sm leading-relaxed">{DAILY_FORTUNE.loveMessage}</p>
      </div>

      <Link href="/fortune" className="soft-card block p-4 mb-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-ink font-black text-sm">이번 달 사주</h3>
          <span className="tape px-3 py-1 text-xs font-black">{MONTHLY_FORTUNE.month}</span>
        </div>
        <p className="text-primary text-sm font-black mb-1">{MONTHLY_FORTUNE.title}</p>
        <p className="text-muted text-sm leading-relaxed">{MONTHLY_FORTUNE.summary}</p>
      </Link>
    </main>
  );
}

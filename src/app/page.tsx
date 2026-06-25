import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen gradient-main flex flex-col items-center justify-center px-5 relative overflow-hidden">
      <div className="absolute inset-0 select-none pointer-events-none text-white/30">
        <span className="absolute left-7 top-12 text-5xl float">✦</span>
        <span className="absolute right-8 top-24 text-4xl float" style={{ animationDelay: "0.4s" }}>♡</span>
        <span className="absolute bottom-24 left-10 text-4xl float" style={{ animationDelay: "0.8s" }}>☆</span>
      </div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-8">
          <span className="tape inline-flex px-4 py-2 text-xs font-black mb-4 -rotate-2">
            오늘의 궁합 로그
          </span>
          <h1 className="text-white text-5xl font-black tracking-tight leading-none drop-shadow-sm">
            팔자<span className="text-accent">메이트</span>
          </h1>
          <p className="text-white/85 text-lg font-black mt-5 leading-snug">
            말랑하게 보고, 가볍게 이어지는 사주 매칭.
          </p>
        </div>

        <div className="soft-card p-3 mb-7 rotate-[-1deg]">
          <div className="grid grid-cols-3 gap-2">
            {["사주", "취향", "대화"].map((item) => (
              <div key={item} className="rounded-2xl bg-paper px-3 py-3 text-center text-sm font-black text-ink">
                {item}
              </div>
            ))}
          </div>
          <p className="px-2 pt-3 text-sm font-bold text-muted">
            스티커처럼 저장하고 싶은 오늘의 인연만 골라요.
          </p>
        </div>

        <div className="w-full space-y-3">
          <Link
            href="/signup/info"
            className="gradient-accent w-full flex items-center justify-center rounded-[24px] text-ink font-black py-4 text-base shadow-lg shadow-pink-300/25 active:scale-[0.98] transition-transform"
          >
            3분 만에 시작하기
          </Link>
          <Link
            href="/login"
            className="w-full flex items-center justify-center rounded-[24px] border border-white/35 bg-white/20 text-white font-black py-4 text-base backdrop-blur active:scale-[0.98] transition-transform"
          >
            이미 계정 있어요
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-between rounded-full bg-white/15 px-5 py-3 text-xs font-bold text-white/70 backdrop-blur">
          <Link href="#" className="hover:text-white transition-colors">서비스</Link>
          <Link href="#" className="hover:text-white transition-colors">궁합</Link>
          <Link href="#" className="hover:text-white transition-colors">약관</Link>
        </div>
      </div>
    </main>
  );
}

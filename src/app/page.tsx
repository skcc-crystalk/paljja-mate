import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-secondary flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative background chars */}
      <div className="absolute inset-0 select-none pointer-events-none opacity-5">
        <span className="absolute top-10 left-8 text-8xl text-white font-bold">八</span>
        <span className="absolute top-24 right-6 text-6xl text-accent font-bold">字</span>
        <span className="absolute bottom-32 left-4 text-5xl text-white font-bold">緣</span>
        <span className="absolute bottom-16 right-10 text-7xl text-accent font-bold">命</span>
        <span className="absolute top-1/2 left-2 text-4xl text-white font-bold">運</span>
        <span className="absolute top-1/3 right-2 text-5xl text-white font-bold">分</span>
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="text-center">
          <div className="text-accent text-4xl font-bold tracking-widest mb-2">팔자메이트</div>
          <div className="text-white/40 text-xs tracking-widest">PALJJA MATE</div>
        </div>

        {/* Saju symbols */}
        <div className="flex gap-3">
          {["甲", "乙", "丙", "丁"].map((char) => (
            <div
              key={char}
              className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-accent text-lg font-bold"
            >
              {char}
            </div>
          ))}
        </div>

        {/* Headline */}
        <div className="text-center space-y-2">
          <h1 className="text-white text-2xl font-bold leading-tight">
            외모 말고 운명으로
            <br />
            만나는 소개팅
          </h1>
          <p className="text-white/50 text-sm leading-relaxed">
            사주팔자 궁합으로 진짜 잘 맞는
            <br />
            인연을 찾아드려요
          </p>
        </div>

        {/* CTAs */}
        <div className="w-full space-y-3">
          <Link
            href="/signup/info"
            className="w-full flex items-center justify-center gap-3 bg-accent text-ink font-bold py-4 rounded-2xl text-base"
          >
            <span className="text-xl">💛</span>
            카카오로 시작하기
          </Link>
          <Link
            href="/signup/info"
            className="w-full flex items-center justify-center gap-3 bg-white/10 border border-white/20 text-white font-medium py-4 rounded-2xl text-base"
          >
            <span className="text-xl">🔵</span>
            구글로 시작하기
          </Link>
        </div>

        {/* Login link */}
        <p className="text-white/40 text-sm">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-accent underline">
            로그인
          </Link>
        </p>

        {/* Bottom links */}
        <div className="flex gap-6 text-white/30 text-xs">
          <Link href="#" className="hover:text-white/60 transition-colors">서비스 소개</Link>
          <Link href="#" className="hover:text-white/60 transition-colors">궁합이란?</Link>
          <Link href="#" className="hover:text-white/60 transition-colors">이용약관</Link>
        </div>
      </div>
    </main>
  );
}

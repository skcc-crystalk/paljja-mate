import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen gradient-main flex flex-col items-center justify-center px-5 relative overflow-hidden">
      <div className="absolute inset-0 select-none pointer-events-none text-white/25">
        <span className="absolute left-8 top-20 text-5xl float">♡</span>
        <span className="absolute right-10 bottom-32 text-4xl float" style={{ animationDelay: "0.6s" }}>✦</span>
      </div>

      <div className="relative z-10 w-full max-w-sm space-y-8">
        <div>
          <span className="tape inline-flex px-4 py-2 text-xs font-black mb-4 -rotate-2">
            다시 만난 운명
          </span>
          <Link href="/" className="block text-white text-4xl font-black tracking-tight drop-shadow-sm">
            팔자<span className="text-accent">메이트</span>
          </Link>
          <p className="text-white/75 text-sm mt-3 font-bold">어제 보던 인연, 바로 이어서 볼게요.</p>
        </div>

        <div className="soft-card p-3 space-y-3">
          <Link
            href="/home"
            className="gradient-accent w-full flex items-center justify-center rounded-[22px] text-ink font-black py-4 text-base active:scale-[0.98] transition-transform"
          >
            카카오로 로그인
          </Link>
          <Link
            href="/home"
            className="w-full flex items-center justify-center rounded-[22px] bg-paper text-ink font-black py-4 text-base active:scale-[0.98] transition-transform"
          >
            구글로 로그인
          </Link>
        </div>

        <p className="text-white/70 text-sm font-bold">
          아직 계정이 없으신가요?{" "}
          <Link href="/signup/info" className="text-accent font-black">
            회원가입
          </Link>
        </p>
      </div>
    </main>
  );
}

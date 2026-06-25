import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-secondary flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <Link href="/" className="text-accent text-3xl font-bold tracking-widest">팔자메이트</Link>
          <p className="text-white/50 text-sm mt-2">다시 만나서 반가워요 👋</p>
        </div>

        <div className="space-y-3">
          <Link
            href="/home"
            className="w-full flex items-center justify-center gap-3 bg-accent text-ink font-bold py-4 rounded-2xl text-base"
          >
            <span className="text-xl">💛</span>
            카카오로 로그인
          </Link>
          <Link
            href="/home"
            className="w-full flex items-center justify-center gap-3 bg-white/10 border border-white/20 text-white font-medium py-4 rounded-2xl text-base"
          >
            <span className="text-xl">🔵</span>
            구글로 로그인
          </Link>
        </div>

        <p className="text-center text-white/40 text-sm">
          아직 계정이 없으신가요?{" "}
          <Link href="/signup/info" className="text-accent underline">
            회원가입
          </Link>
        </p>
      </div>
    </main>
  );
}

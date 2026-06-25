import Link from "next/link";
import SajuCard from "@/components/SajuCard";
import { MY_PROFILE } from "@/lib/mock-data";

const STATS = [
  { label: "받은 좋아요", value: "14", icon: "♥" },
  { label: "보낸 좋아요", value: "8", icon: "💌" },
  { label: "매칭 성사", value: "3", icon: "✦" },
  { label: "대화 중", value: "2", icon: "💬" },
];

export default function MyPage() {
  return (
    <main className="w-full max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <h1 className="gradient-text text-xl font-black">나 ✦</h1>
        <Link href="#" className="text-primary text-sm font-bold bg-primary/10 px-3 py-1.5 rounded-2xl">✏️ 수정</Link>
      </div>

      <div className="px-5 space-y-4 pb-6">
        {/* Profile card */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border-2 border-paper-dark">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl gradient-main flex items-center justify-center flex-shrink-0 shadow-md shadow-primary/20">
              <span className="text-3xl">👤</span>
            </div>
            <div>
              <p className="text-ink font-black text-lg">{MY_PROFILE.name} · {MY_PROFILE.age}세</p>
              <p className="text-muted text-sm">{MY_PROFILE.location}</p>
              <p className="text-muted text-sm">{MY_PROFILE.job}</p>
            </div>
          </div>
          <p className="text-ink/70 text-sm leading-relaxed">{MY_PROFILE.bio}</p>
        </div>

        {/* Saju card */}
        <SajuCard profile={MY_PROFILE} />

        {/* Stats */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border-2 border-paper-dark">
          <h3 className="text-ink font-black mb-3">📊 내 활동</h3>
          <div className="grid grid-cols-2 gap-3">
            {STATS.map(({ label, value, icon }) => (
              <div key={label} className="bg-paper rounded-2xl p-3 text-center">
                <p className="gradient-text font-black text-2xl">{icon} {value}</p>
                <p className="text-muted text-xs mt-0.5 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Premium CTA */}
        <div className="holographic p-0.5 rounded-3xl shimmer">
          <div className="gradient-card rounded-3xl p-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10 select-none pointer-events-none">
              <span className="text-8xl text-accent font-black">★</span>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-accent text-xl">⭐</span>
                <h3 className="text-white font-black">프리미엄으로 업그레이드</h3>
              </div>
              <p className="text-white/70 text-sm mb-3">매일 무제한 매칭 + 상세 궁합 리포트</p>
              <Link
                href="#"
                className="gradient-accent text-ink font-black text-sm px-5 py-2.5 rounded-2xl inline-block shadow-md"
              >
                월 9,900원으로 시작 →
              </Link>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border-2 border-paper-dark">
          <h3 className="text-ink font-black px-4 pt-4 pb-2">⚙️ 설정</h3>
          {[
            { label: "만세력 테스트", icon: "✦", href: "/my/saju-test" },
            { label: "알림 설정", icon: "🔔" },
            { label: "프로필 수정", icon: "✏️" },
            { label: "차단 관리", icon: "🚫" },
            { label: "이용약관", icon: "📄" },
          ].map(({ label, icon, href }, i, arr) => (
            <Link
              key={label}
              href={href ?? "#"}
              className={`flex items-center gap-3 px-4 py-3 active:bg-paper transition-colors ${
                i < arr.length - 1 ? "border-b border-paper-dark" : ""
              }`}
            >
              <span className="w-8 h-8 rounded-xl bg-paper flex items-center justify-center">{icon}</span>
              <span className="text-ink text-sm flex-1 font-medium">{label}</span>
              <span className="text-muted text-sm">›</span>
            </Link>
          ))}
        </div>

        <button className="w-full py-3 text-muted text-sm border-2 border-paper-dark rounded-2xl font-medium active:bg-paper-dark transition-colors">
          로그아웃
        </button>
      </div>
    </main>
  );
}

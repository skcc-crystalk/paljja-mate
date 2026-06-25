import Link from "next/link";
import SajuCard from "@/components/SajuCard";
import { MY_PROFILE } from "@/lib/mock-data";

const STATS = [
  { label: "받은 좋아요", value: "14" },
  { label: "보낸 좋아요", value: "8" },
  { label: "매칭 성사", value: "3" },
  { label: "대화 중", value: "2" },
];

export default function MyPage() {
  return (
    <main className="w-full max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <h1 className="text-ink text-xl font-bold">나</h1>
        <Link href="#" className="text-primary text-sm font-medium">✏️ 수정</Link>
      </div>

      <div className="px-5 space-y-4">
        {/* Profile card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-paper-dark/50">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0">
              <span className="text-3xl">👤</span>
            </div>
            <div>
              <p className="text-ink font-bold text-lg">{MY_PROFILE.name} · {MY_PROFILE.age}세</p>
              <p className="text-muted text-sm">{MY_PROFILE.location}</p>
              <p className="text-muted text-sm">{MY_PROFILE.job}</p>
            </div>
          </div>
          <p className="text-ink/70 text-sm leading-relaxed">{MY_PROFILE.bio}</p>
        </div>

        {/* Saju card */}
        <SajuCard profile={MY_PROFILE} />

        {/* Stats */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-paper-dark/50">
          <h3 className="text-ink font-bold mb-3">내 활동</h3>
          <div className="grid grid-cols-2 gap-3">
            {STATS.map(({ label, value }) => (
              <div key={label} className="bg-paper rounded-xl p-3 text-center">
                <p className="text-primary font-bold text-2xl">{value}</p>
                <p className="text-muted text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Premium CTA */}
        <div className="bg-secondary rounded-2xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 select-none pointer-events-none">
            <span className="text-7xl text-accent font-bold">★</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-accent">⭐</span>
              <h3 className="text-white font-bold">프리미엄으로 업그레이드</h3>
            </div>
            <p className="text-white/60 text-sm mb-3">매일 무제한 매칭 열람 + 상세 궁합 리포트</p>
            <Link
              href="#"
              className="bg-accent text-ink font-bold text-sm px-4 py-2 rounded-xl inline-block"
            >
              월 9,900원으로 시작 →
            </Link>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-paper-dark/50">
          <h3 className="text-ink font-bold px-4 pt-4 pb-2">설정</h3>
          {[
            { label: "알림 설정", icon: "🔔" },
            { label: "프로필 수정", icon: "✏️" },
            { label: "차단 관리", icon: "🚫" },
            { label: "이용약관", icon: "📄" },
          ].map(({ label, icon }, i, arr) => (
            <Link
              key={label}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 hover:bg-paper transition-colors ${
                i < arr.length - 1 ? "border-b border-paper-dark" : ""
              }`}
            >
              <span>{icon}</span>
              <span className="text-ink text-sm flex-1">{label}</span>
              <span className="text-muted text-sm">→</span>
            </Link>
          ))}
        </div>

        <button className="w-full py-3 text-muted text-sm border border-paper-dark rounded-xl mb-4">
          로그아웃
        </button>
      </div>
    </main>
  );
}

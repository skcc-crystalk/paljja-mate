import { DAILY_FORTUNE, MONTHLY_FORTUNE, MY_PROFILE } from "@/lib/mock-data";
import OhaengBar from "@/components/OhaengBar";
import SajuCard from "@/components/SajuCard";

const dailyTags = ["먼저 말 걸기", "가벼운 약속", "감정 과몰입 금지"];

export default function FortunePage() {
  return (
    <main className="w-full max-w-sm mx-auto px-4 pb-6 kitsch-bg min-h-screen">
      <div className="flex items-center justify-between py-5">
        <div>
          <h1 className="gradient-text text-xl font-black">운세</h1>
          <p className="text-[11px] font-bold text-muted">my saju setlog</p>
        </div>
        <span className="sticker px-3 py-2 text-xs font-black text-primary">{MY_PROFILE.iljuHanja}</span>
      </div>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-muted text-xs font-bold">{DAILY_FORTUNE.date}</p>
            <h2 className="text-ink text-lg font-black mt-1">오늘의 일일 운세</h2>
          </div>
          <span className="tape px-3 py-1 text-xs font-black">{DAILY_FORTUNE.ilggan}</span>
        </div>
        <p className="text-muted text-sm leading-relaxed mb-4">{DAILY_FORTUNE.message}</p>
        <div className="flex flex-wrap gap-2">
          {dailyTags.map((tag) => (
            <span key={tag} className="sticker px-3 py-1.5 text-xs font-black text-ink">
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">내 사주 카드</h2>
          <span className="sticker px-3 py-1 text-xs font-black text-muted">오행 분석</span>
        </div>
        <SajuCard profile={MY_PROFILE} />
      </section>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ink font-black text-base">내 오행 밸런스</h2>
          <span className="text-primary text-xs font-black">{MY_PROFILE.tagline}</span>
        </div>
        <OhaengBar ohaeng={MY_PROFILE.ohaeng} />
        <p className="text-muted text-sm leading-relaxed mt-4">
          목(木)의 기운이 중심이라 관계를 천천히 키우는 힘이 좋아요. 다만 생각이 많아질 때는 작은 표현부터 꺼내는 게 좋아요.
        </p>
      </section>

      <section className="soft-card p-4 mb-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-muted text-xs font-bold">{MONTHLY_FORTUNE.month}</p>
            <h2 className="text-ink text-lg font-black mt-1">이번 달 사주</h2>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-black text-ink">
            {MONTHLY_FORTUNE.title}
          </span>
        </div>
        <p className="text-muted text-sm leading-relaxed mb-4">{MONTHLY_FORTUNE.summary}</p>
        <div className="space-y-2">
          <div className="rounded-[22px] bg-paper px-4 py-3">
            <p className="text-primary text-xs font-black mb-1">연애 포인트</p>
            <p className="text-ink text-sm font-bold">{MONTHLY_FORTUNE.lovePoint}</p>
          </div>
          <div className="rounded-[22px] bg-paper px-4 py-3">
            <p className="text-secondary text-xs font-black mb-1">조심할 점</p>
            <p className="text-ink text-sm font-bold">{MONTHLY_FORTUNE.carePoint}</p>
          </div>
        </div>
      </section>

      <section className="soft-card p-4">
        <h2 className="text-ink font-black text-base mb-3">이번 달 럭키 로그</h2>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-[22px] bg-white px-3 py-3 text-center">
            <p className="text-muted text-[11px] font-bold">색</p>
            <p className="text-primary text-xs font-black mt-1">{MONTHLY_FORTUNE.lucky.color}</p>
          </div>
          <div className="rounded-[22px] bg-white px-3 py-3 text-center">
            <p className="text-muted text-[11px] font-bold">장소</p>
            <p className="text-primary text-xs font-black mt-1">{MONTHLY_FORTUNE.lucky.place}</p>
          </div>
          <div className="rounded-[22px] bg-white px-3 py-3 text-center">
            <p className="text-muted text-[11px] font-bold">주제</p>
            <p className="text-primary text-xs font-black mt-1">{MONTHLY_FORTUNE.lucky.topic}</p>
          </div>
        </div>
      </section>
    </main>
  );
}

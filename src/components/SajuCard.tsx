import OhaengBar from "./OhaengBar";
import { SajuProfile } from "@/lib/mock-data";

type Props = {
  profile: SajuProfile;
  compact?: boolean;
};

export default function SajuCard({ profile, compact = false }: Props) {
  return (
    <div className="relative bg-secondary rounded-2xl overflow-hidden text-white">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5 select-none pointer-events-none">
        <div className="absolute top-2 left-3 text-6xl font-bold">八</div>
        <div className="absolute bottom-2 right-3 text-6xl font-bold">字</div>
      </div>

      <div className="relative p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-accent text-xs font-medium tracking-widest uppercase mb-1">
              일주 (日柱)
            </div>
            <div className="text-3xl font-bold tracking-wider">{profile.iljuHanja}</div>
            <div className="text-white/60 text-sm mt-0.5">{profile.ilju}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/50 mb-1">사주 카드</div>
            <div className="text-accent font-bold">팔자메이트</div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-sm text-white/80 italic mb-4">"{profile.tagline}"</div>

        {/* Ohaeng */}
        {!compact && (
          <div className="mb-4">
            <div className="text-xs text-white/50 mb-2">오행 (五行)</div>
            <OhaengBar ohaeng={profile.ohaeng} />
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-2">
          <div className="text-xs text-white/50">
            잘 맞는 유형 <span className="text-accent font-medium ml-1">{profile.goodMatch.join(" · ")}</span>
          </div>
          {compact && (
            <div className="flex gap-1">
              {(Object.entries(profile.ohaeng) as [string, number][]).slice(0, 3).map(([k]) => (
                <span key={k} className="text-xs text-white/60">
                  {k === "wood" ? "木" : k === "fire" ? "火" : k === "earth" ? "土" : k === "metal" ? "金" : "水"}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

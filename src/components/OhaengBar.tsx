import { Ohaeng, OHAENG_COLORS, OHAENG_LABELS } from "@/lib/mock-data";

export default function OhaengBar({ ohaeng, dark = false }: { ohaeng: Ohaeng; dark?: boolean }) {
  const entries = Object.entries(ohaeng) as [keyof Ohaeng, number][];
  return (
    <div className="space-y-1.5">
      {entries.map(([key, value]) => (
        <div key={key} className="flex items-center gap-2">
          <span className="w-4 text-xs font-black" style={{ color: OHAENG_COLORS[key] }}>
            {OHAENG_LABELS[key]}
          </span>
          <div className={`flex-1 h-2.5 rounded-full overflow-hidden ${dark ? "bg-white/20" : "bg-paper-dark/70"}`}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${value}%`, backgroundColor: OHAENG_COLORS[key] }}
            />
          </div>
          <span className={`w-8 text-right text-xs font-bold ${dark ? "text-white/50" : "text-muted"}`}>
            {value}%
          </span>
        </div>
      ))}
    </div>
  );
}

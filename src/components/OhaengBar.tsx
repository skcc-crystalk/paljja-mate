import { Ohaeng, OHAENG_COLORS, OHAENG_LABELS } from "@/lib/mock-data";

export default function OhaengBar({ ohaeng }: { ohaeng: Ohaeng }) {
  const entries = Object.entries(ohaeng) as [keyof Ohaeng, number][];
  return (
    <div className="space-y-1.5">
      {entries.map(([key, value]) => (
        <div key={key} className="flex items-center gap-2">
          <span className="w-4 text-xs font-bold" style={{ color: OHAENG_COLORS[key] }}>
            {OHAENG_LABELS[key]}
          </span>
          <div className="flex-1 h-2 bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${value}%`, backgroundColor: OHAENG_COLORS[key] }}
            />
          </div>
          <span className="w-8 text-right text-xs text-muted">{value}%</span>
        </div>
      ))}
    </div>
  );
}

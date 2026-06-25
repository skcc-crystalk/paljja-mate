import Link from "next/link";
import { CHAT_LIST } from "@/lib/mock-data";

export default function ChatListPage() {
  return (
    <main className="w-full max-w-sm mx-auto">
      {/* Header */}
      <div className="px-5 py-4 border-b border-paper-dark">
        <h1 className="text-ink text-xl font-bold">채팅</h1>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div className="bg-white border border-paper-dark rounded-xl px-4 py-2.5 flex items-center gap-2">
          <span className="text-muted">🔍</span>
          <input
            type="text"
            placeholder="대화 검색..."
            className="flex-1 text-sm text-ink placeholder:text-muted/50 focus:outline-none bg-transparent"
            readOnly
          />
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-paper-dark">
        {CHAT_LIST.map(({ id, profile, lastMessage, time, unread }) => (
          <Link key={id} href={`/chat/${id}`} className="flex items-center gap-3 px-5 py-4 hover:bg-paper transition-colors">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-ink font-bold">{profile.name}</span>
                  <span className="text-xs text-primary font-medium">★ {CHAT_LIST.find(c=>c.id===id)?.profile.id === id ? "" : ""}궁합 {id === "1" ? 91 : id === "2" ? 88 : 76}점</span>
                </div>
                <span className="text-muted text-xs flex-shrink-0">{time}</span>
              </div>
              <p className="text-muted text-sm truncate">{lastMessage}</p>
            </div>
          </Link>
        ))}
      </div>

      {CHAT_LIST.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-5xl mb-4">💬</span>
          <p className="text-ink font-medium mb-1">아직 대화가 없어요</p>
          <p className="text-muted text-sm">탐색 화면에서 인연을 찾아보세요</p>
          <Link href="/explore" className="mt-4 text-primary text-sm font-medium underline">
            탐색하러 가기 →
          </Link>
        </div>
      )}
    </main>
  );
}

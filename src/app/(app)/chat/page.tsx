import Link from "next/link";
import { CHAT_LIST } from "@/lib/mock-data";

export default function ChatListPage() {
  return (
    <main className="w-full max-w-sm mx-auto kitsch-bg min-h-screen">
      <div className="px-5 py-4">
        <h1 className="gradient-text text-xl font-black">채팅</h1>
        <p className="text-muted text-xs font-bold mt-1">3일 안에 호감 표시가 성사된 매칭만 채팅이 열려요.</p>
      </div>

      <div className="px-4 py-3">
        <div className="soft-card px-4 py-2.5 flex items-center gap-2 shadow-none">
          <span className="tape px-2.5 py-1 text-[10px] font-black">SEARCH</span>
          <input
            type="text"
            placeholder="대화 검색"
            className="flex-1 text-sm text-ink placeholder:text-muted/50 focus:outline-none bg-transparent"
            readOnly
          />
        </div>
      </div>

      <div className="divide-y divide-paper-dark">
        {CHAT_LIST.map(({ id, profile, lastMessage, time, unread }) => (
          <Link key={id} href={`/chat/${id}`} className="mx-4 mb-3 soft-card flex items-center gap-3 px-4 py-4 hover:bg-white transition-colors">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-[18px] gradient-card text-white flex items-center justify-center text-sm font-black shadow-md shadow-violet-100">
                {profile.name.slice(0, 1)}
              </div>
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 rounded-full bg-primary px-1 text-white text-[10px] font-bold flex items-center justify-center">
                  {unread}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-ink font-bold">{profile.name}</span>
                  <span className="sticker text-xs text-primary font-bold shrink-0 px-2 py-0.5">궁합 {id === "1" ? 91 : id === "2" ? 88 : 76}</span>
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
          <p className="text-ink font-medium mb-1">아직 대화가 없어요</p>
          <p className="text-muted text-sm">홈에서 매칭된 인연을 확인해보세요</p>
          <Link href="/home" className="mt-4 text-primary text-sm font-medium underline">
            홈으로 가기
          </Link>
        </div>
      )}
    </main>
  );
}

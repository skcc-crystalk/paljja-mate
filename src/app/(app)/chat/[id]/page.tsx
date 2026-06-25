"use client";

import Link from "next/link";
import { useState } from "react";
import { PROFILES, CHAT_MESSAGES, COMPATIBILITY } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { use } from "react";

export default function ChatRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const profile = PROFILES.find((p) => p.id === id);
  const compat = COMPATIBILITY[id];

  if (!profile) notFound();

  const [messages, setMessages] = useState(CHAT_MESSAGES);
  const [input, setInput] = useState("");
  const [showTopics, setShowTopics] = useState(false);

  const topics = [
    "요즘 가장 좋아하는 것이 뭐예요?",
    compat?.icebreaker ?? "어떤 계기로 팔자메이트를 알게 됐어요?",
    "주말에 주로 어떻게 지내세요?",
  ];

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), senderId: "me", text: text.trim(), time: "방금" },
    ]);
    setInput("");
    setShowTopics(false);
  };

  return (
    <main className="w-full max-w-sm mx-auto flex flex-col h-[calc(100vh-5rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-paper-dark flex-shrink-0 bg-white">
        <Link href="/chat" className="text-muted text-lg">←</Link>
        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
          <span className="text-xl">👤</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-ink font-bold">{profile.name}</span>
            <span className="text-xs text-secondary font-medium">{profile.iljuHanja}</span>
          </div>
          {compat && (
            <p className="text-primary text-xs font-medium">궁합 {compat.score}점</p>
          )}
        </div>
        <Link href={`/match/${id}`} className="text-primary text-xs border border-primary/30 rounded-lg px-2 py-1">
          궁합 보기
        </Link>
      </div>

      {/* AI topic banner */}
      {showTopics && (
        <div className="bg-primary/5 border-b border-primary/20 px-4 py-3 flex-shrink-0">
          <p className="text-xs text-primary font-medium mb-2">💡 AI 추천 대화 주제</p>
          <div className="flex flex-col gap-1.5">
            {topics.map((t, i) => (
              <button
                key={i}
                onClick={() => send(t)}
                className="text-left text-sm text-ink bg-white rounded-lg px-3 py-2 border border-primary/20"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => {
          const isMe = msg.senderId === "me";
          return (
            <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"} gap-2`}>
              {!isMe && (
                <div className="w-8 h-8 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 mt-auto">
                  <span className="text-sm">👤</span>
                </div>
              )}
              <div className={`max-w-[72%] ${isMe ? "items-end" : "items-start"} flex flex-col gap-1`}>
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    isMe
                      ? "bg-primary text-white rounded-br-sm"
                      : "bg-white border border-paper-dark text-ink rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-muted">{msg.time}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="border-t border-paper-dark bg-white px-4 py-3 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={() => setShowTopics((v) => !v)}
            className={`text-xs border rounded-lg px-2.5 py-1.5 transition-colors ${
              showTopics ? "bg-primary text-white border-primary" : "border-paper-dark text-muted"
            }`}
          >
            💡 대화 주제
          </button>
          <button className="text-xs border border-paper-dark rounded-lg px-2.5 py-1.5 text-muted">
            😊 이모지
          </button>
        </div>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder="메시지 입력..."
            className="flex-1 bg-paper rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim()}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              input.trim() ? "bg-primary text-white" : "bg-paper-dark text-muted"
            }`}
          >
            전송
          </button>
        </div>
      </div>
    </main>
  );
}

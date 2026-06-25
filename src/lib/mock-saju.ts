import { Ohaeng, SajuProfile } from "./mock-data";

const STEMS = [
  { hanja: "甲", ko: "갑목", element: "wood", tone: "시작을 여는 큰 나무" },
  { hanja: "乙", ko: "을목", element: "wood", tone: "부드럽지만 강한 의지" },
  { hanja: "丙", ko: "병화", element: "fire", tone: "밝고 솔직한 태양" },
  { hanja: "丁", ko: "정화", element: "fire", tone: "따뜻하게 빛나는 사람" },
  { hanja: "戊", ko: "무토", element: "earth", tone: "묵직하고 든든한 중심" },
  { hanja: "己", ko: "기토", element: "earth", tone: "섬세하게 돌보는 마음" },
  { hanja: "庚", ko: "경금", element: "metal", tone: "차갑지만 따뜻한 사람" },
  { hanja: "辛", ko: "신금", element: "metal", tone: "감각적인 완성형" },
  { hanja: "壬", ko: "임수", element: "water", tone: "깊고 자유로운 영혼" },
  { hanja: "癸", ko: "계수", element: "water", tone: "조용히 스며드는 직감" },
] as const;

const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
const ELEMENT_KEYS = ["wood", "fire", "earth", "metal", "water"] as const;
const GOOD_MATCH: Record<(typeof ELEMENT_KEYS)[number], string[]> = {
  wood: ["庚金", "壬水"],
  fire: ["甲木", "戊土"],
  earth: ["丙火", "辛金"],
  metal: ["乙木", "丁火"],
  water: ["甲木", "乙木"],
};

const LOVE_STYLE: Record<(typeof ELEMENT_KEYS)[number], string[]> = {
  wood: ["관계를 천천히 키우는 편", "상대의 가능성을 잘 봄", "다정하지만 선을 중요하게 여김"],
  fire: ["표현이 빠르고 솔직함", "설렘이 있어야 오래 감", "작은 이벤트에 강함"],
  earth: ["안정감을 가장 중요하게 봄", "한번 믿으면 오래 감", "생활 리듬이 맞는 사람에게 끌림"],
  metal: ["신뢰와 약속을 중요하게 봄", "표현보다 행동을 믿음", "관계의 기준이 분명함"],
  water: ["대화의 깊이를 중요하게 봄", "상대의 감정을 잘 읽음", "자유로운 관계에서 편안함"],
};

export type MockSajuInput = {
  year: number;
  month: number;
  day: number;
  hour: number | null;
  gender: "male" | "female";
};

export function calculateMockSaju(input: MockSajuInput): SajuProfile {
  const hourSeed = input.hour ?? 12;
  const seed = input.year * 372 + input.month * 31 + input.day + hourSeed;
  const stemIndex = Math.abs(seed + input.month) % STEMS.length;
  const branchIndex = Math.abs(seed + input.day) % BRANCHES.length;
  const stem = STEMS[stemIndex];
  const branch = BRANCHES[branchIndex];
  const dominantElement = stem.element;

  const raw = ELEMENT_KEYS.map((key, index) => {
    const base = key === dominantElement ? 34 : 10;
    return base + ((seed + index * 13) % 18);
  });
  const total = raw.reduce((sum, value) => sum + value, 0);
  const normalized = raw.map((value) => Math.max(8, Math.round((value / total) * 100)));
  const correction = 100 - normalized.reduce((sum, value) => sum + value, 0);
  normalized[0] += correction;

  const ohaeng = ELEMENT_KEYS.reduce((acc, key, index) => {
    acc[key] = normalized[index];
    return acc;
  }, {} as Ohaeng);

  return {
    id: "mock-test",
    name: "테스트 결과",
    age: Math.max(1, 2026 - input.year + 1),
    gender: input.gender,
    location: "사주 테스트",
    ilju: stem.ko,
    iljuHanja: `${stem.hanja}${branch}`,
    ohaeng,
    tagline: stem.tone,
    loveStyle: LOVE_STYLE[dominantElement],
    goodMatch: GOOD_MATCH[dominantElement],
    photo: "",
    job: "목업 분석",
    bio: `${input.year}년 ${String(input.month).padStart(2, "0")}월 ${String(input.day).padStart(2, "0")}일 기준으로 만든 목업 사주 결과입니다.`,
  };
}

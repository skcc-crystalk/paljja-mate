import { Ohaeng, SajuProfile } from "./mock-data";

type ElementKey = keyof Ohaeng;

type Stem = {
  hanja: string;
  ko: string;
  element: ElementKey;
  tone: string;
};

type Branch = {
  hanja: string;
  ko: string;
  element: ElementKey;
};

export type ManselyeokInput = {
  year: number;
  month: number;
  day: number;
  hour: number | null;
  gender: "male" | "female";
};

export type Pillar = {
  stem: Stem;
  branch: Branch;
  label: string;
  hanja: string;
};

export type ManselyeokResult = SajuProfile & {
  pillars: {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar | null;
  };
  basis: string;
  notices: string[];
};

const STEMS: Stem[] = [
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
];

const BRANCHES: Branch[] = [
  { hanja: "子", ko: "자수", element: "water" },
  { hanja: "丑", ko: "축토", element: "earth" },
  { hanja: "寅", ko: "인목", element: "wood" },
  { hanja: "卯", ko: "묘목", element: "wood" },
  { hanja: "辰", ko: "진토", element: "earth" },
  { hanja: "巳", ko: "사화", element: "fire" },
  { hanja: "午", ko: "오화", element: "fire" },
  { hanja: "未", ko: "미토", element: "earth" },
  { hanja: "申", ko: "신금", element: "metal" },
  { hanja: "酉", ko: "유금", element: "metal" },
  { hanja: "戌", ko: "술토", element: "earth" },
  { hanja: "亥", ko: "해수", element: "water" },
];

const ELEMENT_KEYS: ElementKey[] = ["wood", "fire", "earth", "metal", "water"];

const GOOD_MATCH: Record<ElementKey, string[]> = {
  wood: ["庚金", "壬水"],
  fire: ["甲木", "戊土"],
  earth: ["丙火", "辛金"],
  metal: ["乙木", "丁火"],
  water: ["甲木", "乙木"],
};

const LOVE_STYLE: Record<ElementKey, string[]> = {
  wood: ["관계를 천천히 키우는 편", "상대의 가능성을 잘 봄", "다정하지만 선을 중요하게 여김"],
  fire: ["표현이 빠르고 솔직함", "설렘이 있어야 오래 감", "작은 이벤트에 강함"],
  earth: ["안정감을 가장 중요하게 봄", "한번 믿으면 오래 감", "생활 리듬이 맞는 사람에게 끌림"],
  metal: ["신뢰와 약속을 중요하게 봄", "표현보다 행동을 믿음", "관계의 기준이 분명함"],
  water: ["대화의 깊이를 중요하게 봄", "상대의 감정을 잘 읽음", "자유로운 관계에서 편안함"],
};

const SOLAR_TERM_MONTHS = [
  { month: 2, day: 4, orderFromIn: 0, name: "입춘" },
  { month: 3, day: 6, orderFromIn: 1, name: "경칩" },
  { month: 4, day: 5, orderFromIn: 2, name: "청명" },
  { month: 5, day: 6, orderFromIn: 3, name: "입하" },
  { month: 6, day: 6, orderFromIn: 4, name: "망종" },
  { month: 7, day: 7, orderFromIn: 5, name: "소서" },
  { month: 8, day: 8, orderFromIn: 6, name: "입추" },
  { month: 9, day: 8, orderFromIn: 7, name: "백로" },
  { month: 10, day: 8, orderFromIn: 8, name: "한로" },
  { month: 11, day: 7, orderFromIn: 9, name: "입동" },
  { month: 12, day: 7, orderFromIn: 10, name: "대설" },
  { month: 1, day: 6, orderFromIn: 11, name: "소한" },
] as const;

function positiveMod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

function makePillar(cycleIndex: number): Pillar {
  const stem = STEMS[positiveMod(cycleIndex, 10)];
  const branch = BRANCHES[positiveMod(cycleIndex, 12)];

  return {
    stem,
    branch,
    label: `${stem.ko} ${branch.ko}`,
    hanja: `${stem.hanja}${branch.hanja}`,
  };
}

function isBeforeApproxIpchun(input: ManselyeokInput) {
  return input.month < 2 || (input.month === 2 && input.day < 4);
}

function getSajuYear(input: ManselyeokInput) {
  return isBeforeApproxIpchun(input) ? input.year - 1 : input.year;
}

function getMonthOrderFromIn(input: ManselyeokInput) {
  const comparable = input.month * 100 + input.day;
  const matched = [...SOLAR_TERM_MONTHS]
    .sort((a, b) => b.month * 100 + b.day - (a.month * 100 + a.day))
    .find((term) => comparable >= term.month * 100 + term.day);

  return matched ? matched.orderFromIn : 10;
}

function getMonthPillar(yearStemIndex: number, monthOrderFromIn: number): Pillar {
  const tigerMonthStemByYearStem = [2, 4, 6, 8, 0, 2, 4, 6, 8, 0];
  const stemIndex = positiveMod(tigerMonthStemByYearStem[yearStemIndex] + monthOrderFromIn, 10);
  const branchIndex = positiveMod(2 + monthOrderFromIn, 12);

  return {
    stem: STEMS[stemIndex],
    branch: BRANCHES[branchIndex],
    label: `${STEMS[stemIndex].ko} ${BRANCHES[branchIndex].ko}`,
    hanja: `${STEMS[stemIndex].hanja}${BRANCHES[branchIndex].hanja}`,
  };
}

function gregorianToJdn(year: number, month: number, day: number) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;

  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function getHourBranchIndex(hour: number) {
  return positiveMod(Math.floor((hour + 1) / 2), 12);
}

function getHourPillar(dayStemIndex: number, hour: number): Pillar {
  const ratHourStemByDayStem = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8];
  const branchIndex = getHourBranchIndex(hour);
  const stemIndex = positiveMod(ratHourStemByDayStem[dayStemIndex] + branchIndex, 10);

  return {
    stem: STEMS[stemIndex],
    branch: BRANCHES[branchIndex],
    label: `${STEMS[stemIndex].ko} ${BRANCHES[branchIndex].ko}`,
    hanja: `${STEMS[stemIndex].hanja}${BRANCHES[branchIndex].hanja}`,
  };
}

function normalizeOhaeng(pillars: Pillar[]) {
  const score = ELEMENT_KEYS.reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {} as Ohaeng);

  pillars.forEach((pillar) => {
    score[pillar.stem.element] += 1;
    score[pillar.branch.element] += 1;
  });

  const total = Object.values(score).reduce((sum, value) => sum + value, 0);
  const normalized = ELEMENT_KEYS.reduce((acc, key) => {
    acc[key] = Math.round((score[key] / total) * 100);
    return acc;
  }, {} as Ohaeng);
  const correction = 100 - Object.values(normalized).reduce((sum, value) => sum + value, 0);
  normalized.wood += correction;

  return normalized;
}

function getDominantElement(ohaeng: Ohaeng) {
  return ELEMENT_KEYS.reduce((current, key) => (ohaeng[key] > ohaeng[current] ? key : current), "wood" as ElementKey);
}

export function calculateManselyeokSaju(input: ManselyeokInput): ManselyeokResult {
  const sajuYear = getSajuYear(input);
  const yearPillar = makePillar(sajuYear - 4);
  const monthPillar = getMonthPillar(positiveMod(sajuYear - 4, 10), getMonthOrderFromIn(input));
  const dayPillar = makePillar(gregorianToJdn(input.year, input.month, input.day) + 49);
  const hourPillar = input.hour === null ? null : getHourPillar(STEMS.indexOf(dayPillar.stem), input.hour);
  const countedPillars = [yearPillar, monthPillar, dayPillar, hourPillar].filter(Boolean) as Pillar[];
  const ohaeng = normalizeOhaeng(countedPillars);
  const dominantElement = getDominantElement(ohaeng);

  return {
    id: "manselyeok-test",
    name: "만세력 결과",
    age: Math.max(1, 2026 - input.year + 1),
    gender: input.gender,
    location: "양력/KST",
    ilju: dayPillar.stem.ko,
    iljuHanja: dayPillar.hanja,
    ohaeng,
    tagline: dayPillar.stem.tone,
    loveStyle: LOVE_STYLE[dayPillar.stem.element],
    goodMatch: GOOD_MATCH[dominantElement],
    photo: "",
    job: "만세력 MVP",
    bio: `${input.year}년 ${String(input.month).padStart(2, "0")}월 ${String(input.day).padStart(2, "0")}일 ${
      input.hour === null ? "시간 미상" : `${String(input.hour).padStart(2, "0")}시`
    } KST 기준으로 계산한 사주팔자입니다.`,
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    basis: "양력 생년월일시를 KST로 보고, 연주는 입춘, 월주는 12절기 시작일, 일주는 율리우스 일수 60갑자, 시주는 일간별 시간 천간 규칙으로 계산합니다.",
    notices: [
      "절기 경계는 평균 날짜 기준이라 실제 절기 시각과 몇 시간 차이가 날 수 있어요.",
      "음력 생일 입력, 윤달, 출생지별 시차 보정은 다음 단계에서 붙일 수 있어요.",
    ],
  };
}

export const calculateMockSaju = calculateManselyeokSaju;
export type MockSajuInput = ManselyeokInput;

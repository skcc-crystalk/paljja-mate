export type Ohaeng = { wood: number; fire: number; earth: number; metal: number; water: number };

export type SajuProfile = {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female";
  location: string;
  ilju: string;
  iljuHanja: string;
  ohaeng: Ohaeng;
  tagline: string;
  loveStyle: string[];
  goodMatch: string[];
  photo: string;
  job: string;
  bio: string;
};

export type ChatMessage = {
  id: string;
  senderId: string;
  text: string;
  time: string;
};

export const MY_PROFILE: SajuProfile = {
  id: "me",
  name: "나",
  age: 30,
  gender: "male",
  location: "서울 강남구",
  ilju: "을목",
  iljuHanja: "乙木",
  ohaeng: { wood: 40, fire: 20, earth: 10, metal: 20, water: 10 },
  tagline: "부드럽지만 강한 의지",
  loveStyle: ["감정 표현이 섬세하고 다정함", "한번 마음 주면 깊게 사랑함", "자유로운 분위기를 좋아함"],
  goodMatch: ["庚金", "壬水"],
  photo: "",
  job: "디자이너",
  bio: "일상의 아름다움을 찾는 사람입니다.",
};

export const PROFILES: SajuProfile[] = [
  {
    id: "1",
    name: "수연",
    age: 27,
    gender: "female",
    location: "서울 마포구",
    ilju: "경금",
    iljuHanja: "庚金",
    ohaeng: { wood: 10, fire: 15, earth: 20, metal: 40, water: 15 },
    tagline: "차갑지만 따뜻한 사람",
    loveStyle: ["원칙과 신뢰를 중시함", "표현이 서툴지만 행동으로 사랑을 보여줌", "한번 정하면 끝까지 지킴"],
    goodMatch: ["乙木", "丁火"],
    photo: "",
    job: "마케터",
    bio: "커피와 책을 좋아합니다. 조용한 카페에서 만나고 싶어요.",
  },
  {
    id: "2",
    name: "지민",
    age: 29,
    gender: "female",
    location: "서울 용산구",
    ilju: "임수",
    iljuHanja: "壬水",
    ohaeng: { wood: 20, fire: 5, earth: 10, metal: 15, water: 50 },
    tagline: "깊고 자유로운 영혼",
    loveStyle: ["감수성이 풍부하고 직관적", "상대의 마음을 잘 읽음", "자유를 존중하는 관계를 원함"],
    goodMatch: ["乙木", "甲木"],
    photo: "",
    job: "작가",
    bio: "글 쓰고 여행하며 살고 싶어요. 함께 성장할 사람을 찾고 있어요.",
  },
  {
    id: "3",
    name: "하은",
    age: 26,
    gender: "female",
    location: "경기 판교",
    ilju: "정화",
    iljuHanja: "丁火",
    ohaeng: { wood: 15, fire: 45, earth: 15, metal: 10, water: 15 },
    tagline: "따뜻하게 빛나는 사람",
    loveStyle: ["열정적이고 헌신적", "사랑하면 모든 걸 주고 싶어함", "감성적이고 낭만을 좋아함"],
    goodMatch: ["甲木", "戊土"],
    photo: "",
    job: "개발자",
    bio: "코딩도 좋아하고 요리도 좋아해요. 같이 밥 먹을 사람 구해요.",
  },
];

export type CompatibilityReport = {
  profileId: string;
  score: number;
  summary: string;
  summaryColor: "green" | "yellow" | "red";
  detail: { label: string; score: number }[];
  goodPoints: string[];
  carePoints: string[];
  icebreaker: string;
};

export const COMPATIBILITY: Record<string, CompatibilityReport> = {
  "1": {
    profileId: "1",
    score: 91,
    summary: "아주 좋은 궁합이에요. 金과 木은 서로를 다듬어 성장하게 하는 관계예요.",
    summaryColor: "green",
    detail: [
      { label: "성격 궁합", score: 85 },
      { label: "연애 스타일", score: 78 },
      { label: "가치관", score: 94 },
      { label: "장기 관계", score: 88 },
    ],
    goodPoints: ["둘 다 책임감이 강함", "감정 기복 패턴이 보완적임", "경제관이 비슷함"],
    carePoints: ["庚金이 강해 갈등 시 강경해질 수 있음", "표현 방식 차이로 오해 가능"],
    icebreaker: "둘 다 목표 지향적인 편인데, 서로의 꿈 이야기 어때요?",
  },
  "2": {
    profileId: "2",
    score: 88,
    summary: "깊고 잘 맞는 궁합이에요. 木과 水는 서로에게 힘이 되는 관계예요.",
    summaryColor: "green",
    detail: [
      { label: "성격 궁합", score: 90 },
      { label: "연애 스타일", score: 82 },
      { label: "가치관", score: 88 },
      { label: "장기 관계", score: 92 },
    ],
    goodPoints: ["감성적 교류가 풍부함", "서로의 자유를 존중함", "지적 대화가 잘 통함"],
    carePoints: ["둘 다 감정 표현이 서툴 수 있음", "결정을 미루는 경향이 있음"],
    icebreaker: "요즘 읽고 있는 책이나 좋아하는 작가 있어요?",
  },
  "3": {
    profileId: "3",
    score: 76,
    summary: "보완적인 궁합이에요. 火의 열정이 木에게 활력을 줘요.",
    summaryColor: "yellow",
    detail: [
      { label: "성격 궁합", score: 72 },
      { label: "연애 스타일", score: 68 },
      { label: "가치관", score: 80 },
      { label: "장기 관계", score: 76 },
    ],
    goodPoints: ["서로 다른 에너지로 균형을 맞춤", "함께하면 활기찬 분위기 형성"],
    carePoints: ["丁火의 열정이 때로 부담될 수 있음", "페이스 차이에 조율 필요"],
    icebreaker: "가장 최근에 도전해본 새로운 취미가 있어요?",
  },
};

export const CHAT_LIST = [
  { id: "1", profile: PROFILES[0], lastMessage: "안녕하세요 😊", time: "오후 2:30", unread: 1 },
  { id: "2", profile: PROFILES[1], lastMessage: "맞아요 저도 그런 편이에요...", time: "어제", unread: 0 },
  { id: "3", profile: PROFILES[2], lastMessage: "다음에 같이 밥 먹어요!", time: "월요일", unread: 0 },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  { id: "1", senderId: "1", text: "안녕하세요! 반갑습니다 😊", time: "오후 2:28" },
  { id: "2", senderId: "me", text: "안녕하세요! 저도 반가워요.", time: "오후 2:29" },
  { id: "3", senderId: "1", text: "프로필 보고 궁합이 너무 잘 맞아서 먼저 말 걸었어요!", time: "오후 2:30" },
  { id: "4", senderId: "me", text: "저도 봤어요 ㅎㅎ 91점이라 놀랐어요.", time: "오후 2:31" },
];

export const DAILY_FORTUNE = {
  date: "2026년 6월 25일 (수)",
  ilggan: "甲子日",
  score: 4,
  message: "귀인을 만날 좋은 날이에요! 새로운 인연에 먼저 말을 걸어보세요.",
  loveMessage: "목(木)의 기운이 강해져 새로운 만남에 열린 시기입니다.",
};

export const WEEKLY_MATCHING = {
  cycle: "매주 목요일",
  releaseDate: "2026년 6월 25일 (목)",
  likeDeadline: "2026년 6월 28일 (일) 23:59",
  daysToLike: 3,
  status: "이번 주 매칭 공개",
  rule: "공개 후 3일 안에 호감 표시를 해야 채팅이 만들어져요.",
  nextRelease: "다음 매칭은 2026년 7월 2일 (목)에 열려요.",
};

export const MONTHLY_FORTUNE = {
  month: "2026년 6월",
  title: "말랑한 시작운",
  summary: "새로운 관계를 가볍게 열어두면 좋은 달이에요. 오래 고민하기보다 작은 대화부터 시작해보세요.",
  lovePoint: "대화 결이 맞는 사람에게 끌리기 쉬워요.",
  carePoint: "상대 반응을 너무 빨리 해석하면 흐름이 끊길 수 있어요.",
  lucky: {
    color: "라임 옐로",
    place: "햇빛 드는 카페",
    topic: "요즘 저장한 노래",
  },
};

export const FEATURE_LIST = [
  { title: "내 사주", description: "일주와 오행으로 내 연애 성향 보기" },
  { title: "일일 운세", description: "오늘의 만남운과 먼저 건넬 말 확인" },
  { title: "이번 달 사주", description: "이번 달 연애 흐름과 조심할 점 보기" },
  { title: "목요 매칭", description: "매주 목요일 1번 공개, 3일 안에 호감 표시" },
];

export const OHAENG_COLORS: Record<keyof Ohaeng, string> = {
  wood: "#4A7C59",
  fire: "#C84B31",
  earth: "#A0522D",
  metal: "#708090",
  water: "#1E3A5F",
};

export const OHAENG_LABELS: Record<keyof Ohaeng, string> = {
  wood: "木",
  fire: "火",
  earth: "土",
  metal: "金",
  water: "水",
};

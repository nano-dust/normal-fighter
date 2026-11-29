const COMMON=[
["smoke","비흡연자",8,"생활"],["drink","술 거의 안 마심",9,"생활"],["reply","연락 빠름",12,"관계"],["cook","요리 잘함",10,"생활"],["clean","청소 잘함",10,"생활"],["emotion","감정 표현 잘함",15,"성격"],["money","돈 관리 잘함",18,"경제"],["car","차량 보유",15,"경제"],["parents","부모님과 사이 좋음",14,"가족"],["hobby","취미가 잘 맞음",13,"관계"],["weekend","주말에 시간 많음",15,"생활"],["marry","결혼 의향 확실",22,"관계"],["many","친구 많음",12,"관계","friends"],["few","친구 적음",8,"관계","friends"],["gym","운동 꾸준히 함",15,"외모"],["fashion","옷 잘 입음",13,"외모"],["skin","피부 좋음",12,"외모"],["bright","성격 밝음",12,"성격"],["calm","차분하고 침착함",12,"성격"],["funny","유머 감각 좋음",13,"성격"],["kind","배려심 많음",15,"성격"],["independent","독립심 강함",12,"성격"],["travel","여행 좋아함",12,"생활"],["homebody","집돌이·집순이",8,"생활"],["nopet","반려동물 없음",8,"생활","pet"],["pet","반려동물 키움",8,"생활","pet"],["petlove","동물 좋아함",8,"생활"],["nodebt","빚 없음",17,"경제"],["seoul","서울·수도권 거주",12,"경제"],["edu","학벌 좋음",18,"직업"],["language","외국어 능통",12,"직업"],["nogame","게임 안 함",8,"생활","game"],["game","게임 좋아함",10,"생활","game"],["nosns","SNS 잘 안 함",8,"생활","sns"],["sns","SNS 활발함",10,"생활","sns"],["anni","기념일 잘 챙김",12,"관계"],["retire","부모님 노후 대비 완료",22,"가족"],["voice","목소리 좋음",10,"외모"],["time","약속 시간 잘 지킴",8,"생활"],["exp","연애 경험 풍부",15,"관계","exp"],["lowexp","연애 경험 적음",12,"관계","exp"],["saving","저축 1억 이상",26,"경제"],["abroad","해외여행 경험 풍부",12,"생활"],["stable","정규직",18,"직업"],["faith","종교관 잘 맞음",10,"성격"],["listen","이야기 잘 들어줌",10,"성격"],["apology","사과 잘함",10,"성격"],["honest","솔직함",10,"성격"],["contact","연락 집착 없음",8,"관계"],["sleep","생활 패턴 규칙적",10,"생활"],["alone","자취 경험 풍부",12,"생활"],["gift","선물 센스 좋음",12,"관계"],["free","구속하지 않음",10,"관계"],["kids","자녀 계획 일치",12,"가족"],["family","가정적임",15,"가족"],["career","자기계발 열심히 함",12,"직업"],["noex","전 연인과 연락 안 함",12,"관계"]];
const MALE=[["height","키 180cm 이상",25,"외모"],["looks","훈남",28,"외모"],["corp","대기업 재직",26,"직업","employer"],["salary","연봉 1억 이상",32,"경제"],["nofriend","여사친 없음",18,"관계"],["house","수도권 자가 보유",35,"경제"],["pro","전문직",30,"직업"],["shoulder","넓은 어깨",15,"외모"],["army","군필",5,"기본"],["young","30대 초반 이하",20,"기본"],["invest","재테크 잘함",18,"경제"],["public","공기업 재직",25,"직업","employer"]];
const FEMALE=[["slim","키빼몸 110 이상",25,"외모"],["young","20대",28,"기본"],["looks","예쁨",28,"외모"],["public","공기업 재직",25,"직업","employer"],["nofriend","남사친 없음",18,"관계"],["hair","긴 생머리",10,"외모"],["cute","애교 많음",12,"성격"],["natural","화장 안 해도 예쁨",20,"외모"],["dual","맞벌이 의향 있음",18,"경제"],["nolux","명품에 관심 없음",8,"생활"],...MALE.filter(x=>["corp","house","salary","pro","invest"].includes(x[0]))];
const TRAITS=Object.fromEntries(Object.entries({male:MALE,female:FEMALE}).map(([m,a])=>[m,[...a,...COMMON].map(([id,name,cost,cat,group=""])=>({id,name,cost,cat,group}))]));
// V8.15: subjective game balance, not empirical population statistics.
const KARMA_WEIGHTS={
  "male": {
    "height": 28,
    "looks": 34,
    "corp": 27,
    "salary": 35,
    "nofriend": 12,
    "house": 36,
    "pro": 34,
    "shoulder": 16,
    "army": 3,
    "young": 20,
    "invest": 18,
    "public": 23,
    "smoke": 6,
    "drink": 6,
    "reply": 9,
    "cook": 10,
    "clean": 8,
    "emotion": 10,
    "money": 16,
    "car": 9,
    "parents": 7,
    "hobby": 12,
    "weekend": 10,
    "marry": 10,
    "many": 4,
    "few": 4,
    "gym": 13,
    "fashion": 10,
    "skin": 12,
    "bright": 8,
    "calm": 9,
    "funny": 12,
    "kind": 8,
    "independent": 8,
    "travel": 5,
    "homebody": 4,
    "nopet": 4,
    "pet": 4,
    "petlove": 4,
    "nodebt": 17,
    "seoul": 10,
    "edu": 19,
    "language": 12,
    "nogame": 4,
    "game": 4,
    "nosns": 4,
    "sns": 4,
    "anni": 8,
    "retire": 25,
    "voice": 10,
    "time": 5,
    "exp": 6,
    "lowexp": 6,
    "saving": 30,
    "abroad": 7,
    "stable": 12,
    "faith": 8,
    "listen": 7,
    "apology": 6,
    "honest": 7,
    "contact": 8,
    "sleep": 7,
    "alone": 8,
    "gift": 9,
    "free": 8,
    "kids": 10,
    "family": 10,
    "career": 9,
    "noex": 7
  },
  "female": {
    "slim": 28,
    "young": 24,
    "looks": 34,
    "public": 23,
    "nofriend": 12,
    "hair": 5,
    "cute": 10,
    "natural": 22,
    "dual": 10,
    "nolux": 7,
    "corp": 27,
    "salary": 35,
    "house": 36,
    "pro": 34,
    "invest": 18,
    "smoke": 6,
    "drink": 6,
    "reply": 9,
    "cook": 10,
    "clean": 8,
    "emotion": 10,
    "money": 16,
    "car": 9,
    "parents": 7,
    "hobby": 12,
    "weekend": 10,
    "marry": 10,
    "many": 4,
    "few": 4,
    "gym": 13,
    "fashion": 10,
    "skin": 12,
    "bright": 8,
    "calm": 9,
    "funny": 12,
    "kind": 8,
    "independent": 8,
    "travel": 5,
    "homebody": 4,
    "nopet": 4,
    "pet": 4,
    "petlove": 4,
    "nodebt": 17,
    "seoul": 10,
    "edu": 19,
    "language": 12,
    "nogame": 4,
    "game": 4,
    "nosns": 4,
    "sns": 4,
    "anni": 8,
    "retire": 25,
    "voice": 10,
    "time": 5,
    "exp": 6,
    "lowexp": 6,
    "saving": 30,
    "abroad": 7,
    "stable": 12,
    "faith": 8,
    "listen": 7,
    "apology": 6,
    "honest": 7,
    "contact": 8,
    "sleep": 7,
    "alone": 8,
    "gift": 9,
    "free": 8,
    "kids": 10,
    "family": 10,
    "career": 9,
    "noex": 7
  }
};
for(const [m,list] of Object.entries(TRAITS))for(const trait of list)trait.cost=KARMA_WEIGHTS[m][trait.id];

// V8.17: mode-exclusive expansion.
const EXCLUSIVE_TRAITS={
  "male": [
    {
      "id": "beard",
      "name": "깔끔한 면도",
      "cost": 6,
      "cat": "외모",
      "group": ""
    },
    {
      "id": "hairfull",
      "name": "풍성한 머리숱",
      "cost": 12,
      "cat": "외모",
      "group": ""
    },
    {
      "id": "drive",
      "name": "운전 잘함",
      "cost": 10,
      "cat": "생활",
      "group": ""
    },
    {
      "id": "initiative",
      "name": "데이트 리드 잘함",
      "cost": 13,
      "cat": "관계",
      "group": ""
    },
    {
      "id": "repair",
      "name": "집안 수리 잘함",
      "cost": 8,
      "cat": "생활",
      "group": ""
    },
    {
      "id": "generous",
      "name": "데이트 비용에 너그러움",
      "cost": 14,
      "cat": "경제",
      "group": ""
    },
    {
      "id": "boundaries_mom",
      "name": "부모님에게 휘둘리지 않음",
      "cost": 13,
      "cat": "가족",
      "group": ""
    },
    {
      "id": "dress_formal",
      "name": "정장이 잘 어울림",
      "cost": 10,
      "cat": "외모",
      "group": ""
    },
    {
      "id": "conflict",
      "name": "갈등 때 먼저 대화함",
      "cost": 10,
      "cat": "관계",
      "group": ""
    },
    {
      "id": "reliable",
      "name": "말보다 행동으로 보여줌",
      "cost": 11,
      "cat": "성격",
      "group": ""
    }
  ],
  "female": [
    {
      "id": "smile",
      "name": "웃는 모습이 예쁨",
      "cost": 12,
      "cat": "외모",
      "group": ""
    },
    {
      "id": "shortprep",
      "name": "데이트 준비가 빠름",
      "cost": 7,
      "cat": "생활",
      "group": ""
    },
    {
      "id": "casual",
      "name": "편한 옷도 잘 어울림",
      "cost": 11,
      "cat": "외모",
      "group": ""
    },
    {
      "id": "splitdate",
      "name": "데이트 비용도 먼저 냄",
      "cost": 11,
      "cat": "경제",
      "group": ""
    },
    {
      "id": "directwish",
      "name": "원하는 선물을 직접 말함",
      "cost": 8,
      "cat": "관계",
      "group": ""
    },
    {
      "id": "inlaws",
      "name": "내 부모님에게도 잘함",
      "cost": 12,
      "cat": "가족",
      "group": ""
    },
    {
      "id": "dateplan",
      "name": "먼저 데이트 제안함",
      "cost": 10,
      "cat": "관계",
      "group": ""
    },
    {
      "id": "no_compare",
      "name": "다른 커플과 비교 안 함",
      "cost": 11,
      "cat": "성격",
      "group": ""
    },
    {
      "id": "respect_hobby",
      "name": "남친 취미 존중",
      "cost": 11,
      "cat": "관계",
      "group": ""
    },
    {
      "id": "photo",
      "name": "사진 잘 찍어 줌",
      "cost": 8,
      "cat": "생활",
      "group": ""
    }
  ]
};
for(const [m,list] of Object.entries(EXCLUSIVE_TRAITS)){TRAITS[m].push(...list);for(const trait of list)KARMA_WEIGHTS[m][trait.id]=trait.cost;}

// V8.22: female relationship and emotional communication expansion.
const EMOTIONAL_TRAITS=[
  {
    "id": "not_touchy",
    "name": "사소한 일에 서운해하지 않음",
    "cost": 12,
    "cat": "성격",
    "group": ""
  },
  {
    "id": "mood_manners",
    "name": "기분이 태도가 되지 않음",
    "cost": 15,
    "cat": "성격",
    "group": ""
  },
  {
    "id": "no_whine",
    "name": "징징거리거나 투정 부리지 않음",
    "cost": 10,
    "cat": "성격",
    "group": ""
  },
  {
    "id": "state_hurt",
    "name": "서운한 점을 직접 말함",
    "cost": 12,
    "cat": "관계",
    "group": ""
  },
  {
    "id": "steady_mood",
    "name": "감정 기복이 적음",
    "cost": 14,
    "cat": "성격",
    "group": ""
  },
  {
    "id": "no_old_fights",
    "name": "싸울 때 과거 일을 꺼내지 않음",
    "cost": 10,
    "cat": "관계",
    "group": ""
  },
  {
    "id": "no_reassure",
    "name": "애정 확인을 반복해서 요구하지 않음",
    "cost": 10,
    "cat": "관계",
    "group": ""
  },
  {
    "id": "no_silent",
    "name": "삐져서 연락을 끊지 않음",
    "cost": 12,
    "cat": "관계",
    "group": ""
  }
];
EXCLUSIVE_TRAITS.female.push(...EMOTIONAL_TRAITS);
TRAITS.female.push(...EMOTIONAL_TRAITS);
for(const trait of EMOTIONAL_TRAITS)KARMA_WEIGHTS.female[trait.id]=trait.cost;

// V8.23: male trust and drinking-related expansion.
const TRUST_TRAITS=[
  {
    "id": "clean_drunk",
    "name": "술버릇이 깔끔함",
    "cost": 10,
    "cat": "생활",
    "group": ""
  },
  {
    "id": "afterwork_home",
    "name": "회식 후 바로 귀가함",
    "cost": 9,
    "cat": "생활",
    "group": ""
  },
  {
    "id": "no_drink_pressure",
    "name": "술자리를 강요하지 않음",
    "cost": 6,
    "cat": "생활",
    "group": ""
  },
  {
    "id": "clear_boundaries",
    "name": "이성에게 확실하게 선을 그음",
    "cost": 15,
    "cat": "관계",
    "group": ""
  },
  {
    "id": "no_nightlife",
    "name": "유흥업소에 가지 않음",
    "cost": 12,
    "cat": "생활",
    "group": ""
  },
  {
    "id": "no_flirt",
    "name": "다른 여자에게 여지를 주지 않음",
    "cost": 13,
    "cat": "관계",
    "group": ""
  },
  {
    "id": "open_relationship",
    "name": "연애 사실을 숨기지 않음",
    "cost": 9,
    "cat": "관계",
    "group": ""
  },
  {
    "id": "late_notice",
    "name": "늦은 귀가 시 미리 알려줌",
    "cost": 8,
    "cat": "관계",
    "group": ""
  }
];
EXCLUSIVE_TRAITS.male.push(...TRUST_TRAITS);
TRAITS.male.push(...TRUST_TRAITS);
for(const trait of TRUST_TRAITS)KARMA_WEIGHTS.male[trait.id]=trait.cost;

// V8.24: pure advantages consume KARMA without requiring a standalone drawback.
const PURE_TRAIT_IDS=new Set(["hairfull","skin","beard","hair","shoulder","smile","casual","natural","dress_formal","voice","slim","height"]);
const OCCUPATION_IDS=new Set(["stable","public","corp","pro"]);
for(const list of Object.values(TRAITS))for(const trait of list){if(OCCUPATION_IDS.has(trait.id)){trait.group="employer";if(trait.id==="stable")trait.name="일반 정규직";}if(PURE_TRAIT_IDS.has(trait.id))trait.pure=true;}

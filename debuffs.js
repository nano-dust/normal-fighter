// V8.23: male trust and drinking-related expansion.
const RULES=[
  {
    "req": [
      "smoke"
    ],
    "title": "흡연석 경유 불가",
    "detail": "담배 냄새가 옷에 배는 게 싫어 야외 테라스에 흡연석이 있으면 다른 가게를 찾아야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "smoke"
    ],
    "title": "길거리 금연 경찰",
    "detail": "데이트 중 모르는 흡연자에게 훈계하러 간다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "drink"
    ],
    "title": "2차는 카페",
    "detail": "술 한 잔이면 충분해서 분위기가 무르익을 즈음 커피 마시러 가자고 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "reply"
    ],
    "title": "실시간 대화 중",
    "detail": "답장이 너무 빨라 잠깐 메시지를 보냈다가 한 시간짜리 채팅이 시작된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "reply"
    ],
    "title": "답변 확인 요청",
    "detail": "30분간 답장이 없으면 확인 요청을 재발송한다.",
    "grade": "C",
    "ban": [
      "contact",
      "free",
      "no_reassure"
    ]
  },
  {
    "req": [
      "cook"
    ],
    "title": "셰프의 자존심",
    "detail": "상대가 배달 음식을 시키면 직접 해 준 요리보다 맛있냐고 묻는다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "cook"
    ],
    "title": "냉동실 예약제",
    "detail": "직접 만든 소스와 육수를 얼려 두느라 상대가 사 온 음식이 들어갈 자리가 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "clean"
    ],
    "title": "호텔 체크아웃 제도",
    "detail": "하룻밤 자고 가면 침구 정리와 분리수거를 완료해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "clean"
    ],
    "title": "방문객 퇴장 검사",
    "detail": "데이트가 끝나면 소파 쿠션의 각도부터 원상복구한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "emotion"
    ],
    "title": "연애 감정일기 공유",
    "detail": "하루 동안 서운했던 일을 취침 전 30분간 낭독한다.",
    "grade": "R",
    "ban": [
      "not_touchy",
      "no_old_fights"
    ]
  },
  {
    "req": [
      "money"
    ],
    "title": "공동구매 물류센터",
    "detail": "휴지 400롤이 방 하나를 점령했다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "money"
    ],
    "title": "데이트 결산 회의",
    "detail": "매달 말 데이트 비용과 만족도를 항목별로 평가한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "car"
    ],
    "title": "주차장부터 검색",
    "detail": "차가 있어 먼 곳도 편하게 가지만 주차하기 어려운 골목 맛집은 데이트 후보에서 자주 빠진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "parents"
    ],
    "title": "가족회의 참석 대상",
    "detail": "둘의 여행 일정도 가족 단톡방 투표로 정한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "parents"
    ],
    "title": "커플 인사평가",
    "detail": "가족 행사 후 가족들이 연인의 장단점을 평가한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "hobby"
    ],
    "title": "최애 우선권",
    "detail": "같은 취미인데 한정판이 하나 남으면 양보할 생각이 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "hobby"
    ],
    "title": "덕질 입학시험",
    "detail": "같은 취미라면 설정과 세계관을 숙지해야 한다고 주장한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "weekend"
    ],
    "title": "주말 전용 연인",
    "detail": "토요일에는 하루 종일 함께 있지만 평일에는 얼굴 한번 보기 어렵다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "marry"
    ],
    "title": "웨딩 상담 동행",
    "detail": "결혼을 진지하게 생각해서 아직 연애 초반인데도 예식장 견적을 함께 보러 가자고 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "marry"
    ],
    "title": "혼전 계약서 18페이지",
    "detail": "명절 일정부터 냉장고 지분까지 미리 정했다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "many"
    ],
    "title": "데이트 참관인",
    "detail": "둘만의 약속에 친구를 예고 없이 데려온다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "many"
    ],
    "title": "축의금 데이트 공제",
    "detail": "친구 결혼식이 몰린 달에는 둘의 데이트 예산부터 줄인다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "few"
    ],
    "title": "선약 변경 불가",
    "detail": "친구가 몇 명 안 되는 만큼 오래된 친구와의 약속을 소중히 여겨 데이트 일정을 조정해야 할 때가 있다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "few"
    ],
    "title": "하객 명단 공백",
    "detail": "결혼식에 부를 지인이 적어 식 규모를 두고 의견 차이가 생긴다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gym"
    ],
    "title": "휴가에도 운동 루틴",
    "detail": "숙소를 예약할 때 수영장보다 운동시설을 먼저 확인한다. 늦잠 자는 휴가도 아침 운동부터 시작한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gym"
    ],
    "title": "운동복 세탁 무한회전",
    "detail": "여행 가방의 절반도 운동복이다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "fashion"
    ],
    "title": "옷장 속 비교 대상",
    "detail": "같은 가격으로 옷을 골라도 상대가 훨씬 잘 입고 나온다. 같이 찍은 사진에서 내 옷만 어색해 보인다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "fashion"
    ],
    "title": "커플 착장 승인제",
    "detail": "데이트 전에 상대의 착장 사진을 검토한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "skin"
    ],
    "title": "베개 커버 교대근무",
    "detail": "피부 관리 루틴을 철저히 지켜 함께 자는 날에도 깨끗한 베개 커버를 새로 꺼내야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "skin"
    ],
    "title": "욕실 스킨케어 구역",
    "detail": "피부 관리에 사용하는 제품이 많아 함께 여행할 때도 세면도구 파우치가 별도로 필요하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "bright"
    ],
    "title": "싸움도 예능",
    "detail": "진지한 갈등을 효과음과 상황극으로 넘긴다.",
    "grade": "R",
    "ban": [
      "state_hurt"
    ]
  },
  {
    "req": [
      "calm"
    ],
    "title": "감정 전달 지연",
    "detail": "차분하게 상황을 설명하는 동안 상대는 위로부터 받고 싶어 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "calm"
    ],
    "title": "내부 검토 3영업일",
    "detail": "감정이 정리될 때까지 갈등 대화를 보류한다.",
    "grade": "R",
    "ban": [
      "no_silent"
    ]
  },
  {
    "req": [
      "funny"
    ],
    "title": "사과 대신 드립",
    "detail": "상대가 웃으면 자동으로 용서받았다고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "funny"
    ],
    "title": "커플 만담 자료집",
    "detail": "둘의 부끄러운 일화를 개그 소재로 쓴다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "kind"
    ],
    "title": "거절 버튼 미설치",
    "detail": "지인 심부름 때문에 데이트 약속이 밀린다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "kind"
    ],
    "title": "무료 인력 파견",
    "detail": "친척 이사와 집수리를 전담한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "independent"
    ],
    "title": "혼인신고만 동거 제외",
    "detail": "결혼해도 각자 다른 집에서 살고 싶어 한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "independent"
    ],
    "title": "공동 책임 사절",
    "detail": "경제적으로 곤란해도 각자 해결하는 것이 원칙이다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "travel"
    ],
    "title": "구글맵 패키지 투어",
    "detail": "새벽 6시부터 밤 11시까지 분 단위 일정표가 있다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "travel"
    ],
    "title": "연차 선점 완료",
    "detail": "내년 휴가까지 기존 여행 계획으로 가득하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "homebody"
    ],
    "title": "현관 밖은 해외여행",
    "detail": "편의점보다 먼 데이트에는 며칠의 사전 준비가 필요하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nopet"
    ],
    "title": "반려동물 동거 거부",
    "detail": "현재 키우지 않을 뿐 아니라 향후 동거 공간에도 반려동물을 들이고 싶지 않다.",
    "grade": "R",
    "ban": [
      "petlove"
    ]
  },
  {
    "req": [
      "nopet"
    ],
    "title": "펫 동반 데이트 공백",
    "detail": "반려동물을 키우지 않아 함께 반려동물과 산책하거나 반려동물 카페에 갈 기회가 적다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "pet"
    ],
    "title": "반려동물 인사권",
    "detail": "반려동물과 친해지지 못하면 연애가 어렵다고 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "pet"
    ],
    "title": "펫캠 감시실",
    "detail": "데이트 중에도 집의 반려동물 카메라를 확인한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "petlove"
    ],
    "title": "동물 구조 비상대기",
    "detail": "구조가 필요한 동물을 만나면 당일 일정은 취소된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "petlove"
    ],
    "title": "커플 사진 실종",
    "detail": "함께 찍은 사진을 찾으려면 동물 사진 수백 장을 넘겨야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nodebt"
    ],
    "title": "대출 절대금지법",
    "detail": "주택담보대출도 거부해 현금으로 집을 살 때까지 기다린다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "seoul"
    ],
    "title": "수도권 끝에서 끝",
    "detail": "주소는 수도권인데 만나려면 왕복 네 시간이 걸린다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "seoul"
    ],
    "title": "중간 지점 영구 협상",
    "detail": "둘 다 수도권에 산다는 이유로 상대 동네까지 갈 필요는 없다고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "edu"
    ],
    "title": "전공자에게 설명하기",
    "detail": "상대의 전공 분야 이야기를 꺼냈다가 내가 알고 있던 상식을 처음부터 다시 배우게 된다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "language"
    ],
    "title": "데이트 영어 첨삭",
    "detail": "애정 표현보다 문법 교정이 먼저 온다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "language"
    ],
    "title": "자막 금지",
    "detail": "외국어 실력을 유지하려고 영화도 원어 자막으로만 보자고 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nogame"
    ],
    "title": "게임 얘기 번역 필요",
    "detail": "직접 게임을 하지 않아 레이드나 가챠 이야기를 할 때마다 용어 설명부터 시작해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nogame"
    ],
    "title": "게임 취미 이해 불가",
    "detail": "게임을 안 해서 연인이 게임에 쓰는 시간을 전부 낭비라고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "game"
    ],
    "title": "레이드 인사팀",
    "detail": "길드원 40명의 출석과 분쟁을 관리한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "game"
    ],
    "title": "게임 결혼식 초청장",
    "detail": "게임 내 커플 관계를 현실 연애와 별개로 본다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "nosns"
    ],
    "title": "커플 소식 전달 담당",
    "detail": "본인은 SNS를 안 해서 둘의 여행 사진이나 근황을 지인들에게 공유하는 일은 상대 몫이다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nosns"
    ],
    "title": "커플 사진 비공개 원칙",
    "detail": "SNS를 하지 않아서 연인이 올린 커플 사진에도 태그하지 말라고 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "sns"
    ],
    "title": "데이트 협찬 미팅",
    "detail": "데이트 장소가 광고 계약에 따라 결정된다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "sns"
    ],
    "title": "커플 계정 편집자 모집",
    "detail": "사귀는 순간 영상 편집과 댓글 관리를 분담해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "anni"
    ],
    "title": "기념일 확장팩",
    "detail": "첫 통화, 첫 싸움, 첫 화해까지 기념일로 등록한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "retire"
    ],
    "title": "가족 타운하우스",
    "detail": "부모님의 노후 계획에 자녀 부부와의 동거가 포함됐다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "voice"
    ],
    "title": "통화 종료 난이도",
    "detail": "목소리가 좋아 잠깐 전화하려던 것이 어느새 한 시간이다. 다음 날 아침 일정이 걱정된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "voice"
    ],
    "title": "통화 대신 음성편지",
    "detail": "문자보다 음성 메시지를 선호해 조용한 곳에서는 답을 확인하기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "time"
    ],
    "title": "막차보다 정확한 약속",
    "detail": "약속 시간을 지키기 위해 데이트가 한창 즐거워도 다음 일정에 늦지 않게 먼저 일어난다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "time"
    ],
    "title": "약속 중복 수주",
    "detail": "데이트 직후 다른 약속이 있어 연장할 수 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "exp"
    ],
    "title": "전 연인 연합회",
    "detail": "과거 연인끼리 서로 알아 지인 모임에서 자주 마주친다.",
    "grade": "R",
    "ban": [
      "noex"
    ]
  },
  {
    "req": [
      "exp"
    ],
    "title": "추억 해설사",
    "detail": "데이트 장소마다 예전에 누구와 왔는지 설명한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "lowexp"
    ],
    "title": "첫 데이트 리허설",
    "detail": "연애 경험이 적어 손잡을 타이밍부터 약속 장소까지 상대의 반응을 확인하며 조심스럽게 진행한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "lowexp"
    ],
    "title": "처음이라서 다시 한 번",
    "detail": "커플 사진이나 기념일 같은 처음 경험을 특별히 남기고 싶어 해서 가벼운 데이트도 작은 행사처럼 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "saving"
    ],
    "title": "만기 전 해지 금지",
    "detail": "돈이 장기 금융상품에 묶여 당장 쓸 현금이 거의 없다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "saving"
    ],
    "title": "극한 저축 챌린지",
    "detail": "목표 금액을 채울 때까지 외식과 여행을 중단한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "abroad"
    ],
    "title": "마일리지 수호자",
    "detail": "항공권 마일리지 효율 때문에 여행 날짜를 마음대로 정할 수 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "abroad"
    ],
    "title": "공항 네 시간 전 집합",
    "detail": "국제선 탑승일에는 새벽부터 공항에서 기다린다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "stable"
    ],
    "title": "이직보다 통근 거리",
    "detail": "안정적인 직장을 유지할 생각이라 결혼 후 거주지를 정할 때 직장 위치를 쉽게 양보하기 어렵다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "stable"
    ],
    "title": "복지포인트 소진 주간",
    "detail": "회사 복지포인트가 만료되기 직전에는 가고 싶은 곳보다 사용할 수 있는 곳부터 찾아보게 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "stable"
    ],
    "title": "휴가보다 근속 점수",
    "detail": "커플 여행 날짜보다 사내 연차 사용 계획을 우선한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "faith"
    ],
    "title": "가족 행사 패키지",
    "detail": "양가 행사와 종교 모임으로 달력이 가득하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "faith"
    ],
    "title": "주말 공동체 우선",
    "detail": "둘의 데이트가 공동체 행사 뒤에 남는 시간으로 밀린다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "listen"
    ],
    "title": "상담 대기표",
    "detail": "상대 이야기를 잘 들어주는 사람이라 주변 지인들의 긴 고민 상담까지 자주 맡는다. 둘만의 시간도 줄어든다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "apology"
    ],
    "title": "선사과 후결재",
    "detail": "사과는 바로 하지만 문제 해결은 별도 협의 사항이다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "apology"
    ],
    "title": "사과가 너무 빠름",
    "detail": "무슨 일이 있었는지 다 설명하기도 전에 미안하다고 한다. 상대는 이야기를 끝까지 하고 싶다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "honest"
    ],
    "title": "선물 별점 시스템",
    "detail": "받은 선물의 만족도를 구매 후기처럼 알려준다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "contact"
    ],
    "title": "연락 업무시간제",
    "detail": "본인도 휴가 때 하루씩 소식이 없다.",
    "grade": "R",
    "ban": [
      "reply",
      "no_silent",
      "late_notice"
    ]
  },
  {
    "req": [
      "contact"
    ],
    "title": "답장 재촉 없는 대기실",
    "detail": "서로 연락을 재촉하지 않다 보니 약속 장소를 변경했다는 메시지를 늦게 확인할 때가 있다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "sleep"
    ],
    "title": "밤 9시 시스템 종료",
    "detail": "밤 9시 이후 메시지는 다음 날 아침 처리한다.",
    "grade": "C",
    "ban": [
      "reply"
    ]
  },
  {
    "req": [
      "sleep"
    ],
    "title": "여행지 기상 방송",
    "detail": "휴가지에서도 새벽 알람을 다섯 개 설정한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "alone"
    ],
    "title": "동거 공간 선점",
    "detail": "자취 생활에 익숙해서 연인의 물건을 둘 공간을 좀처럼 내주지 않는다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "alone"
    ],
    "title": "살림 방식 고정",
    "detail": "함께 살게 되면 상대에게 본인의 빨래 개는 방법부터 가르치려 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gift"
    ],
    "title": "선물 고르기 역전",
    "detail": "선물 센스가 워낙 좋아 내가 준비한 선물의 완성도가 상대적으로 초라해 보인다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gift"
    ],
    "title": "기념일 난이도 상승",
    "detail": "매번 취향에 딱 맞는 선물을 받다 보니 다음 기념일에는 무엇을 돌려줘야 할지 고민이 길어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "free"
    ],
    "title": "일정 공유 선택제",
    "detail": "장기 여행 계획도 출발 직전에 알려준다.",
    "grade": "R",
    "ban": [
      "late_notice"
    ]
  },
  {
    "req": [
      "free"
    ],
    "title": "부부 개별 휴가",
    "detail": "결혼 후에도 휴가를 따로 보내고 싶어 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "kids"
    ],
    "title": "교육과정 선행 설계",
    "detail": "아직 태어나지 않은 자녀의 교육계획을 엑셀로 정리했다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "family"
    ],
    "title": "가족 저녁식사 출석부",
    "detail": "주중 약속은 가족 저녁 식사 이후에만 가능하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "family"
    ],
    "title": "경조사 전담 매니저",
    "detail": "친척 행사 일정과 예약을 모두 책임진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "career"
    ],
    "title": "자격증 수집가",
    "detail": "데이트 가능한 날이 다음 시험 종료일 이후다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "career"
    ],
    "title": "데이트도 자기계발",
    "detail": "카페에서 둘이 앉아 각자 공부하는 것을 가장 알찬 데이트라고 생각한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "noex"
    ],
    "title": "정리된 연락, 남은 추억",
    "detail": "전 연인과 연락하지 않지만 예전에 받은 물건은 실용적이라는 이유로 계속 사용한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "noex"
    ],
    "title": "전 연인 관련 검색 금지",
    "detail": "과거 연애에 관한 질문 자체를 금지한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "height"
    ],
    "title": "커플 사진 원근법",
    "detail": "키 차이 때문에 함께 찍는 셀카마다 상대가 까치발을 들어야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "height"
    ],
    "title": "눈높이 자동 조절",
    "detail": "키 차이가 커서 서서 이야기하면 자꾸 고개를 들어야 한다. 오래 걸으면 목이 뻐근하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "looks"
    ],
    "title": "칭찬 인플레이션",
    "detail": "외모 칭찬에 익숙해 연인의 칭찬에도 별다른 반응이 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "looks"
    ],
    "title": "사진 속 주인공 교체",
    "detail": "둘이 함께 찍은 사진인데 지인들이 상대의 외모만 칭찬한다. 내 사진을 올린 보람이 줄어든다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "corp"
    ],
    "title": "사원증 소개팅",
    "detail": "새로운 사람을 만날 때마다 회사 이름을 먼저 말하고 연인도 그에 걸맞아야 한다고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "corp"
    ],
    "title": "사내 일정 최우선",
    "detail": "기념일 약속도 상사의 저녁 식사 제안 한 번에 밀린다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "corp"
    ],
    "title": "배우자 스펙 면접",
    "detail": "결혼 상대의 직장과 경력도 사내 채용 기준처럼 평가한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "salary"
    ],
    "title": "성과급은 내 돈",
    "detail": "평소에는 데이트 비용을 칼같이 반반 내고 성과급은 본인 보상이라고 따로 관리한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "salary"
    ],
    "title": "연봉 공개 후 생색",
    "detail": "식사 한 번 계산할 때마다 본인이 더 많이 버는 이야기를 꺼낸다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nofriend"
    ],
    "title": "소개받을 이성 친구 없음",
    "detail": "이성 친구가 없는 만큼 상대의 이성 친구들과 함께 어울릴 때 처음에는 대화가 어색하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "house"
    ],
    "title": "선입주 부모님",
    "detail": "본인 명의 집에 부모님이 거주해 신혼집은 별도로 필요하다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "house"
    ],
    "title": "신혼집 입주 대기",
    "detail": "집은 있지만 세입자 계약이 남아 결혼 후에도 한동안 각자 살아야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "house"
    ],
    "title": "신혼집 입주 심사",
    "detail": "본인 집에 들어와 살려면 상대의 생활비 분담과 가사 몫을 일방적으로 정한 계약서에 동의해야 한다.",
    "grade": "E",
    "ban": [],
    "mode": "male"
  },
  {
    "req": [
      "pro"
    ],
    "title": "휴일 업무 연락",
    "detail": "업무 책임이 큰 직종이라 휴일에도 급한 고객 연락이 오면 데이트 중 잠시 자리를 비운다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "pro"
    ],
    "title": "전문가 모드 해제 불가",
    "detail": "연인의 고민을 들어주다가도 업무처럼 진단하고 평가한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "shoulder"
    ],
    "title": "포옹 공간 부족",
    "detail": "좁은 소파에 같이 앉으면 상대가 팔걸이 쪽으로 밀려난다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "shoulder"
    ],
    "title": "커플룩 재고 차이",
    "detail": "어깨가 넓어 맞는 옷을 찾으려면 핏을 확인해야 한다. 커플룩을 온라인으로 한 번에 주문하기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "army"
    ],
    "title": "전우회 정기 소집",
    "detail": "전역 후에도 친하게 지낸 전우들과 정기적으로 만나서 가끔 주말 데이트 일정이 겹친다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "young"
    ],
    "title": "결혼은 서로 다른 시계",
    "detail": "연애는 즐겁지만 또래 친구들이 아직 결혼을 많이 하지 않아 결혼 시점에 대한 감각이 다르다.",
    "grade": "C",
    "ban": [
      "marry"
    ]
  },
  {
    "req": [
      "young"
    ],
    "title": "결혼 시계 불일치",
    "detail": "연애는 진지하지만 결혼 시점은 한참 뒤로 생각한다.",
    "grade": "R",
    "ban": [
      "marry"
    ]
  },
  {
    "req": [
      "invest"
    ],
    "title": "데이트 중 수익률 확인",
    "detail": "분위기 좋은 레스토랑에서도 평가손익 알림이 울리면 대화가 끊긴다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "public"
    ],
    "title": "안정성 역면접",
    "detail": "본인 직장이 안정적이라는 이유로 상대의 직업 안정성까지 깐깐하게 따진다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "public"
    ],
    "title": "정시 퇴근 후 개인 일정",
    "detail": "퇴근은 정확하지만 본인 취미 일정이 먼저라 평일 데이트는 별도 예약이 필요하다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "slim"
    ],
    "title": "야식 메이트 모집 실패",
    "detail": "지금의 체형을 유지하려고 식단을 챙기는 사람이다. 밤에 치킨을 주문하면 혼자 남은 치킨까지 책임져야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "slim"
    ],
    "title": "외식 메뉴 조율",
    "detail": "식단을 관리하는 날에는 같이 먹을 메뉴를 찾는 데 시간이 걸린다. 오늘은 각자 다른 메뉴를 주문한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "hair"
    ],
    "title": "배수구 대공사",
    "detail": "막힌 배수구 청소가 상대의 고정 업무다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "hair"
    ],
    "title": "헤어 건조 대기실",
    "detail": "머리를 말리는 시간 때문에 숙소 체크아웃 준비를 한참 일찍 시작한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "cute"
    ],
    "title": "부탁 자동 승인",
    "detail": "부탁을 거절하면 애정이 식었다고 받아들인다.",
    "grade": "R",
    "ban": [
      "free",
      "not_touchy",
      "no_reassure"
    ]
  },
  {
    "req": [
      "cute"
    ],
    "title": "아침 애정 출석부",
    "detail": "매일 기상 직후 애정 표현 통화를 해야 한다.",
    "grade": "R",
    "ban": [
      "contact",
      "free",
      "no_reassure"
    ]
  },
  {
    "req": [
      "natural"
    ],
    "title": "필터 효과 역전",
    "detail": "민낯도 예뻐서 보정 없이 사진을 올리고 싶어 한다. 같이 찍힌 나는 보정이 조금 필요해 고민이다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "natural"
    ],
    "title": "준비시간 역전",
    "detail": "화장 없이도 예뻐서 여행지에서 먼저 준비를 마친다. 상대가 씻고 머리를 말리는 동안 기다려야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "dual"
    ],
    "title": "퇴근 후 가사 협상",
    "detail": "둘 다 일한다는 이유로 가사 분담을 매번 다시 협상한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "dual"
    ],
    "title": "퇴근 후 방전",
    "detail": "둘 다 퇴근하면 쉬고 싶어서 저녁 메뉴를 정할 기력조차 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nolux"
    ],
    "title": "선물 선택지 삭제",
    "detail": "기념일에 브랜드 선물을 주면 굳이 이 돈을 왜 썼냐고 묻는다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nolux"
    ],
    "title": "기념일 선물 난이도 상승",
    "detail": "유명 브랜드로 안전하게 선물을 고르는 방법이 통하지 않아 상대 취향을 처음부터 조사해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "reply",
      "many"
    ],
    "title": "커플 상담 생중계",
    "detail": "둘의 대화를 캡처해 친구 단톡방에서 답변을 추천받는다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "emotion",
      "sns"
    ],
    "title": "공개 사과문 요청",
    "detail": "둘만의 갈등인데 SNS에서 사과해야 풀리는 스타일이다.",
    "grade": "E",
    "ban": [
      "state_hurt"
    ]
  },
  {
    "req": [
      "emotion",
      "funny",
      "sns"
    ],
    "title": "커플 갈등 시즌 2",
    "detail": "첫 싸움 콘텐츠의 반응이 좋아 후속편을 제작 중이다.",
    "grade": "E",
    "ban": [
      "mood_manners"
    ]
  },
  {
    "req": [
      "emotion",
      "edu"
    ],
    "title": "감상평 길이 차이",
    "detail": "감정 표현을 잘하고 생각을 체계적으로 정리해서 함께 본 영화의 감상평이 어느새 토론으로 이어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "calm",
      "edu"
    ],
    "title": "연애 분쟁조정위원회",
    "detail": "싸우면 양측의 서면 진술을 받고 참고인 출석을 요청한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "clean",
      "parents"
    ],
    "title": "가사 서비스의 진실",
    "detail": "집 비밀번호를 아는 부모님이 매일 방문해 청소를 도와준다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "clean",
      "money"
    ],
    "title": "당근마켓 자산운용팀",
    "detail": "연인의 수집품을 유휴자산으로 평가하고 매각 견적을 낸다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "clean",
      "game"
    ],
    "title": "봉인된 작은방",
    "detail": "거실은 호텔처럼 깔끔하지만 작은방은 미개봉 한정판 창고다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "cook",
      "many"
    ],
    "title": "가정식 백반 무한리필",
    "detail": "매주 일요일 지인들이 집에 와서 밥을 먹고 간다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "cook",
      "exp"
    ],
    "title": "전 연인의 레시피북",
    "detail": "메뉴를 설명할 때마다 전 연인과의 추억이 따라온다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "cook",
      "sns"
    ],
    "title": "먹기 전에 구독 좋아요",
    "detail": "촬영과 썸네일 제작이 끝나야 식사를 시작할 수 있다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "cook",
      "money"
    ],
    "title": "양파 선물거래",
    "detail": "양파 가격이 싸다는 이유로 40kg을 매수했다. 이번 달 메뉴는 양파다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "money",
      "anni"
    ],
    "title": "기념일 충당부채",
    "detail": "향후 3년간 기념일 예상 지출과 분담표를 엑셀로 공유한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "money",
      "exp"
    ],
    "title": "데이트 세무조사",
    "detail": "헤어지면 정산하기 위해 모든 데이트 영수증을 보관한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "money",
      "saving"
    ],
    "title": "결혼식 기회비용 분석",
    "detail": "결혼식 비용을 투자했을 때 30년 후의 수익률을 먼저 계산한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "money",
      "gift"
    ],
    "title": "선물 환금성 평가",
    "detail": "상대 취향보다 중고 거래 가격 방어력을 중요하게 본다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "corp",
      "salary"
    ],
    "title": "회사식 연애 평가",
    "detail": "연애에서도 기념일 준비와 갈등 해결을 성과 지표처럼 평가한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "corp",
      "salary",
      "reply"
    ],
    "title": "메신저 업무 혼선",
    "detail": "회사 메신저와 연애 메시지 모두 빠르게 처리하다가 여자친구에게 확인했습니다라는 답장이 날아온다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "corp",
      "seoul"
    ],
    "title": "신혼집 출퇴근 독점",
    "detail": "수도권 신혼집 후보가 본인 회사 통근버스 노선에 맞춰 정해진다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "corp",
      "career"
    ],
    "title": "사내 스펙 무한 성장",
    "detail": "승진 교육으로 향후 2년간 주말이 예약되어 있다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "salary",
      "invest"
    ],
    "title": "데이트 수익률 계산",
    "detail": "함께 여행할 돈을 투자했으면 얼마가 되었을지 여행 내내 이야기한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "salary",
      "parents"
    ],
    "title": "가족 중앙은행",
    "detail": "가족의 사업 자금과 생활비 요청을 전담한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "house",
      "retire"
    ],
    "title": "이미 완성된 노후 계획",
    "detail": "부모님의 노후 거주지가 본인 소유 아파트다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "house",
      "marry",
      "parents"
    ],
    "title": "신혼집 설계 완료",
    "detail": "부모님 방까지 설계했다. 배우자 의견만 빠졌다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "house",
      "hobby"
    ],
    "title": "신혼집 박물관",
    "detail": "방 두 개는 수집품 전시실로 이미 용도가 확정됐다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "house",
      "pet"
    ],
    "title": "부동산 선점 세력",
    "detail": "방 하나는 반려동물 전용 공간이다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "looks",
      "nofriend"
    ],
    "title": "팬과 친구는 다릅니다",
    "detail": "이성 친구는 없지만 이성 팬 전용 오픈채팅방을 운영한다.",
    "grade": "R",
    "ban": [
      "clear_boundaries",
      "no_flirt"
    ]
  },
  {
    "req": [
      "looks",
      "abroad"
    ],
    "title": "여행 사진의 주인공",
    "detail": "여행을 많이 다니고 사진도 잘 나와 함께 여행하면 상대 사진을 찍어 주는 시간이 길어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "looks",
      "fashion",
      "exp"
    ],
    "title": "전속 스타일리스트",
    "detail": "전 연인에게 데이트 착장 조언을 받는다.",
    "grade": "E",
    "ban": [
      "noex",
      "clear_boundaries"
    ]
  },
  {
    "req": [
      "height",
      "gym"
    ],
    "title": "주말 경기 우선",
    "detail": "키가 크고 운동을 꾸준히 해 주말 농구 모임에 자주 불려간다. 경기 일정과 데이트 일정을 맞춰야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gym",
      "cook"
    ],
    "title": "닭가슴살 오마카세",
    "detail": "모든 요리에 단백질 함량이 표시된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gym",
      "travel"
    ],
    "title": "신혼여행 체육대회",
    "detail": "여행 일정에 해외 마라톤과 체육관 투어가 포함된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "cute",
      "reply"
    ],
    "title": "모닝콜 출석부",
    "detail": "기상 직후 애정 통화를 해야 출석이 인정된다.",
    "grade": "R",
    "ban": [
      "contact",
      "free",
      "no_reassure"
    ]
  },
  {
    "req": [
      "public",
      "seoul"
    ],
    "title": "사택 기준 신혼집",
    "detail": "신혼집 후보가 본인의 사택과 통근 혜택을 포기하지 않는 범위로 제한된다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "dual",
      "parents"
    ],
    "title": "맞벌이 급여 가족 우선",
    "detail": "두 사람의 공동생활비를 정하기 전에 가족 사업에 보낼 금액부터 확정한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "young",
      "abroad"
    ],
    "title": "장거리 연애 사전 통보",
    "detail": "해외 체류 계획을 짜고 나서 연인에게 장거리 연애를 할 수 있는지 묻는다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "pro",
      "marry"
    ],
    "title": "주말 사업장 호출",
    "detail": "결혼 후에도 운영 중인 사업장이나 고객 일정 때문에 주말 계획을 유연하게 잡아야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "invest",
      "game"
    ],
    "title": "차트와 레이드",
    "detail": "미국 증시와 레이드 시간이 겹쳐 데이트는 새벽뿐이다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "parents",
      "marry"
    ],
    "title": "가족 인사위원회",
    "detail": "결혼 상대를 최종 승인하는 가족회의가 열린다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "parents",
      "travel"
    ],
    "title": "가족 패키지 추가 옵션",
    "detail": "커플 여행 예약에 부모님 두 자리가 자동 추가된다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "parents",
      "kids"
    ],
    "title": "손주 운영위원회",
    "detail": "양가 부모님이 미래 자녀의 교육기관 회의를 시작했다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "many",
      "car"
    ],
    "title": "지정 대리기사 VIP",
    "detail": "친구들 회식이 끝날 때마다 픽업 요청을 받는다.",
    "grade": "R",
    "ban": [
      "afterwork_home"
    ]
  },
  {
    "req": [
      "few",
      "homebody"
    ],
    "title": "연인 1인 서버",
    "detail": "연인에게 모든 사회적 기능을 기대한다.",
    "grade": "E",
    "ban": [
      "independent",
      "free",
      "contact",
      "no_whine",
      "no_reassure"
    ]
  },
  {
    "req": [
      "hobby",
      "game"
    ],
    "title": "길드의 원수",
    "detail": "같은 게임을 하지만 알고 보니 경쟁 길드 소속이다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "game",
      "calm"
    ],
    "title": "조용한 협동 플레이",
    "detail": "게임 중에도 차분하게 실수를 분석해 같이 플레이하는 연인은 신나게 즐기기보다 복기하는 시간이 길어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nogame",
      "drink"
    ],
    "title": "건전한 취미 강제 동기화",
    "detail": "술과 게임을 하지 않는 본인 기준에 맞춰 연인에게도 모든 여가를 바꾸라고 한다.",
    "grade": "E",
    "ban": [
      "no_drink_pressure"
    ]
  },
  {
    "req": [
      "nosns",
      "funny"
    ],
    "title": "익명 커뮤니티 스타",
    "detail": "익명 게시판에 커플 일화를 연재한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "bright",
      "voice"
    ],
    "title": "전속 행사 MC",
    "detail": "지인 행사를 무료 진행해 주말이 가득하다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "voice",
      "homebody"
    ],
    "title": "집 안 녹음 부스",
    "detail": "집에서 좋은 목소리로 방송이나 녹음을 즐겨 조용히 해야 하는 시간이 생긴다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "travel",
      "abroad",
      "language"
    ],
    "title": "해외 정착 프로젝트",
    "detail": "여행 경험과 외국어 실력을 바탕으로 해외에서 일하며 살아볼 계획이 있다. 국내 정착을 원하는 상대와 미래 계획이 갈린다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "nopet",
      "petlove"
    ],
    "title": "결혼하면 다섯 마리",
    "detail": "결혼 후 구조묘 다섯 마리를 입양할 계획이다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "nodebt",
      "parents"
    ],
    "title": "가족 채무 대납",
    "detail": "본인 명의 빚은 없지만 부모님 대출을 갚는다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "nofriend",
      "exp"
    ],
    "title": "전 연인은 별도 분류",
    "detail": "이성 친구는 없지만 전 연인과 정기적으로 연락한다.",
    "grade": "E",
    "ban": [
      "noex",
      "clear_boundaries",
      "no_flirt"
    ]
  },
  {
    "req": [
      "listen",
      "many"
    ],
    "title": "상담센터 공동 운영",
    "detail": "친구들 연애 상담으로 본인 연애 시간이 부족하다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "apology",
      "sns"
    ],
    "title": "공식 입장문 배포",
    "detail": "사과문을 먼저 게시하고 당사자에게 링크를 보낸다.",
    "grade": "E",
    "ban": [
      "state_hurt"
    ]
  },
  {
    "req": [
      "honest",
      "funny"
    ],
    "title": "팩트 폭격 코미디",
    "detail": "상대가 감추고 싶은 사실도 농담으로 공개한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "contact",
      "free"
    ],
    "title": "공동 일정 자연 증발",
    "detail": "연락을 재촉하지도 구속하지도 않아서 먼저 약속을 잡는 사람이 없으면 주말이 그대로 지나간다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "sleep",
      "reply"
    ],
    "title": "정기점검 중입니다",
    "detail": "밤 9시부터 아침 6시까지 자동응답으로 전환된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gift",
      "sns"
    ],
    "title": "선물 언박싱 의무",
    "detail": "모든 선물은 포장을 뜯기 전에 영상 촬영해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "kids",
      "money"
    ],
    "title": "태어나기 전 신용평가",
    "detail": "미래 자녀 학원비를 계산해 현재 생활비를 제한한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "career",
      "time"
    ],
    "title": "연애 캘린더 슬롯",
    "detail": "데이트는 정확히 90분이다. 이후 자기계발 시간이 시작된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "marry",
      "edu",
      "career"
    ],
    "title": "부부 역량 개발 회의",
    "detail": "결혼도 장기 계획으로 보고 자기계발을 함께하고 싶어 한다. 상대는 휴일에는 공부 얘기를 그만하고 싶다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "parents",
      "many",
      "sns"
    ],
    "title": "가족 및 지인 공개 청문회",
    "detail": "커플 갈등이 생기면 가족과 친구 단톡방 양쪽에 자문을 구한다.",
    "grade": "L",
    "ban": []
  },
  {
    "req": [
      "drink",
      "car",
      "kind"
    ],
    "title": "지정 대리기사",
    "detail": "친구 술자리가 끝나면 새벽마다 전원 귀가를 책임진다.",
    "grade": "R",
    "ban": [
      "afterwork_home"
    ]
  },
  {
    "req": [
      "cook",
      "kind"
    ],
    "title": "주말 도시락 공장",
    "detail": "지인들의 도시락 주문까지 받아 주방이 영업장처럼 돌아간다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "clean",
      "kind"
    ],
    "title": "출장 청소 계약",
    "detail": "친구들이 이사할 때마다 무급으로 청소를 맡아준다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "clean",
      "money"
    ],
    "title": "당근마켓 긴급 매각",
    "detail": "정리와 돈 관리에 익숙해 상대의 소장품까지 중고 시세를 검색하고 반복해서 처분을 권한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "emotion",
      "sns"
    ],
    "title": "기분 상태 전광판",
    "detail": "감정 변화를 메신저 상태 메시지로 계속 갱신한다.",
    "grade": "C",
    "ban": [
      "mood_manners"
    ]
  },
  {
    "req": [
      "money",
      "independent"
    ],
    "title": "부부 독립채산제",
    "detail": "배우자에게 돈을 빌려줄 때도 차용증을 작성한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "car",
      "family"
    ],
    "title": "친척 공동 차량",
    "detail": "본인 차지만 친척들이 여행 때마다 예약해 사용한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "weekend",
      "time"
    ],
    "title": "주말 예약제",
    "detail": "금요일 자정까지 신청하지 않은 데이트는 다음 주로 넘어간다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gym",
      "invest"
    ],
    "title": "운동 장비 투자 브리핑",
    "detail": "운동을 즐기면서 재테크도 하다 보니 새 운동기구를 살 때마다 가격과 장기 활용도를 분석한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "bright",
      "funny",
      "kind"
    ],
    "title": "모든 모임 MC",
    "detail": "지인의 행사를 무료로 진행한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "homebody",
      "hobby"
    ],
    "title": "온라인 주민대표",
    "detail": "커뮤니티 분쟁을 중재하느라 집에서도 계속 바쁘다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nopet",
      "petlove",
      "kind"
    ],
    "title": "주말 펫시터",
    "detail": "본인 반려동물은 없지만 친구 강아지를 매주 돌본다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "petlove",
      "kind"
    ],
    "title": "펫 유치원 원장",
    "detail": "지인들의 반려동물 돌봄 요청을 모두 받아준다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nodebt",
      "parents"
    ],
    "title": "현금 없는 무채무자",
    "detail": "저축해 둔 돈 대부분을 가족에게 빌려줘 현재 본인 저축액이 1억 원 미만이고 가용 현금도 거의 없다.",
    "grade": "E",
    "ban": [
      "saving"
    ]
  },
  {
    "req": [
      "edu",
      "kind"
    ],
    "title": "동문회 영업 담당",
    "detail": "동문의 보험과 사업 소개 요청을 거절하지 못한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "language",
      "abroad"
    ],
    "title": "신혼여행 편도 티켓",
    "detail": "해외 정착을 꿈꿔 신혼여행 후보지부터 현지 취업과 월세를 조사한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "anni",
      "sns"
    ],
    "title": "리액션 재촬영",
    "detail": "선물 받을 때 반응이 부족하면 영상을 다시 찍는다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "retire",
      "kind"
    ],
    "title": "은퇴 후 창업",
    "detail": "부모님 식당에서 주말마다 무급으로 일을 돕는다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "voice",
      "kind"
    ],
    "title": "기상 알람 무료 배포",
    "detail": "목소리가 좋고 부탁을 잘 들어줘 친구들이 행사 안내 음성이나 영상 내레이션을 자주 요청한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "abroad",
      "language"
    ],
    "title": "해외 생활 적응 시험",
    "detail": "여행 중 상대가 현지 생활에 얼마나 잘 적응하는지 은근히 평가한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "stable",
      "kind"
    ],
    "title": "연차 양도 천사",
    "detail": "동료의 근무 요청 때문에 휴가를 자주 반납한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "listen",
      "kind"
    ],
    "title": "무료 심야 상담소",
    "detail": "주변인 고민 상담으로 새벽까지 통화한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "honest",
      "parents"
    ],
    "title": "상견례 정보공개청구",
    "detail": "둘만 알고 있기로 한 일도 가족이 물으면 그대로 답한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "gift",
      "kind"
    ],
    "title": "선물 전문가 무료 대행",
    "detail": "지인의 연인에게 줄 선물까지 대신 골라준다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "gift",
      "anni"
    ],
    "title": "기념품 창고",
    "detail": "기념일마다 서로에게 준 선물의 포장과 카드를 보관하다 보니 수납 공간이 모자란다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "kids",
      "parents"
    ],
    "title": "육아 공동주주 모집",
    "detail": "육아 계획에 양가 부모님 역할까지 배정했다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "career",
      "marry"
    ],
    "title": "신혼생활 목표관리",
    "detail": "공동 목표를 분기별로 설정하고 진척도 보고를 요구한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "height",
      "gym"
    ],
    "title": "커플 운동회",
    "detail": "키가 크고 운동을 꾸준히 해서 가볍게 배드민턴을 쳐도 실력 차이가 크다. 상대는 운동보다 응원을 하게 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "height",
      "fashion"
    ],
    "title": "커플룩 브랜드 탐색",
    "detail": "키가 큰 체형에 맞는 옷을 잘 찾아 입지만 같은 디자인으로 상대 사이즈까지 구하기는 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "looks",
      "sns"
    ],
    "title": "싱글 캐릭터 계약",
    "detail": "광고 계약상 연애 사실을 공개할 수 없다.",
    "grade": "E",
    "ban": [
      "open_relationship"
    ]
  },
  {
    "req": [
      "looks",
      "fashion"
    ],
    "title": "외모 관리 적립금",
    "detail": "미용과 패션 관리에 월 100만 원을 쓴다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "salary",
      "family"
    ],
    "title": "월 300만 원 가족 지원",
    "detail": "가족 여러 명의 생활비를 책임진다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "salary",
      "parents"
    ],
    "title": "가족 사업 연대보증",
    "detail": "가족 사업체의 상당한 채무에 보증 책임이 있다.",
    "grade": "L",
    "ban": [
      "nodebt"
    ]
  },
  {
    "req": [
      "few",
      "reply"
    ],
    "title": "연애 시 친구 전원 해고",
    "detail": "연애하면 친구들과 연락을 끊고 연인에게 의존한다.",
    "grade": "R",
    "ban": [
      "many",
      "independent",
      "free",
      "contact",
      "no_reassure"
    ]
  },
  {
    "req": [
      "pro",
      "kind"
    ],
    "title": "무료 상담 지옥",
    "detail": "지인들의 전문 상담 요청이 매일 들어온다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "shoulder",
      "kind"
    ],
    "title": "동호회 이삿짐 담당",
    "detail": "지인들이 이사할 때마다 힘쓰는 일을 전담한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "shoulder",
      "gym"
    ],
    "title": "홈짐 우선 인테리어",
    "detail": "거실에 소파 대신 운동기구를 설치하고 싶어 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "army",
      "travel"
    ],
    "title": "캠핑은 야영 훈련",
    "detail": "캠핑에서도 기상 시간과 배식 순서를 정한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "young",
      "edu"
    ],
    "title": "장거리 연애 입학원서",
    "detail": "유학 계획을 먼저 확정하고 상대가 기다려 줄 것을 당연하게 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "young",
      "career"
    ],
    "title": "연애 휴학 신청",
    "detail": "자기계발 계획을 세운 뒤 연애는 성과가 나올 때까지 잠시 쉬자고 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "req": [
      "invest",
      "money"
    ],
    "title": "부부 헤지펀드",
    "detail": "배우자의 자산도 본인 투자 전략에 편입하려 한다.",
    "grade": "E",
    "ban": []
  },
  {
    "req": [
      "slim",
      "fashion"
    ],
    "title": "커플룩 핏 격차",
    "detail": "같은 디자인의 옷을 입고 사진을 찍어도 상대의 실루엣이 유독 잘 살아난다. 커플룩인데 내 옷만 평범해 보인다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "slim",
      "sns"
    ],
    "title": "식단과 맛집 투어 충돌",
    "detail": "몸매 관리를 하면서 SNS 맛집 사진도 즐겨 찍는다. 먹어 보고 싶은 메뉴는 많지만 함께 주문할 수 있는 양에는 한계가 있다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "hair",
      "fashion"
    ],
    "title": "바람 부는 날의 사진",
    "detail": "긴 생머리에 어울리는 스타일로 꾸미고 나왔지만 바람이 불면 머리카락을 정리한 뒤에야 커플 사진을 찍을 수 있다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "natural",
      "sns"
    ],
    "title": "무보정 커플 사진 협상",
    "detail": "민낯도 예뻐 자연스러운 사진을 SNS에 올리고 싶어 한다. 같이 찍힌 상대는 자기 얼굴만 조금 보정하고 싶다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "natural",
      "parents"
    ],
    "title": "가족 앨범 속 외모 칭찬",
    "detail": "가족에게 함께 찍은 사진을 보여 주면 가족들이 딸의 미모부터 칭찬한다. 남자친구는 인사말보다 외모 이야기를 오래 듣는다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nolux",
      "hobby"
    ],
    "title": "브랜드 대신 취미 장비",
    "detail": "명품에는 관심이 없지만 좋아하는 취미의 한정판 장비에는 지출을 아끼지 않는다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nolux",
      "travel"
    ],
    "title": "명품 대신 항공권",
    "detail": "장거리 비행은 반드시 비즈니스석을 이용한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nofriend"
    ],
    "anyOf": [
      "corp",
      "public",
      "pro"
    ],
    "title": "업무상 관계입니다",
    "detail": "이성 동료와 밤마다 통화하지만 본인 기준으로는 업무 관계이므로 이성 친구가 아니라고 설명한다.",
    "grade": "R",
    "ban": [
      "clear_boundaries",
      "no_flirt"
    ]
  },
  {
    "req": [
      "corp"
    ],
    "title": "사내 할인 데이트",
    "detail": "데이트 메뉴를 고를 때 회사 제휴 할인이 되는 곳부터 검색한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "house"
    ],
    "title": "인테리어 현상 유지",
    "detail": "자가라 이미 가구 배치가 굳어져 상대의 가구를 들일 공간이 부족하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "public"
    ],
    "title": "복지몰 기념일",
    "detail": "기념일 선물을 고를 때 상대 취향보다 복지포인트 소진 기한이 먼저다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "drink"
    ],
    "title": "건배는 탄산수",
    "detail": "술집에서는 무알코올 메뉴가 있는 곳만 후보에 올린다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "emotion"
    ],
    "title": "감상평 제출 요청",
    "detail": "함께 본 영화나 공연이 끝나면 각자 느낀 점을 길게 이야기하고 싶어 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "parents"
    ],
    "title": "가족 전화 타임",
    "detail": "데이트 도중에도 매일 정해진 시간에 부모님 안부 전화를 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "weekend"
    ],
    "title": "평일 데이트 품절",
    "detail": "주말에 몰아서 만나면 충분하다고 생각해 평일의 짧은 데이트 요청은 거절한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "marry"
    ],
    "title": "웨딩홀 시세 알림",
    "detail": "데이트 중 지나가는 예식장마다 대관료와 식대를 확인한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "many"
    ],
    "title": "단톡방 알림 폭주",
    "detail": "친구 단톡방이 많아 식사 중에도 휴대폰이 계속 울린다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "bright"
    ],
    "title": "아침부터 기상 방송",
    "detail": "휴일 아침에도 흥이 넘쳐 늦잠을 함께 즐기기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "calm"
    ],
    "title": "리액션 최소 사양",
    "detail": "놀라운 선물을 줘도 반응이 잔잔해 좋아하는지 알기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "funny"
    ],
    "title": "아재개그 정기배송",
    "detail": "식당 메뉴판부터 지하철 안내문까지 말장난 소재로 활용한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "independent"
    ],
    "title": "혼자만의 일정 고정",
    "detail": "매주 혼자 보내는 시간이 정해져 있어 그날은 데이트를 잡지 않는다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nodebt"
    ],
    "title": "할부 결제 금지",
    "detail": "무이자 할부도 싫어해 큰 지출은 돈을 모은 뒤에만 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "seoul"
    ],
    "title": "중간 지점의 함정",
    "detail": "둘 다 수도권에 살아 중간에서 만나기로 했는데 환승 노선이 달라 한쪽만 이동 시간이 길어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "edu"
    ],
    "title": "전공 설명 확장팩",
    "detail": "전공과 관련된 이야기만 나오면 설명이 강의처럼 길어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "nogame"
    ],
    "title": "튜토리얼부터 난관",
    "detail": "둘이 가볍게 즐길 협동 게임도 조작법부터 설명해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "game"
    ],
    "title": "일일퀘스트 체크아웃",
    "detail": "자기 전에는 짧게라도 게임 일일 과제를 마쳐야 마음이 편하다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "sns"
    ],
    "title": "사진 촬영 대기번호",
    "detail": "카페에 들어가면 음료 사진을 먼저 찍고 마신다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "retire"
    ],
    "title": "은퇴 여행 일정표",
    "detail": "부모님의 은퇴 후 여행 계획을 함께 짜 주느라 가끔 주말 일정이 밀린다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "exp"
    ],
    "title": "익숙한 데이트 코스",
    "detail": "데이트 장소가 늘 검증된 코스 위주라 새로운 장소를 찾아다니는 재미가 적다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "saving"
    ],
    "title": "적금 만기 캘린더",
    "detail": "저축 목표를 지키기 위해 큰 소비나 여행 날짜를 적금 만기 이후로 잡는다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "listen"
    ],
    "title": "맞장구 무한루프",
    "detail": "이야기는 잘 들어주지만 본인 의견을 듣고 싶을 때도 질문만 돌려준다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "noex"
    ],
    "title": "추억 장소 우회",
    "detail": "전 연인과 마주칠 가능성이 있는 단골 장소는 데이트 후보에서 제외한다.",
    "grade": "C",
    "ban": []
  },
  {
    "req": [
      "cute"
    ],
    "title": "애칭 자동 생성기",
    "detail": "둘만의 애칭을 자주 만들어 사람들 앞에서도 무심코 부른다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "house"
    ],
    "title": "신혼집 상향평준화",
    "detail": "본인 집이 이미 있으니 결혼 후 살 집은 남자가 그보다 더 좋은 조건으로 마련해야 한다고 생각한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "house"
    ],
    "title": "여왕의 영토",
    "detail": "결혼해서 본인 집에 들어와 살더라도 가구 배치와 생활 방식은 기존대로 유지해야 한다고 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "house"
    ],
    "title": "집이 있는데 집을 또 구해요?",
    "detail": "본인 집은 개인 자산으로 남겨두고 신혼집은 별개로 준비하기를 기대한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "house"
    ],
    "title": "내 집이니까 내 규칙",
    "detail": "신혼집을 제공한다는 이유로 상대에게 집안일과 생활 규칙의 결정권을 내주지 않는다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "salary"
    ],
    "title": "연봉 역전 면접",
    "detail": "본인보다 적게 버는 남자는 가사나 생활비에서 더 많은 몫을 맡아야 한다고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "salary"
    ],
    "title": "연봉으로 해결했습니다",
    "detail": "둘의 갈등에 생활비를 충분히 벌어 온다는 말로 대화를 끝내려 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "corp"
    ],
    "title": "동료 남편 비교표",
    "detail": "회사 동료들의 남편이 해 준 선물과 여행을 듣고 돌아와 우리 커플의 수준을 비교한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "corp"
    ],
    "title": "사내 직급 연애 적용",
    "detail": "데이트 계획을 설명하면서 상대에게 부하 직원처럼 진행 상황을 확인한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "looks"
    ],
    "title": "여행 사진 기사 교대 없음",
    "detail": "사진이 잘 나오는 여자친구를 찍어 주다 보니 여행 앨범에는 여자친구 독사진만 많고 남자친구 사진은 거의 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "looks"
    ],
    "title": "인증샷 반응의 격차",
    "detail": "같이 찍은 사진을 올리면 친구들의 관심이 남자친구 외모에 집중된다. 여자친구는 본인 이야기도 듣고 싶다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "nofriend"
    ],
    "title": "남사친은 없고 썸남은 있었다",
    "detail": "현재 남사친은 없지만 과거 썸 상대의 연락은 거절하기 어려워한다.",
    "grade": "E",
    "ban": [
      "noex"
    ]
  },
  {
    "mode": "male",
    "req": [
      "nofriend"
    ],
    "title": "이성 친구 모임 적응기",
    "detail": "여사친이 없어 여자친구의 친구들과 처음 함께 만나는 자리가 어색하다. 둘만 만날 때보다 대화가 조심스럽다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "dual"
    ],
    "title": "맞벌이지만 프로포즈는 별도",
    "detail": "생활비는 함께 부담하되 프로포즈와 결혼 준비의 이벤트 비용은 남자가 전담하기를 기대한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "young"
    ],
    "title": "또래 결혼 일정 겹침",
    "detail": "20대 후반의 친구들이 결혼을 준비하는 시기라 주말에 예식과 모임 일정이 몰린다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "young"
    ],
    "title": "아직 청춘입니다",
    "detail": "주말마다 친구들과 새벽까지 놀면서 결혼 후에도 지금의 생활을 그대로 유지하고 싶어 한다.",
    "grade": "R",
    "ban": [
      "sleep"
    ]
  },
  {
    "mode": "female",
    "req": [
      "natural"
    ],
    "title": "준비시간 역습",
    "detail": "화장하지 않아도 예뻐 먼저 준비를 끝낸다. 같이 꾸미고 나가려던 남자친구는 준비를 서두르게 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "nolux"
    ],
    "title": "명품 대신 기념일 여행",
    "detail": "가방에는 관심 없지만 기념일마다 둘이 해외여행을 가야 제대로 챙긴 느낌이라고 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "height"
    ],
    "title": "우산 높이 협상",
    "detail": "키 차이 때문에 우산 하나를 같이 쓰면 상대 쪽 어깨가 젖기 쉽다. 비 오는 날에는 각자 우산을 챙긴다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "house",
      "marry"
    ],
    "title": "혼수 협상 이미 종료",
    "detail": "본인이 집을 갖고 있다는 이유로 예식과 혼수의 예산을 상대에게 통보한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "house",
      "marry"
    ],
    "title": "신혼집은 기존 원상복구",
    "detail": "결혼할 집이 이미 준비됐으니 배우자가 원한 지역이나 인테리어는 검토할 필요가 없다고 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "looks",
      "many"
    ],
    "title": "남친 공개 오디션",
    "detail": "친구 모임에 남자친구를 데려간 뒤 외모와 매너에 대한 친구들의 평가를 전달한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "looks",
      "many"
    ],
    "title": "모임 속 커플 존재감 차이",
    "detail": "외모가 좋고 친구가 많아 모임에 같이 가면 남자친구를 찾는 사람이 끊이지 않는다. 여자친구와 단둘이 이야기할 시간이 줄어든다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "salary",
      "saving"
    ],
    "title": "결혼 자금 입장권",
    "detail": "본인 저축액과 연봉을 기준으로 상대가 결혼 전에 갖춰야 할 자산 목표를 통보한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "salary",
      "saving"
    ],
    "title": "부부 재무팀장 독점",
    "detail": "결혼하면 돈을 잘 모아 온 본인이 상대의 소비 승인권도 가져야 한다고 생각한다.",
    "grade": "E",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "female",
    "req": [
      "fashion",
      "sns"
    ],
    "title": "남친룩 공개 피드백",
    "detail": "남자친구의 데이트 착장을 SNS 투표에 올리고 다음 데이트에 반영하라고 한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "gym",
      "fashion"
    ],
    "title": "여친 헬스장 착장 감독",
    "detail": "함께 운동하자며 상대의 운동복과 운동 루틴까지 본인 기준으로 정한다.",
    "grade": "R",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "female",
    "req": [
      "house",
      "parents",
      "marry"
    ],
    "title": "신혼집 가족 공동 심사",
    "detail": "본인 집에 들어올 배우자의 생활비와 가사 조건을 부모님까지 참여하는 회의에서 결정한다.",
    "grade": "L",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "house",
      "money",
      "marry"
    ],
    "title": "신혼집 무상 입주 약관",
    "detail": "집을 제공한 대가로 배우자가 생활비와 가사를 전담해야 한다는 조건을 뒤늦게 내민다.",
    "grade": "L",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "female",
    "req": [
      "public"
    ],
    "title": "정년 보장 배우자 심사",
    "detail": "본인의 안정적인 직장을 기준으로 상대가 이직이나 창업을 고민하는 것에도 반대한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "public"
    ],
    "title": "퇴근 후 업무 모드",
    "detail": "정해진 업무 절차에 익숙해 부탁을 받으면 언제까지 필요한지부터 확인한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "pro"
    ],
    "title": "전문직 남편 채용 공고",
    "detail": "본인의 직업과 사회적 위치에 맞는 배우자 조건표를 만들어 상대를 평가한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "pro"
    ],
    "title": "가정 내 자문위원장",
    "detail": "전문직이라는 이유로 전문 분야 밖의 부부 문제에서도 본인의 판단이 우선이라고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "beard"
    ],
    "title": "저녁이면 사포 모드",
    "detail": "아침에는 매끈한데 저녁에 뺨을 비비면 수염이 따끔거린다. 다음 날 아침이면 다시 멀쩡하다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "beard"
    ],
    "title": "면도기 충전부터",
    "detail": "여행 가방을 다 쌌는데 면도기를 빠뜨렸다며 출발 직전에 다시 집으로 올라간다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "hairfull"
    ],
    "title": "드라이기 연장 근무",
    "detail": "샤워는 금방 끝나지만 숱 많은 머리 안쪽까지 말리느라 먼저 씻고도 한참 뒤에 나온다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "hairfull"
    ],
    "title": "드라이 시간대 충돌",
    "detail": "숱이 많은 머리를 완전히 말리고 자려다 보니 늦은 밤 드라이기 소리가 오래 난다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "drive"
    ],
    "title": "조수석 내비게이션 금지",
    "detail": "운전에 익숙해서 길을 직접 판단하는 편이다. 조수석에서 다른 길을 추천하면 일단 본인 경로대로 간다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "drive"
    ],
    "title": "운전 실기 감독관",
    "detail": "여자친구가 운전대를 잡으면 주차할 때마다 실시간으로 점수를 매긴다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "initiative"
    ],
    "title": "계획 변경 불가",
    "detail": "맛집 웨이팅까지 계산해 둬서 산책하다 발견한 카페에 들어가기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "initiative"
    ],
    "title": "선택권 자동 위임",
    "detail": "데이트를 잘 이끌어 주지만 어느 순간 상대 의견을 묻는 과정이 생략된다.",
    "grade": "R",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "male",
    "req": [
      "repair"
    ],
    "title": "셀프 시공 시즌제",
    "detail": "선반을 고쳐 준다더니 공구를 사 모으며 집을 주말 작업장으로 만든다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "repair"
    ],
    "title": "기사님 부르면 패배",
    "detail": "고장 난 물건을 직접 고칠 수 있다며 주말을 수리에 쓰고, 둘이 나가기로 한 약속은 작업이 끝날 때까지 미뤄진다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "generous"
    ],
    "title": "오늘도 배부른 데이트",
    "detail": "먹고 싶다는 말만 하면 일단 주문해 준다. 둘이 갔는데 매번 세 명 분량이 나온다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "generous"
    ],
    "title": "결제 내역 기억력 만렙",
    "detail": "평소에는 돈을 아끼지 않지만 싸울 때 지난 기념일에 쓴 금액까지 정확히 기억해 낸다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "boundaries_mom"
    ],
    "title": "양가 행사 최소 운영",
    "detail": "부모님과의 관계에 선을 긋는 데 익숙해서 상대가 가족 행사를 즐기고 싶어 해도 참석 횟수를 줄이려 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "boundaries_mom"
    ],
    "title": "우리끼리 결정했습니다",
    "detail": "양가 부모님이 관여하는 일을 최소화하려다 보니 가족끼리 상의하고 싶었던 결혼식 일정까지 둘만의 일로 처리하려 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "dress_formal"
    ],
    "title": "정장 세탁물 한 벌 추가",
    "detail": "정장을 입고 데이트한 날에는 음식 냄새가 배거나 구겨져서 늦은 밤에도 옷을 따로 손질해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "dress_formal"
    ],
    "title": "정장 데이트의 한계",
    "detail": "퇴근 후 정장 차림으로 만나면 포장마차나 공원 벤치처럼 옷이 더러워질 만한 장소를 피하게 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "conflict"
    ],
    "title": "화해 회의 지금 시작",
    "detail": "혼자 감정을 정리할 시간이 필요한 순간에도 당장 대화하자고 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "conflict"
    ],
    "title": "화해 완료 도장",
    "detail": "자신은 대화를 끝냈다고 생각하면 상대의 감정이 남아 있어도 이미 해결된 일로 분류한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "reliable"
    ],
    "title": "사랑한다는 말 품절",
    "detail": "부탁은 척척 해결해 주는데 보고 싶다는 메시지에는 엄지 이모티콘 하나만 보낸다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "reliable"
    ],
    "title": "해결사 강제 출동",
    "detail": "상대가 그냥 하소연하고 싶을 때도 문제를 고쳐 주겠다고 나선다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "smile"
    ],
    "title": "커플 사진의 웃음 격차",
    "detail": "같이 웃으며 찍은 사진인데 여자친구의 미소만 유독 돋보인다. 내 표정만 다시 찍고 싶어진다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "smile"
    ],
    "title": "순간 포착 난이도",
    "detail": "평소 웃는 순간이 가장 예뻐 사진으로 남기려 하지만 셔터를 누를 때마다 자연스러운 표정이 지나가 버린다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "shortprep"
    ],
    "title": "현관 앞 초고속 대기",
    "detail": "약속 시간보다 먼저 준비를 끝내고 출발하자고 한다. 남자친구는 아직 양말을 찾는 중이다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "shortprep"
    ],
    "title": "준비시간 역산 압박",
    "detail": "본인이 금방 준비하는 만큼 상대도 준비에 오래 걸릴 이유가 없다고 생각한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "casual"
    ],
    "title": "꾸밈 가성비 격차",
    "detail": "남자친구는 한 시간 동안 꾸미고 나왔는데, 티셔츠에 청바지만 입고 나온 여자친구가 더 잘 어울린다. 꾸민 보람이 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "casual"
    ],
    "title": "쇼핑 조언 난이도",
    "detail": "편한 옷도 잘 어울리는 여자친구가 추천한 옷을 따라 입었더니 남자친구에게는 전혀 다른 느낌이 난다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "splitdate"
    ],
    "title": "몰래 결제 실패",
    "detail": "오늘은 내가 사려고 계산대에 갔는데 이미 여자친구가 결제해 버렸다. 깜짝 대접하기가 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "splitdate"
    ],
    "title": "이번 달 데이트 정산표",
    "detail": "평소에는 먼저 계산하지만 월말에 누가 몇 번 냈는지 표로 비교한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "directwish"
    ],
    "title": "선물 링크 선발송",
    "detail": "기념일 한 달 전부터 상품 링크를 보내서 서프라이즈의 여지가 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "directwish"
    ],
    "title": "장바구니 업데이트",
    "detail": "선물 후보를 수시로 바꿔 이미 주문한 상대가 난처해진다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "inlaws"
    ],
    "title": "효도 일정 자동 추가",
    "detail": "부모님께 먼저 안부 전화를 드리고 주말 식사 약속도 잡는다. 덕분에 모처럼 둘만 쉬려던 주말에도 본가에 들를 일이 생긴다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "inlaws"
    ],
    "title": "아들보다 먼저 약속",
    "detail": "남자친구 부모님과 워낙 잘 지내서 함께할 가족 행사나 병원 동행을 먼저 약속한다. 정작 남자친구는 자신의 일정이 확정된 뒤에야 알게 된다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "dateplan"
    ],
    "title": "주말 일정 선점",
    "detail": "가고 싶은 팝업과 전시를 한꺼번에 예약해 상대가 쉴 틈이 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "dateplan"
    ],
    "title": "내가 찾았으니 네가 예약해",
    "detail": "데이트 장소를 먼저 찾지만 실제 예약과 이동 계획은 남자친구에게 전부 넘긴다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_compare"
    ],
    "title": "유행하는 커플 이벤트 불참",
    "detail": "남들이 다 한다는 이유로 기념일 이벤트를 권하면 굳이 따라 할 필요가 없다고 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_compare"
    ],
    "title": "기념일 참고자료 부족",
    "detail": "다른 커플의 이벤트를 기준으로 삼지 않아서 남자친구가 기념일을 준비할 때 인터넷 후기만으로는 취향을 짐작하기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "respect_hobby"
    ],
    "title": "취미 존중과 관심의 차이",
    "detail": "남자친구가 게임하는 시간을 존중하지만 직접 함께 하는 취미는 아니다. 좋아하는 콘텐츠를 같이 즐기기는 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "respect_hobby"
    ],
    "title": "취미 시간 별거",
    "detail": "남자친구의 취미를 방해하지 않으려고 취미 일정에는 함께하지 않는다. 취미를 같이 즐기는 연애를 기대했다면 아쉽다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "photo"
    ],
    "title": "남친 포즈 디렉팅",
    "detail": "사진 찍어 줄 때 턱 각도와 손 위치를 계속 수정해 결국 자연스러운 표정이 사라진다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "photo"
    ],
    "title": "여행 사진 납품일",
    "detail": "여행에서 찍은 커플 사진을 정리할 때 상대에게도 셀렉과 보정을 숙제로 맡긴다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "initiative",
      "generous",
      "sns"
    ],
    "title": "커플 콘텐츠 전속 출연",
    "detail": "데이트 장소부터 비용까지 전부 준비해 준다. 알고 보니 커플 영상의 촬영 콘티도 매번 준비되어 있어 사적인 순간까지 콘텐츠로 공개하기를 요구한다.",
    "grade": "L",
    "ban": [
      "free",
      "nosns"
    ]
  },
  {
    "mode": "male",
    "req": [
      "boundaries_mom",
      "reliable",
      "house"
    ],
    "title": "신혼집 완공 후 통보",
    "detail": "부모님 간섭 없이 본인이 마련한 집을 직접 신혼집으로 준비한다. 배우자와 상의하기도 전에 거주지와 방의 용도, 가구까지 확정해 놓고 변경은 거절한다.",
    "grade": "L",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "male",
    "req": [
      "conflict",
      "generous",
      "salary"
    ],
    "title": "화해 비용 청구서",
    "detail": "갈등이 생길 때마다 먼저 대화를 청하고 비싼 식사와 선물로 화해한다. 이별을 말하는 순간 화해에 쓴 돈까지 전부 돌려달라는 청구 내역을 보낸다.",
    "grade": "L",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "splitdate",
      "money",
      "marry"
    ],
    "title": "결혼 전 데이트 비용 정산서",
    "detail": "데이트 비용을 꾸준히 먼저 부담해 왔지만 결혼 이야기가 나오자 지난 연애 기간에 본인이 더 낸 금액을 전부 계산해 신혼 자금에 추가 납입하라고 요구한다.",
    "grade": "L",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "directwish",
      "dateplan",
      "anni"
    ],
    "title": "기념일 실기시험",
    "detail": "기념일마다 원하는 선물과 데이트 코스를 구체적으로 전달한다. 하지만 그대로 준비하면 시켜서 한 일이라며 인정하지 않고, 그 이상의 준비를 못 하면 애정이 부족하다고 판단한다.",
    "grade": "L",
    "ban": [
      "not_touchy",
      "no_reassure"
    ]
  },
  {
    "mode": "female",
    "req": [
      "inlaws",
      "parents",
      "money"
    ],
    "title": "양가 부양 예산 선결재",
    "detail": "양가 부모님을 살뜰하게 챙기고 가계 관리도 잘한다. 결혼 후에는 배우자와 상의 없이 양가에 매달 생활비를 지원하고 병원비까지 책임지겠다고 약속한다. 부부의 저축 계획은 그 약속을 지키고 남는 돈으로 다시 짜야 한다.",
    "grade": "L",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "male",
    "req": [
      "drive",
      "initiative"
    ],
    "title": "조수석은 관람석",
    "detail": "운전도 일정도 알아서 해 주지만 즉흥적으로 경로를 바꾸자는 제안은 전부 기각한다.",
    "grade": "R",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "male",
    "req": [
      "repair",
      "house"
    ],
    "title": "신혼집 공사 중",
    "detail": "본인 집의 수리를 직접 하다 보니 신혼집 입주 이후에도 방 하나가 몇 달째 공사 현장이다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "dress_formal",
      "fashion"
    ],
    "title": "커플 하객룩 상시 적용",
    "detail": "옷을 잘 입고 정장도 잘 어울려 격식 있는 장소를 즐겨 찾는다. 편한 옷으로 만나는 날보다 드라이클리닝 맡기는 날이 늘어난다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "hairfull",
      "fashion"
    ],
    "title": "미용실 예약 장기전",
    "detail": "숱이 많은 머리를 원하는 스타일로 자르고 손질하려다 보니 미용실 예약 시간이 길어진다. 데이트 시작 시간을 그에 맞춰야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "smile",
      "photo"
    ],
    "title": "셀카 감독판",
    "detail": "사진을 잘 찍고 웃는 모습도 예뻐 커플 사진을 여러 구도로 남기고 싶어 한다. 짧은 산책이 어느새 커플 화보 촬영이 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "shortprep",
      "casual"
    ],
    "title": "꾸밈 시간 비대칭",
    "detail": "편한 옷도 잘 어울리고 준비도 빨라 먼저 나갈 채비를 끝낸다. 남자친구는 정성껏 꾸미려다 매번 준비 시간이 부족하다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "splitdate",
      "money"
    ],
    "title": "데이트 비용 회계감사",
    "detail": "각자 낸 돈은 물론 주차비와 쿠폰 할인분까지 정산한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "respect_hobby",
      "game"
    ],
    "title": "같은 방 다른 게임",
    "detail": "게임을 즐기고 상대 취미도 존중하지만 선호하는 게임이 달라 함께 플레이하기보다 각자의 게임을 하는 날이 많다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "not_touchy"
    ],
    "title": "기념일 오차 허용 범위",
    "detail": "기념일을 하루 늦게 챙겨도 정말 괜찮다고 한다. 정작 내가 작은 일에도 의미를 부여하는 편이라면 둘의 연애 온도 차이가 느껴진다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "not_touchy"
    ],
    "title": "호의의 기준선",
    "detail": "작은 실수에 관대한 만큼 상대도 그래야 한다고 생각해, 내가 서운함을 표현하면 그 정도는 넘어갈 수 있지 않냐고 묻는다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "mood_manners"
    ],
    "title": "평상시와 동일합니다",
    "detail": "힘든 날에도 평소와 똑같이 대한다. 내가 위로해 주고 싶어도 언제 힘든지 알아차리기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "mood_manners"
    ],
    "title": "기분 전환은 각자",
    "detail": "본인은 기분이 나빠도 상대에게 화풀이하지 않는다. 내가 힘든 날 조금 더 다정한 대우를 기대하면 감정 관리는 각자의 몫이라고 말한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_whine"
    ],
    "title": "도움 요청 생략",
    "detail": "무거운 짐도 혼자 들고 힘든 일도 스스로 해결한다. 챙겨 주고 싶었던 나는 일이 끝난 뒤에야 알게 된다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_whine"
    ],
    "title": "하소연 접수 제한",
    "detail": "힘든 일이 생겨도 불평하기보다 해결책을 찾는다. 내가 해결책 없이 푸념만 하면 무엇을 해 주면 되냐고 되묻는다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "state_hurt"
    ],
    "title": "눈치 게임 서비스 종료",
    "detail": "서운한 일이 있으면 바로 말해 준다. 덕분에 갈등을 미룰 수 없어 분위기 좋은 식사 도중에도 잠깐 대화를 해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "state_hurt"
    ],
    "title": "개선 사항은 구체적으로",
    "detail": "어떤 말이 왜 서운했는지 명확하게 설명해 준다. 막연히 미안하다고 하면 무엇을 이해했는지 다시 확인한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "steady_mood"
    ],
    "title": "감동의 진폭 차이",
    "detail": "기분이 크게 오르내리지 않아 큰 이벤트를 준비해도 반응은 잔잔하다. 내가 기대한 극적인 리액션은 나오지 않는다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "steady_mood"
    ],
    "title": "설렘의 기준 불일치",
    "detail": "꾸준하고 안정적인 관계를 편하게 여긴다. 연애 초반처럼 자주 깜짝 이벤트를 하고 싶어 하는 상대와 원하는 연애의 리듬이 다르다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_old_fights"
    ],
    "title": "지난 회차 재방송 불가",
    "detail": "이미 서로 합의하고 끝낸 일은 다시 언급하지 않는다. 예전 사건까지 연결해서 설명하고 싶은 나는 현재 문제부터 정리해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_old_fights"
    ],
    "title": "합의 이후 재협상",
    "detail": "한번 화해하고 끝낸 일은 해결된 것으로 여긴다. 뒤늦게 마음이 바뀌어 다시 논의하고 싶을 때는 왜 합의를 바꾸려는지부터 설명해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_reassure"
    ],
    "title": "사랑 확인 버튼 비활성화",
    "detail": "사랑하는지 굳이 묻지 않아 편하지만 내가 먼저 애정 확인을 받고 싶을 때도 당연히 알고 있지 않냐는 대답이 돌아온다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_reassure"
    ],
    "title": "안정적인데 조금 심심함",
    "detail": "서로의 마음을 믿는다는 전제에서 연애한다. 하루에도 몇 번씩 애정을 확인하는 달달한 대화는 기대하기 어렵다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_silent"
    ],
    "title": "싸워도 정상 영업",
    "detail": "싸운 뒤에도 약속이나 필요한 연락은 평소처럼 한다. 아직 어색한 나는 내일 분리수거 이야기부터 답해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_silent"
    ],
    "title": "대화 종료 시각 협상",
    "detail": "갈등 중에도 연락을 이어가며 해결하려 한다. 내가 혼자 생각할 시간이 필요할 때는 언제 다시 이야기할지 먼저 정해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "not_touchy",
      "mood_manners"
    ],
    "title": "괜찮음의 적용 범위",
    "detail": "본인은 사소한 일로 서운해하지도 않고 기분 나쁜 티를 내지도 않는다. 내가 똑같은 일로 기분이 상하면 서로 기대하는 배려의 수준을 처음부터 설명해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_whine",
      "independent"
    ],
    "title": "남친 출동 사유 없음",
    "detail": "혼자서 웬만한 일을 해결하고 도움을 먼저 청하지 않는다. 내가 함께 해결하고 싶었던 문제도 이미 끝난 뒤라 연애에서 필요한 사람이라는 느낌을 받기 어렵다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "state_hurt",
      "honest"
    ],
    "title": "서운함 실시간 패치노트",
    "detail": "기분이 상한 이유와 개선했으면 하는 점을 즉시 알려 준다. 눈치 볼 일은 없지만 내가 잘못했다고 생각하지 않는 사안도 매번 진지하게 협의해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "steady_mood",
      "no_reassure"
    ],
    "title": "연애 온도 정속 주행",
    "detail": "크게 싸울 일도, 사랑을 시험할 일도 없다. 다만 내가 관계에 설렘을 더하고 싶어도 상대는 지금 그대로 충분히 행복하다고 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "no_old_fights",
      "no_silent"
    ],
    "title": "화해 후 정상 운영",
    "detail": "지난 일은 끝났고 연락도 정상적으로 한다. 내가 아직 감정을 추스르지 못했는데 다음 데이트 예약 링크가 도착한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "state_hurt",
      "no_old_fights",
      "no_silent"
    ],
    "title": "갈등 당일 종결 원칙",
    "detail": "서운한 점은 명확히 말하고 연락도 끊지 않으며 끝난 일은 다시 꺼내지 않는다. 그래서 갈등을 겪을 때마다 당일에 합의하길 원한다. 상대가 생각할 시간을 요청해도 문제를 남겨 두는 것은 받아들이기 어렵다고 한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "female",
    "req": [
      "mood_manners",
      "no_whine",
      "independent"
    ],
    "title": "도움 필요 없음, 통보 완료",
    "detail": "힘든 일을 혼자 처리하고 감정을 상대에게 쏟지 않는다. 중요한 이직이나 거주지 변경도 부담을 주고 싶지 않다며 혼자 정리한 뒤 통보해, 연인이 공동으로 결정할 기회가 사라진다.",
    "grade": "E",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "female",
    "req": [
      "not_touchy",
      "steady_mood",
      "no_reassure"
    ],
    "title": "연애의 평온함, 쌍방 의무",
    "detail": "사소한 일에 서운해하지 않고 감정도 안정적이며 애정 확인을 요구하지 않는다. 본인이 제공하는 평온함을 상대에게도 똑같이 기대해 반복되는 위로 요청은 관계의 불균형으로 판단한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clean_drunk"
    ],
    "title": "주량 종료 알림",
    "detail": "술에 취해 실수하지 않도록 정해 둔 주량에 도달하면 바로 잔을 내려놓는다. 여자친구가 한 잔 더 즐기고 싶어도 함께 마셔 주지는 않는다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clean_drunk"
    ],
    "title": "술자리 쌍방 기준",
    "detail": "본인이 술에 취해 실수하지 않도록 조절하는 만큼 여자친구에게도 같은 절제를 기대한다. 술에 취해 한 말을 다음 날 기억하지 못하면 그냥 웃고 넘어가지는 않는다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "afterwork_home"
    ],
    "title": "2차 메뉴 품절",
    "detail": "회식이 끝나면 집으로 직행하는 습관이 있어, 그날 늦은 시간에 잠깐 만나자는 제안도 다음 날로 미룬다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "afterwork_home"
    ],
    "title": "회식 인간관계 손절 아닌 손해",
    "detail": "회식 뒤 사적인 자리에는 거의 참여하지 않아 동료들이 그 자리에서 정한 여행이나 모임 소식을 놓친다. 함께 가기로 한 모임도 뒤늦게 알게 된다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_drink_pressure"
    ],
    "title": "각자 잔의 온도 차이",
    "detail": "상대가 술을 마시든 말든 존중한다. 내가 같이 한잔하며 분위기를 맞추고 싶어도 본인은 자기 페이스대로 마신다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_drink_pressure"
    ],
    "title": "주량은 각자 책임",
    "detail": "술을 권하지도 않고 상대의 음주 선택도 존중한다. 내가 너무 많이 마시려 할 때 대신 말려 주기를 기대했다면 기준을 미리 상의해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clear_boundaries"
    ],
    "title": "소개팅 주선 불가",
    "detail": "오해를 만들지 않으려고 이성 지인과 사적인 연락을 최소화한다. 여자친구가 친구를 소개해 달라고 해도 연결해 줄 사람이 거의 없다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clear_boundaries"
    ],
    "title": "선 긋기는 쌍방 적용",
    "detail": "이성 지인과 단둘이 늦은 밤 술을 마시지 않는 만큼 연인에게도 같은 기준을 기대한다. 서로 허용하는 교류의 범위를 합의해야 한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_nightlife"
    ],
    "title": "회식 코스 별도 귀가",
    "detail": "회식이 본인 원칙에 맞지 않는 업소로 이어지면 먼저 자리를 뜬다. 지인들이 부부 동반으로 잡은 모임도 장소에 따라 참석 여부를 다시 조율해야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_nightlife"
    ],
    "title": "거래처 접대 거절",
    "detail": "업무상 접대라 해도 유흥업소에는 가지 않는다. 그 때문에 거래처와의 관계가 틀어지거나 성과에 불이익이 생기면 둘의 경제 계획에도 영향을 줄 수 있다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_flirt"
    ],
    "title": "친절과 호감 구분 협의",
    "detail": "오해할 만한 메시지는 보내지 않는 사람이다. 여자친구가 이성 동료의 개인적인 부탁을 들어주는 상황에서도 어떤 선이 적절한지 함께 정하고 싶어 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_flirt"
    ],
    "title": "연애 중 썸 농담 금지",
    "detail": "자신이 다른 사람과 썸처럼 보이는 농담을 하지 않는 만큼 여자친구가 이성 지인과 그런 농담을 주고받으면 진지하게 문제를 제기한다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "open_relationship"
    ],
    "title": "지인들 자동 업데이트",
    "detail": "새로 만난 지인에게도 여자친구가 있다고 자연스럽게 소개한다. 아직 연애 사실을 주변에 알릴 준비가 되지 않았다면 공개 시점을 따로 맞춰야 한다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "open_relationship"
    ],
    "title": "공개 연애의 후속 질문",
    "detail": "주변에 연애 사실을 알려 둔 만큼 싸우거나 헤어질 위기가 생기면 지인들이 여자친구 근황을 계속 묻는다. 사적인 일에 답해야 하는 상황이 많아진다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "late_notice"
    ],
    "title": "귀가 예정 시각 수정",
    "detail": "귀가가 늦어질 때마다 시간을 알려 준다. 일정이 자주 바뀌는 날에는 계획을 세웠다가 다시 조정하는 일이 반복된다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "late_notice"
    ],
    "title": "예고와 합의는 별개",
    "detail": "늦어지는 사실은 늘 미리 알리지만 그날 더 오래 머물기로 한 결정 자체는 이미 내린 상태다. 여자친구가 함께 보낼 시간을 기대했다면 통보만으로는 해결되지 않는다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clean_drunk",
      "many"
    ],
    "title": "술자리 정산 담당",
    "detail": "취해도 실수하지 않고 친구도 많아서 술자리가 끝날 때마다 계산서와 분실물을 챙기는 역할을 맡는다. 정작 둘의 귀가 시간은 늦어진다.",
    "grade": "C",
    "ban": [
      "afterwork_home"
    ]
  },
  {
    "mode": "male",
    "req": [
      "afterwork_home",
      "late_notice"
    ],
    "title": "회식 종료 시각 중계",
    "detail": "회식이 끝나면 바로 귀가하고 늦어지면 알려 준다. 덕분에 함께 저녁 먹을 시간을 맞추려다가 회식이 길어지는 날에는 저녁 준비만 여러 번 미뤄진다.",
    "grade": "C",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clear_boundaries",
      "no_flirt"
    ],
    "title": "이성 교류 공동 약관",
    "detail": "다른 여자에게 여지를 주지 않고 선도 확실하다. 본인에게 적용한 기준을 연인에게도 그대로 요구해 이성 동료와의 친목 자리까지 매번 협의해야 한다.",
    "grade": "R",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "male",
    "req": [
      "open_relationship",
      "sns"
    ],
    "title": "공개 커플의 시선",
    "detail": "연애 사실을 공개하고 SNS에도 일상을 올린다. 지인들이 둘의 기념일과 여행까지 기억해서 평소와 다른 게시물이 올라오면 무슨 일이 있냐는 질문이 쏟아진다.",
    "grade": "R",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "no_nightlife",
      "corp",
      "salary"
    ],
    "title": "접대 거절의 대가",
    "detail": "높은 연봉을 받는 직장에서 유흥업소 접대를 거절한다. 상사가 그런 접대를 업무의 일부로 요구해 갈등이 생기고, 승진보다 원칙을 지키기 위해 이직까지 고민한다. 함께 짜 둔 결혼 자금 계획도 다시 검토해야 한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "clear_boundaries",
      "no_flirt",
      "noex"
    ],
    "title": "과거까지 같은 기준",
    "detail": "다른 여자와 선을 확실히 긋고 전 연인과도 연락하지 않는다. 여자친구도 똑같이 정리하기를 기대해 오래된 이성 지인과 전 연인이 포함된 동창 모임까지 관계의 경계를 두고 갈등이 생긴다.",
    "grade": "E",
    "ban": [
      "free"
    ]
  },
  {
    "mode": "male",
    "req": [
      "clean_drunk",
      "no_drink_pressure",
      "late_notice"
    ],
    "title": "술 문제는 각자 해결",
    "detail": "본인은 술을 절제하고 남에게 강요하지 않으며 귀가도 알린다. 여자친구가 음주로 곤란한 일이 반복되면 자신이 지키는 원칙을 상대도 지켜야 한다며 관계의 지속 여부를 진지하게 논의한다.",
    "grade": "E",
    "ban": []
  },
  {
    "mode": "male",
    "req": [
      "open_relationship",
      "clear_boundaries",
      "no_flirt"
    ],
    "title": "공개 연애와 사생활 경계",
    "detail": "연애를 숨기지 않고 다른 이성에게도 선을 확실히 긋는다. 주변에 떳떳해야 한다는 생각이 강해 둘의 관계에 대한 공개 범위와 이성 교류 기준까지 동일하게 맞추기를 기대한다.",
    "grade": "R",
    "ban": [
      "free"
    ]
  }
];

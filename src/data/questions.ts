import type { CategoryMeta, Difficulty, QuizQuestion } from '../types/quiz';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // -------------------- [주제 1: 한국사 인물 (10문제)] --------------------
  {
    id: 'history-01',
    category: '한국사 인물',
    difficulty: '기초',
    question: '훈민정음을 창제하여 백성들이 쉽게 글을 읽고 쓸 수 있게 한 조선의 왕은 누구일까요?',
    options: ['태조 이성계', '세종대왕', '정조', '고종'],
    answer: 2,
    hint: '조선의 제4대 왕으로, 측우기와 해시계 발명도 이끌었어요.',
    explanation: '세종대왕은 1443년 훈민정음을 창제하고 1446년에 반포했습니다.'
  },
  {
    id: 'history-02',
    category: '한국사 인물',
    difficulty: '기초',
    question: '임진왜란 때 거북선을 앞세워 한산도 대첩 등에서 큰 승리를 거둔 장군은 누구일까요?',
    options: ['강감찬', '을지문덕', '이순신', '김유신'],
    answer: 3,
    hint: '충무공이라는 시호로 불리며, 명량 해전에서도 승리했어요.',
    explanation: '이순신 장군은 임진왜란 당시 조선 수군을 이끌고 나라를 지켰습니다.'
  },
  {
    id: 'history-03',
    category: '한국사 인물',
    difficulty: '기초',
    question: '일제강점기 천안 아우내 장터에서 만세 운동을 주도한 독립운동가는 누구일까요?',
    options: ['유관순', '신사임당', '허난설헌', '선덕여왕'],
    answer: 1,
    hint: '이화학당에 다니던 학생으로, 3·1 운동의 상징적인 인물이에요.',
    explanation: '유관순 열사는 1919년 3·1 운동 당시 고향에서 만세 시위를 이끌었습니다.'
  },
  {
    id: 'history-04',
    category: '한국사 인물',
    difficulty: '기초',
    question: '고구려의 장군으로, 살수에서 수나라의 대군을 크게 물리친 인물은 누구일까요?',
    options: ['연개소문', '광개토대왕', '을지문덕', '장보고'],
    answer: 3,
    hint: '수나라 장수 우중문에게 지혜로운 시를 보내기도 했어요.',
    explanation: '을지문덕 장군은 612년 살수대첩에서 수나라 군대를 크게 격파했습니다.'
  },
  {
    id: 'history-05',
    category: '한국사 인물',
    difficulty: '보통',
    question: '노비 출신이었으나 뛰어난 손재주로 자격루, 앙부일구 등을 만든 조선의 과학자는 누구일까요?',
    options: ['허준', '장영실', '정약용', '홍대용'],
    answer: 2,
    hint: '세종대왕의 발탁을 받아 조선의 과학 기술을 크게 발전시켰어요.',
    explanation: '장영실은 물시계인 자격루와 해시계인 앙부일구, 측우기 제작에 참여했습니다.'
  },
  {
    id: 'history-06',
    category: '한국사 인물',
    difficulty: '보통',
    question: '거란의 3차 침입 때 귀주에서 적군을 크게 물리친 고려의 장군은 누구일까요?',
    options: ['서희', '윤관', '최무선', '강감찬'],
    answer: 4,
    hint: '이 승리를 역사에서는 귀주 대첩이라고 불러요.',
    explanation: '강감찬 장군은 1019년 귀주 대첩에서 거란군을 물리쳐 고려를 지켰습니다.'
  },
  {
    id: 'history-07',
    category: '한국사 인물',
    difficulty: '보통',
    question: '1909년 중국 하얼빈역에서 침략의 원흉 이토 히로부미를 처단한 독립운동가는 누구일까요?',
    options: ['안중근', '윤봉길', '이봉창', '김구'],
    answer: 1,
    hint: '단지동맹을 맺어 왼손 약지 첫마디를 자르며 독립을 맹세했어요.',
    explanation: '안중근 의사는 하얼빈에서 이토 히로부미를 저격해 한국의 독립 의지를 세계에 알렸습니다.'
  },
  {
    id: 'history-08',
    category: '한국사 인물',
    difficulty: '보통',
    question: '조선 후기 백성들을 치료하기 위해 의학 백과사전인 동의보감을 편찬한 의사는 누구일까요?',
    options: ['이제마', '허준', '지석영', '박지원'],
    answer: 2,
    hint: '선조와 광해군 시대에 활동한 어의(임금의 주치의)예요.',
    explanation: '허준은 우리나라 풍토와 체질에 맞는 의학서인 동의보감을 완성했습니다.'
  },
  {
    id: 'history-09',
    category: '한국사 인물',
    difficulty: '심화',
    question: '조선 후기 실학자로 거중기를 설계하여 수원 화성 축조에 큰 공을 세운 인물은 누구일까요?',
    options: ['이익', '유형원', '정약용', '김정희'],
    answer: 3,
    hint: '목민심서와 경세유표 등 많은 책을 남긴 실학의 집대성자예요.',
    explanation: '다산 정약용은 도르래의 원리를 이용한 거중기를 고안해 수원 화성을 효율적으로 쌓게 했습니다.'
  },
  {
    id: 'history-10',
    category: '한국사 인물',
    difficulty: '심화',
    question: '일제강점기 민족의 역사를 연구하며 조선상고사를 저술하고 역사란 아와 비아의 투쟁이라 말한 학자는 누구일까요?',
    options: ['주시경', '박은식', '신채호', '최현배'],
    answer: 3,
    hint: '호는 단재이며, 의열단의 조선혁명선언도 작성했어요.',
    explanation: '단재 신채호는 민족주의 역사학자로서 일제의 식민사관에 맞서 한국 고대사를 연구했습니다.'
  },

  // -------------------- [주제 2: 나라의 수도 (10문제)] --------------------
  {
    id: 'capital-01',
    category: '나라의 수도',
    difficulty: '기초',
    question: '이웃 나라 일본의 수도는 어디일까요?',
    options: ['오사카', '도쿄', '교토', '삿포로'],
    answer: 2,
    hint: '혼슈 지방의 동쪽에 위치한 일본 최대의 도시예요.',
    explanation: '일본의 수도는 도쿄입니다. 오사카와 교토는 일본의 주요 도시이지만 수도는 아닙니다.'
  },
  {
    id: 'capital-02',
    category: '나라의 수도',
    difficulty: '기초',
    question: '에펠탑과 루브르 박물관으로 유명한 프랑스의 수도는 어디일까요?',
    options: ['리옹', '마르세유', '니스', '파리'],
    answer: 4,
    hint: '센강이 흐르며 예술과 패션의 도시로 잘 알려져 있어요.',
    explanation: '프랑스의 수도는 파리입니다.'
  },
  {
    id: 'capital-03',
    category: '나라의 수도',
    difficulty: '기초',
    question: '자유의 여신상이 있는 뉴욕이 아니라, 백악관이 위치한 미국의 수도는 어디일까요?',
    options: ['워싱턴 D.C.', '뉴욕', '로스앤젤레스', '시카고'],
    answer: 1,
    hint: '미국 초대 대통령의 이름에서 유래한 도시예요.',
    explanation: '미국의 수도는 워싱턴 D.C.입니다. 뉴욕은 최대 경제 도시이지만 수도가 아닙니다.'
  },
  {
    id: 'capital-04',
    category: '나라의 수도',
    difficulty: '기초',
    question: '빅벤과 버킹엄 궁전이 있는 영국의 수도는 어디일까요?',
    options: ['맨체스터', '리버풀', '런던', '에든버러'],
    answer: 3,
    hint: '템스강을 끼고 발달한 영국의 중심 도시예요.',
    explanation: '영국의 수도는 런던입니다.'
  },
  {
    id: 'capital-05',
    category: '나라의 수도',
    difficulty: '보통',
    question: '오페라 하우스로 유명한 시드니가 아닌, 오스트레일리아(호주)의 실제 수도는 어디일까요?',
    options: ['시드니', '멜버른', '브리즈번', '캔버라'],
    answer: 4,
    hint: '시드니와 멜버른의 수도 유치 경쟁을 해결하기 위해 만든 계획도시예요.',
    explanation: '오스트레일리아의 수도는 캔버라입니다.'
  },
  {
    id: 'capital-06',
    category: '나라의 수도',
    difficulty: '보통',
    question: '단풍잎 국기로 잘 알려진 북아메리카 국가 캐나다의 수도는 어디일까요?',
    options: ['토론토', '밴쿠버', '오타와', '몬트리올'],
    answer: 3,
    hint: '온타리오주 동부에 있는 정치와 행정의 중심지예요.',
    explanation: '캐나다의 수도는 오타와입니다. 토론토와 밴쿠버는 캐나다의 대표적인 대도시입니다.'
  },
  {
    id: 'capital-07',
    category: '나라의 수도',
    difficulty: '보통',
    question: '콜로세움 유적이 남아 있으며 반도 국가인 이탈리아의 수도는 어디일까요?',
    options: ['밀라노', '로마', '베네치아', '나폴리'],
    answer: 2,
    hint: '모든 길은 이곳으로 통한다는 속담이 있어요.',
    explanation: '이탈리아의 수도는 로마입니다.'
  },
  {
    id: 'capital-08',
    category: '나라의 수도',
    difficulty: '보통',
    question: '피라미드와 스핑크스 유적으로 유명한 아프리카 북동부 나라 이집트의 수도는 어디일까요?',
    options: ['카이로', '알렉산드리아', '룩소르', '카사블랑카'],
    answer: 1,
    hint: '나일강 하류에 위치한 아랍권 최대의 도시 중 하나예요.',
    explanation: '이집트의 수도는 카이로입니다.'
  },
  {
    id: 'capital-09',
    category: '나라의 수도',
    difficulty: '심화',
    question: '삼바 축제와 리우데자네이루가 유명하지만, 내륙에 새로 건설된 브라질의 수도는 어디일까요?',
    options: ['상파울루', '리우데자네이루', '브라질리아', '살바도르'],
    answer: 3,
    hint: '나라 이름과 매우 비슷한 이름을 가진 계획도시예요.',
    explanation: '브라질은 국토의 균형 발전을 위해 1960년 수도를 브라질리아로 옮겼습니다.'
  },
  {
    id: 'capital-10',
    category: '나라의 수도',
    difficulty: '심화',
    question: '알프스 산맥과 시계 산업으로 유명한 중립국 스위스의 실질적인 수도는 어디일까요?',
    options: ['취리히', '제네바', '바젤', '베른'],
    answer: 4,
    hint: '도시 이름이 독일어로 곰을 뜻하는 단어에서 유래했어요.',
    explanation: '스위스의 연방 의회와 정부가 위치한 수도는 베른입니다. 취리히는 경제 중심지입니다.'
  },

  // -------------------- [주제 3: 사자성어 (10문제)] --------------------
  {
    id: 'idiom-01',
    category: '사자성어',
    difficulty: '기초',
    question: '한 번의 행동으로 두 가지 이익을 동시에 얻는다는 뜻을 가진 사자성어는 무엇일까요?',
    options: ['일석이조', '작심삼일', '동문서답', '유비무환'],
    answer: 1,
    hint: '돌 하나를 던져 새 두 마리를 잡는다는 뜻이에요.',
    explanation: '일석이조(一石二鳥)는 돌 한 개로 새 두 마리를 잡는다는 뜻으로, 동시에 두 가지 이득을 얻음을 이릅니다.'
  },
  {
    id: 'idiom-02',
    category: '사자성어',
    difficulty: '기초',
    question: '마음먹은 지 사흘을 넘기지 못한다는 뜻으로, 결심이 쉽게 흐지부지됨을 이르는 사자성어는 무엇일까요?',
    options: ['금상첨화', '작심삼일', '역지사지', '진퇴양난'],
    answer: 2,
    hint: '새해 계획을 세웠지만 3일 만에 포기할 때 자주 써요.',
    explanation: '작심삼일(作心三日)은 단단히 먹은 마음이 사흘을 가지 못한다는 뜻입니다.'
  },
  {
    id: 'idiom-03',
    category: '사자성어',
    difficulty: '기초',
    question: '서로 처지를 바꾸어 생각해 본다는 뜻으로, 상대방을 이해하려는 태도를 나타내는 사자성어는 무엇일까요?',
    options: ['오비이락', '설상가상', '역지사지', '과유불급'],
    answer: 3,
    hint: '내가 상대방의 자리에 서서 생각해 본다는 의미예요.',
    explanation: '역지사지(易地思之)는 처지를 바꾸어 생각한다는 뜻으로, 타인을 배려할 때 쓰입니다.'
  },
  {
    id: 'idiom-04',
    category: '사자성어',
    difficulty: '기초',
    question: '미리 준비가 되어 있으면 나중에 근심할 일이 없다는 뜻의 사자성어는 무엇일까요?',
    options: ['사필귀정', '자업자득', '유비무환', '동고동락'],
    answer: 3,
    hint: '시험 공부를 미리 해 두거나 우산을 미리 챙길 때 어울려요.',
    explanation: '유비무환(有備無患)은 준비가 있으면 근심이 없다는 뜻입니다.'
  },
  {
    id: 'idiom-05',
    category: '사자성어',
    difficulty: '보통',
    question: '좋은 일 위에 또 좋은 일이 겹쳐서 더욱 좋아짐을 이르는 사자성어는 무엇일까요?',
    options: ['설상가상', '금상첨화', '점입가경', '다다익선'],
    answer: 2,
    hint: '아름다운 비단 위에 꽃을 더한다는 뜻을 가지고 있어요.',
    explanation: '금상첨화(錦上添花)는 비단 위에 꽃을 더한다는 뜻으로, 좋은 일에 또 좋은 일이 더해짐을 말합니다.'
  },
  {
    id: 'idiom-06',
    category: '사자성어',
    difficulty: '보통',
    question: '지나친 것은 미치지 못한 것과 같다는 뜻으로, 정도를 지나치지 않는 중용의 중요성을 강조한 사자성어는 무엇일까요?',
    options: ['과유불급', '용두사미', '호시탐탐', '십시일반'],
    answer: 1,
    hint: '무엇이든 너무 넘치면 오히려 부족한 것과 다를 바 없다는 말이에요.',
    explanation: '과유불급(過猶不及)은 정도를 지나침은 미치지 못함과 같다는 뜻입니다.'
  },
  {
    id: 'idiom-07',
    category: '사자성어',
    difficulty: '보통',
    question: '어려운 일이나 불행한 일이 겹쳐서 일어남을 비유하는 사자성어는 무엇일까요?',
    options: ['풍전등화', '설상가상', '일취월장', '고진감래'],
    answer: 2,
    hint: '눈이 내린 위에 서리까지 덮인다는 뜻이에요.',
    explanation: '설상가상(雪上加霜)은 눈 위에 서리가 더한다는 뜻으로, 난처한 일이 거듭됨을 이릅니다.'
  },
  {
    id: 'idiom-08',
    category: '사자성어',
    difficulty: '보통',
    question: '날마다 달마다 끊임없이 발전하고 성장한다는 뜻의 사자성어는 무엇일까요?',
    options: ['일취월장', '주마간산', '청출어람', '새옹지마'],
    answer: 1,
    hint: '공부나 운동 실력이 하루가 다르게 쑥쑥 자랄 때 사용해요.',
    explanation: '일취월장(日就月將)은 날로 달로 나아가고 발전한다는 뜻입니다.'
  },
  {
    id: 'idiom-09',
    category: '사자성어',
    difficulty: '심화',
    question: '제자가 스승보다 더 나아짐을 비유할 때 사용하는 사자성어는 무엇일까요?',
    options: ['동문수학', '청출어람', '교학상장', '온고지신'],
    answer: 2,
    hint: '푸른색은 쪽이라는 풀에서 나왔지만 쪽빛보다 더 푸르다는 말에서 유래했어요.',
    explanation: '청출어람(靑出於藍)은 제자가 스승보다 뛰어난 실력을 갖추게 됨을 비유하는 말입니다.'
  },
  {
    id: 'idiom-10',
    category: '사자성어',
    difficulty: '심화',
    question: '옛것을 익히고 그것을 미루어 새것을 안다는 뜻의 사자성어는 무엇일까요?',
    options: ['온고지신', '학수고대', '괄목상대', '결초보은'],
    answer: 1,
    hint: '공자의 논어에 나오는 말로, 역사와 전통을 배우는 이유와도 맞닿아 있어요.',
    explanation: '온고지신(溫故知新)은 옛 지식을 잘 익혀 새로운 지식을 깨닫는다는 뜻입니다.'
  }
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: '한국사 인물',
    title: '한국사 인물',
    subtitle: '고구려부터 근현대사까지',
    description: '역사 속 위대한 인물을 만나 보세요.',
    questionCount: 10,
    courseIndex: '01'
  },
  {
    id: '나라의 수도',
    title: '나라의 수도',
    subtitle: '아시아·유럽·아메리카·아프리카',
    description: '세계 여러 나라를 여행해 보세요.',
    questionCount: 10,
    courseIndex: '02'
  },
  {
    id: '사자성어',
    title: '사자성어',
    subtitle: '생활 속 지혜와 고사성어',
    description: '네 글자에 담긴 지혜를 찾아보세요.',
    questionCount: 10,
    courseIndex: '03'
  }
];

export function getEncouragementMessage(score: number): string {
  if (score === 100) return '완벽한 숲속 탐험가!';
  if (score >= 80) return '훌륭한 상식 탐험가!';
  if (score >= 60) return '꾸준히 성장하는 탐험가!';
  return '다시 도전하면 더 성장할 수 있어요!';
}

export function getDifficultyTextColor(difficulty: Difficulty): string {
  switch (difficulty) {
    case '기초':
      return 'text-emerald-700';
    case '보통':
      return 'text-teal-700';
    case '심화':
      return 'text-amber-700';
  }
}

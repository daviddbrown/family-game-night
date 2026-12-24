const DQS = [
  {
    q: ["Which president is on the US $1 bill?", "미국 1달러 지폐에 있는 대통령은?"],
    o: [
      ["Abraham Lincoln", "에이브러햄 링컨"],
      ["Thomas Jefferson", "토머스 제퍼슨"],
      ["George Washington", "조지 워싱턴"],
      ["Ulysses Grant", "율리시스 그랜트"],
    ],
    a: 2,
  },
  {
    q: ["What meat is the star of Thanksgiving dinner?", "미국 추수감사절 식탁의 주인공은?"],
    o: [
      ["Turkey", "칠면조"],
      ["Steak", "스테이크"],
      ["Duck", "오리"],
      ["Lamb", "양고기"],
    ],
    a: 0,
  },
  {
    q: ["How many stars are on the US flag?", "미국 국기에는 별이 몇 개 있을까요?"],
    o: [
      ["13", "13"],
      ["48", "48"],
      ["50", "50"],
      ["52", "52"],
    ],
    a: 2,
  },
  {
    q: ["Who is called the King of Rock and Roll?", "'로큰롤의 황제'라 불리는 가수는?"],
    o: [
      ["Frank Sinatra", "프랭크 시나트라"],
      ["Elvis Presley", "엘비스 프레슬리"],
      ["Johnny Cash", "조니 캐시"],
      ["Billy Joel", "빌리 조엘"],
    ],
    a: 1,
  },
  {
    q: ["Which city has the Statue of Liberty?", "자유의 여신상이 있는 도시는?"],
    o: [
      ["Boston", "보스턴"],
      ["Washington, D.C.", "워싱턴 D.C."],
      ["New York", "뉴욕"],
      ["Miami", "마이애미"],
    ],
    a: 2,
  },
  {
    q: ["Which city is Hollywood in?", "할리우드가 있는 도시는?"],
    o: [
      ["Los Angeles", "로스앤젤레스"],
      ["San Francisco", "샌프란시스코"],
      ["San Diego", "샌디에이고"],
      ["Seattle", "시애틀"],
    ],
    a: 0,
  },
  {
    q: ["Who was the first person to walk on the moon?", "달에 처음으로 발을 디딘 사람은?"],
    o: [
      ["Buzz Aldrin", "버즈 올드린"],
      ["John Glenn", "존 글렌"],
      ["Yuri Gagarin", "유리 가가린"],
      ["Neil Armstrong", "닐 암스트롱"],
    ],
    a: 3,
  },
  {
    q: ["Who played Jack in the movie Titanic?", "영화 '타이타닉'에서 잭을 연기한 배우는?"],
    o: [
      ["Brad Pitt", "브래드 피트"],
      ["Leonardo DiCaprio", "레오나르도 디카프리오"],
      ["Tom Cruise", "톰 크루즈"],
      ["Matt Damon", "맷 데이먼"],
    ],
    a: 1,
  },
  {
    q: [
      "Which movie says life is like a box of chocolates?",
      '"인생은 초콜릿 상자와 같다"는 대사가 나오는 영화는?',
    ],
    o: [
      ["Cast Away", "캐스트 어웨이"],
      ["Pretty Woman", "귀여운 여인"],
      ["Forrest Gump", "포레스트 검프"],
      ["Rocky", "록키"],
    ],
    a: 2,
  },
  {
    q: ['Which movie made "I\'ll be back" famous?', '"I\'ll be back"이라는 대사로 유명한 영화는?'],
    o: [
      ["The Terminator", "터미네이터"],
      ["Rambo", "람보"],
      ["Die Hard", "다이 하드"],
      ["Top Gun", "탑건"],
    ],
    a: 0,
  },
  {
    q: ["Which team did Michael Jordan win six titles with?", "마이클 조던이 여섯 번 우승한 팀은?"],
    o: [
      ["LA Lakers", "LA 레이커스"],
      ["Boston Celtics", "보스턴 셀틱스"],
      ["New York Knicks", "뉴욕 닉스"],
      ["Chicago Bulls", "시카고 불스"],
    ],
    a: 3,
  },
  {
    q: ["Who sang Thriller and Billie Jean?", "'스릴러'와 '빌리 진'을 부른 가수는?"],
    o: [
      ["Prince", "프린스"],
      ["Michael Jackson", "마이클 잭슨"],
      ["Stevie Wonder", "스티비 원더"],
      ["Lionel Richie", "라이오넬 리치"],
    ],
    a: 1,
  },
  {
    q: [
      "How many main friends are in the TV show Friends?",
      "미국 드라마 '프렌즈'의 주인공은 모두 몇 명일까요?",
    ],
    o: [
      ["4", "4"],
      ["5", "5"],
      ["6", "6"],
      ["7", "7"],
    ],
    a: 2,
  },
  {
    q: ["When is US Independence Day?", "미국 독립기념일은 언제일까요?"],
    o: [
      ["July 4", "7월 4일"],
      ["June 6", "6월 6일"],
      ["August 15", "8월 15일"],
      ["November 11", "11월 11일"],
    ],
    a: 0,
  },
  {
    q: ["Which US state is the biggest by land?", "미국에서 땅이 가장 넓은 주는?"],
    o: [
      ["Texas", "텍사스"],
      ["California", "캘리포니아"],
      ["Montana", "몬태나"],
      ["Alaska", "알래스카"],
    ],
    a: 3,
  },
  {
    q: ["Which city has the Golden Gate Bridge?", "금문교가 있는 도시는?"],
    o: [
      ["Los Angeles", "로스앤젤레스"],
      ["San Francisco", "샌프란시스코"],
      ["New York", "뉴욕"],
      ["Chicago", "시카고"],
    ],
    a: 1,
  },
  {
    q: ["Which state is Las Vegas in?", "라스베이거스가 있는 주는?"],
    o: [
      ["Arizona", "애리조나"],
      ["California", "캘리포니아"],
      ["Nevada", "네바다"],
      ["Utah", "유타"],
    ],
    a: 2,
  },
  {
    q: ["Which burger chain is home of the Whopper?", "'와퍼'를 파는 햄버거 가게는?"],
    o: [
      ["Burger King", "버거킹"],
      ["McDonald's", "맥도날드"],
      ["Wendy's", "웬디스"],
      ["Shake Shack", "쉐이크쉑"],
    ],
    a: 0,
  },
  {
    q: ["The Super Bowl is the final of which sport?", "'슈퍼볼'은 어떤 스포츠의 결승전일까요?"],
    o: [
      ["Baseball", "야구"],
      ["Basketball", "농구"],
      ["Ice hockey", "아이스하키"],
      ["American football", "미식축구"],
    ],
    a: 3,
  },
  {
    q: ["Which state has the Grand Canyon?", "그랜드 캐니언이 있는 주는?"],
    o: [
      ["Texas", "텍사스"],
      ["Arizona", "애리조나"],
      ["Colorado", "콜로라도"],
      ["Florida", "플로리다"],
    ],
    a: 1,
  },
  {
    q: ["Where did the first Disneyland open?", "세계 최초의 디즈니랜드가 문을 연 곳은?"],
    o: [
      ["Florida", "플로리다"],
      ["Tokyo", "도쿄"],
      ["California", "캘리포니아"],
      ["Paris", "파리"],
    ],
    a: 2,
  },
  {
    q: ["Who co-founded Apple?", "애플을 공동 창업한 사람은?"],
    o: [
      ["Steve Jobs", "스티브 잡스"],
      ["Bill Gates", "빌 게이츠"],
      ["Elon Musk", "일론 머스크"],
      ["Jeff Bezos", "제프 베이조스"],
    ],
    a: 0,
  },
  {
    q: ["Which singer starred in The Bodyguard?", "영화 '보디가드'의 주연을 맡은 가수는?"],
    o: [
      ["Mariah Carey", "머라이어 캐리"],
      ["Celine Dion", "셀린 디옹"],
      ["Madonna", "마돈나"],
      ["Whitney Houston", "휘트니 휴스턴"],
    ],
    a: 3,
  },
  {
    q: ["Which city is famous for the cheesesteak?", "치즈스테이크 샌드위치로 유명한 도시는?"],
    o: [
      ["Dallas", "댈러스"],
      ["Philadelphia", "필라델피아"],
      ["Seattle", "시애틀"],
      ["Denver", "덴버"],
    ],
    a: 1,
  },
  {
    q: ["What is the boy's name in Home Alone?", "영화 '나 홀로 집에'의 주인공 꼬마 이름은?"],
    o: [
      ["Harry", "해리"],
      ["Tommy", "토미"],
      ["Kevin", "케빈"],
      ["Jack", "잭"],
    ],
    a: 2,
  },
  {
    q: ['Which movie says "May the Force be with you"?', '"포스가 함께하길"이라는 대사가 나오는 영화는?'],
    o: [
      ["Star Wars", "스타워즈"],
      ["Star Trek", "스타트렉"],
      ["E.T.", "E.T."],
      ["The Matrix", "매트릭스"],
    ],
    a: 0,
  },
  {
    q: ["What is a US 10-cent coin called?", "미국의 10센트 동전을 뭐라고 부를까요?"],
    o: [
      ["Nickel", "니켈"],
      ["Penny", "페니"],
      ["Quarter", "쿼터"],
      ["Dime", "다임"],
    ],
    a: 3,
  },
  {
    q: ["What day of the week is Thanksgiving in the US?", "미국 추수감사절은 무슨 요일일까요?"],
    o: [
      ["Monday", "월요일"],
      ["Thursday", "목요일"],
      ["Friday", "금요일"],
      ["Sunday", "일요일"],
    ],
    a: 1,
  },
  {
    q: [
      "How many presidents are carved on Mount Rushmore?",
      "러시모어산에 얼굴이 새겨진 대통령은 몇 명일까요?",
    ],
    o: [
      ["3", "3"],
      ["4", "4"],
      ["5", "5"],
      ["6", "6"],
    ],
    a: 1,
  },
  {
    q: ["Which US president was a movie actor first?", "영화배우 출신 미국 대통령은?"],
    o: [
      ["Ronald Reagan", "로널드 레이건"],
      ["John F. Kennedy", "존 F. 케네디"],
      ["Richard Nixon", "리처드 닉슨"],
      ["Jimmy Carter", "지미 카터"],
    ],
    a: 0,
  },
  {
    q: ["Who is on Korea's 50,000 won bill?", "5만 원짜리 지폐에 있는 인물은?"],
    o: [
      ["King Sejong", "세종대왕"],
      ["Yi Hwang", "이황"],
      ["Yu Gwan-sun", "유관순"],
      ["Shin Saimdang", "신사임당"],
    ],
    a: 3,
  },
  {
    q: ["Which hero is on Korea's 100 won coin?", "100원짜리 동전에 있는 인물은?"],
    o: [
      ["King Sejong", "세종대왕"],
      ["Admiral Yi Sun-sin", "이순신 장군"],
      ["An Jung-geun", "안중근"],
      ["General Kim Yu-sin", "김유신 장군"],
    ],
    a: 1,
  },
  {
    q: ["Which soup do Koreans eat on their birthday?", "생일에 먹는 국은?"],
    o: [
      ["Bean sprout soup", "콩나물국"],
      ["Radish soup", "뭇국"],
      ["Seaweed soup", "미역국"],
      ["Dried pollack soup", "북엇국"],
    ],
    a: 2,
  },
  {
    q: ["What do Koreans eat on New Year's Day?", "설날 아침에 먹는 대표 음식은?"],
    o: [
      ["Rice cake soup", "떡국"],
      ["Cold noodles", "냉면"],
      ["Red bean porridge", "팥죽"],
      ["Kimchi stew", "김치찌개"],
    ],
    a: 0,
  },
  {
    q: ["Which rice cake is made for Chuseok?", "추석에 빚어 먹는 떡은?"],
    o: [
      ["Injeolmi", "인절미"],
      ["Tteokbokki", "떡볶이"],
      ["Baekseolgi", "백설기"],
      ["Songpyeon", "송편"],
    ],
    a: 3,
  },
  {
    q: ["How did Korea finish at the 2002 World Cup?", "2002년 월드컵에서 한국의 최종 성적은?"],
    o: [
      ["Champions", "우승"],
      ["4th place", "4위"],
      ["2nd place", "준우승"],
      ["Out in the round of 16", "16강 탈락"],
    ],
    a: 1,
  },
  {
    q: ["Who coached Korea at the 2002 World Cup?", "2002년 월드컵 한국 대표팀 감독은?"],
    o: [
      ["Dick Advocaat", "딕 아드보카트"],
      ["Paulo Bento", "파울루 벤투"],
      ["Guus Hiddink", "거스 히딩크"],
      ["Jürgen Klinsmann", "위르겐 클린스만"],
    ],
    a: 2,
  },
  {
    q: ["Who sang Gangnam Style?", "'강남스타일'을 부른 가수는?"],
    o: [
      ["Psy", "싸이"],
      ["Rain", "비"],
      ["G-Dragon", "지드래곤"],
      ["Se7en", "세븐"],
    ],
    a: 0,
  },
  {
    q: ["Which Korean movie won the Oscar for Best Picture?", "아카데미 작품상을 받은 한국 영화는?"],
    o: [
      ["Oldboy", "올드보이"],
      ["Train to Busan", "부산행"],
      ["The Host", "괴물"],
      ["Parasite", "기생충"],
    ],
    a: 3,
  },
  {
    q: ["What is the first game in Squid Game?", "'오징어 게임' 시즌 1의 첫 번째 게임은?"],
    o: [
      ["Tug of war", "줄다리기"],
      ["Red Light, Green Light", "무궁화 꽃이 피었습니다"],
      ["Marbles", "구슬치기"],
      ["Dalgona candy", "달고나 뽑기"],
    ],
    a: 1,
  },
  {
    q: ["How many members are in BTS?", "BTS(방탄소년단)는 모두 몇 명일까요?"],
    o: [
      ["5", "5"],
      ["6", "6"],
      ["7", "7"],
      ["9", "9"],
    ],
    a: 2,
  },
  {
    q: ["What is Korea's largest island?", "한국에서 가장 큰 섬은?"],
    o: [
      ["Jeju", "제주도"],
      ["Ulleungdo", "울릉도"],
      ["Geoje", "거제도"],
      ["Ganghwa", "강화도"],
    ],
    a: 0,
  },
  {
    q: ["Which city has Haeundae Beach?", "해운대 해수욕장이 있는 도시는?"],
    o: [
      ["Incheon", "인천"],
      ["Gangneung", "강릉"],
      ["Sokcho", "속초"],
      ["Busan", "부산"],
    ],
    a: 3,
  },
  {
    q: ["Which food do Koreans order on moving day?", "이삿날에 시켜 먹는 대표 음식은?"],
    o: [
      ["Bibimbap", "비빔밥"],
      ["Black bean noodles", "짜장면"],
      ["Samgyetang", "삼계탕"],
      ["Bulgogi", "불고기"],
    ],
    a: 1,
  },
  {
    q: ['"Chimaek" is fried chicken and what?', "'치맥'은 치킨과 무엇일까요?"],
    o: [
      ["Soju", "소주"],
      ["Cola", "콜라"],
      ["Beer", "맥주"],
      ["Makgeolli", "막걸리"],
    ],
    a: 2,
  },
  {
    q: ["What meat is in samgyetang, the summer soup?", "복날에 먹는 삼계탕에 들어가는 고기는?"],
    o: [
      ["Chicken", "닭고기"],
      ["Beef", "소고기"],
      ["Pork", "돼지고기"],
      ["Duck", "오리고기"],
    ],
    a: 0,
  },
  {
    q: ["When is Korea's Liberation Day?", "광복절은 언제일까요?"],
    o: [
      ["March 1", "3월 1일"],
      ["June 6", "6월 6일"],
      ["October 3", "10월 3일"],
      ["August 15", "8월 15일"],
    ],
    a: 3,
  },
  {
    q: ["Who was the male star of Winter Sonata?", "드라마 '겨울연가'의 남자 주인공은?"],
    o: [
      ["Jang Dong-gun", "장동건"],
      ["Bae Yong-joon", "배용준"],
      ["Won Bin", "원빈"],
      ["Lee Byung-hun", "이병헌"],
    ],
    a: 1,
  },
  {
    q: ["Who starred in the drama Dae Jang Geum?", "드라마 '대장금'의 주인공은?"],
    o: [
      ["Choi Ji-woo", "최지우"],
      ["Kim Hee-sun", "김희선"],
      ["Lee Young-ae", "이영애"],
      ["Song Hye-kyo", "송혜교"],
    ],
    a: 2,
  },
  {
    q: ["Who won Olympic figure skating gold in 2010?", "2010년 밴쿠버 올림픽 피겨 금메달리스트는?"],
    o: [
      ["Kim Yuna", "김연아"],
      ["Lee Sang-hwa", "이상화"],
      ["Pak Se-ri", "박세리"],
      ["Jang Mi-ran", "장미란"],
    ],
    a: 0,
  },
  {
    q: ["Which Korean star was captain of Tottenham?", "토트넘의 주장이었던 한국 축구 선수는?"],
    o: [
      ["Park Ji-sung", "박지성"],
      ["Lee Kang-in", "이강인"],
      ["Cha Bum-kun", "차범근"],
      ["Son Heung-min", "손흥민"],
    ],
    a: 3,
  },
  {
    q: ["Which martial art comes from Korea?", "한국에서 시작된 무술은?"],
    o: [
      ["Judo", "유도"],
      ["Taekwondo", "태권도"],
      ["Karate", "가라테"],
      ["Kung fu", "쿵후"],
    ],
    a: 1,
  },
  {
    q: ["What is Korea's heated floor called?", "방바닥을 따뜻하게 하는 한국 전통 난방은?"],
    o: [
      ["Hanok", "한옥"],
      ["Hanji", "한지"],
      ["Ondol", "온돌"],
      ["Onggi", "옹기"],
    ],
    a: 2,
  },
  {
    q: ["What animal was the 1988 Seoul Olympics mascot?", "1988년 서울 올림픽 마스코트는 어떤 동물일까요?"],
    o: [
      ["Tiger", "호랑이"],
      ["Bear", "곰"],
      ["Rabbit", "토끼"],
      ["Magpie", "까치"],
    ],
    a: 0,
  },
  {
    q: ["What number do you call for a fire in Korea?", "한국에서 불이 났을 때 거는 번호는?"],
    o: [
      ["112", "112"],
      ["114", "114"],
      ["119", "119"],
      ["911", "911"],
    ],
    a: 2,
  },
  {
    q: ["Which river runs through Seoul?", "서울을 가로지르는 강은?"],
    o: [
      ["Nakdong River", "낙동강"],
      ["Han River", "한강"],
      ["Geum River", "금강"],
      ["Yeongsan River", "영산강"],
    ],
    a: 1,
  },
  {
    q: ["Where in Korea were the 2018 Winter Olympics?", "2018년 동계 올림픽이 열린 곳은?"],
    o: [
      ["Seoul", "서울"],
      ["Busan", "부산"],
      ["Pyeongchang", "평창"],
      ["Daegu", "대구"],
    ],
    a: 2,
  },
  {
    q: ["How many animals are in the Korean zodiac?", "띠 동물은 모두 몇 마리일까요?"],
    o: [
      ["8", "8"],
      ["10", "10"],
      ["12", "12"],
      ["24", "24"],
    ],
    a: 2,
  },
  {
    q: ["Which cards do you play Go-Stop with?", "고스톱을 칠 때 쓰는 카드는?"],
    o: [
      ["Poker cards", "트럼프"],
      ["Uno cards", "우노 카드"],
      ["Tarot cards", "타로 카드"],
      ["Hwatu (flower cards)", "화투"],
    ],
    a: 3,
  },
  {
    q: ['Which singer is known as Korea\'s "King of Singers"?', "'가왕'이라 불리는 가수는?"],
    o: [
      ["Kim Gun-mo", "김건모"],
      ["Cho Yong-pil", "조용필"],
      ["Lee Moon-sae", "이문세"],
      ["Seo Taiji", "서태지"],
    ],
    a: 1,
  },
];
/* fingerprints of the first sample questions, so saved games can swap them for the new ones */
const OLDQ = new Set([
  3629589448, 2043886851, 873737380, 1909621999, 1107379275, 1039746720, 1573516115, 2307397332, 106829313,
  1594938743, 1825480650, 3610088765, 3724706253, 3698938135, 2927507357, 2511147343, 1927058550, 939123645,
  552399400, 2703230156, 2640076121, 219012530, 2086846056, 2266119846, 778048637, 3377230376, 3511097687,
  2230416466, 2173759356, 3299900310,
]);

const qKey = (q) => {
  let k = 5381;
  for (const c of JSON.stringify([q.q, q.o, q.a])) k = ((k * 33) ^ c.charCodeAt(0)) >>> 0;
  return k;
};

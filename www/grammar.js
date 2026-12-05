// 문법 레슨. quiz.o[0]이 정답 (앱에서 섞어서 보여줌)
const ex = (en, ko) => `<div class="ex"><b>${en}</b><br><span class="mu">${ko}</span></div>`;
window.GRAMMAR = [
{ title: 'be동사와 현재형', sub: 'I am / She works', body: `
<p><b>be동사</b>(am/is/are)는 "~이다, ~에 있다"처럼 상태를 말할 때 써요. 일반동사는 주어가 he/she/it이면 끝에 <b>-s</b>가 붙어요.</p>
${ex("I'm a student, and my sister works at a bank.", '나는 학생이고, 누나는 은행에서 일해.')}
${ex("He doesn't drink coffee.", '그는 커피를 안 마셔.')}
<p>현재형은 <b>습관, 사실, 반복되는 일</b>에 써요. 부정은 don't / doesn't + 동사원형.</p>`,
quiz: [
 { ko: '그녀는 매일 아침 운동해.', s: 'She ___ out every morning.', o: ['works', 'work', 'working', 'is work'], why: 'she 뒤 일반동사 현재형에는 -s가 붙어요.' },
 { ko: '우리 부모님은 부산에 계셔.', s: 'My parents ___ in Busan.', o: ['are', 'is', 'am', 'be'], why: '주어가 복수(parents)라서 are.' },
 { ko: '그는 고기를 안 먹어.', s: "He ___ eat meat.", o: ["doesn't", "don't", "isn't", "not"], why: 'he의 일반동사 부정은 doesn’t + 원형.' },
 { ko: '이 가게는 9시에 문을 열어.', s: 'This store ___ at nine.', o: ['opens', 'open', 'is open at', 'opening'], why: '정해진 일정·사실은 현재형, it 주어라 -s.' },
 { ko: '나 지금 배 안 고파.', s: "I ___ hungry right now.", o: ["'m not", "don't", "doesn't", "not"], why: '형용사(hungry) 앞은 be동사 부정.' },
 { ko: '너 여기서 일해?', s: '___ you work here?', o: ['Do', 'Are', 'Does', 'Is'], why: 'you + 일반동사 의문문은 Do.' }]},
{ title: '현재형 vs 현재진행형', sub: 'I work / I am working', body: `
<p><b>현재진행형</b>(be + -ing)은 <b>지금 하고 있는 일</b>이나 <b>요즘 잠깐 하는 일</b>에 써요.</p>
${ex("I usually take the bus, but I'm walking today.", '보통 버스 타는데 오늘은 걷고 있어.')}
${ex("I'm staying with a friend this week.", '이번 주는 친구 집에 묵고 있어.')}
<p>know, like, want, need 같은 <b>상태 동사</b>는 보통 진행형으로 안 써요.</p>
${ex('I know what you mean.', '무슨 말인지 알아. (I’m knowing ✗)')}`,
quiz: [
 { ko: '잠깐만, 나 지금 통화 중이야.', s: "Hold on, I ___ on the phone.", o: ["'m talking", 'talk', 'talks', 'talked'], why: '지금 진행 중인 일은 be + -ing.' },
 { ko: '나 그 사람 알아.', s: 'I ___ him.', o: ['know', "'m knowing", 'knowing', 'am know'], why: 'know는 상태 동사라 진행형을 쓰지 않아요.' },
 { ko: '그는 보통 7시에 일어나.', s: 'He usually ___ up at seven.', o: ['gets', 'is getting', 'get', 'getting'], why: 'usually(습관)는 현재형.' },
 { ko: '요즘 새 프로젝트 하고 있어.', s: "I ___ on a new project these days.", o: ["'m working", 'work', 'worked', 'works'], why: '요즘 일시적으로 하는 일은 진행형.' },
 { ko: '물이 끓고 있어!', s: 'The water ___!', o: ['is boiling', 'boils', 'boil', 'boiled'], why: '눈앞에서 일어나는 일은 진행형.' },
 { ko: '나 커피 한 잔 필요해.', s: 'I ___ a cup of coffee.', o: ['need', "'m needing", 'needing', 'am need'], why: 'need는 상태 동사.' }]},
{ title: '과거형', sub: 'worked / went / did', body: `
<p>끝난 일은 과거형. 규칙동사는 <b>-ed</b>, 불규칙동사는 따로 외워야 해요 (go→went, buy→bought).</p>
${ex('I went to the bank yesterday and opened an account.', '어제 은행 가서 계좌를 만들었어.')}
<p>부정·의문은 <b>did</b>를 쓰고 동사는 원형으로 돌아가요.</p>
${ex("Did you get my message? — Sorry, I didn't see it.", '내 메시지 받았어? — 미안, 못 봤어.')}`,
quiz: [
 { ko: '어제 새 휴대폰 샀어.', s: 'I ___ a new phone yesterday.', o: ['bought', 'buyed', 'buy', 'have bought'], why: 'buy의 과거는 bought. yesterday가 있으면 과거형.' },
 { ko: '너 어제 파티 갔어?', s: 'Did you ___ to the party?', o: ['go', 'went', 'going', 'gone'], why: 'did 뒤에는 동사원형.' },
 { ko: '그거 말 안 했어.', s: "I ___ say that.", o: ["didn't", "don't", "wasn't", "haven't"], why: '과거 부정은 didn’t + 원형.' },
 { ko: '우리는 3년 전에 만났어.', s: 'We ___ three years ago.', o: ['met', 'meet', 'have met', 'meeted'], why: '~ago는 과거형. meet → met.' },
 { ko: '어젯밤에 잘 잤어?', s: '___ you sleep well last night?', o: ['Did', 'Do', 'Were', 'Have'], why: '과거 일반동사 의문문은 Did.' },
 { ko: '날씨가 정말 추웠어.', s: 'It ___ really cold.', o: ['was', 'were', 'did', 'is'], why: 'it의 be동사 과거는 was.' }]},
{ title: '미래: will vs be going to', sub: '즉흥 결정과 이미 정한 계획', body: `
<p><b>will</b>: 말하는 순간 정한 일, 약속, 예측.<br><b>be going to</b>: 이미 정해 둔 계획, 눈앞의 증거로 하는 예측.</p>
${ex("I'll get it!", '(전화 울릴 때) 내가 받을게!')}
${ex("I'm going to move next month.", '다음 달에 이사 가. (이미 계획)')}
${ex("Look at those clouds. It's going to rain.", '저 구름 봐. 비 오겠다.')}`,
quiz: [
 { ko: '(이미 예약함) 이번 주말에 제주도 가.', s: "I ___ go to Jeju this weekend.", o: ["'m going to", "'ll", 'go to', 'will to'], why: '이미 정한 계획은 be going to.' },
 { ko: '(지금 결정) 그럼 나는 파스타로 할게요.', s: "Then I ___ have the pasta.", o: ["'ll", "'m going to", 'am', 'going to'], why: '말하는 순간의 결정은 will.' },
 { ko: '걱정 마, 아무한테도 말 안 할게.', s: "Don't worry, I ___ tell anyone.", o: ["won't", "'m not", "don't", "willn't"], why: '약속은 will, 부정은 won’t.' },
 { ko: '조심해! 떨어지겠어!', s: "Watch out! You ___ fall!", o: ["'re going to", "will to", "fall", "going"], why: '눈앞의 증거가 있는 예측은 be going to.' },
 { ko: '내일 뭐 할 거야?', s: 'What ___ you going to do tomorrow?', o: ['are', 'do', 'will', 'is'], why: 'be going to의 의문문: Are you going to ~?' },
 { ko: '아마 내일은 괜찮을 거야.', s: "It ___ probably be fine tomorrow.", o: ["'ll", "'s going", 'is', 'going to'], why: '막연한 예측은 will.' }]},
{ title: '현재완료', sub: 'have + p.p.', body: `
<p>과거에 한 일이 <b>지금과 연결</b>될 때 써요. 경험(~해 본 적 있다), 완료(막 ~했다), 계속(~해 왔다).</p>
${ex("Have you ever been to London?", '런던 가 본 적 있어?')}
${ex("I've just finished my homework.", '방금 숙제 끝냈어.')}
${ex("I've lived here for two years.", '여기서 2년째 살고 있어.')}`,
quiz: [
 { ko: '나 그 영화 벌써 봤어.', s: "I've already ___ that movie.", o: ['seen', 'saw', 'see', 'seeing'], why: 'have + 과거분사(seen).' },
 { ko: '스시 먹어 본 적 있어?', s: 'Have you ever ___ sushi?', o: ['tried', 'try', 'tryed', 'trying'], why: '경험은 Have you ever + p.p.' },
 { ko: '여기서 5년째 일하고 있어.', s: "I've worked here ___ five years.", o: ['for', 'since', 'during', 'from'], why: '기간 앞에는 for, 시작 시점 앞에는 since.' },
 { ko: '2020년부터 서울에 살았어.', s: "I've lived in Seoul ___ 2020.", o: ['since', 'for', 'from', 'at'], why: '시작 시점 앞에는 since.' },
 { ko: '열쇠를 잃어버렸어. (그래서 지금 없어)', s: "I ___ lost my keys.", o: ["'ve", "'m", 'did', 'was'], why: '결과가 지금까지 이어지면 현재완료.' },
 { ko: '그녀는 아직 도착 안 했어.', s: "She ___ arrived yet.", o: ["hasn't", "haven't", "didn't", "isn't"], why: 'she는 has, 부정은 hasn’t.' }]},
{ title: '현재완료 vs 과거', sub: '언제인지 말하면 과거형', body: `
<p>구체적인 과거 시점(yesterday, last year, in 2019, ~ago)이 있으면 <b>과거형</b>. 시점 없이 경험이나 결과를 말하면 <b>현재완료</b>.</p>
${ex("I've been to Japan. I went there in 2019.", '일본 가 봤어. 2019년에 갔었어.')}
${ex('When did you arrive?', '언제 도착했어? (When + 현재완료 ✗)')}`,
quiz: [
 { ko: '지난주에 그녀를 봤어.', s: 'I ___ her last week.', o: ['saw', 'have seen', 'seen', 'have saw'], why: 'last week는 과거 시점 → 과거형.' },
 { ko: '언제 한국에 왔어?', s: 'When ___ you come to Korea?', o: ['did', 'have', 'do', 'are'], why: 'When 의문문은 과거형.' },
 { ko: '나 해외에서 살아 본 적 없어.', s: "I ___ lived abroad.", o: ["'ve never", 'never', "didn't ever", "'m never"], why: '시점 없는 경험은 현재완료.' },
 { ko: '어제 숙제 끝냈어.', s: 'I ___ my homework yesterday.', o: ['finished', 'have finished', 'finish', 'had finish'], why: 'yesterday → 과거형.' },
 { ko: '우리 전에 만난 적 있나요?', s: '___ we met before?', o: ['Have', 'Did', 'Do', 'Are'], why: '경험을 묻는 현재완료 의문문.' },
 { ko: '그는 2년 전에 회사를 그만뒀어.', s: 'He ___ his job two years ago.', o: ['quit', 'has quit', 'quits', 'have quit'], why: '~ago → 과거형 (quit의 과거는 quit).' }]},
{ title: 'can / could', sub: '능력, 허락, 부탁', body: `
<p><b>can</b>: ~할 수 있다, ~해도 된다. <b>could</b>: can의 과거, 또는 더 공손한 부탁.</p>
${ex("Can you swim? — I could swim when I was five.", '수영할 줄 알아? — 다섯 살 때 할 수 있었어.')}
${ex('Could you help me with this?', '이것 좀 도와주실 수 있을까요?')}
${ex('Can I sit here?', '여기 앉아도 돼요?')}`,
quiz: [
 { ko: '(공손하게) 창문 좀 닫아 주시겠어요?', s: '___ you close the window, please?', o: ['Could', 'Do', 'Are', 'Should'], why: '공손한 부탁은 Could you ~?' },
 { ko: '나 운전 못 해.', s: "I ___ drive.", o: ["can't", "don't can", "couldn't to", "not can"], why: 'can 부정은 can’t + 원형.' },
 { ko: '어렸을 때는 피아노를 칠 수 있었어.', s: 'I ___ play the piano when I was young.', o: ['could', 'can', 'can to', 'could to'], why: '과거 능력은 could.' },
 { ko: '여기서 사진 찍어도 돼요?', s: 'Can I ___ a picture here?', o: ['take', 'to take', 'taking', 'took'], why: 'can 뒤에는 동사원형.' },
 { ko: '어제 잠을 못 잤어.', s: "I ___ sleep last night.", o: ["couldn't", "can't", "didn't could", "wasn't"], why: '과거 불가능은 couldn’t.' },
 { ko: '너 내일 올 수 있어?', s: '___ you come tomorrow?', o: ['Can', 'Do', 'Are', 'Will can'], why: '가능 여부를 묻는 Can you ~?' }]},
{ title: 'should / have to / must', sub: '조언과 의무', body: `
<p><b>should</b>: ~하는 게 좋겠다 (조언). <b>have to</b>: ~해야 한다 (규칙, 상황상 필요). <b>must</b>: 강한 의무, 또는 "~임에 틀림없다".</p>
${ex('You should see a doctor.', '병원에 가 보는 게 좋겠어.')}
${ex('I have to work this Saturday.', '이번 토요일에 일해야 해.')}
${ex("You don't have to come.", '안 와도 돼. (의무 없음)')}`,
quiz: [
 { ko: '너 좀 쉬는 게 좋겠어.', s: 'You ___ get some rest.', o: ['should', 'have', 'must to', 'should to'], why: '조언은 should + 원형.' },
 { ko: '내일 일찍 일어나야 해.', s: 'I ___ get up early tomorrow.', o: ['have to', 'should to', 'must to', 'has to'], why: 'I + have to + 원형.' },
 { ko: '돈 안 내도 돼. 무료야.', s: "You ___ pay. It's free.", o: ["don't have to", "mustn't", "shouldn't to", "haven't to"], why: '필요 없음은 don’t have to. mustn’t는 "하면 안 된다".' },
 { ko: '그녀는 주말에도 일해야 해.', s: 'She ___ work on weekends.', o: ['has to', 'have to', 'must to', 'should to'], why: 'she → has to.' },
 { ko: '여기서 담배 피우면 안 돼요.', s: "You ___ smoke here.", o: ["mustn't", "don't have to", "haven't to", "not must"], why: '금지는 mustn’t / can’t.' },
 { ko: '그녀 피곤하겠다. 열 시간 일했잖아.', s: 'She ___ be tired. She worked ten hours.', o: ['must', 'has to', 'should to', 'have'], why: '확신 있는 추측은 must be.' }]},
{ title: '질문 만들기', sub: 'Do you / What / How long', body: `
<p>일반동사는 <b>do/does/did</b>, be동사는 주어와 자리를 바꿔요. 의문사(what, where, how...)는 맨 앞.</p>
${ex('Where do you live?', '어디 살아?')}
${ex('How long does it take to get there?', '거기까지 얼마나 걸려?')}
${ex("What's the Wi-Fi password?", '와이파이 비밀번호가 뭐예요?')}`,
quiz: [
 { ko: '그녀는 어디서 일해?', s: 'Where ___ she work?', o: ['does', 'do', 'is', 'did she'], why: 'she + 일반동사 → does.' },
 { ko: '이거 얼마예요?', s: 'How much ___ this?', o: ['is', 'does', 'do', 'are'], why: 'this + be동사 → is.' },
 { ko: '공항까지 얼마나 걸려요?', s: 'How long does it ___ to get to the airport?', o: ['take', 'takes', 'took', 'taking'], why: 'does 뒤에는 원형.' },
 { ko: '어제 뭐 했어?', s: 'What ___ you do yesterday?', o: ['did', 'do', 'were', 'have'], why: '과거 질문은 did.' },
 { ko: '여기 얼마나 자주 와?', s: 'How ___ do you come here?', o: ['often', 'many', 'much', 'long'], why: '빈도는 How often.' },
 { ko: '누가 이거 만들었어?', s: 'Who ___ this?', o: ['made', 'did make', 'did made', 'make'], why: '주어를 묻는 Who는 do 없이 바로 동사.' }]},
{ title: '비교급과 최상급', sub: 'bigger / more expensive / the best', body: `
<p>짧은 단어는 <b>-er / the -est</b>, 긴 단어는 <b>more / the most</b>. good → better → best, bad → worse → worst.</p>
${ex('This place is cheaper than the one next door.', '여기가 옆집보다 싸.')}
${ex("It's the most expensive restaurant in town.", '동네에서 제일 비싼 식당이야.')}
${ex("It's not as bad as I thought.", '생각보다 나쁘지 않아.')}`,
quiz: [
 { ko: '오늘이 어제보다 더 추워.', s: "Today is ___ than yesterday.", o: ['colder', 'more cold', 'coldest', 'cold'], why: '짧은 형용사는 -er.' },
 { ko: '이게 제일 좋은 방법이야.', s: "This is the ___ way.", o: ['best', 'better', 'goodest', 'most good'], why: 'good의 최상급은 best.' },
 { ko: '이 폰이 저것보다 비싸.', s: 'This phone is ___ expensive than that one.', o: ['more', 'most', 'much', 'very'], why: '긴 형용사는 more + 원급.' },
 { ko: '상황이 점점 나빠지고 있어.', s: 'Things are getting ___.', o: ['worse', 'badder', 'worst', 'more bad'], why: 'bad → worse.' },
 { ko: '생각만큼 어렵지 않았어.', s: "It wasn't as ___ as I thought.", o: ['hard', 'harder', 'hardest', 'more hard'], why: 'as + 원급 + as.' },
 { ko: '지하철이 버스보다 훨씬 빨라.', s: 'The subway is ___ faster than the bus.', o: ['much', 'very', 'more', 'most'], why: '비교급 강조는 much/a lot.' }]},
{ title: '관사 a / an / the', sub: '처음 말하는 것과 서로 아는 것', body: `
<p><b>a/an</b>: 처음 언급하거나 여러 개 중 하나. 모음 소리 앞은 <b>an</b> (an hour, an umbrella).<br><b>the</b>: 서로 무엇인지 아는 것, 하나뿐인 것.</p>
${ex('I saw a dog. The dog was huge.', '개를 한 마리 봤어. 그 개가 엄청 컸어.')}
${ex('Can you close the door?', '문 좀 닫아 줄래? (지금 이 방의 문)')}`,
quiz: [
 { ko: '한 시간 정도 기다렸어.', s: 'I waited for about ___ hour.', o: ['an', 'a', 'the', '(없음)'], why: 'hour는 모음 소리로 시작 → an.' },
 { ko: '(같이 보고 있는) 그 영화 어땠어?', s: 'How was ___ movie?', o: ['the', 'a', 'an', '(없음)'], why: '서로 아는 영화 → the.' },
 { ko: '나 차 한 대 샀어.', s: 'I bought ___ car.', o: ['a', 'an', 'the', '(없음)'], why: '처음 말하는 하나 → a.' },
 { ko: '대학교에 다녀.', s: 'I go to ___ university.', o: ['a', 'an', 'the', 'any'], why: 'university는 "유" 소리로 시작 → a.' },
 { ko: '해가 지고 있어.', s: '___ sun is setting.', o: ['The', 'A', 'An', '(없음)'], why: '하나뿐인 것 → the.' },
 { ko: '우산 있어?', s: 'Do you have ___ umbrella?', o: ['an', 'a', 'the', 'any'], why: '모음 소리 앞 → an.' }]},
{ title: '셀 수 있는 명사 / 없는 명사', sub: 'many, much, a lot of, some, any', body: `
<p>셀 수 있는 명사(apples, people)는 <b>many / a few</b>, 셀 수 없는 명사(water, money, advice, information)는 <b>much / a little</b>. <b>a lot of</b>는 둘 다 돼요.</p>
${ex("I don't have much time.", '시간이 많지 않아.')}
${ex('Do you have any questions?', '질문 있어요?')}
${ex('Can I get some water?', '물 좀 주시겠어요?')}`,
quiz: [
 { ko: '사람이 얼마나 많이 왔어?', s: 'How ___ people came?', o: ['many', 'much', 'lot', 'few'], why: 'people은 셀 수 있음 → many.' },
 { ko: '돈이 별로 없어.', s: "I don't have ___ money.", o: ['much', 'many', 'few', 'a few'], why: 'money는 셀 수 없음 → much.' },
 { ko: '조언 좀 해 줄 수 있어?', s: 'Can you give me some ___?', o: ['advice', 'advices', 'an advice', 'advise'], why: 'advice는 셀 수 없어서 -s가 안 붙어요.' },
 { ko: '질문 있어요?', s: 'Do you have ___ questions?', o: ['any', 'much', 'a', 'little'], why: '의문문에서는 보통 any.' },
 { ko: '설탕 조금만 넣어 주세요.', s: 'Just ___ sugar, please.', o: ['a little', 'a few', 'many', 'few'], why: '셀 수 없는 것의 "조금" → a little.' },
 { ko: '친구가 몇 명 와.', s: '___ friends are coming over.', o: ['A few', 'A little', 'Much', 'Little'], why: '셀 수 있는 것의 "몇몇" → a few.' }]},
{ title: '시간 전치사 in / on / at', sub: '큰 단위에서 작은 단위로', body: `
<p><b>in</b>: 월, 연도, 계절, 오전/오후 (in May, in the morning)<br><b>on</b>: 요일, 날짜 (on Monday, on May 5th)<br><b>at</b>: 시각, 특정 순간 (at 7, at night, at the moment)</p>
${ex("Let's meet at 6 on Friday.", '금요일 6시에 만나자.')}`,
quiz: [
 { ko: '회의는 월요일이야.', s: 'The meeting is ___ Monday.', o: ['on', 'in', 'at', 'to'], why: '요일 → on.' },
 { ko: '3시에 만나자.', s: "Let's meet ___ three.", o: ['at', 'on', 'in', 'by'], why: '시각 → at.' },
 { ko: '나 3월에 태어났어.', s: 'I was born ___ March.', o: ['in', 'on', 'at', 'to'], why: '월 → in.' },
 { ko: '아침에 커피를 마셔.', s: 'I drink coffee ___ the morning.', o: ['in', 'on', 'at', 'by'], why: 'in the morning.' },
 { ko: '밤에는 위험해.', s: "It's dangerous ___ night.", o: ['at', 'in', 'on', 'by'], why: 'at night (관용 표현).' },
 { ko: '크리스마스 당일에 일해야 해.', s: 'I have to work ___ Christmas Day.', o: ['on', 'in', 'at', 'to'], why: '특정한 날 → on.' }]},
{ title: '장소·이동 전치사', sub: 'in, on, at, to, into, from', body: `
<p><b>in</b>: ~안에 (in the box, in Seoul) / <b>on</b>: ~위에, 표면 (on the table, on the bus) / <b>at</b>: 지점 (at the station, at home)<br><b>to</b>: ~로 이동 / <b>into</b>: ~안으로 / <b>from</b>: ~에서부터</p>
${ex("I'm at the station. I'll be home in ten minutes.", '역이야. 10분 뒤 집에 도착해.')}
${ex('Get on the bus and get off at the third stop.', '버스 타서 세 번째 정류장에서 내려.')}`,
quiz: [
 { ko: '나 지금 버스 안이야.', s: "I'm ___ the bus now.", o: ['on', 'in', 'at', 'to'], why: '버스·지하철·비행기는 on.' },
 { ko: '정문 앞에서 만나자.', s: "Let's meet ___ the main gate.", o: ['at', 'in', 'on', 'to'], why: '만나는 지점 → at.' },
 { ko: '그는 뉴욕에 살아.', s: 'He lives ___ New York.', o: ['in', 'at', 'on', 'to'], why: '도시·나라 → in.' },
 { ko: '내일 부산 가.', s: "I'm going ___ Busan tomorrow.", o: ['to', 'in', 'at', 'on'], why: '목적지로 이동 → to.' },
 { ko: '그녀가 방으로 들어왔어.', s: 'She walked ___ the room.', o: ['into', 'on', 'at', 'from'], why: '안으로 들어가는 움직임 → into.' },
 { ko: '나 집에 있어.', s: "I'm ___ home.", o: ['at', 'in', 'on', 'to'], why: 'at home (관용). go home에는 to를 안 써요.' }]},
{ title: 'to부정사 vs 동명사', sub: 'want to do / enjoy doing', body: `
<p>동사마다 뒤에 오는 형태가 정해져 있어요.<br><b>to + 원형</b>: want, need, decide, plan, hope, try, forget<br><b>-ing</b>: enjoy, mind, finish, avoid, keep, give up, look forward to</p>
${ex("I decided to quit, but I'll keep working until May.", '그만두기로 했는데 5월까진 계속 일할 거야.')}
${ex('Do you mind waiting a minute?', '잠깐 기다려 주실 수 있나요?')}`,
quiz: [
 { ko: '나 이사 가기로 했어.', s: 'I decided ___ out.', o: ['to move', 'moving', 'move', 'moved'], why: 'decide + to부정사.' },
 { ko: '요리하는 거 좋아해.', s: 'I enjoy ___.', o: ['cooking', 'to cook', 'cook', 'cooked'], why: 'enjoy + -ing.' },
 { ko: '창문 좀 열어도 될까요?', s: 'Do you mind ___ the window?', o: ['opening', 'to open', 'open', 'opened'], why: 'mind + -ing.' },
 { ko: '다음 주에 만나길 기대하고 있어.', s: "I'm looking forward to ___ you.", o: ['seeing', 'see', 'to see', 'saw'], why: 'look forward to의 to는 전치사 → -ing.' },
 { ko: '불 끄는 거 잊지 마.', s: "Don't forget ___ off the lights.", o: ['to turn', 'turning', 'turn', 'turned'], why: '(앞으로) 할 일을 잊지 말라 → forget to.' },
 { ko: '담배 끊었어.', s: 'I quit ___.', o: ['smoking', 'to smoke', 'smoke', 'smoked'], why: 'quit + -ing (하던 것을 그만두다).' }]},
{ title: '관계대명사 who / which / that', sub: '명사를 뒤에서 꾸미기', body: `
<p>사람은 <b>who</b>, 사물은 <b>which</b>, 둘 다 <b>that</b>을 써요. 목적어 자리면 생략도 자주 해요.</p>
${ex('I have a friend who works at Google.', '구글에서 일하는 친구가 있어.')}
${ex("The phone (that) I bought last week is broken.", '지난주에 산 폰이 고장 났어.')}`,
quiz: [
 { ko: '영어 가르치는 선생님을 알아.', s: 'I know a teacher ___ teaches English.', o: ['who', 'which', 'what', 'where'], why: '사람 → who.' },
 { ko: '이게 내가 말한 책이야.', s: "This is the book ___ I told you about.", o: ['that', 'who', 'what', 'where'], why: '사물 → that/which.' },
 { ko: '내가 사는 동네는 조용해.', s: 'The neighborhood ___ I live is quiet.', o: ['where', 'which', 'who', 'what'], why: '장소 + 문장 → where.' },
 { ko: '어제 만난 남자가 전화했어.', s: 'The guy ___ I met yesterday called me.', o: ['that', 'what', 'whose', 'where'], why: '사람 + 목적어 자리 → that/who. 이 that은 생략해도 돼요.' },
 { ko: '이게 네가 원하던 거야?', s: 'Is this ___ you wanted?', o: ['what', 'that', 'which', 'who'], why: '"~하는 것" (선행사 없음) → what.' },
 { ko: '아빠가 의사인 친구가 있어.', s: 'I have a friend ___ dad is a doctor.', o: ['whose', 'who', 'which', 'that'], why: '소유 → whose.' }]},
{ title: '조건문 if (현실)', sub: 'If it rains, I will...', body: `
<p>실제로 일어날 수 있는 일은 <b>If + 현재형, will + 원형</b>. if절에는 will을 쓰지 않아요.</p>
${ex("If it rains tomorrow, we'll stay home.", '내일 비 오면 집에 있을 거야.')}
${ex("If you need anything, just let me know.", '필요한 거 있으면 말만 해.')}
${ex("I'll call you when I get there.", '도착하면 전화할게. (when도 현재형)')}`,
quiz: [
 { ko: '늦으면 연락할게.', s: "If I'm late, I ___ text you.", o: ["'ll", "'d", 'am', 'would'], why: '현실 조건의 결과 → will.' },
 { ko: '내일 시간 있으면 영화 보자.', s: "If you ___ free tomorrow, let's see a movie.", o: ['are', 'will be', 'were', 'be'], why: 'if절에는 현재형.' },
 { ko: '도착하면 알려 줘.', s: 'Let me know when you ___.', o: ['arrive', 'will arrive', 'arrived', 'arriving'], why: '시간 when절도 현재형.' },
 { ko: '서두르지 않으면 버스 놓칠 거야.', s: "If we ___ hurry, we'll miss the bus.", o: ["don't", "won't", "didn't", "not"], why: 'if절 부정 → don’t.' },
 { ko: '물을 100도로 끓이면 끓어.', s: 'If you heat water to 100°C, it ___.', o: ['boils', 'will boils', 'boiled', 'would boil'], why: '언제나 사실인 일은 현재형 + 현재형.' },
 { ko: '비 안 오면 갈게.', s: "I'll go ___ it rains.", o: ['unless', 'if', 'when', 'because'], why: 'unless = if not.' }]},
{ title: '가정법', sub: 'If I were you... / I wish...', body: `
<p>사실이 아닌 일을 상상할 때 <b>If + 과거형, would + 원형</b>. be동사는 보통 <b>were</b>.</p>
${ex("If I were you, I'd take the job.", '내가 너라면 그 일 할 거야.')}
${ex('If I had more time, I would learn Spanish.', '시간이 더 있으면 스페인어 배울 텐데.')}
${ex('I wish I could speak English fluently.', '영어를 유창하게 하면 좋을 텐데.')}`,
quiz: [
 { ko: '내가 너라면 사과할 거야.', s: "If I ___ you, I'd apologize.", o: ['were', 'am', 'will be', 'be'], why: '가정법 be동사 → were.' },
 { ko: '돈이 많으면 세계 여행 할 텐데.', s: 'If I had a lot of money, I ___ travel the world.', o: ['would', 'will', 'can', 'did'], why: '가정법 결과 → would.' },
 { ko: '차가 있으면 좋을 텐데.', s: 'I wish I ___ a car.', o: ['had', 'have', 'will have', 'having'], why: 'I wish + 과거형.' },
 { ko: '알았으면 말해 줬을 텐데. (과거)', s: "If I had known, I ___ told you.", o: ["would have", "would", "will have", "had"], why: '과거 반대 가정 → would have + p.p.' },
 { ko: '그녀가 여기 있으면 좋을 텐데.', s: 'I wish she ___ here.', o: ['were', 'is', 'will be', 'be'], why: 'I wish + were.' },
 { ko: '복권에 당첨되면 뭐 할 거야?', s: 'What would you do if you ___ the lottery?', o: ['won', 'win', 'will win', 'have won'], why: '가정법 if절 → 과거형.' }]},
{ title: '수동태', sub: 'be + p.p.', body: `
<p>행동을 <b>당하는 쪽</b>이 주어일 때 써요. 누가 했는지 중요하지 않을 때 자주 써요.</p>
${ex('My bike was stolen last night.', '어젯밤에 자전거 도둑맞았어.')}
${ex('English is spoken in many countries.', '영어는 많은 나라에서 쓰여.')}
${ex("The package will be delivered tomorrow.", '택배는 내일 배달될 거예요.')}`,
quiz: [
 { ko: '이 건물은 1990년에 지어졌어.', s: 'This building ___ built in 1990.', o: ['was', 'is', 'were', 'has'], why: '과거 수동 → was + p.p.' },
 { ko: '내 지갑 도둑맞았어.', s: 'My wallet was ___.', o: ['stolen', 'stole', 'steal', 'stealing'], why: 'be + 과거분사(stolen).' },
 { ko: '회의가 취소됐어.', s: 'The meeting has been ___.', o: ['canceled', 'cancel', 'canceling', 'cancels'], why: '현재완료 수동 → has been + p.p.' },
 { ko: '여기서는 영어가 쓰여.', s: 'English ___ spoken here.', o: ['is', 'are', 'was being', 'be'], why: '일반적 사실 → is + p.p.' },
 { ko: '결과는 다음 주에 발표될 거예요.', s: 'The results will ___ announced next week.', o: ['be', 'been', 'being', 'is'], why: 'will be + p.p.' },
 { ko: '그 노래는 아이유가 불렀어.', s: 'The song was sung ___ IU.', o: ['by', 'from', 'with', 'of'], why: '행위자는 by.' }]},
{ title: '공손한 질문', sub: 'Could you tell me where...?', body: `
<p>질문을 다른 문장 안에 넣으면 <b>주어 + 동사</b> 순서가 돼요 (간접의문문). 처음 보는 사람에게 물을 때 훨씬 공손해요.</p>
${ex('Could you tell me where the station is?', '역이 어디인지 알려 주실 수 있나요? (where is the station ✗)')}
${ex('Do you know what time it opens?', '몇 시에 여는지 아세요?')}
${ex("I was wondering if you could help me.", '혹시 도와주실 수 있을까 해서요.')}`,
quiz: [
 { ko: '화장실이 어디인지 알려 주실래요?', s: 'Could you tell me where the restroom ___?', o: ['is', 'are', 'does', 'it is'], why: '간접의문문 → 주어 + 동사 순서.' },
 { ko: '몇 시에 닫는지 아세요?', s: 'Do you know what time it ___?', o: ['closes', 'does close', 'close', 'is close'], why: 'it closes (평서문 순서).' },
 { ko: '혹시 이번 주에 시간 되시나 해서요.', s: "I was wondering ___ you're free this week.", o: ['if', 'that', 'what', 'when'], why: '여부는 if/whether.' },
 { ko: '그게 얼마인지 모르겠어.', s: "I don't know how much it ___.", o: ['costs', 'does cost', 'cost it', 'is cost'], why: 'it costs (평서문 순서).' },
 { ko: '그녀가 어디 사는지 알아?', s: 'Do you know where ___?', o: ['she lives', 'does she live', 'lives she', 'she does live'], why: '간접의문문은 주어 + 동사.' },
 { ko: '창가 자리로 바꿔 주실 수 있을까요?', s: '___ I possibly get a window seat?', o: ['Could', 'Do', 'Will', 'Am'], why: 'Could I possibly ~? 매우 공손한 부탁.' }]},
];

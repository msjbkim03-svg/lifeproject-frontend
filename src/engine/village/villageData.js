// C08 마을 이동 - 데이터
// 마을 장소(우리 집 · 학교 · 마을회관 · 시장 · 일터 · 보건소 · 공원)가 한 화면씩 이어져 있어요.
// 오른쪽 끝으로 걸어가면 다음 장소 화면으로, 왼쪽 끝으로 가면 이전 장소 화면으로 넘어가요.
// 권역(동·동남·남·중앙·서아시아)은 하늘·땅·지붕 모양·나무 같은 풍경만 바꿔요.

// 아시아 48개국(UN 기준) → [국기용 2자리 코드, 권역]
export const COUNTRIES = {
  // 동아시아 (EAST)
  CHN: ['cn', 'EAST'], JPN: ['jp', 'EAST'], KOR: ['kr', 'EAST'], PRK: ['kp', 'EAST'], MNG: ['mn', 'EAST'],
  // 동남아시아 (SOUTHEAST)
  BRN: ['bn', 'SOUTHEAST'], KHM: ['kh', 'SOUTHEAST'], IDN: ['id', 'SOUTHEAST'], LAO: ['la', 'SOUTHEAST'],
  MYS: ['my', 'SOUTHEAST'], MMR: ['mm', 'SOUTHEAST'], PHL: ['ph', 'SOUTHEAST'], SGP: ['sg', 'SOUTHEAST'],
  THA: ['th', 'SOUTHEAST'], TLS: ['tl', 'SOUTHEAST'], VNM: ['vn', 'SOUTHEAST'],
  // 남아시아 (SOUTH)
  AFG: ['af', 'SOUTH'], BGD: ['bd', 'SOUTH'], BTN: ['bt', 'SOUTH'], IND: ['in', 'SOUTH'], IRN: ['ir', 'SOUTH'],
  MDV: ['mv', 'SOUTH'], NPL: ['np', 'SOUTH'], PAK: ['pk', 'SOUTH'], LKA: ['lk', 'SOUTH'],
  // 중앙아시아 (CENTRAL)
  KAZ: ['kz', 'CENTRAL'], KGZ: ['kg', 'CENTRAL'], TJK: ['tj', 'CENTRAL'], TKM: ['tm', 'CENTRAL'], UZB: ['uz', 'CENTRAL'],
  // 서아시아 (WEST)
  ARM: ['am', 'WEST'], AZE: ['az', 'WEST'], BHR: ['bh', 'WEST'], CYP: ['cy', 'WEST'], GEO: ['ge', 'WEST'],
  IRQ: ['iq', 'WEST'], ISR: ['il', 'WEST'], JOR: ['jo', 'WEST'], KWT: ['kw', 'WEST'], LBN: ['lb', 'WEST'],
  OMN: ['om', 'WEST'], QAT: ['qa', 'WEST'], SAU: ['sa', 'WEST'], PSE: ['ps', 'WEST'], SYR: ['sy', 'WEST'],
  TUR: ['tr', 'WEST'], ARE: ['ae', 'WEST'], YEM: ['ye', 'WEST'],
};

// 권역별 마을 풍경
// light: 노을 마을 (라이트 테마) / dark: 밤 마을 (다크 테마)
// land: hills 언덕+산 / paddy 다랑논 / river 강 / steppe 설산+초원 / dunes 사막 모래언덕
// deco: blossom 벚나무 / palm 야자수 / tree 둥근 나무 / grass 풀
// roof: 지붕 모양 (tile 기와 / stilt 높은 다락집 / flat 평지붕 / yurt 둥근 천막 / dome 둥근 지붕)
export const THEMES = {
  EAST: {
    name: '동아시아', land: 'hills', deco: 'blossom', roof: 'tile',
    light: { sky: 'linear-gradient(180deg, #ffb59a 0%, #ffd7c2 55%, #ffeadf 100%)', far: '#f2a48f', near: '#e9927e', ground: '#f6d9c6', road: '#ecc4ad', wall: '#fff8f2', roofC: '#c9544a', trunk: '#8a5a4a', leaf: '#f39ab0', water: '#9fc7e0' },
    dark: { sky: 'linear-gradient(180deg, #0b1230 0%, #1b2a62 100%)', far: '#1d2a55', near: '#24305e', ground: '#141f38', road: '#222c4b', wall: '#4656a2', roofC: '#5c478f', trunk: '#614e68', leaf: '#9168a3', water: '#2a3d70' },
  },
  SOUTHEAST: {
    name: '동남아시아', land: 'paddy', deco: 'palm', roof: 'stilt',
    light: { sky: 'linear-gradient(180deg, #ffad8a 0%, #ffd2b0 55%, #ffeedd 100%)', far: '#e6a07c', near: '#b9c78a', ground: '#e9dcb6', road: '#e2c7a0', wall: '#fff3e2', roofC: '#b8673e', trunk: '#8a6244', leaf: '#5f9a6a', water: '#8fc2c9' },
    dark: { sky: 'linear-gradient(180deg, #091530 0%, #183a5a 100%)', far: '#16344a', near: '#1b3d3a', ground: '#11292b', road: '#252f44', wall: '#416a8e', roofC: '#58587c', trunk: '#614e68', leaf: '#386969', water: '#1f3b55' },
  },
  SOUTH: {
    name: '남아시아', land: 'river', deco: 'tree', roof: 'flat',
    light: { sky: 'linear-gradient(180deg, #ff9f8c 0%, #ffc9a8 55%, #ffe8d6 100%)', far: '#e59a86', near: '#d9a27e', ground: '#f2d7b8', road: '#e6c09e', wall: '#fff0e0', roofC: '#d07a52', trunk: '#80553f', leaf: '#6f9e5e', water: '#9cc0d6' },
    dark: { sky: 'linear-gradient(180deg, #110f30 0%, #3a2552 100%)', far: '#2c2148', near: '#2a3550', ground: '#241f33', road: '#352c45', wall: '#63508c', roofC: '#6d4e8e', trunk: '#614e68', leaf: '#38695e', water: '#2c3460' },
  },
  CENTRAL: {
    name: '중앙아시아', land: 'steppe', deco: 'grass', roof: 'yurt',
    light: { sky: 'linear-gradient(180deg, #ffb39e 0%, #ffd9c4 55%, #fff0e6 100%)', far: '#d99b93', near: '#c9b083', ground: '#eee0c0', road: '#e2caa6', wall: '#fffaf0', roofC: '#c25b4e', trunk: '#7c5a44', leaf: '#8aa25a', water: '#a6c8db' },
    dark: { sky: 'linear-gradient(180deg, #0a1030 0%, #23306a 100%)', far: '#2c3560', near: '#22304a', ground: '#1b2638', road: '#2b3350', wall: '#4c5f9e', roofC: '#5b5494', trunk: '#614e68', leaf: '#5c8467', water: '#26386a' },
  },
  WEST: {
    name: '서아시아', land: 'dunes', deco: 'palm', roof: 'dome',
    light: { sky: 'linear-gradient(180deg, #ff9c84 0%, #ffc8a2 55%, #ffe9d2 100%)', far: '#eba783', near: '#f0bd8d', ground: '#f6dfbc', road: '#ebc89d', wall: '#fff3e0', roofC: '#3f8f95', trunk: '#8a6244', leaf: '#6c9a6a', water: '#9cc6cf' },
    dark: { sky: 'linear-gradient(180deg, #0e0f2e 0%, #3b2a55 100%)', far: '#3a2c4e', near: '#46364f', ground: '#2a2436', road: '#3a3147', wall: '#69568b', roofC: '#466f90', trunk: '#614e68', leaf: '#386969', water: '#2a3858' },
  },
};

// 마을 장소 (왼쪽 → 오른쪽 순서로 한 화면씩)
export const PLACES = [
  { id: 'home', name: '우리 집', desc: '식구들이 사는 집' },
  { id: 'school', name: '학교', desc: '아이들이 공부하는 곳' },
  { id: 'univ', name: '대학교', desc: '더 깊이 공부하는 곳' },
  { id: 'work', name: '일터', desc: '어른들이 일하는 곳' },
  { id: 'clinic', name: '보건소', desc: '아프면 찾아가는 곳' },
  { id: 'park', name: '공원', desc: '분수 광장, 아이와 어르신이 쉬어 가는 곳' },
];
export const MIN_X = 5;     // 한 화면에서 걸어 다닐 수 있는 범위 (%)
export const MAX_X = 95;
export const EDGE = 3;      // 이보다 끝에 닿으면 옆 장소로 넘어감
export const DOOR_X = 50;   // 장소 앞 (건물 문 앞)
export const GROUND_Y = 86; // 사람이 서는 높이 (화면 높이 %)
export const SPEED = 30;    // 걷는 속도 (화면 %/초)

// 일하는 곳: 직업 이름으로 대학교·학교·보건소를 일터로 씀 (엔진 전공·직업 짝과 같은 말), 나머지는 일터
const JOB_PLACE = [
  [/교수/, 'univ'],
  [/교사|강사|보육/, 'school'],
  [/의사|간호|약사|보건|치료|의료/, 'clinic'],
];
export function workPlaceOf(life) {
  const name = life.jobName || '';
  const hit = JOB_PLACE.find(([re]) => re.test(name)); // find: 직업 이름에 맞는 첫 번째 짝
  return hit ? hit[1] : 'work';
}

// 행복에 따른 하늘 (원작 mood): 35 미만 흐림·비 / 70 넘으면 맑음 / 그 사이·모름은 보통
export function moodOf(happiness) {
  if (happiness == null) return 'mid';
  if (happiness < 35) return 'low';
  return happiness > 70 ? 'high' : 'mid';
}

// 인생 상황 → 올해 주로 있는 장소 (PlayPage 에서 place 로 넘김)
export function placeOf(life) {
  if (!life) return 'home';
  if (life.status === 'ENDED') return 'home';
  const kind = houseOf(life).kind;
  if (kind === 'prison' || kind === 'barracks') return 'home'; // 교도소·군 부대는 '우리 집' 자리에 그려짐
  if (life.health != null && life.health < 30) return 'clinic';
  // 재학 중: 학력이 대학·대학원이면 대학교 (엔진 stageOf 의 대학생 UNIV 와 같은 조건)
  if (life.schoolStatus === 'ENROLLED') return life.eduLevel === 'UNI' || life.eduLevel === 'GRAD' ? 'univ' : 'school';
  if (life.jobStatus === 'EMPLOYED') return workPlaceOf(life); // 교사 → 학교, 의사·간호사 → 보건소 …
  if (life.jobStatus === 'RETIRED' || life.currentAge >= 60) return 'park'; // 은퇴·어르신: 공원 (예전 마을회관)
  return 'home';
}

// ───────── 우리 집 모양 (가정형편·내 집·독립) ─────────

// 집 종류 이름 (우리 집 화면 설명에 사용)
export const HOUSE_KINDS = { parents: '부모님 집', own: '내 집', rent: '셋집', apt: '셋집 (아파트)', prison: '교도소', barracks: '군 부대' };

// 가진 물건 코드 목록 (서버 owns: 'CAR,TV,HOUSE' → ['CAR', 'TV', 'HOUSE'])
export function ownsOf(life) {
  return (life?.owns || '').split(',').map((s) => s.trim()).filter(Boolean);
}

// 소득 위치 0~1 → 1~5단계 (없으면 null)
function rankTier(rank) {
  if (rank == null) return null;
  return Math.min(5, Math.max(1, Math.floor(rank * 5) + 1));
}

// 우리 집 단계 tier 1(흙수저)~5(다이아수저) + 종류 kind
// - 내 집이 없고, 미혼이고, 독립 안 했고, 부모님이 살아 계시면 → 부모님 집
//     단계 = 가정형편과 내 소득 위치 단계 중 큰 값 (내가 벌어 집을 고침, 소득이 줄어도 가정형편 아래로는 안 내려감)
// - 내 집(HOUSE)이 있으면 → 내 집 (소득 위치 단계, 최소 3)
// - 결혼했거나, 독립했거나(INDEP, C09 독립 이벤트), 부모님이 안 계신데 내 집이 없으면 → 셋집 (소득 위치 단계 그대로, 신원 기록 색과 같음)
// - 소득 위치(incomeRankCountry)는 15세 이상·소득 있을 때만 와서, 없으면 가정형편으로 대신
export function houseOf(life) {
  if (!life) return { tier: 3, kind: 'parents' };
  if (life.jobStatus === 'PRISON') return { tier: 1, kind: 'prison' }; // 수감 중 (위험한 제안 실패)
  if (inBarracks(life)) return { tier: 3, kind: 'barracks' };          // 현역 복무 중
  const born = Math.min(5, Math.max(1, Math.round(life.wealthClass || 3)));
  const owns = ownsOf(life);
  const mine = owns.includes('HOUSE');
  const indep = owns.includes('INDEP'); // 독립한다를 고름 (엔진 applyAction INDEPEND → OWNS)
  const married = life.marriedYn === 'Y';
  const rank = rankTier(life.incomeRankCountry) ?? born; // ?? : 앞이 null·undefined 면 뒤 값

  if (!mine && !married && !indep && life.parentAlive !== 'N') return { tier: Math.max(born, rank), kind: 'parents' };

  if (mine) return { tier: Math.max(3, rank), kind: 'own' };
  return { tier: rank, kind: life.isUrban === 'Y' ? 'apt' : 'rent' }; // 도시 셋집은 아파트
}

// 현역 복무 중: owns 의 'SVC-ON-전역나이-종류-개월' (엔진 병역), 종류 S(보충역)는 집에서 출퇴근이라 제외
//   find: 'SVC-ON-' 으로 시작하는 첫 번째 것 / split('-')[3]: 종류 A 육군 · N 해군 · F 공군 · S 보충역
function inBarracks(life) {
  const tok = ownsOf(life).find((s) => s.startsWith('SVC-ON-'));
  return !!tok && tok.split('-')[3] !== 'S';
}

// 반려동물: owns 의 'PET-종류-이름-들인나이-수명' (엔진 C06) → { kind: 'd' 강아지 | 'c' 고양이, name }
//   강아지·고양이만 그림 (햄스터·물고기 같은 작은 동물은 null), 없으면 null
export function petOf(life) {
  const tok = ownsOf(life).find((s) => s.startsWith('PET-')); // find: 'PET-' 로 시작하는 첫 번째 것
  if (!tok) return null;
  const [, kind, name] = tok.split('-');
  return kind === 'd' || kind === 'c' ? { kind, name } : null;
}

// 집 앞에 세울 탈것: 가진 것 중 가장 좋은 것 하나 (자동차 > 오토바이 > 자전거, 없으면 null)
const VEHICLES = ['CAR', 'MOTO', 'BIKE'];
export function vehicleOf(life) {
  const owns = ownsOf(life);
  return VEHICLES.find((v) => owns.includes(v)) ?? null;
}

// 우리 집 마을 화면에 같이 사는 가족 (Village family) - PlayPage 에서 옮겨 옴
//   부모님(부모님 집에 살 때만) · 형제자매(내가 20살 전까지, 25살 아래만) · 배우자 · 자녀(서버 가족 줄 '아들'·'딸', 30살 아래만)
//   house: houseOf(life) 결과 (안 넘기면 여기서 계산) → 독립해서 내 집·셋집이면 부모님은 우리 집에 안 나옴
const SIB_RE = /(형|오빠|누나|언니|남동생|여동생) (\d+)세/g;
const SIB_LABEL = { 형: ['형', 'M'], 오빠: ['오빠', 'M'], 누나: ['누나', 'F'], 언니: ['언니', 'F'], 남동생: ['동생', 'M'], 여동생: ['동생', 'F'] };
export function homeFamily(life, house = houseOf(life)) {
  const out = [];
  const age = life.currentAge;
  const fam = life.family || [];
  if (house.kind === 'prison' || house.kind === 'barracks') return []; // 교도소·군 부대엔 가족 없음
  const withParents = house.kind === 'parents';
  let kid = 0;
  fam.forEach((m) => {
    if (!m.alive) return;
    if (m.role === '어머니') { if (withParents) out.push({ id: 'mom', label: '엄마', gender: 'F', age: m.age }); }
    else if (m.role === '아버지') { if (withParents) out.push({ id: 'dad', label: '아빠', gender: 'M', age: m.age }); }
    else if (m.role === '형제자매' && age < 20 && (m.info || m.job)) {
      let k = 0;
      for (const [, w, n] of (m.info || m.job).matchAll(SIB_RE)) {
        const sa = Number(n);
        if (sa < 25) out.push({ id: 'sib' + k, label: SIB_LABEL[w][0], gender: SIB_LABEL[w][1], age: sa });
        k += 1;
      }
    } else if (m.role === '배우자' && m.name) {
      out.push({ id: 'spouse', name: m.name, label: life.gender === 'M' ? '아내' : '남편', gender: life.gender === 'M' ? 'F' : 'M', age: m.age });
    } else if (m.role === '아들' || m.role === '딸') {
      if (m.age == null || m.age < 30) out.push({ id: 'kid' + kid, label: m.role, gender: m.role === '아들' ? 'M' : 'F', age: m.age ?? 5 });
      kid += 1;
    }
  });
  if (withParents && !fam.length && life.parentAlive !== 'N' && age < 40) {
    out.push({ id: 'mom', label: '엄마', gender: 'F' }, { id: 'dad', label: '아빠', gender: 'M' });
  }
  // 생김새 seed (familyLook): 인생 번호 + 가족 id (+ 배우자 이름) → 같은 인생에선 항상 같은 모습
  const base = life.lifeId ?? life.name ?? '';
  return out.slice(0, 10).map((m) => ({ ...m, seed: `${base}|${m.id}${m.name ? '|' + m.name : ''}` }));
}

// 하늘에 뿌릴 별 위치 (다크 테마, x %, y %, 크기 px) - 매번 같은 자리
export const SKY_STARS = [
  [6, 8, 1], [14, 22, 1.5], [22, 6, 1], [31, 16, 1], [39, 4, 2], [47, 20, 1], [55, 9, 1],
  [63, 25, 1.5], [70, 5, 1], [78, 17, 1], [86, 8, 1.5], [93, 24, 1], [10, 33, 1], [58, 34, 1],
  [35, 30, 1], [82, 32, 1],
];

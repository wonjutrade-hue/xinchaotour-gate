import type { TourCostBreakdown } from '../types';

export const CENTRAL_GRAND_TOUR_ID = 'prod-central-vntravel-central-grand-tour-5d4n';
export const CENTRAL_GRAND_TOUR_EXCEL_FILENAME = '신차오투어_중부그랜드5일_항목별_예상가격표.xlsx';
export const CENTRAL_GRAND_TOUR_EXCEL_PUBLIC_URL = '/downloads/central_grand_tour_5d4n_estimate.xlsx';

export const CENTRAL_GRAND_TOUR_BREAKDOWN: TourCostBreakdown = {
  baseCondition: '성인 1인 기준 (4인 단독 출발 · 2인 1실 · 7~9인승 전용 리무진)',
  exchangeRateBasis: 5.85,
  totalPerPersonVND: 12780000,
  totalPerPersonKRW: 750000,
  excelFileName: CENTRAL_GRAND_TOUR_EXCEL_FILENAME,
  staticExcelUrl: CENTRAL_GRAND_TOUR_EXCEL_PUBLIC_URL,
  items: [
    {
      category: '숙박비',
      dayOrScope: '1~2일차 (2박)',
      itemName: '다낭 4성급 호텔 (2인 1실 · 조식 포함)',
      basis: '1실 1박 1,500,000 VND 기준',
      unitPriceVND: 1500000,
      unitPriceKRW: 88000,
      quantityOrShare: '2박 ÷ 2인',
      perPersonVND: 1500000,
      perPersonKRW: 88000,
      note: '미케비치·시내 4성급 스탠다드/슈페리어 룸'
    },
    {
      category: '숙박비',
      dayOrScope: '3~4일차 (2박)',
      itemName: '후에 4성급 호텔 (2인 1실 · 조식 포함)',
      basis: '1실 1박 1,250,000 VND 기준',
      unitPriceVND: 1250000,
      unitPriceKRW: 73000,
      quantityOrShare: '2박 ÷ 2인',
      perPersonVND: 1250000,
      perPersonKRW: 73000,
      note: '흐엉강변 시내 4성급 호텔'
    },
    {
      category: '전용차량',
      dayOrScope: '1~5일차 (5일)',
      itemName: '단독 에어컨 투어 차량 & 전속 기사 (7~9인승)',
      basis: '다낭·호이안·바나힐·후에·퐁냐케방 장거리 전 일정',
      unitPriceVND: 10000000,
      unitPriceKRW: 585000,
      quantityOrShare: '차량 1대 ÷ 4인',
      perPersonVND: 2500000,
      perPersonKRW: 146000,
      note: '유류비·하이반터널 통행료·주차비·기사 숙식 포함'
    },
    {
      category: '가이드비',
      dayOrScope: '1~5일차 (5일)',
      itemName: '한국어 안내 전담 가이드 & 지방 출장 숙식',
      basis: '일당 1,600k×5일 + 후에 2박 숙식 1,200k',
      unitPriceVND: 9200000,
      unitPriceKRW: 540000,
      quantityOrShare: '1팀 ÷ 4인',
      perPersonVND: 2300000,
      perPersonKRW: 135000,
      note: '현지 매너팁 별도(팀당 1일 $10~$20 권장)'
    },
    {
      category: '입장권/체험',
      dayOrScope: '2일차',
      itemName: '오행산(마블마운틴) 입장료 & 왕복 엘리베이터',
      basis: '투이선 입장 40,000 + 엘리베이터 왕복 30,000 VND',
      unitPriceVND: 70000,
      unitPriceKRW: 4000,
      quantityOrShare: '1인 1회',
      perPersonVND: 70000,
      perPersonKRW: 4000,
      note: '현공동굴 및 전망대 관람'
    },
    {
      category: '입장권/체험',
      dayOrScope: '2일차',
      itemName: '호이안 올드타운 통합 입장권 & 투본강 소원배',
      basis: '통합 입장권 120,000 + 소원등 나룻배 150,000 VND',
      unitPriceVND: 270000,
      unitPriceKRW: 16000,
      quantityOrShare: '1인 1회',
      perPersonVND: 270000,
      perPersonKRW: 16000,
      note: '내원교·풍흥고가·야간 소원등 띄우기 포함'
    },
    {
      category: '입장권/체험',
      dayOrScope: '3일차',
      itemName: '바나힐 왕복 케이블카 & 판타지 파크 입장권',
      basis: '2025~2026 공식 성인 케이블카 요금',
      unitPriceVND: 1000000,
      unitPriceKRW: 59000,
      quantityOrShare: '1인 1회',
      perPersonVND: 1000000,
      perPersonKRW: 59000,
      note: '골든브릿지·프랑스마을·루지(1~2회) 이용'
    },
    {
      category: '입장권/체험',
      dayOrScope: '4일차',
      itemName: '퐁냐케방 동굴 입장권 & 손강 용선 모터보트',
      basis: '입장권 150,000/인 + 보트 700,000÷4인',
      unitPriceVND: 325000,
      unitPriceKRW: 19000,
      quantityOrShare: '1인 (보트 1/4)',
      perPersonVND: 325000,
      perPersonKRW: 19000,
      note: '유네스코 카르스트 지하강 보트 탐험'
    },
    {
      category: '입장권/체험',
      dayOrScope: '5일차',
      itemName: '후에 황궁(대내) & 카이딘 황제릉 입장권',
      basis: '후에 황궁 200,000 + 카이딘 릉 150,000 VND',
      unitPriceVND: 350000,
      unitPriceKRW: 20000,
      quantityOrShare: '1인 1회',
      perPersonVND: 350000,
      perPersonKRW: 20000,
      note: '티엔무 사원 관람(무료) 포함'
    },
    {
      category: '식사비',
      dayOrScope: '1일차 중식',
      itemName: '다낭 쌀국수 & 짜조 특식',
      basis: '현지 인기 레스토랑 세트',
      unitPriceVND: 180000,
      unitPriceKRW: 11000,
      quantityOrShare: '1인 1식',
      perPersonVND: 180000,
      perPersonKRW: 11000,
      note: '주류/추가 음료 별도'
    },
    {
      category: '식사비',
      dayOrScope: '1일차 석식',
      itemName: '다낭 미케비치 씨푸드 만찬',
      basis: '해산물 6~7품 코스 특식',
      unitPriceVND: 450000,
      unitPriceKRW: 26000,
      quantityOrShare: '1인 1식',
      perPersonVND: 450000,
      perPersonKRW: 26000,
      note: '다낭 대표 해산물 특선'
    },
    {
      category: '식사비',
      dayOrScope: '2일차 중식',
      itemName: '다낭 로컬 정식',
      basis: '반쎄오·분짜·모닝글로리 등 정식',
      unitPriceVND: 200000,
      unitPriceKRW: 12000,
      quantityOrShare: '1인 1식',
      perPersonVND: 200000,
      perPersonKRW: 12000
    },
    {
      category: '식사비',
      dayOrScope: '2일차 석식',
      itemName: '호이안 화이트로즈 & 프라이드완탄 특식',
      basis: '호이안 올드타운 전통 정식',
      unitPriceVND: 300000,
      unitPriceKRW: 18000,
      quantityOrShare: '1인 1식',
      perPersonVND: 300000,
      perPersonKRW: 18000
    },
    {
      category: '식사비',
      dayOrScope: '3일차 중식',
      itemName: '바나힐 인터내셔널 뷔페식',
      basis: '바나힐 정상 공식 뷔페 레스토랑',
      unitPriceVND: 300000,
      unitPriceKRW: 18000,
      quantityOrShare: '1인 1식',
      perPersonVND: 300000,
      perPersonKRW: 18000,
      note: '케이블카 콤보 차액 기준'
    },
    {
      category: '식사비',
      dayOrScope: '3일차 석식',
      itemName: '후에 전통 황실 궁중요리 만찬',
      basis: '응우옌 왕조 코스 정식',
      unitPriceVND: 420000,
      unitPriceKRW: 25000,
      quantityOrShare: '1인 1식',
      perPersonVND: 420000,
      perPersonKRW: 25000
    },
    {
      category: '식사비',
      dayOrScope: '4일차 중식',
      itemName: '퐁냐 로컬 숯불 닭구이 특식',
      basis: '퐁냐케방 현지 전통 식당',
      unitPriceVND: 250000,
      unitPriceKRW: 15000,
      quantityOrShare: '1인 1식',
      perPersonVND: 250000,
      perPersonKRW: 15000
    },
    {
      category: '식사비',
      dayOrScope: '4일차 석식',
      itemName: '후에 분보후에 & 넴루이 특식',
      basis: '후에 대표 소고기 쌀국수 & 꼬치구이',
      unitPriceVND: 220000,
      unitPriceKRW: 13000,
      quantityOrShare: '1인 1식',
      perPersonVND: 220000,
      perPersonKRW: 13000
    },
    {
      category: '식사비',
      dayOrScope: '5일차 중식',
      itemName: '후에 전통 한상차림',
      basis: '투어 마지막 날 든든한 정식',
      unitPriceVND: 280000,
      unitPriceKRW: 16000,
      quantityOrShare: '1인 1식',
      perPersonVND: 280000,
      perPersonKRW: 16000
    },
    {
      category: '운영/보험',
      dayOrScope: '전 일정 (5일)',
      itemName: '현지 여행자 보험 · 생수/물티슈 · 수배/24시 케어비',
      basis: '1일 생수 2병, 물티슈, 현지 보험 및 비상지원',
      unitPriceVND: 615000,
      unitPriceKRW: 36000,
      quantityOrShare: '1인 5일',
      perPersonVND: 615000,
      perPersonKRW: 36000,
      note: '국제선 항공권·팁·주류/음료·개인경비 제외'
    }
  ],
  groupTiers: [
    {
      paxLabel: '2인 단독 출발',
      vehicleType: '7인승 SUV/MPV',
      perPersonVND: 16755000,
      perPersonKRW: 981000,
      note: '2인 1실 · 차량/가이드/퐁냐보트 2인 분담'
    },
    {
      paxLabel: '4인 단독 출발 (기본 표시가)',
      vehicleType: '7~9인승 리무진/밴',
      perPersonVND: 12780000,
      perPersonKRW: 750000,
      note: '2인 1실×2실 · 홈페이지 대표 예상 가격 기준'
    },
    {
      paxLabel: '6인 단독 출발',
      vehicleType: '16인승 리무진 밴',
      perPersonVND: 11355000,
      perPersonKRW: 666000,
      note: '2인 1실×3실 · 차량/가이드/보트 6인 분담 절감'
    },
    {
      paxLabel: '8인 가족·친목 출발',
      vehicleType: '16인승 리무진 밴',
      perPersonVND: 10592500,
      perPersonKRW: 621000,
      note: '2인 1실×4실 · 대가족 최적 가성비 구간'
    }
  ]
};

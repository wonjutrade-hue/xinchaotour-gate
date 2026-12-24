import type { Product } from '../types';

// Vietnam 2025-2026 Golf Courses (5 per region) & Stay & Play Packages (3 per region)
// All KRW prices converted from real Vietnam VND green-fee / Stay & Play rates
// Standard bank cash-buying basis (현찰 살 때): 100 VND ≈ 5.74 KRW (rounded to nearest 1,000 KRW)

const vndToKrw = (vnd: number): number => Math.round(((vnd / 100) * 5.74) / 1000) * 1000;

export const GOLF_PRODUCTS: Product[] = [
  // =========================================================================
  // 1. 북부 핵심 명문 골프장 5선 (하노이 · 닌빈 · 하롱베이)
  // =========================================================================
  {
    id: 'golf-north-skylake',
    title: '[북부/하노이] 스카이레이크 리조트 & 골프 클럽 18홀 라운딩',
    subTitle: '하노이 최고 명문 36홀(스카이·레이크 코스) · 안문환 설계 · 그린피·캐디피·카트 올인',
    category: '골프투어',
    region: '북부',
    city: '하노이',
    priceVND: 2950000,
    priceKRW: vndToKrw(2950000), // 169,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_north_hanoi_lake.jpg',
    additionalImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/vietnam_golf_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/vietnam_golf_resort.jpg'
    ],
    rating: 4.9,
    reviewCount: 86,
    isPopular: true,
    departureCities: ['인천', '부산', '대구', '청주'],
    tags: ['북부골프', '하노이명문', '스카이레이크', '그린피올인'],
    description:
      '하노이 시내에서 약 45분 거리, 반선 호수(Van Son Lake)와 카르스트 석회암 산맥이 어우러진 베트남 북부 대표 36홀 챔피언십 골프장입니다. 한국인 설계가 안문환(Bori Golf)이 디자인한 스카이 코스와 투어 수준의 난도를 자랑하는 레이크 코스로 구성되어 있으며, 2025-2026 현지 평일 올인 요금(2,950,000 VND 기준)을 원화로 투명하게 안내합니다. (주말/공휴일 별도 문의) [Baygolf Inbound 기준 (Sky 코스 평일 2,950,000 / Lake 코스 3,850,000 / 주말 4,250,000~5,500,000 VND)]',
    highlights: [
      '하노이 근교 최고급 36홀(스카이 18홀 + 레이크 18홀) 챔피언십 코스',
      '18홀 그린피 + 1인1캐디피 + 2인1전동카트 포함 올인 요금',
      '주말·공휴일 티타임 및 하노이 시내 왕복 단독 차량 연계 예약 가능'
    ],
    included: [
      '스카이레이크 CC 18홀 그린피 (평일 기준)',
      '1인 1캐디피 포함',
      '2인 1전동카트(버기) 포함',
      '실시간 티타임 부킹 및 한국어 전담 상담'
    ],
    excluded: [
      '캐디팁 (18홀 기준 1인 400,000~500,000 VND 현지 직접 지불)',
      '싱글 카트 추가 시 차지 (약 500,000 VND)',
      '주말·공휴일 추가 요금 및 왕복 송영 차량(선택 추가 가능)',
      '개인 식음료 및 클럽 렌탈'
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '하노이 시내 약 45분 · 노이바이 공항 약 70분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND (현장 지불)',
      golfCourseNames: ['스카이레이크 리조트 & 골프 클럽 (Sky Lake Resort & Golf Club)'],
      courseDetails: [
        {
          name: 'Sky Lake Resort & Golf Club',
          designer: '안문환 (Bori Golf)',
          holes: 36,
          difficulty: '중상 ~ 상 (레이크 코스 PGA급)',
          location: '하노이 쯔엉미 (Chuong My, Hanoi)',
          grassType: 'Paspalum / TifEagle Bermuda',
          description: '반선 호수와 웅장한 산악 지형을 살린 북부 최상위권 명문 36홀 코스입니다.',
          facilities: ['5성급 클럽하우스', '드라이빙 레인지', '사우나/락커', '레스토랑']
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 스카이레이크 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 노이바이 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 노이바이 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '북부 명문 골프장',
    vehicleInfo: '하노이 시내/공항 왕복 단독 리무진 추가 예약 가능',
    guideInfo: '한국어 전담 부킹 매니저 실시간 케어'
  },
  {
    id: 'golf-north-kings-island',
    title: '[북부/하노이] BRG 킹스 아일랜드 골프 리조트 18홀 라운딩',
    subTitle: '동모 호수 위 54홀 대단지(레이크사이드·마운틴뷰·킹스 코스) · 하노이 클래식 명문',
    category: '골프투어',
    region: '북부',
    city: '하노이',
    priceVND: 3100000,
    priceKRW: vndToKrw(3100000), // 178,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/vietnam_golf_resort.jpg',
    additionalImages: [
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_north_hanoi_lake.jpg'
    ],
    galleryImages: [
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_north_hanoi_lake.jpg'
    ],
    rating: 4.8,
    reviewCount: 74,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['북부골프', 'BRG킹스아일랜드', '54홀', '하노이골프'],
    description:
      '하노이 서쪽 36km 동모(Dong Mo) 호수 섬에 자리한 베트남 북부 최초이자 최대 규모의 54홀 명문 골프 리조트입니다. 레이크사이드, 마운틴뷰, 잭 니클라우스 2세 설계의 킹스 코스까지 세 가지 매력을 갖추었으며, 현지 평일 올인 요금(3,100,000 VND 기준)을 원화로 합리적으로 제공합니다. [Baygolf Inbound 기준 (화~금 3,100,000 / 월 2,480,000 / 주말 3,950,000 VND)]',
    highlights: [
      '베트남 북부 최대 54홀 규모 (레이크사이드 · 마운틴뷰 · 킹스 코스)',
      '1,500헥타르 동모 호수 수변과 바비(Ba Vi) 산맥의 파노라마 뷰',
      '18홀 그린피 + 캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: [
      'BRG 킹스 아일랜드 18홀 그린피 (평일 기준)',
      '1인 1캐디피 포함',
      '2인 1전동카트 포함'
    ],
    excluded: [
      '캐디팁 (18홀 400,000~500,000 VND 현지 지불)',
      '주말·공휴일 할증 및 왕복 차량 (선택 예약)'
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '하노이 시내 약 45분 · 동모 호수',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['BRG 킹스 아일랜드 골프 리조트 (BRG Kings Island)'],
      courseDetails: [
        {
          name: 'BRG Kings Island Golf Resort',
          designer: 'Robert McFarland / Pacific Coast / Jack Nicklaus II',
          holes: 54,
          difficulty: '중 ~ 중상',
          location: '하노이 선떠이 동모 (Son Tay, Hanoi)',
          grassType: 'TifDwarf / Novotek',
          description: '호수와 산악이 조화를 이루는 베트남 북부 골프의 상징적인 54홀 리조트입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 BRG 킹스 아일랜드 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 노이바이 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 노이바이 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '북부 명문 골프장'
  },
  {
    id: 'golf-north-chilinh',
    title: '[북부/하노이] 치린 스타 골프 & 컨트리 클럽 18홀 라운딩',
    subTitle: '하노이~하롱베이 중간 전략적 27홀 챔피언십 계곡 코스 · 아시안투어 개최지',
    category: '골프투어',
    region: '북부',
    city: '하노이',
    priceVND: 2000000,
    priceKRW: vndToKrw(2000000), // 115,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_north_hanoi_lake.jpg',
    additionalImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_north_halong_bay.jpg'
    ],
    galleryImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_north_halong_bay.jpg'
    ],
    rating: 4.8,
    reviewCount: 52,
    departureCities: ['인천', '부산'],
    tags: ['북부골프', '치린스타CC', '27홀챔피언십', '하롱베이연계'],
    description:
      '하노이와 하롱베이를 잇는 하이즈엉성 치린 계곡에 조성된 27홀(힐·밸리·레이크 코스) 명문 구장입니다. 좁은 페어웨이와 정교한 벙커 배치로 중상급 골퍼들에게 극찬받으며, 현지 평일 올인 요금(2,000,000 VND 기준)으로 가성비와 코스 퀄리티를 동시에 만족합니다. [Baygolf Inbound 기준 (평일 2,000,000 / 주말 3,250,000 VND)]',
    highlights: [
      '아시안투어 및 베트남 내셔널 오픈 개최 27홀 챔피언십 코스',
      '하노이에서 하롱베이 이동 중 연계 라운딩 최적 위치',
      '18홀 그린피 + 캐디피 + 2인1카트 포함'
    ],
    included: ['치린 스타 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '하노이 시내 약 70분 · 하롱베이 약 75분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['치린 스타 골프 & 컨트리 클럽 (Chi Linh Star GCC)'],
      courseDetails: [
        {
          name: 'Chi Linh Star Golf & Country Club',
          designer: 'IGCS Australia',
          holes: 27,
          difficulty: '상',
          location: '하이즈엉 치린 (Chi Linh, Hai Duong)',
          grassType: 'Bermuda / Wintergreen',
          description: '자연 호수와 계곡을 품은 북부 최고의 전략적 27홀 챔피언십 골프장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 치린 스타 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 노이바이 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 노이바이 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '북부 명문 골프장'
  },
  {
    id: 'golf-north-trangan',
    title: '[북부/닌빈] 짱안 골프 & 컨트리 클럽 18홀 라운딩',
    subTitle: '북부의 달랏 · 울창한 소나무 숲과 동쭈엉 호수 36홀(챔피언·파인 코스) 힐링 골프',
    category: '골프투어',
    region: '북부',
    city: '닌빈',
    priceVND: 1750000,
    priceKRW: vndToKrw(1750000), // 100,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_pine_lake.jpg',
    additionalImages: [
      '/images/golf_pine_lake.jpg',
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/ninhbinh_hangmua.jpg'
    ],
    galleryImages: [
      '/images/golf_pine_lake.jpg',
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/ninhbinh_hangmua.jpg'
    ],
    rating: 4.8,
    reviewCount: 47,
    isHotDeal: true,
    departureCities: ['인천', '부산'],
    tags: ['북부골프', '닌빈짱안CC', '소나무힐링', '가성비최고'],
    description:
      '유네스코 세계복합유산 닌빈의 청정 소나무 숲과 동쭈엉 호수를 둘러싼 36홀 힐링 골프장입니다. 18홀 챔피언 코스와 파3 중심의 18홀 파인 코스로 구성되어 있으며, 현지 평일 올인 요금(1,750,000 VND 기준)으로 10만원 미만대의 압도적인 가성비를 자랑합니다. [Baygolf Baygolf 공시가 기준 (평일 1,750,000 / 주말 2,500,000 VND)]',
    highlights: [
      '2만여 그루 소나무 숲과 호수가 어우러진 "북부의 달랏" 청정 라운딩',
      '닌빈 짱안 나룻배·항무아 관광과 함께 즐기는 골프+관광 명코스',
      '평일 18홀 올인 10만원 미만 초특가 (그린피+캐디피+카트)'
    ],
    included: ['짱안 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000 VND)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '하노이 시내 약 90분 · 닌빈 짱안 약 25분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000 VND',
      golfCourseNames: ['짱안 골프 & 컨트리 클럽 (Trang An Golf & Country Club)'],
      courseDetails: [
        {
          name: 'Trang An Golf & Country Club',
          designer: 'Golf East',
          holes: 36,
          difficulty: '중',
          location: '닌빈 뇨꽌 (Nho Quan, Ninh Binh)',
          grassType: 'Champion Bermuda / Zeon Zoysia',
          description: '청정 소나무 숲과 잔잔한 호수가 펼쳐진 닌빈 대표 36홀 리조트형 구장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 짱안 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 노이바이 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 노이바이 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '북부 명문 골프장'
  },
  {
    id: 'golf-north-flc-halong',
    title: '[북부/하롱베이] FLC 하롱베이 골프 클럽 18홀 라운딩',
    subTitle: '유네스코 세계유산 하롱베이 절경을 내려다보는 시그니처 절벽 파3 · 슈미트-컬리 설계',
    category: '골프투어',
    region: '북부',
    city: '하롱베이',
    priceVND: 2500000,
    priceKRW: vndToKrw(2500000), // 144,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_north_halong_bay.jpg',
    additionalImages: [
      '/images/golf_north_halong_bay.jpg',
      '/images/halong_cruise.jpg'
    ],
    galleryImages: [
      '/images/golf_north_halong_bay.jpg',
      '/images/halong_cruise.jpg'
    ],
    rating: 4.9,
    reviewCount: 95,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['북부골프', 'FLC하롱베이', '하롱베이오션뷰', '인생샷골프'],
    description:
      '세계 7대 자연경관 하롱베이의 1,900여 기암괴석을 언덕 위에서 내려다보며 티샷하는 압도적인 뷰의 18홀 챔피언십 코스입니다. 특히 8번·12번 홀은 세계 골프 매거진이 선정한 아시아 대표 절경 홀로 손꼽히며, 현지 평일 올인(2,500,000 VND 기준)으로 예약 가능합니다. [Baygolf Only for Inbound Korean 기준 (평일 2,500,000 / 주말 3,400,000 VND)]',
    highlights: [
      '유네스코 하롱베이 석회암 군도를 정면 조망하는 환상적인 절벽 파3 시그니처 홀',
      '세계적 코스 설계사 슈미트-컬리(Schmidt-Curley)의 역동적인 마운틴 오션 레이아웃',
      '하롱베이 5성급 크루즈 여행과 결합하기 최적인 18홀 올인 상품'
    ],
    included: ['FLC 하롱베이 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '하롱베이 시내 10분 · 하이퐁 공항 45분 · 하노이 2시간',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['FLC 하롱베이 골프 클럽 (FLC Halong Bay Golf Club)'],
      courseDetails: [
        {
          name: 'FLC Halong Bay Golf Club',
          designer: 'Schmidt-Curley Design',
          holes: 18,
          difficulty: '중상',
          location: '꽝닌성 하롱시 (Ha Long, Quang Ninh)',
          grassType: 'Platinum Paspalum',
          description: '하롱베이의 장엄한 바다와 기암괴석을 파노라마로 품은 베트남 대표 절경 골프장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 FLC 하롱베이 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 노이바이/깟비 공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 노이바이/깟비 공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '북부 명문 골프장'
  },

  // =========================================================================
  // 2. 중부 핵심 명문 골프장 5선 (다낭 · 호이안 · 후에)
  // =========================================================================
  {
    id: 'golf-central-banahills',
    title: '[중부/다낭] 바나힐 골프 클럽 18홀 라운딩',
    subTitle: '아시아 베스트 골프장 다수 수상 · 루크 도널드 설계 · 전 홀 야간 나이트 골프 완비',
    category: '골프투어',
    region: '중부',
    city: '다낭',
    priceVND: 3550000,
    priceKRW: vndToKrw(3550000), // 204,000원
    duration: '18홀 라운딩 (주간/야간 선택)',
    imageUrl: '/images/golf_central_bana_hills.jpg',
    additionalImages: [
      '/images/golf_central_bana_hills.jpg',
      '/images/danang_golden_bridge.jpg'
    ],
    galleryImages: [
      '/images/golf_central_bana_hills.jpg',
      '/images/danang_golden_bridge.jpg'
    ],
    rating: 5.0,
    reviewCount: 162,
    isPopular: true,
    departureCities: ['인천', '부산', '대구', '청주'],
    tags: ['중부골프', '다낭바나힐CC', '아시아베스트', '야간라운딩'],
    description:
      '세계 랭킹 1위 출신 루크 도널드가 IMG와 협업해 설계한 다낭 최고의 산악 계곡형 18홀 챔피언십 코스입니다. 다낭 공항에서 단 25분 거리이며 전 18홀 최첨단 LED 야간 조명이 완비되어 시원한 트와일라잇·나이트 골프가 가능하며, 2025-2026 평일 올인 요금(3,550,000 VND 기준)으로 제공합니다. [Baygolf Inbound 기준 (평일 3,550,000 / 주말 4,000,000 VND)]',
    highlights: [
      '월드 골프 어워드 "아시아 베스트 골프 코스" 연속 수상 명문 구장',
      '전 18홀 야간 라이트 완비 — 한낮 더위를 피한 시원한 나이트 골프 가능',
      '그린피 + 1인1캐디피 + 2인1카트 포함 (평일 기준)'
    ],
    included: ['바나힐 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말/공휴일 할증 및 다낭 시내 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '다낭 국제공항 약 25분 · 다낭 시내 약 30분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['바나힐 골프 클럽 (Ba Na Hills Golf Club)'],
      courseDetails: [
        {
          name: 'Ba Na Hills Golf Club',
          designer: 'Luke Donald & IMG',
          holes: 18,
          difficulty: '중상',
          location: '다낭 호아방 바나산 기슭',
          grassType: 'TifEagle Bermuda / Celebration',
          description: '다낭의 울창한 산자락과 호수를 따라 드라마틱한 고저차를 즐기는 최정상급 구장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 바나힐 골프 클럽 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 다낭 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 다낭 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '중부 명문 골프장'
  },
  {
    id: 'golf-central-brg-danang',
    title: '[중부/다낭] 레전드 다낭 골프 리조트 (구 BRG 다낭) 18홀 라운딩',
    subTitle: '그렉 노먼(듄스) & 잭 니클라우스 36홀 더블 레전드 코스 · 미케비치 해안 15분',
    category: '골프투어',
    region: '중부',
    city: '다낭',
    priceVND: 3550000,
    priceKRW: vndToKrw(3550000), // 204,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_central_danang_links.jpg',
    additionalImages: [
      '/images/golf_central_danang_links.jpg',
      '/images/mykhe_beach.jpg'
    ],
    galleryImages: [
      '/images/golf_central_danang_links.jpg',
      '/images/mykhe_beach.jpg'
    ],
    rating: 4.9,
    reviewCount: 138,
    isPopular: true,
    departureCities: ['인천', '부산', '대구', '청주'],
    tags: ['중부골프', 'BRG다낭', '레전드다낭', '36홀명문'],
    description:
      '다낭 미케비치 해안도로와 맞닿은 최고의 입지에 그렉 노먼 설계의 듄스(Dunes) 18홀과 잭 니클라우스 설계의 니클라우스 18홀을 모두 보유한 36홀 럭셔리 명문 구장입니다. 2025-2026 인바운드 평일 올인 요금(3,550,000 VND 기준)을 한국 원화로 투명하게 안내합니다. [Baygolf Inbound 기준 (평일 3,550,000 / 주말 4,250,000 VND)]',
    highlights: [
      '그렉 노먼 코스(16번 바다 시그니처 파3) & 잭 니클라우스 코스(플로리다 벌크헤드 스타일) 36홀',
      '다낭 공항 및 미케비치 주요 풀빌라·리조트에서 차량 15~20분 초근접',
      '18홀 그린피 + 캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: ['레전드(BRG) 다낭 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 500,000 VND 권장)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '다낭 시내/미케비치 약 15분 · 공항 약 20분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 500,000 VND',
      golfCourseNames: ['레전드 다낭 골프 리조트 (Legend Da Nang / BRG)'],
      courseDetails: [
        {
          name: 'Legend Da Nang Golf Resort (BRG)',
          designer: 'Greg Norman & Jack Nicklaus',
          holes: 36,
          difficulty: '중상',
          location: '다낭 응우하인선 해안대로',
          grassType: 'Platinum Paspalum',
          description: '다낭 해안 사구와 수변 벌크헤드가 공존하는 중부 베트남 대표 36홀 레전드 코스입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 레전드(BRG) 다낭 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 다낭 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 다낭 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '중부 명문 골프장'
  },
  {
    id: 'golf-central-montgomerie',
    title: '[중부/다낭] 몽고메리 링크스 베트남 18홀 라운딩',
    subTitle: '콜린 몽고메리 설계 정통 세미-링크스 18홀 · 오행산 조망 & 넓은 페어웨이',
    category: '골프투어',
    region: '중부',
    city: '다낭',
    priceVND: 3700000,
    priceKRW: vndToKrw(3700000), // 212,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/vietnam_golf_resort_1787099191979.jpg',
    additionalImages: [
      '/images/vietnam_golf_resort_1787099191979.jpg',
      '/images/golf_central_danang_links.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    galleryImages: [
      '/images/vietnam_golf_resort_1787099191979.jpg',
      '/images/golf_central_danang_links.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    rating: 4.8,
    reviewCount: 112,
    departureCities: ['인천', '부산', '대구'],
    tags: ['중부골프', '몽고메리링크스', '다낭골프', '오행산뷰'],
    description:
      '유러피언 투어 8회 상금왕 콜린 몽고메리가 설계한 다낭 해안 정통 세미-링크스 코스입니다. 모래언덕, 소나무, 거친 벙커가 자연스럽게 어우러지며 오행산(마블 마운틴)을 배경으로 쾌적한 라운딩이 가능합니다. 현지 평일 올인(3,700,000 VND 기준)을 원화로 제공합니다. [Baygolf Inbound 기준 (월~목 3,700,000 / 금~일 4,150,000 VND)]',
    highlights: [
      '다낭 시내~호이안 중간 위치로 풀빌라·리조트 접근성 최상 (약 20분)',
      '초·중급자부터 싱글 골퍼까지 모두 즐거운 밸런스 높은 18홀 세미-링크스',
      '그린피 + 1인1캐디피 + 2인1카트 포함'
    ],
    included: ['몽고메리 링크스 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '다낭 시내 약 20분 · 호이안 약 15분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['몽고메리 링크스 베트남 (Montgomerie Links Vietnam)'],
      courseDetails: [
        {
          name: 'Montgomerie Links Vietnam',
          designer: 'Colin Montgomerie',
          holes: 18,
          difficulty: '중',
          location: '다낭-호이안 해안대로 (디엔반)',
          grassType: 'Paspalum',
          description: '부드러운 해풍과 모래언덕, 오행산 실루엣이 어우러진 다낭 클래식 링크스입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 몽고메리 링크스 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 다낭 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 다낭 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '중부 명문 골프장'
  },
  {
    id: 'golf-central-hoiana-shores',
    title: '[중부/호이안] 호이아나 쇼어스 골프 클럽 18홀 라운딩',
    subTitle: '세계 100대 골프 코스 선정 · 로버트 트렌트 존스 Jr. 설계 최정상 링크스 + 연습볼·식음 크레딧',
    category: '골프투어',
    region: '중부',
    city: '호이안',
    priceVND: 7500000,
    priceKRW: vndToKrw(7500000), // 431,000원
    duration: '18홀 라운딩 (VIP 올인)',
    imageUrl: '/images/golf_hoiana_shores.jpg',
    additionalImages: [
      '/images/golf_hoiana_shores.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_hoiana_shores.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    rating: 5.0,
    reviewCount: 129,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['중부골프', '호이아나쇼어스', '세계100대코스', 'VIP링크스'],
    description:
      '골프 다이제스트 선정 "세계 100대 코스"에 이름을 올린 베트남 최고의 오션프론트 링크스 코스입니다. 참섬(Cham Island)이 한눈에 펼쳐지는 16~18번 해안 클로징 홀과 6성급 클럽하우스로 압도적인 품격을 선사합니다. 현지 프로모션 기준(7,500,000 VND, 성수기·주말 별도)으로 제공합니다. [Baygolf Inbound 기준 (평일·주말 7,500,000 VND)]',
    highlights: [
      '세계 100대 골프 코스 선정 · 아시아 최고급 정통 오션 링크스 18홀',
      '바닷바람과 천연 모래언덕을 정면으로 마주하는 환상적인 16~18번 오션 클로징 홀',
      '그린피 + 전담 캐디 + 공유 카트 + 연습볼 포함 VIP 라운딩'
    ],
    included: [
      '호이아나 쇼어스 CC 18홀 그린피 (평일 프로모션 기준)',
      '1인 1캐디피 + 2인 1카트 포함',
      '라운딩 전 드라이빙 레인지 연습볼 이용'
    ],
    excluded: ['캐디팁 (18홀 500,000 VND 권장)', '성수기/주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '호이안 올드타운 약 15분 · 다낭 공항 약 45분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 500,000 VND',
      golfCourseNames: ['호이아나 쇼어스 골프 클럽 (Hoiana Shores Golf Club)'],
      courseDetails: [
        {
          name: 'Hoiana Shores Golf Club',
          designer: 'Robert Trent Jones Jr.',
          holes: 18,
          difficulty: '상',
          location: '호이안 남부 호이아나 복합리조트 단지',
          grassType: 'TifEagle / Zeon Zoysia',
          description: '스코틀랜드 정통 링크스의 감성을 베트남 에메랄드 해안에 완벽 구현한 최정상 코스입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 호이아나 쇼어스 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 다낭 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 다낭 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '중부 명문 골프장'
  },
  {
    id: 'golf-central-laguna-langco',
    title: '[중부/후에] 라구나 랑코 골프 클럽 18홀 라운딩',
    subTitle: '닉 팔도 설계 시그니처 · 정글·황금 논밭·에메랄드 바다 3색 18홀 챔피언십',
    category: '골프투어',
    region: '중부',
    city: '후에',
    priceVND: 2750000,
    priceKRW: vndToKrw(2750000), // 158,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/vietnam_golf_resort_1787099191979.jpg',
    additionalImages: [
      '/images/vietnam_golf_resort_1787099191979.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/hue_imperial_citadel.jpg'
    ],
    galleryImages: [
      '/images/vietnam_golf_resort_1787099191979.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/hue_imperial_citadel.jpg'
    ],
    rating: 4.9,
    reviewCount: 78,
    departureCities: ['인천', '부산', '대구'],
    tags: ['중부골프', '라구나랑코', '닉팔도설계', '반얀트리인접'],
    description:
      '전설의 골퍼 닉 팔도(Sir Nick Faldo)가 직접 설계한 아시아 대표 리조트 코스입니다. 18홀을 도는 동안 웅장한 열대 산맥, 실제 벼가 자라는 베트남 전통 논밭, 그리고 백사장이 펼쳐진 해안까지 세 가지 풍경을 모두 경험합니다. 현지 평일 올인(2,750,000 VND 기준)을 원화로 제공합니다. [Baygolf Inbound 기준 (평일 2,750,000 / 주말 3,350,000 VND)]',
    highlights: [
      '열대우림·계단식 논밭·해안 사구 3가지 지형을 한 라운드에 모두 경험',
      '반얀트리 & 앙사나 랑코 리조트와 연결된 최고의 프라이빗 환경',
      '18홀 그린피 + 캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: ['라구나 랑코 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 다낭 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '다낭 공항 약 60분 · 후에 시내 약 70분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['라구나 랑코 골프 클럽 (Laguna Golf Lang Co)'],
      courseDetails: [
        {
          name: 'Laguna Golf Lang Co',
          designer: 'Sir Nick Faldo',
          holes: 18,
          difficulty: '중상',
          location: '투아티엔후에 랑코 만 (Lang Co Bay)',
          grassType: 'Zoysia / TifEagle',
          description: '닉 팔도의 걸작으로 꼽히는 산·논·바다 조화의 프리미엄 18홀 코스입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 라구나 랑코 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 다낭/푸바이 공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 다낭/푸바이 공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '중부 명문 골프장'
  },

  // =========================================================================
  // 3. 남부 핵심 명문 골프장 5선 (호짬/붕따우 · 호치민 · 푸꾸옥 · 달랏)
  // =========================================================================
  {
    id: 'golf-south-bluffs-hotram',
    title: '[남부/호짬] 더 블러프스 그랜드 호짬 18홀 라운딩',
    subTitle: '세계 100대 코스 · 그렉 노먼 설계 해안 사구 링크스의 정점 · 호치민 남부 최정상',
    category: '골프투어',
    region: '남부',
    city: '붕따우',
    priceVND: 3650000,
    priceKRW: vndToKrw(3650000), // 210,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_south_hotram_bluffs.jpg',
    additionalImages: [
      '/images/golf_south_hotram_bluffs.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_south_hotram_bluffs.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    rating: 5.0,
    reviewCount: 118,
    isPopular: true,
    departureCities: ['인천', '부산'],
    tags: ['남부골프', '더블러프스호짬', '세계100대코스', '그렉노먼'],
    description:
      '골프 다이제스트 세계 100대 코스에 당당히 선정된 베트남 남부 최고의 링크스 명문 구장입니다. 그렉 노먼이 천연 해안 모래언덕(높이 최대 50m) 위에 조각하듯 설계하여 매 홀마다 시원한 바다와 원시림을 조망합니다. 현지 평일 올인(3,650,000 VND 기준)을 원화로 투명하게 제공합니다. [Baygolf Baygolf 공시가 기준 (평일 3,650,000 / 주말 4,800,000 VND)]',
    highlights: [
      '아시안투어 호짬 오픈 개최 · 세계 100대 골프 코스 선정 오션 링크스',
      '고저차 50m 천연 해안 사구 위에서 바다를 향해 날리는 압도적 티샷',
      '18홀 그린피 + 1인1캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: ['더 블러프스 호짬 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 500,000 VND 권장)', '주말/공휴일 할증 및 호치민 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '호치민 시내 약 2시간 (고속도로 직통)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 500,000 VND',
      golfCourseNames: ['더 블러프스 그랜드 호짬 (The Bluffs Grand Ho Tram)'],
      courseDetails: [
        {
          name: 'The Bluffs Grand Ho Tram Strip',
          designer: 'Greg Norman',
          holes: 18,
          difficulty: '상',
          location: '바리아붕따우 호짬 해안',
          grassType: 'SeaIsle 2000 Paspalum',
          description: '해풍과 천연 사구가 어우러진 베트남 남부 부동의 1위 챔피언십 링크스입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 더 블러프스 그랜드 호짬 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 호치민 떤선녓 공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 호치민 떤선녓 공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '남부 명문 골프장'
  },
  {
    id: 'golf-south-tansonnhat',
    title: '[남부/호치민] 떤선녓 골프 코스 18홀 라운딩',
    subTitle: '호치민 국제공항 10분 초근접 36홀 · 출국일·도착일 황금 동선 & 야간 라운딩 명소',
    category: '골프투어',
    region: '남부',
    city: '호치민',
    priceVND: 2550000,
    priceKRW: vndToKrw(2550000), // 146,000원
    duration: '18홀 라운딩 (주간/야간)',
    imageUrl: '/images/vietnam_golf_resort.jpg',
    additionalImages: [
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    galleryImages: [
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    rating: 4.8,
    reviewCount: 141,
    isPopular: true,
    departureCities: ['인천', '부산'],
    tags: ['남부골프', '호치민골프', '떤선녓CC', '공항10분'],
    description:
      '호치민 떤선녓 국제공항 바로 옆에 위치한 36홀(A·B·C·D 코스) 도심형 프리미엄 골프장입니다. 넬슨 & 하워스가 설계한 웅장한 클럽하우스와 완벽한 야간 조명 덕분에 한국 비즈니스 출장객 및 출국일 마지막 라운딩으로 압도적인 인기를 누립니다. 평일 올인(2,550,000 VND 기준) 원화 안내. [Baygolf Baygolf 공시가 기준 (화~금 2,550,000 / 월 2,400,000 / 피크 2,750,000 / 주말 2,850,000~3,650,000 VND)]',
    highlights: [
      '호치민 국제공항 차량 10분 · 1군 시내 20분 최고의 도심 접근성',
      '전 36홀 나이트 조명 완비 & 초대형 5성급 클럽하우스(사우나·레스토랑)',
      '18홀 그린피 + 캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: ['떤선녓 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '호치민 떤선녓 공항 10분 · 1군 시내 20분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['떤선녓 골프 코스 (Tan Son Nhat Golf Course)'],
      courseDetails: [
        {
          name: 'Tan Son Nhat Golf Course',
          designer: 'Nelson & Haworth',
          holes: 36,
          difficulty: '중',
          location: '호치민 고밥군 (Go Vap, HCMC)',
          grassType: 'Paspalum Platinum / TifEagle',
          description: '호치민 도심 속 최상급 잔디 관리와 야간 조명을 갖춘 36홀 인기 구장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 떤선녓 골프 코스 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 호치민 떤선녓 공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 호치민 떤선녓 공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '남부 명문 골프장'
  },
  {
    id: 'golf-south-longthanh',
    title: '[남부/호치민] 롱탄 골프 클럽 18홀 라운딩',
    subTitle: '호치민 근교 최고 인기 36홀(힐·레이크 코스) · 론 프림 설계 · 열대 야자수 파크랜드',
    category: '골프투어',
    region: '남부',
    city: '호치민',
    priceVND: 2300000,
    priceKRW: vndToKrw(2300000), // 132,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_north_hanoi_lake.jpg',
    additionalImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/vietnam_golf_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/vietnam_golf_resort.jpg'
    ],
    rating: 4.8,
    reviewCount: 93,
    departureCities: ['인천', '부산'],
    tags: ['남부골프', '롱탄CC', '호치민36홀', '힐레이크코스'],
    description:
      '호치민 시내에서 고속도로로 약 45분 거리, 동나이강 지류와 푸른 야자수 언덕에 펼쳐진 36홀(힐 18홀 + 레이크 18홀) 명문 구장입니다. 론 프림(Golfplan)이 설계한 정교한 워터 해저드와 최상의 페어웨이 컨디션으로 한국 골퍼들의 재방문율이 매우 높습니다. 평일 올인(2,300,000 VND 기준). [Baygolf Baygolf 공시가 기준 (화~금 2,300,000 / 월 2,120,000 / 주말 3,300,000 VND)]',
    highlights: [
      '다채로운 언듈레이션의 힐(Hill) 코스 & 수려한 수변 레이크(Lake) 코스 36홀',
      '호치민 시내에서 고속도로 45분 쾌적한 접근성 & 수준 높은 캐디 서비스',
      '18홀 그린피 + 캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: ['롱탄 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 왕복 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '호치민 1군 시내 약 45분 (동나이성)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['롱탄 골프 클럽 (Long Thanh Golf Club)'],
      courseDetails: [
        {
          name: 'Long Thanh Golf Club',
          designer: 'Ron Fream (Golfplan)',
          holes: 36,
          difficulty: '중상',
          location: '동나이성 비엔호아 (호치민 근교)',
          grassType: 'Paspalum / TifDwarf',
          description: '호치민 근교에서 가장 오랜 전통과 품격을 인정받는 36홀 파크랜드 명문입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 롱탄 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 호치민 떤선녓 공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 호치민 떤선녓 공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '남부 명문 골프장'
  },
  {
    id: 'golf-south-vinpearl-phuquoc',
    title: '[남부/푸꾸옥] 빈펄 골프 푸꾸옥 18홀 라운딩',
    subTitle: 'IMG 설계 원시 열대우림 & 에메랄드 해안 18홀 · 가족 휴양과 골프를 동시에',
    category: '골프투어',
    region: '남부',
    city: '푸꾸옥',
    priceVND: 3150000,
    priceKRW: vndToKrw(3150000), // 181,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/vietnam_golf_resort_1787099191979.jpg',
    additionalImages: [
      '/images/vietnam_golf_resort_1787099191979.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/phuquoc_kem_beach.jpg',
      '/images/phuquoc_sunset.jpg'
    ],
    galleryImages: [
      '/images/vietnam_golf_resort_1787099191979.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/phuquoc_kem_beach.jpg',
      '/images/phuquoc_sunset.jpg'
    ],
    rating: 4.9,
    reviewCount: 84,
    isHotDeal: true,
    departureCities: ['인천', '부산'],
    tags: ['남부골프', '푸꾸옥골프', '빈펄골프푸꾸옥', 'IMG설계'],
    description:
      '베트남 최남단 진주섬 푸꾸옥 북부 원시 열대우림과 푸른 바다 사이에 자리한 IMG 설계의 챔피언십 골프장입니다. 넓은 페어웨이와 이국적인 해안 풍경, 빈펄 리조트·사파리·그랜드월드와 인접한 최적의 휴양 인프라를 갖추었으며 평일 올인(3,150,000 VND 기준)으로 부담 없이 즐기실 수 있습니다. [Baygolf Baygolf 공시가 기준 (평일 3,150,000 / 주말 3,950,000 VND)]',
    highlights: [
      '푸꾸옥 유일의 원시림 + 오션뷰 IMG 설계 챔피언십 코스',
      '빈펄 리조트·빈원더스·사파리 인접 — 비골퍼 가족 동반 여행 최적',
      '18홀 그린피 + 캐디피 + 2인1카트 올인 (평일 기준)'
    ],
    included: ['빈펄 골프 푸꾸옥 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 추가 요금 및 리조트 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '푸꾸옥 공항 약 45분 · 빈펄 리조트 단지 5분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['빈펄 골프 푸꾸옥 (Vinpearl Golf Phu Quoc)'],
      courseDetails: [
        {
          name: 'Vinpearl Golf Phu Quoc',
          designer: 'IMG Worldwide',
          holes: 18,
          difficulty: '중',
          location: '푸꾸옥 북부 바이 다이 해변',
          grassType: 'Seashore Paspalum',
          description: '원시 열대숲과 에메랄드빛 바다가 공존하는 푸꾸옥 대표 휴양 골프장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 빈펄 골프 푸꾸옥 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 푸꾸옥 국제공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 푸꾸옥 국제공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '남부 명문 골프장'
  },
  {
    id: 'golf-south-dalat-palace',
    title: '[남부/달랏] 달랏 팰리스 골프 클럽 18홀 라운딩',
    subTitle: '해발 1,500m 연중 20°C 봄 날씨 · 1922년 개장 백년 전통 벤트그라스 명문 구장',
    category: '골프투어',
    region: '남부',
    city: '달랏',
    priceVND: 2100000,
    priceKRW: vndToKrw(2100000), // 121,000원
    duration: '18홀 라운딩 (당일)',
    imageUrl: '/images/golf_dalat_palace_real.jpg',
    additionalImages: [
      '/images/golf_dalat_palace_real.jpg',
      '/images/golf_pine_lake.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/dalat.jpg'
    ],
    galleryImages: [
      '/images/golf_dalat_palace_real.jpg',
      '/images/golf_pine_lake.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/dalat.jpg'
    ],
    rating: 4.9,
    reviewCount: 71,
    isPopular: true,
    departureCities: ['인천', '부산'],
    tags: ['남부골프', '달랏골프', '달랏팰리스CC', '시원한고원골프'],
    description:
      '해발 1,500m 고원도시 달랏의 중심 쑤언흐엉(Xuan Huong) 호수를 굽어보는 1922년 개장 백년 역사의 베트남 최고(最古) 명문 골프장입니다. 동남아에서 보기 드문 사계절 벤트그라스(Bentgrass) 그린과 연중 18~24°C의 쾌적한 가을 날씨 덕분에 여름철 한국 골퍼들에게 최고의 피서 골프 성지로 사랑받습니다. 평일 올인(2,100,000 VND 기준). [Baygolf Baygolf 공시가 기준 (월~목 2,100,000 / 금·주말 2,500,000 VND)]',
    highlights: [
      '연중 평균 20°C — 한여름에도 땀 흘리지 않는 천혜의 고원 피서 골프',
      '동남아 희귀 최고급 벤트그라스(Bentgrass) 그린 & 100년 소나무 숲 파크랜드',
      '18홀 그린피 + 캐디피 + 2인1카트 포함 (평일 기준)'
    ],
    included: ['달랏 팰리스 CC 18홀 그린피 (평일 기준)', '1인 1캐디피 포함', '2인 1전동카트 포함'],
    excluded: ['캐디팁 (18홀 400,000 VND)', '주말 추가 요금 및 시내 송영 차량'],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      distanceInfo: '달랏 시내 중심 5분 · 리엔크엉 공항 35분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000 VND',
      golfCourseNames: ['달랏 팰리스 골프 클럽 (Dalat Palace Golf Club)'],
      courseDetails: [
        {
          name: 'Dalat Palace Golf Club',
          designer: 'French Colonial Heritage / IMG',
          holes: 18,
          difficulty: '중상',
          location: '달랏 시내 쑤언흐엉 호수 옆',
          grassType: 'Bentgrass (그린·티·페어웨이)',
          description: '베트남 마지막 황제 바오다이도 즐겼던 100년 전통의 고원 명문 구장입니다.'
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: '심야 도착 익일 티오프 또는 출국일 18홀 라운딩 ➔ 샤워 · 석식 ➔ 심야 공항 샌딩 연계 가능',
        description: '한국 저녁 출발(심야 현지 도착) 다음 날 오전/오후 티오프 또는 귀국일 밤 비행기 탑승 전 여유로운 18홀 라운딩에 맞춘 일정입니다. 티오프 2시간 전 숙소/공항 픽업 후 달랏 팰리스 CC 18홀 라운딩을 진행하며, 종료 후 클럽하우스 샤워 및 석식(스파 연계 가능)을 거쳐 숙소 복귀 또는 달랏 리엔크엉 공항 심야 출발 항공편까지 완벽히 연결해 드립니다.',
        meal: '자유식 (클럽하우스 식사 가능)',
        hotel: '단독 차량 숙소 복귀 또는 달랏 리엔크엉 공항 심야 샌딩 연계'
      }
    ],
    travelTheme: '남부 명문 골프장'
  },

  // =========================================================================
  // 4. 북부 스테이 앤 플레이 (Stay & Play) 패키지 4선
  // =========================================================================
  {
    id: 'golf-sp-north-flc-halong',
    title: '[스테이&플레이/북부] FLC 하롱베이 럭셔리 리조트 & 골프 1박 2일 (18홀)',
    subTitle: 'FLC 그랜드 호텔 5성급 1박(조식) + FLC 하롱베이 CC 18홀 올인 · 초가성비 스테이&플레이',
    category: '골프투어',
    region: '북부',
    city: '하롱베이',
    priceVND: 3050000,
    priceKRW: vndToKrw(3050000), // 175,000원
    duration: '1박 2일 (18홀 · 심야도착/출국 연계)',
    imageUrl: '/images/golf_north_halong_bay.jpg',
    additionalImages: [
      '/images/golf_north_halong_bay.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/halong_cruise.jpg'
    ],
    galleryImages: [
      '/images/golf_north_halong_bay.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/halong_cruise.jpg'
    ],
    rating: 4.9,
    reviewCount: 68,
    isHotDeal: true,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['스테이앤플레이', '북부골프', 'FLC하롱베이', '5성급리조트'],
    description:
      '한국 저녁 출발·심야 도착/출국 항공 스케줄에 맞춰 유연하게 이용할 수 있는 FLC 그랜드 호텔 5성급 숙박(조식 뷔페)과 FLC 하롱베이 CC 18홀 라운딩(그린피·캐디피·전동카트) 결합 패키지입니다. 2025-2026 현지 평일 공식 프로모션(3,050,000 VND/인, 2인1실 기준)을 한국 원화로 투명하게 제공하며 2박 4일/3박 5일 연박 연장도 가능합니다. [Baygolf Only for Inbound Korean 반영 (평일 3,050,000 VND/인 기준)]',
    highlights: [
      '리조트에서 클럽하우스까지 3분 — 심야 도착 체크인 후 익일 최상 컨디션 티오프',
      '5성급 FLC 그랜드 호텔 디럭스 1박 + 2인 조식 뷔페 + 인피니티 풀 이용',
      'FLC 하롱베이 CC 18홀 그린피 + 캐디피 + 2인1카트 올인 (라운딩 후 심야 공항 샌딩 연계 가능)'
    ],
    included: [
      'FLC 그랜드 호텔 하롱 5성급 1박 (2인 1실 기준)',
      '호텔 조식 뷔페 & 수영장/피트니스 이용',
      'FLC 하롱베이 CC 18홀 라운딩 (그린피+캐디피+2인1카트)'
    ],
    excluded: [
      '캐디팁 (18홀 400,000~500,000 VND)',
      '하노이/하이퐁 공항 왕복 단독 차량 (맞춤 견적 추가 가능)',
      '주말·공휴일 추가 요금 및 싱글룸 차지'
    ],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 도착 & FLC 하롱베이 리조트 체크인 휴식',
        description: '한국 저녁 비행기 출발 후 심야 도착(전용 픽업 연계 시 공항 직송)하여 5성급 FLC 그랜드 호텔 체크인 후 편안히 숙면을 취합니다. (주간 이동 시 인피니티 풀·해산물 만찬 이용 가능)',
        hotel: 'FLC 그랜드 호텔 하롱 (5성급)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '호텔 조식 ➔ FLC 하롱베이 CC 18홀 라운딩 ➔ 샤워·석식 후 늦은 밤 공항 샌딩 연계',
        description: '조식 후 하롱베이 절경을 품은 18홀 라운딩을 즐기고 12:00 체크아웃(프런트 짐 보관) 또는 클럽하우스 사우나·만찬 후 밤 비행기 출국/다음 일정으로 이동합니다.',
        meal: '조식(호텔 뷔페)'
      }
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      stayAndPlayHotel: 'FLC 그랜드 호텔 하롱 (5성급)',
      hotelRoomType: '디럭스 골프/베이뷰 (2인 1실)',
      distanceInfo: '리조트 내 골프장 (버기 3분)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['FLC 하롱베이 골프 클럽']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-north-skylake',
    title: '[스테이&플레이/북부] 윈덤 스카이레이크 리조트 & 빌라 1박 2일 (18홀)',
    subTitle: '5성급 윈덤 스카이레이크 리조트 1박(조식) + 스카이레이크 CC 18홀 · 럭셔리 레이크 힐링',
    category: '골프투어',
    region: '북부',
    city: '하노이',
    priceVND: 4000000,
    priceKRW: vndToKrw(4000000), // 230,000원
    duration: '1박 2일 (18홀 · 심야도착/출국 연계)',
    imageUrl: '/images/golf_stay_play_resort.jpg',
    additionalImages: [
      '/images/golf_stay_play_resort.jpg',
      '/images/golf_north_hanoi_lake.jpg'
    ],
    galleryImages: [
      '/images/golf_stay_play_resort.jpg',
      '/images/golf_north_hanoi_lake.jpg'
    ],
    rating: 4.9,
    reviewCount: 54,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['스테이앤플레이', '북부골프', '윈덤스카이레이크', '풀빌라리조트'],
    description:
      '한국 저녁 출발·늦은 밤 하노이 도착 항공편에 최적화하여 심야 픽업 체크인 후 익일 최상의 컨디션으로 18홀 라운딩을 즐길 수 있는 스카이레이크 CC & 5성급 윈덤 리조트 결합 상품입니다. 4~8인용 프라이빗 풀빌라 업그레이드도 가능하며 평일 1인 기준(4,000,000 VND)을 원화로 안내합니다. [Baygolf Inbound 반영 (평일 4,000,000 VND/인 기준)]',
    highlights: [
      '하노이 1티어 명문 스카이레이크 CC 단지 내 5성급 윈덤 리조트 숙박 (24시 심야 체크인 대응)',
      '조식 뷔페 + 리조트 인피니티 풀 + 사우나 포함 여유로운 골프 휴양',
      '18홀 라운딩 및 사우나·만찬 후 늦은 밤 노이바이 공항 샌딩 연계 최적화'
    ],
    included: [
      '윈덤 스카이레이크 리조트 5성급 1박 (2인 1실 기준)',
      '조식 뷔페 & 리조트 부대시설 이용',
      '스카이레이크 CC 18홀 라운딩 (그린피+캐디피+2인1카트)'
    ],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말 할증 및 왕복 단독 송영 차량'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 하노이 도착 & 윈덤 스카이레이크 체크인 휴식',
        description: '한국 저녁 비행기 출발 후 늦은 밤 노이바이 공항 도착, 리조트로 이동하여 5성급 호수뷰 객실 체크인 후 숙면을 취합니다.',
        hotel: '윈덤 스카이레이크 리조트 & 빌라 (5성급)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '조식 ➔ 스카이레이크 CC 18홀 챔피언십 라운딩 ➔ 사우나/만찬 ➔ 심야 공항 샌딩 연계',
        description: '조식 후 스카이 또는 레이크 코스 18홀 라운딩, 클럽하우스 사우나 및 만찬 후 늦은 밤 귀국 항공편(또는 연박 휴양)으로 이어집니다.',
        meal: '조식(리조트 뷔페)'
      }
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      stayAndPlayHotel: '윈덤 스카이레이크 리조트 & 빌라 (5성급)',
      hotelRoomType: '디럭스 레이크뷰 / 풀빌라 선택',
      distanceInfo: '골프장 단지 내 위치 (도보/버기 2분)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['스카이레이크 리조트 & 골프 클럽']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-north-hanoi-3n54',
    title: '[스테이&플레이/북부] 하노이 북부 3대 명문 54홀 챔피언십 3박 5일 (기내 1박)',
    subTitle: '한국인 밤 비행 맞춤 3박 5일! 스카이레이크 + BRG 킹스아일랜드 + 치린스타 54홀 · 하노이 5성급 3박 + 단독 리무진 & 심야 샌딩',
    category: '골프투어',
    region: '북부',
    city: '하노이',
    priceVND: 15700000,
    priceKRW: vndToKrw(15700000), // 901,000원
    duration: '3박 5일 (54홀 · 기내 1박)',
    imageUrl: '/images/golf_north_hanoi_lake.jpg',
    additionalImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_north_hanoi_lake.jpg',
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    rating: 5.0,
    reviewCount: 49,
    departureCities: ['인천', '부산', '대구'],
    tags: ['스테이앤플레이', '북부54홀', '하노이골프투어', '단독차량', '3박5일'],
    description:
      '한국 출발 밤 비행기 스케줄(1일차 늦은 밤 노이바이 공항 도착 ➔ 4일차 라운딩·마사지·만찬 후 심야 귀국 ➔ 5일차 새벽 한국 도착)에 100% 맞춘 북부 3대 명문 54홀(스카이레이크·BRG 킹스아일랜드·치린스타) 풀패키지입니다. 하노이 5성급 3박과 단독 리무진 차량, 54홀 그린피·캐디피·카트가 모두 포함된 1인 평일 기준(15,700,000 VND) 상품입니다. [Baygolf Inbound 반영 (평일 15,700,000 VND/인 기준)]',
    highlights: [
      '한국인 야간 비행 3박 5일 맞춤 (1일차 심야 픽업 체크인 + 4일차 라운딩·스파·석식 후 심야 공항 샌딩)',
      '북부 3대 명문(스카이레이크 · BRG 킹스아일랜드 · 치린스타) 총 54홀 완전 정복',
      '하노이 5성급 럭셔리 호텔 3박 + 우리 팀 단독 전용 VIP 차량 전 일정 배차'
    ],
    included: [
      '하노이 5성급 호텔 3박 + 매일 조식 (2인 1실 기준)',
      '북부 3대 명문 54홀 라운딩 (그린피 + 캐디피 + 2인1카트)',
      '전 일정 단독 전용 VIP 차량 (심야 공항 픽업·골프장 왕복·심야 공항 샌딩)',
      '한국어 전담 매니저 24시간 실시간 케어'
    ],
    excluded: ['국제선 왕복 항공권', '캐디팁 (18홀당 400,000~500,000 VND)', '중·석식 및 주말 라운딩 할증'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤(심야) 하노이 도착 ➔ 5성급 호텔 체크인 & 숙면',
        description: '한국 공항 저녁 출발 후 늦은 밤(21:30~00:30) 하노이 노이바이 공항 도착. 전용 리무진 기사님 영접 후 5성급 호텔로 직행해 체크인하고 숙면을 취합니다.',
        hotel: '하노이 5성급 특급 호텔 (1박)',
        meal: '기내식 또는 개별식'
      },
      {
        day: 2,
        title: '호텔 조식 ➔ 스카이레이크 CC 18홀 라운딩 ➔ 마사지 & 미딩 한식/현지 석식',
        description: '호텔 조식 후 전용 차량으로 이동해 하노이 최고 명문 스카이레이크 CC 18홀 라운딩. 라운딩 후 시내 전신 마사지 및 만찬으로 여유롭게 휴식합니다.',
        hotel: '하노이 5성급 특급 호텔 (2박)',
        meal: '조식(호텔)'
      },
      {
        day: 3,
        title: '호텔 조식 ➔ BRG 킹스 아일랜드 CC 18홀 라운딩 ➔ 하노이 야경 자유일정',
        description: '동모 호수를 품은 BRG 킹스 아일랜드 CC 18홀 라운딩 후 하노이 호안끼엠·서호 야경과 맛집 탐방.',
        hotel: '하노이 5성급 특급 호텔 (3박)',
        meal: '조식(호텔)'
      },
      {
        day: 4,
        title: '12:00 체크아웃(전용 차량 짐 보관) ➔ 치린 스타 CC 18홀 ➔ 샤워·마사지·만찬 ➔ 늦은 밤 공항 출발',
        description: '체크아웃 후 전용 리무진에 골프백과 캐리어를 싣고 치린 스타 CC 18홀 라운딩. 클럽하우스 사우나 또는 시내 90분 VIP 스파 마사지와 만찬 후 21:30~22:30 노이바이 공항으로 샌딩해 심야 귀국편에 탑승합니다.',
        hotel: '기내 1박 (기내 숙면)',
        meal: '조식(호텔)'
      },
      {
        day: 5,
        title: '새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가',
        description: '밤새 기내 숙면 후 이른 아침(06:00~08:00) 한국 공항에 도착해 수하물을 수령하고 귀가합니다.',
        hotel: '투어 종료 (한국 도착)',
        meal: '기내식 또는 개별식'
      }
    ],
    golfSpecs: {
      holes: 54,
      totalRounds: 3,
      stayAndPlayHotel: '하노이 5성급 특급 호텔 (3박)',
      hotelRoomType: '디럭스 트윈/더블 (2인 1실)',
      distanceInfo: '전 일정 단독 차량 송영 포함',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '회당 400,000~500,000 VND',
      golfCourseNames: ['스카이레이크 CC', 'BRG 킹스 아일랜드 CC', '치린 스타 CC']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-north-wyndham-combo1',
    title: '[스테이&플레이/북부] Combo 1 · 윈덤 스카이레이크 & 하노이 3대 명문 54홀',
    subTitle: 'King\'s Island + Sky Lake + Legend Hill 54홀 · Wyndham Sky Lake Resort & Villa 숙박 · 평일 14,050,000 VND / 주말 17,850,000 VND',
    category: '골프투어',
    region: '북부',
    city: '하노이',
    priceVND: 14050000,
    priceKRW: vndToKrw(14050000), // 806,000원
    duration: '2박 3일 (54홀 · Combo 1)',
    imageUrl: '/images/golf_stay_play_resort.jpg',
    additionalImages: [
      '/images/golf_stay_play_resort.jpg',
      '/images/golf_north_hanoi_lake.jpg',
      '/images/vietnam_golf_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_stay_play_resort.jpg',
      '/images/golf_north_hanoi_lake.jpg',
      '/images/vietnam_golf_resort.jpg'
    ],
    rating: 4.9,
    reviewCount: 42,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['스테이앤플레이', '북부골프', 'Combo1', '윈덤스카이레이크', '54홀패키지'],
    description:
      '하노이 최상위 명문 3개 코스(Day 1: King\'s Island Golf Resort · Day 2: Sky Lake Resort & Golf Club · Day 3: Legend Hill Country Club)와 5성급 Wyndham Sky Lake Resort & Villa 숙박을 결합한 북부 스테이 앤 플레이 Combo 1 상품입니다. [1인 요금 안내] 평일(Weekday): 14,050,000 VND (현찰 살 때 약 806,000원) / 주말(Weekend): 17,850,000 VND (현찰 살 때 약 1,025,000원).',
    highlights: [
      '평일(Weekday) 14,050,000 VND/인 (약 806,000원) · 주말(Weekend) 17,850,000 VND/인 (약 1,025,000원)',
      'Day 1 King\'s Island · Day 2 Sky Lake · Day 3 Legend Hill 총 54홀 명문 릴레이',
      'Wyndham Sky Lake Resort & Villa 5성급 리조트 숙박 (2인 1실 · 조식 포함)'
    ],
    included: [
      'Wyndham Sky Lake Resort & Villa 숙박 (2인 1실 기준 · 조식 포함)',
      'Day 1: King\'s Island Golf Resort 18홀 라운딩 (그린피 + 캐디피 + 2인1카트)',
      'Day 2: Sky Lake Resort & Golf Club 18홀 라운딩 (그린피 + 캐디피 + 2인1카트)',
      'Day 3: Legend Hill Country Club 18홀 라운딩 (그린피 + 캐디피 + 2인1카트)'
    ],
    excluded: [
      '국제선 왕복 항공권',
      '캐디팁 (18홀당 400,000~500,000 VND 현지 직접 지불)',
      '공항·골프장 전용 차량 송영 및 중·석식 (맞춤 추가 가능)',
      '주말 이용 시 주말 요금 적용 (17,850,000 VND/인 · 약 1,025,000원) 및 싱글룸 차지'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Day 1 · King\'s Island Golf Resort 18홀 라운딩 & 리조트 체크인',
        description: '동모 호수 위 54홀 명문 King\'s Island Golf Resort에서 18홀 라운딩 후 Wyndham Sky Lake Resort & Villa에 체크인하여 휴식을 취합니다.',
        hotel: 'Wyndham Sky Lake Resort & Villa',
        meal: '자유식'
      },
      {
        day: 2,
        title: 'Day 2 · 조식 후 Sky Lake Resort & Golf Club 18홀 라운딩',
        description: '리조트 조식 후 단지 내 하노이 최고 명문 Sky Lake Resort & Golf Club 18홀 라운딩을 즐기고 리조트 수영장·사우나로 여유롭게 휴식합니다.',
        hotel: 'Wyndham Sky Lake Resort & Villa',
        meal: '조식(리조트)'
      },
      {
        day: 3,
        title: 'Day 3 · 조식 및 체크아웃 후 Legend Hill Country Club 18홀 라운딩',
        description: '조식 및 체크아웃(짐 보관) 후 잭 니클라우스 설계 Legend Hill Country Club에서 18홀 마무리 라운딩을 진행합니다. 종료 후 샤워 및 공항/시내 이동 연계가 가능합니다.',
        meal: '조식(리조트)'
      }
    ],
    golfSpecs: {
      holes: 54,
      totalRounds: 3,
      stayAndPlayHotel: 'Wyndham Sky Lake Resort & Villa',
      hotelRoomType: '디럭스 / 빌라 (2인 1실 기준 · 연박 조정 가능)',
      distanceInfo: '평일 14,050,000 VND · 주말 17,850,000 VND (1인 기준)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '회당 400,000~500,000 VND (현장 지불)',
      golfCourseNames: [
        'King\'s Island Golf Resort (Day 1)',
        'Sky Lake Resort & Golf Club (Day 2)',
        'Legend Hill Country Club (Day 3)'
      ]
    },
    travelTheme: '스테이 앤 플레이'
  },

  // =========================================================================
  // 5. 중부 스테이 앤 플레이 (Stay & Play) 패키지 4선
  // =========================================================================
  {
    id: 'golf-sp-central-laguna',
    title: '[스테이&플레이/중부] 앙사나 라구나 랑코 골프 리조트 1박 2일 (18홀)',
    subTitle: '5성급 앙사나 랑코 리조트 1박(조식·공항셔틀) + 닉 팔도 라구나 랑코 CC 18홀 올인',
    category: '골프투어',
    region: '중부',
    city: '후에',
    priceVND: 3950000,
    priceKRW: vndToKrw(3950000), // 227,000원
    duration: '1박 2일 (18홀 · 심야도착/출국 연계)',
    imageUrl: '/images/golf_stay_play_resort.jpg',
    additionalImages: [
      '/images/golf_stay_play_resort.jpg',
      '/images/golf_central_bana_hills.jpg'
    ],
    galleryImages: [
      '/images/golf_stay_play_resort.jpg',
      '/images/golf_central_bana_hills.jpg'
    ],
    rating: 4.9,
    reviewCount: 81,
    isPopular: true,
    departureCities: ['인천', '부산', '대구', '청주'],
    tags: ['스테이앤플레이', '중부골프', '라구나랑코', '앙사나반얀트리'],
    description:
      '한국 밤 도착/출국 항공 일정과 연계하기 좋은 반얀트리 그룹 5성급 앙사나 랑코 리조트 숙박 + 닉 팔도 설계 라구나 랑코 CC 18홀 결합 상품입니다. 300m 프리폼 수영장과 전용 해변을 누리며, 현지 평일 공식 패키지(3,950,000 VND/인 기준)를 원화로 제공합니다. (반얀트리 풀빌라 및 2~3박 연박 조율 가능) [Baygolf Inbound 반영 (평일 3,950,000 VND/인 기준)]',
    highlights: [
      '반얀트리 그룹 5성급 앙사나 랑코 리조트 1박 + 심야 공항 도착 즉시 리조트 직행 숙면 연계',
      '닉 팔도 설계 라구나 랑코 CC 18홀 그린피 + 캐디피 + 2인1카트 올인',
      '라운딩 후 클럽하우스 샤워·식사 및 다낭 국제공항 심야 출국 샌딩 연계 가능'
    ],
    included: [
      '앙사나 랑코 5성급 가든 발코니 그랜드 1박 (2인 1실 기준)',
      '매일 조식 뷔페 + 리조트 300m 수영장 및 카약/해변 이용',
      '라구나 랑코 CC 18홀 라운딩 (그린피+캐디피+2인1카트)'
    ],
    excluded: ['캐디팁 (18홀 400,000~500,000 VND)', '주말·성수기 추가 요금 및 개별 단독 차량(선택)'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 다낭 도착 & 앙사나 랑코 체크인 휴식',
        description: '한국 저녁 출발 후 늦은 밤 다낭 공항 도착, 전용 송영으로 리조트 체크인 후 편안히 휴식합니다. (주간 도착 시 300m 수영장 & 프라이빗 비치 자유 이용)',
        hotel: '앙사나 랑코 리조트 (5성급)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '조식 ➔ 라구나 랑코 CC 18홀 라운딩 ➔ 샤워/만찬 후 심야 공항 샌딩 연계',
        description: '조식 후 산과 바다를 품은 닉 팔도 18홀 라운딩. 체크아웃·샤워 및 석식 후 심야 귀국 항공편(또는 연박 휴양)으로 이어집니다.',
        meal: '조식(리조트 뷔페)'
      }
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      stayAndPlayHotel: '앙사나 랑코 / 반얀트리 랑코 (5성급)',
      hotelRoomType: '가든 발코니 그랜드 (2인 1실)',
      distanceInfo: '리조트 단지 내 버기 5분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 400,000~500,000 VND',
      golfCourseNames: ['라구나 랑코 골프 클럽']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-central-hoiana',
    title: '[스테이&플레이/중부] 호이아나 리조트 & 쇼어스 CC 럭셔리 1박 2일 (18홀)',
    subTitle: '뉴월드 호이아나 비치 리조트 5성급 1박 + 세계 100대 호이아나 쇼어스 CC 18홀 올인 · 심야 도착/출국 연계 가능',
    category: '골프투어',
    region: '중부',
    city: '호이안',
    priceVND: 8400000,
    priceKRW: vndToKrw(8400000), // 482,000원
    duration: '1박 2일 (18홀 · 심야도착/출국 연계)',
    imageUrl: '/images/golf_hoiana_shores.jpg',
    additionalImages: [
      '/images/golf_hoiana_shores.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/hoian_lantern.jpg'
    ],
    galleryImages: [
      '/images/golf_hoiana_shores.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/hoian_lantern.jpg'
    ],
    rating: 5.0,
    reviewCount: 92,
    isPopular: true,
    departureCities: ['인천', '부산', '대구'],
    tags: ['스테이앤플레이', '호이아나리조트', '세계100대코스', 'VIP골프'],
    description:
      '세계 100대 링크스 코스 호이아나 쇼어스 CC 라운딩과 뉴월드 호이아나 비치 리조트 5성급 숙박이 결합된 VIP 스테이 앤 플레이 상품입니다. 한국 야간 항공편 심야 체크인부터 라운딩 후 6성급 클럽하우스 사우나·비치클럽 휴식·심야 공항 출국까지 매끄럽게 연계할 수 있으며 평일 기준(8,400,000 VND/인) 원화 안내합니다. [Baygolf Inbound 반영 (평일 8,400,000 VND/인 기준)]',
    highlights: [
      '세계 100대 코스 호이아나 쇼어스 CC 18홀 VIP 라운딩 포함',
      '뉴월드 호이아나 비치 리조트 5성급 오션뷰 객실 1박 (심야 체크인 지원 + 특급 조식 뷔페)',
      '6성급 클럽하우스 사우나 & 비치클럽(NOX) 이용 후 심야 다낭공항 귀국 연계 최적화'
    ],
    included: [
      '뉴월드 호이아나 비치 리조트 5성급 1박 (2인 1실 기준)',
      '매일 특급 조식 뷔페 & 비치클럽/수영장 이용',
      '호이아나 쇼어스 CC 18홀 라운딩 (그린피+캐디피+카트+연습볼)'
    ],
    excluded: ['캐디팁 (18홀 500,000 VND 권장)', '주말/성수기 할증 및 공항 왕복 단독 차량'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 다낭 도착 & 호이아나 비치 리조트 체크인 휴식',
        description: '한국 저녁 출발 후 늦은 밤 다낭 공항 도착 시 리조트 직송 체크인 및 숙면(주간 입실 시 NOX 비치클럽·호이안 야경 즐기기 가능).',
        hotel: '뉴월드 호이아나 비치 리조트 (5성급)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '조식 ➔ 호이아나 쇼어스 CC 18홀 라운딩 ➔ 6성급 클럽하우스 샤워·석식 후 심야 공항 연계',
        description: '드라이빙 레인지 워밍업 후 해안 사구 링크스 18홀 라운딩. 클럽하우스 사우나와 식사를 마친 뒤 밤 공항 출국 또는 호이안 관광으로 이어집니다.',
        meal: '조식(특급 뷔페)'
      }
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      stayAndPlayHotel: '뉴월드 호이아나 비치 리조트 (5성급)',
      hotelRoomType: '디럭스 오션뷰 (2인 1실)',
      distanceInfo: '호이아나 단지 내 셔틀 3분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 500,000 VND',
      golfCourseNames: ['호이아나 쇼어스 골프 클럽']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-central-danang-3n54',
    title: '[스테이&플레이/중부] 다낭 3대 명문 54홀 (바나힐·BRG·몽고메리) 3박 5일 (기내 1박)',
    subTitle: '한국인 밤 비행 맞춤 3박 5일! 미케비치 5성급 리조트 3박 + 중부 3대 명문 54홀 + 단독 리무진 & 심야 공항 샌딩',
    category: '골프투어',
    region: '중부',
    city: '다낭',
    priceVND: 18450000,
    priceKRW: vndToKrw(18450000), // 1,059,000원
    duration: '3박 5일 (54홀 · 기내 1박)',
    imageUrl: '/images/golf_central_danang_links.jpg',
    additionalImages: [
      '/images/golf_central_danang_links.jpg',
      '/images/golf_central_bana_hills.jpg',
      '/images/mykhe_beach.jpg'
    ],
    galleryImages: [
      '/images/golf_central_danang_links.jpg',
      '/images/golf_central_bana_hills.jpg',
      '/images/mykhe_beach.jpg'
    ],
    rating: 5.0,
    reviewCount: 147,
    isPopular: true,
    departureCities: ['인천', '부산', '대구', '청주'],
    tags: ['스테이앤플레이', '다낭54홀', '다낭3대명문', 'VIP단독차량', '3박5일'],
    description:
      '한국 골퍼 선호도 1위 다낭의 3대 명문(바나힐 CC · 레전드 BRG 다낭 · 몽고메리 링크스)을 한국 밤 비행기 스케줄(1일차 늦은 밤 다낭 도착 ➔ 4일차 라운딩·마사지·만찬 후 심야 귀국 ➔ 5일차 새벽 한국 도착)에 완벽히 맞춘 3박 5일 시그니처 골프 패키지입니다. 미케비치 5성급 리조트 3박과 VITRACO 단독 리무진이 포함되며 평일 1인 기준(18,450,000 VND)을 원화로 안내합니다. [Baygolf Inbound 반영 (평일 18,450,000 VND/인 기준)]',
    highlights: [
      '한국인 밤 비행 3박 5일 최적화 (첫날 심야 공항 픽업 체크인 + 마지막 날 심야 출국 샌딩)',
      '다낭 3대 명문(바나힐 · 레전드 BRG · 몽고메리 링크스) 54홀 골든 라인업',
      '미케비치 5성급 리조트 3박 + 전 일정 VITRACO 단독 리무진 (골프백·캐리어 넉넉 수납)'
    ],
    included: [
      '다낭 5성급 리조트/호텔 3박 + 매일 조식 (2인 1실 기준)',
      '다낭 3대 명문 54홀 라운딩 (그린피 + 캐디피 + 2인1카트)',
      '전 일정 단독 전용 VIP 차량 (심야 공항 픽업 · 골프장 왕복 · 심야 공항 샌딩)',
      '한국어 전담 매니저 티타임 & 현지 맛집/스파 무료 컨시어지'
    ],
    excluded: ['국제선 왕복 항공권', '캐디팁 (18홀당 400,000~500,000 VND)', '중·석식 및 주말 라운딩 할증'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤(심야) 다낭 공항 도착 ➔ 미케비치 5성급 체크인 & 숙면',
        description: '한국 저녁 비행기 출발 후 늦은 밤(21:30~00:30) 다낭 공항 도착. 전용 리무진 기사님 영접 후 미케비치 5성급 리조트로 직행 체크인하여 푹 쉽니다.',
        hotel: '다낭 5성급 비치 리조트 (1박)',
        meal: '기내식 또는 개별식'
      },
      {
        day: 2,
        title: '호텔 조식 ➔ 바나힐 골프 클럽 18홀 라운딩 ➔ 다낭 시내 석식 & 한강 야경',
        description: '조식 후 아시아 베스트 코스 바나힐 CC 18홀 라운딩. 하산 후 다낭 시내 해산물 석식 및 용다리 야시장 자유시간.',
        hotel: '다낭 5성급 비치 리조트 (2박)',
        meal: '조식(호텔)'
      },
      {
        day: 3,
        title: '호텔 조식 ➔ 레전드(BRG) 다낭 CC 18홀 라운딩 ➔ 호이안 올드타운 야경',
        description: '그렉 노먼 또는 잭 니클라우스 코스 18홀 라운딩 후 호이안 올드타운 풍등 야경 및 디너 투어.',
        hotel: '다낭 5성급 비치 리조트 (3박)',
        meal: '조식(호텔)'
      },
      {
        day: 4,
        title: '12:00 체크아웃(전용 리무진 짐 보관) ➔ 몽고메리 링크스 18홀 ➔ VIP 스파(샤워) & 만찬 ➔ 심야 공항 출발',
        description: '체크아웃 후 전용 리무진에 골프백과 캐리어를 싣고 몽고메리 링크스 18홀 라운딩. 90분 전신 아로마 마사지(개별 샤워) 및 시푸드 만찬을 즐긴 뒤 22:00 다낭 공항으로 샌딩해 심야 귀국편에 탑승합니다.',
        hotel: '기내 1박 (기내 숙면)',
        meal: '조식(호텔)'
      },
      {
        day: 5,
        title: '새벽/이른 아침 인천·부산·대구 국제공항 도착 & 안락한 귀가',
        description: '기내 숙면 후 이른 아침(06:00~08:30) 한국 공항에 안전하게 도착해 귀가합니다.',
        hotel: '투어 종료 (한국 도착)',
        meal: '기내식 또는 개별식'
      }
    ],
    golfSpecs: {
      holes: 54,
      totalRounds: 3,
      stayAndPlayHotel: '다낭 5성급 비치 리조트 (3박)',
      hotelRoomType: '디럭스 오션/시티뷰 (독채 풀빌라 변경 가능)',
      distanceInfo: '전 일정 단독 리무진 차량 포함',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '회당 400,000~500,000 VND',
      golfCourseNames: ['바나힐 CC', '레전드(BRG) 다낭 CC', '몽고메리 링크스']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-central-muongthanh-combo2',
    title: '[스테이&플레이/중부] Combo 2 · 무엉탄 럭셔리 다낭 & 중부 3대 명문 54홀',
    subTitle: 'Montgomerie Links + BaNa Hills + Vinpearl Nam Hội An 54홀 · Mường Thanh Luxury Đà Nẵng · 평일 12,770,000 VND / 주말 14,400,000 VND',
    category: '골프투어',
    region: '중부',
    city: '다낭',
    priceVND: 12770000,
    priceKRW: vndToKrw(12770000), // 733,000원
    duration: '2박 3일 (54홀 · Combo 2)',
    imageUrl: '/images/golf_central_bana_hills.jpg',
    additionalImages: [
      '/images/golf_central_bana_hills.jpg',
      '/images/golf_central_danang_links.jpg',
      '/images/golf_hoiana_shores.jpg'
    ],
    galleryImages: [
      '/images/golf_central_bana_hills.jpg',
      '/images/golf_central_danang_links.jpg',
      '/images/golf_hoiana_shores.jpg'
    ],
    rating: 4.9,
    reviewCount: 51,
    isPopular: true,
    departureCities: ['인천', '부산', '대구', '청주'],
    tags: ['스테이앤플레이', '중부골프', 'Combo2', '무엉탄럭셔리다낭', '54홀패키지'],
    description:
      '다낭·호이안 대표 명문 3개 코스(Day 1: Montgomerie Links Golf Club · Day 2: BaNa Hills Golf Club · Day 3: Vinpearl Golf Nam Hội An)와 미케비치 앞 5성급 Mường Thanh Luxury Đà Nẵng 호텔 숙박을 결합한 중부 스테이 앤 플레이 Combo 2 상품입니다. [1인 요금 안내] 평일(Weekday): 12,770,000 VND (현찰 살 때 약 733,000원) / 주말(Weekend): 14,400,000 VND (현찰 살 때 약 827,000원).',
    highlights: [
      '평일(Weekday) 12,770,000 VND/인 (약 733,000원) · 주말(Weekend) 14,400,000 VND/인 (약 827,000원)',
      'Day 1 Montgomerie Links · Day 2 BaNa Hills · Day 3 Vinpearl Nam Hội An 총 54홀',
      '미케비치 오션프론트 5성급 Mường Thanh Luxury Đà Nẵng 호텔 숙박 (2인 1실 · 조식 포함)'
    ],
    included: [
      'Mường Thanh Luxury Đà Nẵng 5성급 호텔 숙박 (2인 1실 기준 · 조식 포함)',
      'Day 1: Montgomerie Links Golf Club 18홀 라운딩 (그린피 + 캐디피 + 2인1카트)',
      'Day 2: BaNa Hills Golf Club 18홀 라운딩 (그린피 + 캐디피 + 2인1카트)',
      'Day 3: Vinpearl Golf Nam Hội An 18홀 라운딩 (그린피 + 캐디피 + 2인1카트)'
    ],
    excluded: [
      '국제선 왕복 항공권',
      '캐디팁 (18홀당 400,000~500,000 VND 현지 직접 지불)',
      '공항·골프장 전용 차량 송영 및 중·석식 (맞춤 추가 가능)',
      '주말 이용 시 주말 요금 적용 (14,400,000 VND/인 · 약 827,000원) 및 싱글룸 차지'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Day 1 · Montgomerie Links Golf Club 18홀 라운딩 & 호텔 체크인',
        description: '콜린 몽고메리 설계 세미-링크스 코스 Montgomerie Links Golf Club에서 18홀 라운딩 후 미케비치 해변의 Mường Thanh Luxury Đà Nẵng 호텔에 체크인합니다.',
        hotel: 'Mường Thanh Luxury Đà Nẵng (5성급)',
        meal: '자유식'
      },
      {
        day: 2,
        title: 'Day 2 · 조식 후 BaNa Hills Golf Club 18홀 라운딩',
        description: '호텔 조식 후 아시아 베스트 골프 코스로 선정된 산악 계곡형 명문 BaNa Hills Golf Club 18홀 라운딩을 진행하고 다낭 시내 자유 일정을 즐깁니다.',
        hotel: 'Mường Thanh Luxury Đà Nẵng (5성급)',
        meal: '조식(호텔)'
      },
      {
        day: 3,
        title: 'Day 3 · 조식 및 체크아웃 후 Vinpearl Golf Nam Hội An 18홀 라운딩',
        description: '조식 및 체크아웃(짐 보관) 후 남호이안 해안 링크스 코스 Vinpearl Golf Nam Hội An에서 18홀 라운딩을 마친 뒤 샤워 및 공항/시내 이동 연계가 가능합니다.',
        meal: '조식(호텔)'
      }
    ],
    golfSpecs: {
      holes: 54,
      totalRounds: 3,
      stayAndPlayHotel: 'Mường Thanh Luxury Đà Nẵng (5성급)',
      hotelRoomType: '디럭스 / 슈페리어 오션뷰 (2인 1실 기준 · 연박 조정 가능)',
      distanceInfo: '평일 12,770,000 VND · 주말 14,400,000 VND (1인 기준)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '회당 400,000~500,000 VND (현장 지불)',
      golfCourseNames: [
        'Montgomerie Links Golf Club (Day 1)',
        'BaNa Hills Golf Club (Day 2)',
        'Vinpearl Golf Nam Hội An (Day 3)'
      ]
    },
    travelTheme: '스테이 앤 플레이'
  },

  // =========================================================================
  // 6. 남부 스테이 앤 플레이 (Stay & Play) 패키지 3선
  // =========================================================================
  {
    id: 'golf-sp-south-hotram',
    title: '[스테이&플레이/남부] 인터컨티넨탈 그랜드 호짬 & 더 블러프스 1박 2일 (18홀)',
    subTitle: '5성급 인터컨티넨탈 그랜드 호짬 1박(조식) + 세계 100대 더 블러프스 CC 18홀 올인',
    category: '골프투어',
    region: '남부',
    city: '붕따우',
    priceVND: 4450000,
    priceKRW: vndToKrw(4450000), // 255,000원
    duration: '1박 2일 (18홀 · 심야도착/출국 연계)',
    imageUrl: '/images/golf_south_hotram_bluffs.jpg',
    additionalImages: [
      '/images/golf_south_hotram_bluffs.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    galleryImages: [
      '/images/golf_south_hotram_bluffs.jpg',
      '/images/golf_stay_play_resort.jpg'
    ],
    rating: 5.0,
    reviewCount: 77,
    isPopular: true,
    departureCities: ['인천', '부산'],
    tags: ['스테이앤플레이', '남부골프', '더블러프스호짬', '인터컨티넨탈'],
    description:
      '한국 저녁 출발·늦은 밤 호치민 탄손누트 공항 도착 항공편에 맞춰 전용 송영 연계가 가능한 인터컨티넨탈 그랜드 호짬 5성급 숙박 + 세계 100대 코스 더 블러프스 그랜드 호짬 18홀 라운딩 패키지입니다. 2025-2026 평일 기준(4,450,000 VND/인, 2인1실)을 원화로 안내합니다. [Baygolf Baygolf 공시가 반영 (평일 4,450,000 VND/인 기준)]',
    highlights: [
      '세계 100대 오션 링크스 더 블러프스 CC 18홀 + 5성급 인터컨티넨탈 1박 (심야 체크인 대응)',
      '호치민 공항·시내~호짬 리조트 간 전용 셔틀/단독 VIP 차량 연계 가능',
      '라운딩 후 클럽하우스 샤워·리조트 다이닝을 마치고 늦은 밤 호치민 공항 귀국 연계 최적화'
    ],
    included: [
      '인터컨티넨탈 그랜드 호짬 5성급 1박 (2인 1실 기준)',
      '특급 조식 뷔페 + 리조트 수영장/프라이빗 비치 이용',
      '더 블러프스 그랜드 호짬 CC 18홀 라운딩 (그린피+캐디피+카트)'
    ],
    excluded: ['캐디팁 (18홀 500,000 VND 권장)', '주말/공휴일 할증 및 개인 식음료'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 호치민 도착 & 인터컨티넨탈 호짬 체크인 휴식',
        description: '한국 저녁 출발 후 늦은 밤 탄손누트 공항 도착(전용 차량 약 2시간 이동)하여 5성급 오션뷰 리조트 체크인 후 숙면합니다.',
        hotel: '인터컨티넨탈 그랜드 호짬 (5성급)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '조식 ➔ 더 블러프스 그랜드 호짬 18홀 링크스 라운딩 ➔ 샤워/만찬 ➔ 심야 공항 샌딩 연계',
        description: '그렉 노먼 설계 천연 해안 사구 링크스 18홀 라운딩 후 사우나 및 만찬을 즐기고 밤 항공편 귀국 또는 다음 일정으로 이동합니다.',
        meal: '조식(특급 뷔페)'
      }
    ],
    golfSpecs: {
      holes: 18,
      totalRounds: 1,
      stayAndPlayHotel: '인터컨티넨탈 그랜드 호짬 (5성급)',
      hotelRoomType: '디럭스 골프/오션뷰 (2인 1실)',
      distanceInfo: '리조트 정문 맞은편 (무료 셔틀 2분)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '1인 500,000 VND',
      golfCourseNames: ['더 블러프스 그랜드 호짬']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-south-phuquoc',
    title: '[스테이&플레이/남부] 빈펄 리조트 & 골프 푸꾸옥 2박 4일 (36홀 · 기내 1박)',
    subTitle: '한국인 밤 비행 맞춤 2박 4일! 빈펄 리조트 5성급 2박(조식) + 빈펄 골프 푸꾸옥 36홀 올인 · 가족·부부 추천',
    category: '골프투어',
    region: '남부',
    city: '푸꾸옥',
    priceVND: 10100000,
    priceKRW: vndToKrw(10100000), // 580,000원
    duration: '2박 4일 (36홀 · 기내 1박)',
    imageUrl: '/images/vietnam_golf_resort.jpg',
    additionalImages: [
      '/images/vietnam_golf_resort.jpg',
      '/images/phuquoc_sunset.jpg',
      '/images/golf_south_hotram_bluffs.jpg'
    ],
    galleryImages: [
      '/images/vietnam_golf_resort.jpg',
      '/images/phuquoc_sunset.jpg',
      '/images/golf_south_hotram_bluffs.jpg'
    ],
    rating: 4.9,
    reviewCount: 66,
    isHotDeal: true,
    departureCities: ['인천', '부산'],
    tags: ['스테이앤플레이', '푸꾸옥골프', '빈펄리조트', '36홀패키지', '2박4일'],
    description:
      '한국 출발 야간 비행 스케줄(1일차 늦은 밤 푸꾸옥 공항 도착 ➔ 3일차 2차 라운딩·스파·석식 후 심야 귀국 ➔ 4일차 새벽 한국 도착)에 딱 맞춘 푸꾸옥 빈펄 리조트 & 스파 2박(조식 포함) + 빈펄 골프 푸꾸옥 36홀 휴양 골프 패키지입니다. 평일 1인 기준(10,100,000 VND)을 한국 원화로 투명하게 안내합니다. [Baygolf Baygolf 공시가 반영 (평일 10,100,000 VND/인 기준)]',
    highlights: [
      '한국인 야간 비행 2박 4일 맞춤 (첫날 심야 도착 직행 체크인 + 마지막 날 심야 귀국 연계)',
      '빈펄 리조트 & 스파 푸꾸옥 5성급 2박 + 매일 조식 뷔페 포함',
      '빈펄 골프 푸꾸옥 36홀(18홀 × 2회) 그린피 + 캐디피 + 2인1카트 올인 · 그랜드월드 야경 연계'
    ],
    included: [
      '빈펄 리조트 & 스파 푸꾸옥 5성급 2박 (2인 1실 기준)',
      '매일 호텔 조식 뷔페 & 공항 셔틀(사전 예약 시)',
      '빈펄 골프 푸꾸옥 36홀 라운딩 (그린피+캐디피+2인1카트)'
    ],
    excluded: ['국제선 왕복 항공권', '캐디팁 (18홀당 400,000~500,000 VND)', '주말 추가 요금 및 중·석식'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 푸꾸옥 공항 도착 ➔ 빈펄 리조트 체크인 & 숙면',
        description: '한국 저녁 비행기 출발 후 늦은 밤 푸꾸옥 국제공항 도착. 리조트 셔틀 또는 전용 픽업으로 5성급 빈펄 리조트에 직행 체크인하여 숙면합니다.',
        hotel: '빈펄 리조트 & 스파 푸꾸옥 (5성급 · 1박)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '리조트 조식 ➔ 빈펄 골프 푸꾸옥 18홀 1차 라운딩 ➔ 프라이빗 비치 & 그랜드월드 분수쇼 야경',
        description: '조식 후 버기로 5분 이동해 원시 열대우림 18홀 라운딩. 오후에는 바이 다이 해변 선셋 감상과 그랜드월드 분수쇼를 즐깁니다.',
        hotel: '빈펄 리조트 & 스파 푸꾸옥 (5성급 · 2박)',
        meal: '조식(리조트)'
      },
      {
        day: 3,
        title: '12:00 체크아웃(짐 보관) ➔ 빈펄 골프 18홀 2차 라운딩 ➔ 스파(샤워) & 씨푸드 석식 ➔ 심야 공항 출발',
        description: '체크아웃 후 프런트·차량에 짐을 보관하고 18홀 2차 라운딩을 즐깁니다. 리조트 스파·샤워 및 해산물 만찬 후 늦은 밤 푸꾸옥 공항에서 귀국편에 탑승합니다.',
        hotel: '기내 1박 (기내 숙면)',
        meal: '조식(리조트)'
      },
      {
        day: 4,
        title: '새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가',
        description: '기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 귀가.',
        hotel: '투어 종료 (한국 도착)',
        meal: '기내식 또는 개별식'
      }
    ],
    golfSpecs: {
      holes: 36,
      totalRounds: 2,
      stayAndPlayHotel: '빈펄 리조트 & 스파 푸꾸옥 (5성급 · 2박)',
      hotelRoomType: '디럭스 가든/오션뷰 (풀빌라 업그레이드 가능)',
      distanceInfo: '리조트 내 무료 버기 5분',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '회당 400,000~500,000 VND',
      golfCourseNames: ['빈펄 골프 푸꾸옥']
    },
    travelTheme: '스테이 앤 플레이'
  },
  {
    id: 'golf-sp-south-dalat',
    title: '[스테이&플레이/남부] 달랏 팰리스 헤리티지 호텔 & 골프 2박 4일 (36홀 · 기내 1박)',
    subTitle: '한국인 밤 비행 맞춤 2박 4일! 5성급 달랏 팰리스 헤리티지 2박 + 달랏 팰리스 CC 36홀 · 사계절 20°C 고원 피서',
    category: '골프투어',
    region: '남부',
    city: '달랏',
    priceVND: 7800000,
    priceKRW: vndToKrw(7800000), // 448,000원
    duration: '2박 4일 (36홀 · 기내 1박)',
    imageUrl: '/images/golf_pine_lake.jpg',
    additionalImages: [
      '/images/golf_pine_lake.jpg',
      '/images/golf_dalat_palace_real.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/dalat_flower_garden.jpg'
    ],
    galleryImages: [
      '/images/golf_pine_lake.jpg',
      '/images/golf_dalat_palace_real.jpg',
      '/images/golf_stay_play_resort.jpg',
      '/images/dalat_flower_garden.jpg'
    ],
    rating: 4.9,
    reviewCount: 59,
    isPopular: true,
    departureCities: ['인천', '부산'],
    tags: ['스테이앤플레이', '달랏골프', '달랏팰리스헤리티지', '피서골프', '2박4일'],
    description:
      '한국 밤 출발·늦은 밤 도착/귀국 비행 일정에 맞춰 설계된 5성급 달랏 팰리스 헤리티지 호텔 2박 + 100년 명문 달랏 팰리스 CC 36홀 고품격 피서 골프 패키지입니다. 한여름에도 20°C 안팎의 쾌적한 고원 벤트그라스 그린을 만끽하며 평일 1인 기준(7,800,000 VND)을 원화로 안내합니다. [Baygolf Baygolf 공시가 반영 (평일 7,800,000 VND/인 기준)]',
    highlights: [
      '한국인 야간 비행 2박 4일 맞춤 (첫날 늦은 밤 체크인 ➔ 마지막 날 라운딩·만찬 후 심야 귀국)',
      '100년 전통 5성급 달랏 팰리스 헤리티지 호텔 2박 + 클래식 조식 포함',
      '동남아 유일급 벤트그라스 명문 달랏 팰리스 CC 36홀(18홀 × 2회) 올인'
    ],
    included: [
      '달랏 팰리스 헤리티지 호텔 5성급 2박 (2인 1실 기준)',
      '매일 클래식 조식 뷔페 포함',
      '달랏 팰리스 CC 36홀 라운딩 (그린피+캐디피+2인1카트)'
    ],
    excluded: ['국제선 왕복 항공권', '캐디팁 (18홀당 400,000 VND)', '주말 추가 요금 및 공항 송영 차량'],
    itinerary: [
      {
        day: 1,
        title: '인천/부산 저녁 출발 ➔ 늦은 밤 달랏(리엔크엉) 도착 & 5성급 헤리티지 체크인 휴식',
        description: '한국 저녁 비행기 출발 후 늦은 밤 도착하여 쑤언흐엉 호수를 마주한 5성급 달랏 팰리스 헤리티지 호텔 체크인 후 숙면을 취합니다.',
        hotel: '달랏 팰리스 헤리티지 호텔 (5성급 · 1박)',
        meal: '기내식 또는 자유식'
      },
      {
        day: 2,
        title: '조식 ➔ 달랏 팰리스 CC 18홀 1차 라운딩 ➔ 고원 카페 & 달랏 야시장 투어',
        description: '시원한 소나무 숲 벤트그라스 18홀 라운딩 후 달랏 꽃정원·전망대 카페와 야시장 로컬 와인 만찬을 즐깁니다.',
        hotel: '달랏 팰리스 헤리티지 호텔 (5성급 · 2박)',
        meal: '조식(호텔)'
      },
      {
        day: 3,
        title: '12:00 체크아웃(짐 보관) ➔ 달랏 팰리스 CC 18홀 2차 라운딩 ➔ 사우나/만찬 ➔ 심야 공항 출발',
        description: '체크아웃 후 18홀 2차 라운딩(삼투옌람 CC 변경 가능)을 마치고 클럽하우스 샤워 및 만찬 후 늦은 밤 리엔크엉/연계 공항에서 심야 귀국편에 탑승합니다.',
        hotel: '기내 1박 (기내 숙면)',
        meal: '조식(호텔)'
      },
      {
        day: 4,
        title: '새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가',
        description: '기내 숙면 후 이른 아침(06:00~08:30) 한국 공항에 도착하여 쾌적한 귀가길로 이어집니다.',
        hotel: '투어 종료 (한국 도착)',
        meal: '기내식 또는 개별식'
      }
    ],
    golfSpecs: {
      holes: 36,
      totalRounds: 2,
      stayAndPlayHotel: '달랏 팰리스 헤리티지 호텔 (5성급 · 2박)',
      hotelRoomType: '럭셔리 가든/호수뷰 (2인 1실)',
      distanceInfo: '호텔 바로 옆 클럽하우스 (차량 2분)',
      greenFeeIncluded: true,
      caddieFeeIncluded: true,
      cartIncluded: true,
      caddieTipInfo: '회당 400,000 VND',
      golfCourseNames: ['달랏 팰리스 골프 클럽']
    },
    travelTheme: '스테이 앤 플레이'
  }
];

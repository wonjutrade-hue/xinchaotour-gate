// Seed products catalog with authoritative full-package KRW/VND pricing (itemized breakdowns kept strictly admin-only)
import type { Product } from '../types';
import { GOLF_PRODUCTS } from './golfProducts.js';

export const INITIAL_PRODUCTS: Product[] = [
  {
    "id": "prod-danang-villa-cysea-5bed",
    "title": "[다낭/독채풀빌라] Cy'sea(사이시) 프라이빗 비치 5베드룸 단독 풀빌라",
    "subTitle": "미케비치 도보 3분 · 5개 침실 전용 욕실 · 대형 프라이빗 온수풀 · 최고급 어메니티",
    "category": "풀빌라",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 418000,
    "priceVND": 7150000,
    "duration": "1박 기준 (연박 가능 · 3박 5일 심야항공 추천)",
    "imageUrl": "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/d39f92f1-316d-4fd4-9014-21899e528396.jpeg",
    "additionalImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/ef2a1b6a-1e84-4928-8407-490c890f911f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/960a9d8a-c27b-4523-a71f-28d480bd0dc8.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/4ffa1995-d443-49f5-814f-d22f70f11f30.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/5d8692e9-4627-4fd5-ade8-f945da23afbf.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/25cf6fa2-5a19-4792-9be5-37f3f365e5db.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/f3af1348-15be-4cc5-a7ed-54b57d1f0b27.jpeg"
    ],
    "galleryImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/ef2a1b6a-1e84-4928-8407-490c890f911f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/960a9d8a-c27b-4523-a71f-28d480bd0dc8.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/4ffa1995-d443-49f5-814f-d22f70f11f30.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/5d8692e9-4627-4fd5-ade8-f945da23afbf.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/25cf6fa2-5a19-4792-9be5-37f3f365e5db.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/f3af1348-15be-4cc5-a7ed-54b57d1f0b27.jpeg"
    ],
    "rating": 5,
    "reviewCount": 24,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 현지 체크인"
    ],
    "tags": [
      "#다낭직영풀빌라",
      "#Cysea빌라",
      "#5베드룸",
      "#전용수영장",
      "#오션피스",
      "#가족모임"
    ],
    "description": "다낭 리엔찌에우의 고요하고 아름다운 해변가에 자리잡은 Cy'sea(사이시) 5베드룸 단독 풀빌라입니다. 침실 5개, 침대 8개, 욕실 5.5개를 완비하여 가족 및 친구들과 함께 다른 투숙객 없이 우리 일행만의 완벽한 프라이빗 휴식을 누릴 수 있습니다. 24시간 실시간 한국어 호스트 응대로 한국 밤 비행기 심야 도착 체크인 및 마지막 날 체크아웃 짐 보관·심야 공항 샌딩 연계까지 편리하게 이용 가능합니다.",
    "included": [
      "Cy'sea 5베드룸 단독 풀빌라 전체 독채 사용",
      "프라이빗 단독 수영장 및 야외 선베드",
      "풀옵션 주방 (대형 냉장고, 전자레인지, 조리도구 일체)",
      "야외 바비큐(BBQ) 그릴 시설",
      "초고속 무료 Wi-Fi & 스마트 TV",
      "호스트 24시간 실시간 한국어 케어 및 심야 체크인 지원"
    ],
    "excluded": [
      "개인 경비 및 식사비 (주방에서 직접 취사 가능)",
      "항공권 (요청 시 단독 렌터카 및 심야 픽업/샌딩 연결 가능)"
    ],
    "villaSpecs": {
      "villaName": "다낭 Cy'sea 빌라 (해변의 평화)",
      "structureDescription": "침실 5개 + 침대 8개 + 욕실 5.5개 + 대형 거실 + 키친 + 단독 프라이빗 수영장",
      "bedrooms": 5,
      "bathrooms": 6,
      "beds": "침대 8개 (더블 3개, 싱글 5개)",
      "maxOccupancy": 12,
      "standardOccupancy": 10,
      "privatePool": true,
      "oceanView": true,
      "areaSqm": 450,
      "floors": 3,
      "address": "Liên Chiểu, Đà Nẵng, 베트남",
      "googleMapUrl": "https://maps.google.com/?q=Lien+Chieu+Da+Nang",
      "airbnbUrl": "https://www.airbnb.co.kr/rooms/1234407839831467877",
      "amenities": [
        "프라이빗 전용 수영장",
        "야외 바비큐(BBQ) 그릴",
        "풀옵션 주방 & 다이닝 공간",
        "초고속 와이파이 & 스마트 TV",
        "세탁기 & 건조 공간",
        "야외 샤워 시설 & 테라스",
        "에어컨 전 구역 완비",
        "호스트 실시간 케어"
      ],
      "checkInTime": "14:00 (심야 항공 도착 24시 실시간 체크인 지원)",
      "checkOutTime": "11:00",
      "breakfastIncluded": false,
      "hostLanguage": "한국어 / 베트남어 / 영어 (24시간 카카오톡 실시간 상담)"
    },
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 24시 실시간 호스트 심야 체크인 & 숙면",
        "description": "한국 저녁 항공편으로 출발하여 다낭 국제공항에 늦은 밤(21:30~00:30) 도착 후 풀빌라로 이동합니다. 24시간 한국어 호스트 안내로 대기 없이 바로 입실하여 전용 객실에서 편안하게 숙면을 취합니다. (표시 가격은 1박 기준이며 1박부터 연박 자유 조율)",
        "meal": "기내식 또는 자유식",
        "hotel": "Cy'sea 5베드룸 단독 풀빌라 (1박 추천)"
      },
      {
        "day": 2,
        "title": "프라이빗 온수풀 수영 ➔ 해변 산책 ➔ 야외 가든 테라스 바비큐(BBQ) 풀파티",
        "description": "아침 햇살 속 전용 수영장에서 물놀이를 즐기고, 풀옵션 주방 조리 또는 셰프/배달 시푸드 BBQ 파티로 우리 일행만의 프라이빗 휴양을 만끽합니다.",
        "meal": "자유식 (주방 직접 취사 및 BBQ 가능)",
        "hotel": "Cy'sea 5베드룸 단독 풀빌라 (2박 추천)"
      },
      {
        "day": 3,
        "title": "다낭·바나힐·호이안 근교 자유 투어(단독 차량 연계 가능) ➔ 빌라 휴식",
        "description": "원하시는 시간대에 단독 렌터카를 이용해 바나힐 골든브릿지나 호이안 야경 투어를 다녀온 뒤 조용한 해변가 풀빌라에서 여유롭게 쉽니다.",
        "meal": "자유식",
        "hotel": "Cy'sea 5베드룸 단독 풀빌라 (3박 추천)"
      },
      {
        "day": 4,
        "title": "모닝 수영 ➔ 11:00 체크아웃(전용 차량 짐 보관) ➔ 시내 쇼핑·90분 스파 ➔ 늦은 밤 공항 출국",
        "description": "오전 모닝 수영 후 11:00 체크아웃. 단독 차량 연계 시 짐을 싣고 한시장/롯데마트 쇼핑, 해산물 만찬 및 스파(샤워 가능) 후 22:00 다낭 공항으로 이동해 귀국편에 탑승합니다.",
        "meal": "자유식",
        "hotel": "기내 1박 (심야 귀국 연계 추천)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 한국 공항에 도착해 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "airbnbUrl": "https://www.airbnb.co.kr/rooms/1234407839831467877",
    "googleMapUrl": "https://maps.google.com/?q=Lien+Chieu+Da+Nang",
    "address": "Liên Chiểu, Đà Nẵng, 베트남",
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-danang-villa-marble-6bed",
    "title": "[다낭/독채풀빌라] 마루블 가든(Marble Garden) 6베드룸 프라이빗 풀빌라",
    "subTitle": "응우하인선 미케비치 인근 · 침실 6개/침대 6개/욕실 5개 · 단독 정원 & 전용 수영장",
    "category": "풀빌라",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 347000,
    "priceVND": 5930000,
    "duration": "1박 기준 (연박 가능 · 3박 5일 심야항공 추천)",
    "imageUrl": "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/446c4cf5-db2f-4473-898b-e81124186cbc.jpeg",
    "additionalImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/fae8687e-3550-49fd-8a42-1d881d3d6b93.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/1113fc18-b815-4f95-ae77-a4862b3b43b8.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/7009d16d-8476-4446-8efc-491617985a34.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/1cb390b8-0012-405f-8045-a2583d211fe2.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/00e41da5-dc35-44da-b437-35cad7e13092.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/2fd45edd-456b-4702-b8d5-e5eb4fa00c79.jpeg"
    ],
    "galleryImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/fae8687e-3550-49fd-8a42-1d881d3d6b93.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/1113fc18-b815-4f95-ae77-a4862b3b43b8.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/7009d16d-8476-4446-8efc-491617985a34.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/1cb390b8-0012-405f-8045-a2583d211fe2.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/00e41da5-dc35-44da-b437-35cad7e13092.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/2fd45edd-456b-4702-b8d5-e5eb4fa00c79.jpeg"
    ],
    "rating": 5,
    "reviewCount": 38,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 15,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 현지 체크인"
    ],
    "tags": [
      "#다낭직영풀빌라",
      "#마루블가든",
      "#6베드룸",
      "#미케비치풀빌라",
      "#오순도순힐링"
    ],
    "description": "다낭 응우하인선군 미케비치 번화가와 인접한 중심부에 위치한 마루블 가든(Marble Garden) 6베드룸 프라이빗 독채 풀빌라입니다. 침실 6개와 욕실 5개, 넓은 전용 거실과 수영장, 감성 가득한 정원을 갖추어 가족 모임이나 친목 여행에 최적화된 편안함을 선사하며, 셀프·호스트 케어로 한국 밤 비행기 심야 도착 및 심야 귀국 일정에 완벽히 대응합니다.",
    "included": [
      "마루블 가든 6베드룸 독채 풀빌라 전체 단독 사용",
      "프라이빗 전용 수영장 & 가든 테라스",
      "풀옵션 주방 및 바비큐(BBQ) 시설",
      "스마트 TV (넷플릭스) & 초고속 와이파이",
      "세탁기, 냉장고, 전자레인지 등 생활가전 완비",
      "호스트 24시간 실시간 케어 및 심야 셀프 체크인"
    ],
    "excluded": [
      "개인 경비 및 식사비",
      "항공권 (요청 시 단독 차량 픽업/샌딩 연계)"
    ],
    "villaSpecs": {
      "villaName": "다낭 마루블 가든 빌라 (Marble Garden Villa)",
      "structureDescription": "침실 6개 + 침대 6개 + 욕실 5개 + 넓은 정원 + 프라이빗 단독 수영장",
      "bedrooms": 6,
      "bathrooms": 5,
      "beds": "더블베드 6개",
      "maxOccupancy": 14,
      "standardOccupancy": 10,
      "privatePool": true,
      "oceanView": false,
      "areaSqm": 460,
      "floors": 3,
      "address": "23 Chế Lan Viên, Ngũ Hành Sơn, Đà Nẵng 550000 베트남",
      "googleMapUrl": "https://maps.google.com/?q=23+Che+Lan+Vien+Ngu+Hanh+Son+Da+Nang",
      "airbnbUrl": "https://www.airbnb.co.kr/rooms/1596807485988738548",
      "amenities": [
        "프라이빗 전용 수영장",
        "아늑한 잔디 정원 & 야외 식사 공간",
        "바비큐(BBQ) 그릴",
        "풀옵션 주방 & 다이닝 공간",
        "세탁기 및 건조 시설",
        "스마트 TV & 와이파이",
        "전 구역 에어컨",
        "셀프 체크인 & 호스트 케어"
      ],
      "checkInTime": "14:00 (심야 항공 도착 24시 셀프 체크인 가능)",
      "checkOutTime": "11:00",
      "breakfastIncluded": false,
      "hostLanguage": "한국어 / 베트남어 (24시간 카카오톡 실시간 상담)"
    },
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 24시 스마트 심야 체크인 & 숙면",
        "description": "한국 저녁 비행기 출발 후 늦은 밤 다낭 공항 도착. 미케비치 인근 빌라로 빠르게 이동해 24시 호스트 케어·셀프 체크인으로 즉시 입실하여 편히 쉽니다. (표시 가격은 1박 기준)",
        "meal": "기내식 또는 자유식",
        "hotel": "마루블 가든 6베드룸 풀빌라 (1박 추천)"
      },
      {
        "day": 2,
        "title": "미케비치 모닝 산책 & 안트엉 카페거리 ➔ 빌라 가든 수영 · BBQ 파티",
        "description": "도보·차량 인접한 미케비치와 안트엉 브런치 카페를 즐기고 오후에는 잔디 정원 및 전용 수영장에서 프라이빗 BBQ 파티를 만끽합니다.",
        "meal": "자유식",
        "hotel": "마루블 가든 6베드룸 풀빌라 (2박 추천)"
      },
      {
        "day": 3,
        "title": "호이안 올드타운·바나힐·골프 자유 일정 ➔ 빌라 휴식",
        "description": "단독 렌터카 연계로 바나힐·오행산·호이안 또는 다낭 골프 라운딩을 즐긴 후 빌라로 돌아와 우리끼리의 오붓한 시간을 보냅니다.",
        "meal": "자유식",
        "hotel": "마루블 가든 6베드룸 풀빌라 (3박 추천)"
      },
      {
        "day": 4,
        "title": "여유로운 모닝 타임 ➔ 11:00 체크아웃(차량 짐 보관) ➔ 한시장 쇼핑·스파 ➔ 늦은 밤 공항 출국",
        "description": "11:00 체크아웃 후 전용 차량에 짐을 싣고 롯데마트·한시장 쇼핑, 해산물 석식 및 90분 아로마 스파(샤워 완비) 후 밤 비행기로 출발합니다.",
        "meal": "자유식",
        "hotel": "기내 1박 (심야 귀국 연계 추천)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "airbnbUrl": "https://www.airbnb.co.kr/rooms/1596807485988738548",
    "googleMapUrl": "https://maps.google.com/?q=23+Che+Lan+Vien+Ngu+Hanh+Son+Da+Nang",
    "address": "23 Chế Lan Viên, Ngũ Hành Sơn, Đà Nẵng 550000 베트남",
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-danang-villa-pearl-10bed",
    "title": "[다낭/대저택풀빌라] 펄 리트리트(Pearl Retreat) 미케비치 10베드룸 웅장한 빌라",
    "subTitle": "선짜군 미케비치 도보 1분 · 침실 10개/침대 11개/욕실 10개 · 전용 사우나 & 인피니티 풀",
    "category": "풀빌라",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 1247000,
    "priceVND": 20993266,
    "duration": "1박 기준 (연박 가능 · 3박 5일 심야항공 추천)",
    "imageUrl": "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/ef25966e-087b-45bb-95ff-a510b9267b3b.jpeg",
    "additionalImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/49f70ab8-cb13-452e-b2c0-8abada9cf148.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/2e0b187b-b39f-4814-97ec-d1190f69e3c3.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/0755c7bb-8106-40bb-a904-e01f1a89d1e9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/1c063d3c-551e-416a-be9f-38ff5ce059e1.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/e71561ce-aa87-4f04-a7f1-2cbd1c795cd9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/a7c06c2c-a71a-44c9-a6c4-84c4ab46518c.jpeg"
    ],
    "galleryImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/49f70ab8-cb13-452e-b2c0-8abada9cf148.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/2e0b187b-b39f-4814-97ec-d1190f69e3c3.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/0755c7bb-8106-40bb-a904-e01f1a89d1e9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/1c063d3c-551e-416a-be9f-38ff5ce059e1.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/e71561ce-aa87-4f04-a7f1-2cbd1c795cd9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/a7c06c2c-a71a-44c9-a6c4-84c4ab46518c.jpeg"
    ],
    "rating": 4.98,
    "reviewCount": 47,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 현지 체크인"
    ],
    "tags": [
      "#다낭직영풀빌라",
      "#펄리트리트",
      "#10베드룸",
      "#대저택풀빌라",
      "#사우나완비",
      "#기업워크샵",
      "#대가족모임"
    ],
    "description": "미케 해변에서 도보 단 1분 거리에 위치한 다낭 최고 규모의 10베드룸 럭셔리 대저택 펄 리트리트(Pearl Retreat)입니다. 전 객실 개별 욕실을 갖춘 10개의 침실과 11개의 침대, 전용 사우나, 초대형 수영장, 카약 등을 완비하여 대가족, 기업 워크숍, 골프 동호회 등 대규모 단체 여행객에게 비교할 수 없는 감동을 선사하며, 스마트 도어록을 통한 24시간 심야 체크인도 편리하게 가능합니다.",
    "included": [
      "펄 리트리트 10베드룸 초대형 독채 대저택 전체 단독 사용",
      "대형 프라이빗 수영장 & 전용 사우나 시설",
      "카약 및 해변 액티비티 장비",
      "초대형 다이닝 룸 & 풀옵션 대형 주방",
      "스마트 도어록 & 보안 시스템 (24시 심야 도착 입실 가능)",
      "호스트 24시간 실시간 케어 및 가이드·단독 리무진 연계"
    ],
    "excluded": [
      "개인 경비 및 식사비",
      "항공권"
    ],
    "villaSpecs": {
      "villaName": "다낭 펄 리트리트 (Pearl Retreat Luxury Villa)",
      "structureDescription": "침실 10개 + 침대 11개 + 욕실 10개 + 전용 사우나 + 대형 인피니티 풀 + 초대형 거실",
      "bedrooms": 10,
      "bathrooms": 10,
      "beds": "침대 11개 (킹/더블 침대)",
      "maxOccupancy": 24,
      "standardOccupancy": 16,
      "privatePool": true,
      "oceanView": true,
      "areaSqm": 750,
      "floors": 4,
      "address": "Sơn Trà, Đà Nẵng, 베트남 (미케비치 도보 1분)",
      "googleMapUrl": "https://maps.google.com/?q=Son+Tra+Da+Nang",
      "airbnbUrl": "https://www.airbnb.co.kr/rooms/1470661871888779964",
      "amenities": [
        "초대형 프라이빗 수영장",
        "전용 프라이빗 사우나",
        "미케비치 도보 1분 해변 접근성",
        "카약 및 레저 장비",
        "풀옵션 대형 주방 & 단체 다이닝 룸",
        "각 방별 독립 욕실 10개 완비",
        "스마트 도어록 & 셀프 체크인",
        "초고속 Wi-Fi & 스마트 TV"
      ],
      "checkInTime": "15:00 (심야 항공 도착 24시 스마트 도어록 입실 가능)",
      "checkOutTime": "11:00",
      "breakfastIncluded": false,
      "hostLanguage": "한국어 / 베트남어 / 영어 (24시간 카카오톡 실시간 상담)"
    },
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 스마트 도어록 24시 심야 체크인 & 숙면",
        "description": "한국 저녁 출발 후 늦은 밤 다낭 도착 시 대가족·골프단체 단독 리무진으로 미케비치 도보 1분 펄 리트리트 직행, 스마트 도어록으로 편리하게 입실해 숙면합니다. (1박 기준 요금)",
        "meal": "기내식 또는 자유식",
        "hotel": "펄 리트리트 10베드룸 대저택 (1박 추천)"
      },
      {
        "day": 2,
        "title": "미케비치 아침 산책 & 카약 · 대형 인피니티 풀 수영 ➔ 전용 사우나 & 단체 만찬",
        "description": "조식 후 해변 카약과 초대형 수영장을 즐기고 빌라 내 전용 사우나로 피로를 푼 뒤 초대형 다이닝 룸에서 단체 만찬을 즐깁니다.",
        "meal": "자유식",
        "hotel": "펄 리트리트 10베드룸 대저택 (2박 추천)"
      },
      {
        "day": 3,
        "title": "다낭 골프 라운딩 / 바나힐·호이안 단체 투어 ➔ 빌라 BBQ 파티",
        "description": "맞춤 전용 차량으로 골프 또는 관광 일정을 소화한 후 대저택으로 돌아와 프라이빗 워크숍·가족 파티를 진행합니다.",
        "meal": "자유식",
        "hotel": "펄 리트리트 10베드룸 대저택 (3박 추천)"
      },
      {
        "day": 4,
        "title": "모닝 휴식 ➔ 11:00 체크아웃(전용 차량 짐 보관) ➔ 시내 쇼핑·전신 스파 ➔ 늦은 밤 공항 출국",
        "description": "체크아웃 후 단체 차량에 캐리어·골프백을 싣고 시내 쇼핑과 90분 아로마 스파(샤워 완비), 해산물 회식 후 밤 항공편으로 출발합니다.",
        "meal": "자유식",
        "hotel": "기내 1박 (심야 귀국 연계 추천)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "airbnbUrl": "https://www.airbnb.co.kr/rooms/1470661871888779964",
    "googleMapUrl": "https://maps.google.com/?q=Son+Tra+Da+Nang",
    "address": "Sơn Trà, Đà Nẵng, 베트남 (미케비치 도보 1분)",
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-danang-villa-napoli-12bed",
    "title": "[다낭/슈퍼캐슬풀빌라] 나폴리 캐슬(Napoli Castle) 12베드룸 초대형 슈퍼 빌라",
    "subTitle": "만타이 해변 오션뷰 파노라마 · 침실 12개/침대 16개/욕실 13개 · 다낭 최대 규모 슈퍼 럭셔리",
    "category": "풀빌라",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 1503000,
    "priceVND": 25303030,
    "duration": "1박 기준 (연박 가능 · 3박 5일 심야항공 추천)",
    "imageUrl": "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/baf84951-c9a1-44e8-8ff4-759f41e41414.jpeg",
    "additionalImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/e5f3aabc-433d-49ed-a677-b7ce082fab1f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/b9d2541c-1a37-47c9-a056-1acdb11f9597.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/0f2fa835-02c5-4b57-b8ce-76fe2e06ee35.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/b23ca873-612c-45ac-8f62-dbc2bb7a9741.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/05315fb8-b5f5-4c3d-8db7-75b8bc464635.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/6ff7c5f9-ee7e-4474-beb5-9255b85e584a.jpeg"
    ],
    "galleryImages": [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/e5f3aabc-433d-49ed-a677-b7ce082fab1f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/b9d2541c-1a37-47c9-a056-1acdb11f9597.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/0f2fa835-02c5-4b57-b8ce-76fe2e06ee35.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/b23ca873-612c-45ac-8f62-dbc2bb7a9741.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/05315fb8-b5f5-4c3d-8db7-75b8bc464635.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/6ff7c5f9-ee7e-4474-beb5-9255b85e584a.jpeg"
    ],
    "rating": 4.94,
    "reviewCount": 18,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 현지 체크인"
    ],
    "tags": [
      "#다낭직영풀빌라",
      "#나폴리캐슬",
      "#12베드룸",
      "#다낭최대규모",
      "#슈퍼빌라",
      "#초대형파티",
      "#골프단체"
    ],
    "description": "다낭 해안의 환상적인 바다 전망을 품은 다낭 최대 규모의 최고급 슈퍼 빌라 나폴리 캐슬(Napoli Castle)입니다. 아침에 창문을 열면 미케와 만타이 해변의 황홀한 일출과 시원한 바닷바람이 펼쳐집니다. 12개의 럭셔리 침실과 16개의 침대, 13개의 욕실, 초대형 프라이빗 수영장, 야외 다이닝과 바비큐 공간까지 갖추어 대가족·기업·골프 단체의 24시간 심야 도착 입실 및 심야 공항 샌딩 연계까지 완벽 지원합니다.",
    "included": [
      "나폴리 캐슬 12베드룸 최고급 대저택 독채 전체 단독 사용",
      "초대형 프라이빗 인피니티 수영장",
      "만타이 & 미케비치 파노라마 오션뷰 조망",
      "13개 전용 욕실 & 16개 편안한 침대",
      "대규모 그룹을 위한 최고급 주방 & 야외 BBQ 다이닝 공간",
      "호스트 24시간 실시간 심야 체크인 케어 및 전담 상담 지원"
    ],
    "excluded": [
      "개인 경비 및 식사비",
      "항공권"
    ],
    "villaSpecs": {
      "villaName": "다낭 나폴리 캐슬 (Napoli Castle Super Villa)",
      "structureDescription": "침실 12개 + 침대 16개 + 욕실 13개 + 초대형 오션뷰 수영장 + 웅장한 대연회장 거실",
      "bedrooms": 12,
      "bathrooms": 13,
      "beds": "침대 16개 (킹/퀸/더블)",
      "maxOccupancy": 30,
      "standardOccupancy": 20,
      "privatePool": true,
      "oceanView": true,
      "areaSqm": 950,
      "floors": 4,
      "address": "Mân Thái, Sơn Trà, Đà Nẵng, 베트남 (만타이 해안)",
      "googleMapUrl": "https://maps.google.com/?q=Man+Thai+Son+Tra+Da+Nang",
      "airbnbUrl": "https://www.airbnb.co.kr/rooms/1622142057449951853",
      "amenities": [
        "다낭 최대 규모 초대형 수영장",
        "파노라마 오션뷰 테라스 & 선베드",
        "야외 대형 바비큐(BBQ) 공간",
        "독립 욕실 13개 완비",
        "대형 키친 및 풀옵션 조리시설",
        "스마트 TV & 초고속 와이파이",
        "전 구역 에어컨 완비",
        "호스트 실시간 한국어 케어"
      ],
      "checkInTime": "15:00 (심야 항공 도착 24시 실시간 체크인 지원)",
      "checkOutTime": "11:00",
      "breakfastIncluded": false,
      "hostLanguage": "한국어 / 베트남어 / 영어 (24시간 카카오톡 실시간 상담)"
    },
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 24시 대저택 심야 체크인 & 숙면",
        "description": "한국 저녁 항공편 출발 후 늦은 밤 다낭 도착. 전용 대형 버스로 만타이 해변 슈퍼빌라로 이동해 24시 실시간 호스트 케어로 즉시 입실 및 숙면합니다. (1박 기준 요금)",
        "meal": "기내식 또는 자유식",
        "hotel": "나폴리 캐슬 12베드룸 슈퍼빌라 (1박 추천)"
      },
      {
        "day": 2,
        "title": "만타이·미케비치 오션뷰 일출 감상 ➔ 초대형 수영장 휴식 · 대규모 야외 BBQ 만찬",
        "description": "파노라마 오션뷰 테라스에서 바다 일출과 조식을 즐기고, 초대형 인피니티 풀 수영 및 대규모 연회 다이닝을 만끽합니다.",
        "meal": "자유식",
        "hotel": "나폴리 캐슬 12베드룸 슈퍼빌라 (2박 추천)"
      },
      {
        "day": 3,
        "title": "골프·바나힐·호이안 맞춤형 단체 일정 ➔ 빌라 귀환 프라이빗 파티",
        "description": "맞춤 차량으로 골프 라운딩 또는 호이안·바나힐 단체 투어를 즐긴 뒤 웅장한 대저택에서 편안한 휴식과 파티를 보냅니다.",
        "meal": "자유식",
        "hotel": "나폴리 캐슬 12베드룸 슈퍼빌라 (3박 추천)"
      },
      {
        "day": 4,
        "title": "여유로운 모닝 타임 ➔ 11:00 체크아웃(전용 차량 짐 보관) ➔ 시내 투어·VIP 스파 ➔ 늦은 밤 출국",
        "description": "체크아웃 후 전용 차량에 수하물을 싣고 한시장 쇼핑, 해산물 회식, 90분 VIP 스파(샤워 가능) 후 22:00 다낭 공항으로 이동해 귀국편에 탑승합니다.",
        "meal": "자유식",
        "hotel": "기내 1박 (심야 귀국 연계 추천)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 한국 공항에 도착합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "airbnbUrl": "https://www.airbnb.co.kr/rooms/1622142057449951853",
    "googleMapUrl": "https://maps.google.com/?q=Man+Thai+Son+Tra+Da+Nang",
    "address": "Mân Thái, Sơn Trà, Đà Nẵng, 베트남 (만타이 해안)",
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-1787849206215",
    "title": "[다낭/독채풀빌라] 미케비치 시그니처 4베드룸 럭셔리 풀빌라",
    "subTitle": "전용 대형 프라이빗 수영장 + 24시간 버틀러 + 매일 전신 마사지 90분 + 단독 차량 & 가이드 올포함",
    "category": "풀빌라",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 347000,
    "priceVND": 5929185,
    "duration": "1박 기준 (연박 가능 · 3박 5일 심야항공 추천)",
    "imageUrl": "/images/villa_danang_mykhe_6bed.jpg",
    "additionalImages": [
      "/images/villa_danang_mykhe_6bed.jpg",
      "/images/vietnam_beach_villa.jpg",
      "/images/vietnam_city_villa.jpg",
      "/images/mykhe_beach.jpg",
      "/images/golf_stay_play_resort.jpg",
      "/images/danang_city_dragon.jpg"
    ],
    "rating": 5,
    "reviewCount": 94,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 15,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "청주"
    ],
    "tags": [
      "#다낭풀빌라",
      "#독채풀빌라",
      "#오션뷰",
      "#가족여행",
      "#프라이빗수영장",
      "#바비큐파티"
    ],
    "description": "다낭 최고급 미케비치 해변 인근에 위치한 4베드룸 시그니처 럭셔리 단독 풀빌라입니다. 다른 투숙객 없이 오직 우리 가족과 일행만을 위한 넓은 정원, 프라이빗 인피니티 풀, 풀사이드 바비큐 파티와 24시간 호스트 심야 체크인·체크아웃 투어 연계를 누려보세요.",
    "included": [
      "미케비치 시그니처 4베드룸 럭셔리 독채 풀빌라 (단독 사용)",
      "프라이빗 전용 수영장 & 야외 바비큐(BBQ) 그릴",
      "풀옵션 주방, 세탁기/건조기 & 초고속 Wi-Fi",
      "24시간 카카오톡 실시간 응대 및 심야 체크인 지원"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권"
    ],
    "villaSpecs": {
      "villaName": "다낭 미케비치 시그니처 빌라",
      "structureDescription": "마스터룸 2실 + 패밀리룸 1실 + 트윈룸 1실 (총 4객실 / 독립 욕실 4개 + 대형 거실 + 키친)",
      "bedrooms": 4,
      "bathrooms": 4,
      "beds": "킹베드 3개 + 싱글베드 2개",
      "maxOccupancy": 10,
      "standardOccupancy": 8,
      "privatePool": true,
      "oceanView": false,
      "areaSqm": 420,
      "floors": 2,
      "address": "23 Chế Lan Viên, Ngũ Hành Sơn, Đà Nẵng 550000 베트남",
      "googleMapUrl": "https://maps.google.com/?q=23+Che+Lan+Vien+Ngu+Hanh+Son+Da+Nang",
      "amenities": [
        "프라이빗 전용 수영장",
        "넓은 거실 & 소파",
        "풀옵션 주방 & 다이닝 룸",
        "프라이빗 잔디 정원",
        "야외 바비큐(BBQ) 그릴 시설",
        "스마트 TV & 넷플릭스",
        "24시간 전담 호스트 케어",
        "세탁기 & 건조기",
        "초고속 무료 Wi-Fi"
      ],
      "checkInTime": "14:00 (심야 항공 도착 24시 실시간 체크인 지원)",
      "checkOutTime": "11:00",
      "breakfastIncluded": false,
      "airbnbUrl": "https://www.airbnb.co.kr/rooms/1596807485988738548?adults=8&search_mode=regular_search&source_impression_id=p3_1773058617_P3xK6pEU9aoIJDMS&previous_page_section_name=1000&federated_search_id=a2420d66-c7ca-4754-98c4-1f72afdd15e6&guests=1&check_in=2026-10-13&check_out=2026-10-14",
      "hostLanguage": "한국어 / 베트남어 지원 (24시간 카카오톡 실시간 응대)"
    },
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 24시 풀빌라 심야 체크인 & 숙면",
        "description": "한국 저녁 출발 후 늦은 밤 다낭 공항 도착. 단독 픽업 차량으로 미케비치 풀빌라에 도착해 24시 호스트 안내로 즉시 체크인하고 숙면합니다. (1박 기준 요금)",
        "meal": "기내식 또는 자유식",
        "hotel": "미케비치 시그니처 4베드룸 풀빌라 (1박 추천)"
      },
      {
        "day": 2,
        "title": "프라이빗 수영장 물놀이 & 미케비치 산책 ➔ 풀사이드 야외 BBQ 파티",
        "description": "오전 전용 수영장에서 물놀이와 휴식을 취하고, 미케비치 로컬 맛집·카페 탐방 후 저녁엔 정원에서 프라이빗 바비큐 파티를 즐깁니다.",
        "meal": "자유식",
        "hotel": "미케비치 시그니처 4베드룸 풀빌라 (2박 추천)"
      },
      {
        "day": 3,
        "title": "바나힐·호이안 근교 자유 투어(전용 차량 연계 가능) ➔ 빌라 휴식",
        "description": "단독 렌터카를 이용해 바나힐 골든브릿지나 호이안 풍등 야경을 관람하고 빌라에서 여유롭게 휴식합니다.",
        "meal": "자유식",
        "hotel": "미케비치 시그니처 4베드룸 풀빌라 (3박 추천)"
      },
      {
        "day": 4,
        "title": "모닝 수영 ➔ 11:00 체크아웃(전용 차량 짐 보관) ➔ 시내 쇼핑·90분 스파 ➔ 늦은 밤 공항 출국",
        "description": "체크아웃 후 전용 차량에 짐을 싣고 한시장·롯데마트 쇼핑과 90분 VIP 전신 스파(샤워 가능) 후 밤 비행기로 다낭 공항을 출발합니다.",
        "meal": "자유식",
        "hotel": "기내 1박 (심야 귀국 연계 추천)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "createdAt": "2026-08-27T16:46:46.215Z",
    "airbnbUrl": "https://www.airbnb.co.kr/rooms/1596807485988738548?adults=8&search_mode=regular_search&source_impression_id=p3_1773058617_P3xK6pEU9aoIJDMS&previous_page_section_name=1000&federated_search_id=a2420d66-c7ca-4754-98c4-1f72afdd15e6&guests=1&check_in=2026-10-13&check_out=2026-10-14",
    "googleMapUrl": "https://maps.google.com/?q=23+Che+Lan+Vien+Ngu+Hanh+Son+Da+Nang",
    "address": "23 Chế Lan Viên, Ngũ Hành Sơn, Đà Nẵng 550000 베트남",
    "updatedAt": "2026-12-08T18:00:00.000Z",
    "galleryImages": [
      "/images/villa_danang_mykhe_6bed.jpg",
      "/images/vietnam_beach_villa.jpg",
      "/images/vietnam_city_villa.jpg",
      "/images/mykhe_beach.jpg",
      "/images/golf_stay_play_resort.jpg",
      "/images/danang_city_dragon.jpg"
    ]
  },
  {
    "id": "prod-north-vntravel-hagiang-babe-5d4n",
    "title": "[하장/동북부일주] 하장 카르스트 고원 · 반족 폭포 · 팍보 동굴 · 바베 호수 4박 6일 (기내 1박)",
    "subTitle": "한국인 야간비행 맞춤 4박 6일! 유네스코 동반 고원 · 아시아 최대 국경 반족 폭포 · 바베 호수 국립공원 대자연 일주",
    "category": "자유여행",
    "region": "북부",
    "city": "하장",
    "priceKRW": 871000,
    "priceVND": 14910000,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/bangioc.jpg",
    "additionalImages": [
      "/images/bangioc.jpg",
      "/images/hagiang.jpg",
      "/images/cao_bang_bangioc_1787098400108.jpg",
      "/images/ha_giang_mapileng_1787098378307.jpg",
      "/images/hanoi_lake_view.jpg"
    ],
    "galleryImages": [
      "/images/bangioc.jpg",
      "/images/hagiang.jpg",
      "/images/cao_bang_bangioc_1787098400108.jpg",
      "/images/ha_giang_mapileng_1787098378307.jpg",
      "/images/hanoi_lake_view.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 38,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 5,
    "departureCities": [
      "인천",
      "부산",
      "하노이 노이바이 국제공항",
      "하노이 시내 호텔"
    ],
    "tags": [
      "#하장루프",
      "#동반고원",
      "#반족폭포",
      "#바베호수",
      "#유네스코지질공원",
      "#대자연트레킹",
      "#4박6일",
      "#야간비행맞춤"
    ],
    "description": "한국 출발 저녁 비행기(1일차 늦은 밤 하노이 노이바이 공항 도착 ➔ 5일차 바베 호수 후 하노이 귀환·심야 출국 ➔ 6일차 이른 아침 한국 도착) 스케줄에 맞춰 설계한 북동부 대자연 일주 4박 6일 명작 코스입니다. 유네스코 동반 카르스트 고원, 마피랭 패스·뇨퀘 강 협곡, 아시아 최대 국경 반족 폭포, 에메랄드빛 바베 호수 국립공원을 여유롭게 순회합니다.",
    "highlights": [
      "한국인 야간 비행 스케줄 최적화 (첫날 심야 공항 픽업·호텔 숙면 + 마지막 날 저녁 식사 후 심야 공항 샌딩)",
      "유네스코 세계지질공원 동반(Đồng Văn) 카르스트 암석 고원 & 꽌바 천국의 문 탐방",
      "베트남-중국 국경 아시아 최대 규모 반족 폭포(Thác Bản Giốc) & 응우옴응아오 동굴",
      "에메랄드빛 바베 국립공원 모터보트 유람 & 전설의 마피랭 패스 · 뇨퀘강 협곡 조망",
      "역사의 숨결이 깃든 팍보 동굴(Hang Pác Bó) 및 레닌 시내 산책"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "대자연 힐링 & 유네스코 헤리티지 일주",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩 포함)",
      "일정표 내 명시된 4박 호텔/에코 롯지 (2인 1실 기준)",
      "일정표에 포함된 식사 (호텔 조식, 현지 특식, 바베 호수 특식 등)",
      "일정 내 모든 관광지 입장료 (반족 폭포 뗏목, 바베 모터보트, 뇨퀘강 보트, 동굴 입장권 등 포함)",
      "생수(1일 1인 500ml) 및 물티슈 제공",
      "신짜오투어 전담 현지 가이드 및 한국어 상담 실시간 케어",
      "베트남 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 (세탁비, 음료/주류, 개인 기호품 등)",
      "국제선 항공권 (필요 시 신짜오투어 항공권 발권 대행 가능)",
      "가이드 및 기사 매너팁",
      "부가세(VAT)",
      "뇨퀘강 보트/카약 선택 탑승 (약 120,000 VND / 희망 시 현장 지불)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "인천/부산 저녁 항공편 출발 후 늦은 밤(21:30~00:30) 하노이 노이바이 국제공항에 도착합니다. 입국장 앞 전담 가이드·기사 미팅 후 하노이 호텔로 바로 이동해 체크인하고 다음날 장거리 여행을 위해 푹 숙면합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 3~4성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 출발 · 하장 Km 0 · 꽌바 천국의 문 · 쌍둥이 산 · 동반 고원",
        "description": "이른 조식 후 전용 리무진으로 하장으로 출발해 뚜옌꽝 로컬 중식과 '행복의 도로 Km 0' 기념비를 거칩니다. 이어 동반 카르스트 고원에 진입해 꽌바 천국의 문, 쌍둥이 요정산, 룽깜 몽족마을 및 흐몽족 왕궁을 방문하고 동반에 도착합니다.",
        "meal": "조식: 호텔식 / 중식: 뚜옌꽝 현지식 / 석식: 동반 흑염소 요리",
        "hotel": "동반 고원 3성급 호텔 (2박)"
      },
      {
        "day": 3,
        "title": "마피랭 패스 파노라마 · 뇨퀘 강 협곡 · 팍보 동굴 · 까오방",
        "description": "조식 후 해발 1,500m '마피랭 패스' 드라이브와 옥빛 뇨퀘강 협곡 보트 조망 후 까오방으로 이동해 팍보(Pác Bó) 역사 유적지 및 청록빛 레닌 시내를 산책합니다.",
        "meal": "조식: 호텔식 / 중식: 메오박 로컬식 / 석식: 까오방 특식",
        "hotel": "까오방 시내 3성급 호텔 (3박)"
      },
      {
        "day": 4,
        "title": "까오방 · 웅장한 반족 폭포 · 응우옴응아오 동굴 · 바베 호수 국립공원",
        "description": "조식 후 베트남-중국 국경 반족 폭포 대나무 뗏목 유람과 응우옴응아오 동굴을 탐험한 뒤, 오후에 바베 호수 국립공원 에코 롯지에 체크인하고 전통 민속 공연과 특식을 즐깁니다.",
        "meal": "조식: 호텔식 / 중식: 폭포 전망 현지식 / 석식: 바베 호수 민물 생선 & 산채식",
        "hotel": "바베 호수 친환경 에코 롯지/호텔 (4박)"
      },
      {
        "day": 5,
        "title": "체크아웃 · 바베 호수 모터보트 · 안마 사원 ➔ 하노이 복귀·만찬 ➔ 늦은 밤 공항 출발",
        "description": "아침 체크아웃(짐 전용 차량 보관) 후 바베 호수 모터보트로 안마 사원과 푸옹 동굴을 순회합니다. 중식 후 타이응우옌 차밭을 거쳐 하노이로 돌아와 저녁 특식 및 90분 발/전신 마사지로 여독을 푼 뒤 22:00 노이바이 국제공항에서 심야 귀국편에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 타이응우옌 특식 / 석식: 하노이 로컬 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 6,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내에서 숙면 후 이른 아침(06:00~08:30) 인천 또는 부산 공항에 도착하여 소중한 대자연의 추억과 함께 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-north-vntravel-hagiang-nhoque-4d3n",
    "title": "[하장/대자연] 하장 카르스트 고원 · 동반 구시가지 · 마피랭 패스 & 뇨퀘 강 보트 3박 5일 (기내 1박)",
    "subTitle": "한국인 야간비행 맞춤 3박 5일! 해발 1,500m 마피랭 고개 · 뇨퀘강 협곡 크루즈 · 몽족 왕궁 · 하노이 체크아웃 투어",
    "category": "자유여행",
    "region": "북부",
    "city": "하장",
    "priceKRW": 665000,
    "priceVND": 11370000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/ha_giang_mapileng_1787098378307.jpg",
    "additionalImages": [
      "/images/ha_giang_mapileng_1787098378307.jpg",
      "/images/hagiang.jpg",
      "/images/bangioc.jpg",
      "/images/sapa_fansipan.jpg",
      "/images/hanoi_the_huc.jpg"
    ],
    "galleryImages": [
      "/images/ha_giang_mapileng_1787098378307.jpg",
      "/images/hagiang.jpg",
      "/images/bangioc.jpg",
      "/images/sapa_fansipan.jpg",
      "/images/hanoi_the_huc.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 42,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "하노이 노이바이 국제공항",
      "하노이 구시가지 호텔"
    ],
    "tags": [
      "#하장투어",
      "#마피랭패스",
      "#뇨퀘강보트",
      "#동반지질공원",
      "#흐몽족궁전",
      "#3박5일",
      "#야간비행맞춤"
    ],
    "description": "한국 출발 밤 비행기(1일차 늦은 밤 하노이 공항 도착 ➔ 4일차 체크아웃·하노이 명소·마사지·만찬 후 심야 귀국 ➔ 5일차 새벽 한국 도착)에 맞춘 하장 핵심 정복 3박 5일 투어입니다. 마피랭 패스와 뇨퀘강 협곡 보트, 동반 고원 야시장과 흐몽족 왕궁을 무리 없이 편안히 완주합니다.",
    "highlights": [
      "한국인 야간 비행 3박 5일 최적화 (첫날 심야 공항 픽업·호텔 숙면 + 마지막 날 마사지·식사 후 심야 공항 샌딩)",
      "세계 10대 절경 드라이브 코스 마피랭(Mã Pí Lèng) 고갯길 파노라마",
      "뇨퀘 강(Sông Nho Quế) 옥빛 수로 모터보트 협곡 유람 포함",
      "꽌바 천국의 문 · 룽깜 마을 & 흐몽족 왕 저택 · 동반 구시가지 야시장",
      "마지막 날 12시 체크아웃 투어 (호안끼엠 · 성요셉성당 · 동쑤언 시장 · 스파)"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "모험 & 고원 협곡 비경 탐방",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩)",
      "일정표 내 명시된 3박 호텔 (2인 1실 기준)",
      "일정표에 포함된 식사 (호텔 조식, 현지 특식, 하노이 분짜·쌀국수 만찬 등)",
      "일정 내 모든 관광지 입장료 및 뇨퀘강 보트 승선권 포함",
      "생수(1일 1인 500ml) 및 물티슈 제공",
      "신짜오투어 전담 현지 가이드 및 한국어 상담 실시간 케어",
      "베트남 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 (세탁비, 음료/주류, 개인 기호품 등)",
      "국제선 항공권 (필요 시 신짜오투어 항공권 발권 대행 가능)",
      "가이드 및 기사 매너팁",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "인천/부산 저녁 항공편 출발 후 늦은 밤 하노이 노이바이 공항 도착. 전담 가이드·기사 미팅 후 하노이 시내 호텔로 이동해 빠르게 체크인하고 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 3성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 출발 · 하장 Km 0 · 꽌바 천국의 문 · 흐몽왕 궁전 · 동반 야시장",
        "description": "호텔 조식 후 하장으로 이동해 '행복의 도로 Km 0' 기념비 및 꽌바 천국의 문·쌍둥이 요정산을 관람합니다. 룽깜 몽족 마을과 100년 된 흐몽족 왕궁을 견학한 후 동반 구시가지에서 전통 전골 만찬 및 야시장 산책을 즐깁니다.",
        "meal": "조식: 호텔식 / 중식: 뚜옌꽝 현지식 / 석식: 동반 전통 전골요리",
        "hotel": "동반 3성급 호텔 (2박)"
      },
      {
        "day": 3,
        "title": "동반 · 마피랭 패스 조망 · 뇨퀘 강 협곡 보트 · 하노이 귀환",
        "description": "조식 후 해발 1,500m 마피랭 고갯길에서 투암 협곡을 조망하고, 뇨퀘 강 보트를 타고 에메랄드빛 수면을 가릅니다. 메오박과 뚜옌꽝을 거쳐 하노이로 돌아와 저녁 만찬 후 투숙합니다.",
        "meal": "조식: 호텔식 / 중식: 메오박 현지식 / 석식: 하노이 특식",
        "hotel": "하노이 시내 호텔 (3박)"
      },
      {
        "day": 4,
        "title": "체크아웃 투어 · 호안끼엠 · 동쑤언 시장 · 90분 스파 · 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 12:00 체크아웃(전용 차량 짐 보관). 호안끼엠 호수, 성요셉 성당, 36거리 및 동쑤언 시장을 둘러보고 기념품을 쇼핑합니다. 90분 피로회복 스파(샤워 가능)와 분짜·쌀국수 만찬을 즐긴 뒤 22:00 노이바이 국제공항에서 심야 귀국편에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 하노이 전통 분짜 / 석식: 하노이 로컬 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 인천 또는 부산 공항 도착 및 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-north-vntravel-halong-cruise-4d3n",
    "title": "[하롱베이/크루즈1박] 하노이 시티 & 하롱베이 럭셔리 크루즈 선상 1박 3박 5일 (기내 1박)",
    "subTitle": "한국인 야간비행 맞춤 3박 5일! 유네스코 하롱베이 선상 숙박 · 승솟 동굴 카약 · 하노이 헤리티지 체크아웃 투어",
    "category": "자유여행",
    "region": "북부",
    "city": "하롱베이",
    "priceKRW": 723000,
    "priceVND": 12350000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/halong_cruise.jpg",
    "additionalImages": [
      "/images/halong_cruise.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/hanoi_lake_view.jpg",
      "/images/hanoi_the_huc.jpg",
      "/images/ninhbinh_hangmua.jpg"
    ],
    "galleryImages": [
      "/images/halong_cruise.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/hanoi_lake_view.jpg",
      "/images/hanoi_the_huc.jpg",
      "/images/ninhbinh_hangmua.jpg"
    ],
    "rating": 5,
    "reviewCount": 56,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 15,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "하노이 노이바이 국제공항"
    ],
    "tags": [
      "#하롱베이크루즈",
      "#선상1박",
      "#하노이시티투어",
      "#승솟동굴",
      "#카약체험",
      "#3박5일",
      "#야간비행맞춤"
    ],
    "description": "한국 밤 비행 스케줄(1일차 늦은 밤 하노이 도착 ➔ 2일차 크루즈 1박 ➔ 4일차 체크아웃 투어·스파·식사 후 심야 귀국 ➔ 5일차 이른 아침 한국 도착)에 맞춘 하롱베이 럭셔리 크루즈 1박 패키지입니다. 승솟 동굴 탐험, 카약킹, 선셋 파티와 갈라 디너, 일출 타이치를 만끽하세요.",
    "highlights": [
      "한국인 야간 비행 3박 5일 최적화 (첫날 심야 픽업·숙면 + 마지막 날 12시 체크아웃 시티투어 & 심야 샌딩)",
      "하롱베이 선상 1박 럭셔리 크루즈 오션뷰 발코니 캐빈 숙박",
      "승솟 동굴 · 카약킹/밤부보트 · 선상 선셋 파티 & 해산물 갈라 디너 · 아침 타이치 강습",
      "하노이 쩐꾸옥 사원 · 호안끼엠 호수 · 문묘 · 36거리 야시장 탐방",
      "바딘 광장 · 호치민 묘소 & 한기둥 사원 · 동쑤언 시장 · 90분 VIP 스파"
    ],
    "vehicleInfo": "최신형 전용 리무진 & 하롱베이 럭셔리 크루즈선",
    "guideInfo": "신짜오투어 전담 가이드 & 크루즈 전문 스태프",
    "travelTheme": "선상 럭셔리 크루즈 & 헤리티지 힐링",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩 포함)",
      "하노이 4성급 2박 + 하롱베이 럭셔리 크루즈 선상 1박 (2인 1실 기준)",
      "일정표 내 전 일정 식사 (호텔·선상 조식, 선상 뷔페·갈라 디너, 분짜·특식 등)",
      "일정 내 모든 관광지 입장료 (크루즈 승선권, 승솟동굴, 티톱섬, 카약, 사원 입장료)",
      "생수(1일 1인 500ml) 및 물티슈 제공, 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국제선 항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "인천/부산 저녁 비행기 출발 후 늦은 밤 노이바이 공항에 도착합니다. 입국장 앞 전담 가이드 미팅 후 전용 리무진으로 시내 4성급 호텔로 바로 이동해 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 4성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 · 하롱베이 럭셔리 크루즈 승선 · 승솟 동굴 · 카약 & 선상 선셋 파티",
        "description": "조식 후 고속도로를 이용해 하롱베이 터미널로 이동해 크루즈에 승선합니다. 선상 뷔페 중식 후 승솟 동굴 탐험, 루온 동굴 카약킹을 즐기고 저녁에는 선셋 칵테일 파티, 해산물 갈라 디너와 오징어 밤낚시를 체험합니다.",
        "meal": "조식: 호텔식 / 중식: 선상 뷔페 / 석식: 선상 해산물 갈라 디너",
        "hotel": "하롱베이 럭셔리 크루즈 오션뷰 캐빈 (2박 · 선상 1박)"
      },
      {
        "day": 3,
        "title": "선상 일출 타이치 · 티톱 섬 전망대 · 하노이 귀환 · 쩐꾸옥 사원 · 호안끼엠 & 문묘",
        "description": "갑판 일출 타이치 후 티톱섬 360도 전망대에 오릅니다. 선상 브런치 후 하선해 하노이로 돌아와 1,500년 역사의 쩐꾸옥 사원, 호안끼엠 호수와 응옥선 사당, 문묘 및 36거리 야시장을 탐방합니다.",
        "meal": "조식: 선상 조식 & 브런치 / 석식: 하노이 전통 특식",
        "hotel": "하노이 시내 4성급 호텔 (3박)"
      },
      {
        "day": 4,
        "title": "12:00 체크아웃 투어 · 바딘 광장 · 호치민 묘소 · 동쑤언 시장 · 스파 ➔ 늦은 밤 공항 출발",
        "description": "여유로운 조식 후 12:00 체크아웃(전용 차량 짐 보관). 바딘 광장, 호치민 묘소·생가, 한기둥 사원 및 동쑤언 시장 쇼핑 후 분짜 정식과 90분 아로마 마사지(샤워 가능)를 마치고 22:00 노이바이 공항에서 심야 귀국편에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 하노이 분짜 정식 / 석식: 현지 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 인천 또는 부산 공항에 안전하게 도착합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-north-vntravel-trangan-halong-3d2n",
    "title": "[닌빈/하롱베이/핵심] 하노이 · 닌빈 짱안 생태 보트 · 바이딘 사원 · 하롱베이 2박 4일 (기내 1박)",
    "subTitle": "한국인 밤 비행 맞춤 알짜 2박 4일! 유네스코 짱안 나룻배 · 동양 최대 바이딘 사찰 · 하롱베이 유람선 & 하노이 시티투어",
    "category": "자유여행",
    "region": "북부",
    "city": "닌빈",
    "priceKRW": 498000,
    "priceVND": 8520000,
    "duration": "2박 4일 (기내 1박)",
    "imageUrl": "/images/ninhbinh_trangan.jpg",
    "additionalImages": [
      "/images/ninhbinh_trangan.jpg",
      "/images/ninhbinh_hangmua.jpg",
      "/images/halong_cruise.jpg",
      "/images/ninh_binh_trangan_1787098412494.jpg",
      "/images/hanoi_lake_view.jpg"
    ],
    "galleryImages": [
      "/images/ninhbinh_trangan.jpg",
      "/images/ninhbinh_hangmua.jpg",
      "/images/halong_cruise.jpg",
      "/images/ninh_binh_trangan_1787098412494.jpg",
      "/images/hanoi_lake_view.jpg"
    ],
    "rating": 4.8,
    "reviewCount": 29,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 5,
    "departureCities": [
      "인천",
      "부산",
      "하노이 노이바이 국제공항",
      "하노이 시내 호텔"
    ],
    "tags": [
      "#닌빈짱안",
      "#바이딘사원",
      "#하롱베이당일",
      "#2박4일",
      "#야간비행맞춤",
      "#가성비패키지",
      "#옌뜨성지"
    ],
    "description": "한국 출발 밤 비행기(1일차 늦은 밤 하노이 공항 도착 ➔ 2일차 닌빈·하롱베이 ➔ 3일차 하롱베이 유람선 후 하노이 시내·스파·만찬 & 심야 귀국 ➔ 4일차 새벽 한국 도착) 일정에 맞춘 단기 베스트셀러 2박 4일 코스입니다. 짱안 나룻배, 바이딘 대사원, 하롱베이 전용 유람선까지 알차게 즐깁니다.",
    "highlights": [
      "한국인 야간 비행 2박 4일 최적화 (첫날 심야 공항 픽업·숙면 + 마지막 날 하노이 시내 & 스파 후 심야 샌딩)",
      "영화 킹콩 촬영지 유네스코 세계유산 짱안 수로 나룻배 탐방",
      "500 나한상과 동양 최대 청동불상을 자랑하는 바이딘 대사원 전동차 관람",
      "하롱베이 전용선 승선 & 천궁동굴 & 선상 신선 해산물 중식",
      "천년고도 하노이 호안끼엠 호수 · 쩐꾸옥 사원 · 문묘 탐방"
    ],
    "vehicleInfo": "전용 에어컨 리무진 & 하롱베이 전용 유람선",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "북부 콤팩트 핵심 투어",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩 포함)",
      "일정표 내 명시된 2박 호텔 (2인 1실 기준)",
      "일정표에 포함된 식사 (호텔 조식, 닌빈 특식, 하롱베이 선상 해산물식, 하노이 만찬)",
      "모든 관광지 입장료 (하롱베이 유람선, 천궁동굴, 짱안 나룻배, 바이딘 전동차 포함)",
      "생수(1일 1인 500ml) 및 물티슈 제공, 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국제선 항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "인천/부산 저녁 비행기 출발 후 늦은 밤 하노이 노이바이 공항 도착. 전담 가이드 미팅 후 시내 호텔로 바로 이동해 체크인 및 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 3~4성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 · 닌빈 바이딘 대사원 · 짱안 생태 보트 투어 · 하롱베이",
        "description": "호텔 조식 후 닌빈으로 이동해 아시아 최대 청동 불상 바이딘 사원을 전동차로 관람하고 짱안 수로에서 나룻배 동굴 투어를 즐깁니다. 오후에 하롱베이로 이동해 해산물 석식 및 바이짜이 야시장을 산책합니다.",
        "meal": "조식: 호텔식 / 중식: 닌빈 염소고기 특식 / 석식: 하롱 해산물식",
        "hotel": "하롱베이 시내 4성급 호텔 (2박)"
      },
      {
        "day": 3,
        "title": "체크아웃 · 하롱베이 전용 유람선 · 천궁동굴 ➔ 하노이 쩐꾸옥 사원·호안끼엠·스파 ➔ 심야 공항 출발",
        "description": "체크아웃(짐 보관) 후 하롱베이 전용 유람선에 올라 투계바위와 천궁동굴을 탐험하고 선상 해산물 중식을 즐깁니다. 하선 후 옌뜨를 조망하며 하노이로 복귀해 쩐꾸옥 사원·호안끼엠 호수·문묘를 둘러보고, 하노이 만찬 및 90분 마사지(샤워 완비) 후 22:00 노이바이 공항에서 심야 귀국편에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 선상 신선 해산물식 / 석식: 하노이 특식",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 4,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-north-vntravel-hanoi-trangan-halong-4d3n",
    "title": "[북부헤리티지] 하노이 · 닌빈 짱안 · 바이딘 대사원 · 하롱베이 & 옌뜨 성지 3박 5일 (기내 1박)",
    "subTitle": "한국인 야간비행 맞춤 3박 5일! 유네스코 짱안 보트 · 하롱베이 전용선 · 옌뜨 선불교 성지 · 하노이 체크아웃 투어",
    "category": "자유여행",
    "region": "북부",
    "city": "하노이",
    "priceKRW": 676000,
    "priceVND": 11545000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/ninhbinh_hangmua.jpg",
    "additionalImages": [
      "/images/ninhbinh_hangmua.jpg",
      "/images/ninhbinh_panorama.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/ninhbinh_trangan.jpg",
      "/images/hanoi_the_huc.jpg"
    ],
    "galleryImages": [
      "/images/ninhbinh_hangmua.jpg",
      "/images/ninhbinh_panorama.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/ninhbinh_trangan.jpg",
      "/images/hanoi_the_huc.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 34,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 5,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "하노이 노이바이 국제공항"
    ],
    "tags": [
      "#하노이여행",
      "#짱안보트",
      "#바이딘사원",
      "#하롱베이유람선",
      "#옌뜨국립공원",
      "#3박5일",
      "#야간비행맞춤"
    ],
    "description": "한국 출발 밤 비행기 스케줄에 맞춰 설계한 정통 북부 헤리티지 3박 5일 패키지입니다. 첫날 늦은 밤 하노이 도착 즉시 호텔에서 푹 쉬고, 닌빈 짱안 나룻배, 하롱베이 전용 유람선·천궁동굴, 옌뜨 선불교 성지를 순회한 뒤 마지막 날 체크아웃 투어와 스파·만찬을 마치고 늦은 밤 공항에 탑승합니다.",
    "highlights": [
      "한국인 야간 비행 3박 5일 최적화 (첫날 심야 픽업·숙면 + 마지막 날 12시 체크아웃 시티투어 & 심야 샌딩)",
      "유네스코 세계문화유산 닌빈 짱안(Tràng An) 동굴 수로 나룻배",
      "동남아 최대 불교 성지 바이딘 대사원(Chùa Bái Đính) 전동차 투어",
      "하롱베이 기암괴석 순항 & 천궁동굴 & 신선 해산물 선상 중식",
      "베트남 선불교 발상지 옌뜨 영산 & 하노이 바딘 광장·호치민 생가·동쑤언 시장"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 하롱베이 전용선",
    "guideInfo": "신짜오투어 전담 가이드 (한국어 안내 지원)",
    "travelTheme": "역사 문화 & 자연유산 힐링",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩 포함)",
      "일정표 내 명시된 3박 4성급 호텔 (2인 1실 기준)",
      "일정표에 포함된 전 일정 식사 (호텔 조식, 닌빈 특식, 하롱베이 선상 해산물식, 하노이 만찬)",
      "일정 내 모든 관광지 입장료 (하롱베이 유람선, 짱안 나룻배, 바이딘 전동차, 옌뜨 입장료)",
      "생수(1일 1인 500ml) 및 물티슈, 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국제선 항공권",
      "옌뜨 케이블카 왕복 이용료 (약 280,000 VND / 선택 사항)",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "한국 저녁 항공편 출발 후 늦은 밤(21:30~00:30) 하노이 노이바이 공항 도착. 전용 리무진으로 시내 4성급 호텔 이동 및 체크인 후 숙면합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 4성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 · 닌빈 바이딘 대사원 · 짱안 나룻배 생태 투어 · 하롱베이",
        "description": "조식 후 닌빈으로 이동해 바이딘 사원의 500 나한 회랑을 전동차로 관람하고 짱안 수로를 따라 나룻배로 동굴을 통과합니다. 오후에 하롱베이로 이동해 해산물 석식 및 야경을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 닌빈 전통 흑염소식 / 석식: 하롱베이 해산물식",
        "hotel": "하롱베이 4성급 호텔 (2박)"
      },
      {
        "day": 3,
        "title": "하롱베이 전용 유람선 · 천궁동굴 · 옌뜨 불교 성지 · 하노이 귀환(호안끼엠·야시장)",
        "description": "전용 유람선에서 하롱베이 기암괴석과 천궁동굴을 관람하고 선상 해산물 중식을 만끽합니다. 하선 후 옌뜨 선불교 성지를 참배하고 하노이로 복귀해 호안끼엠 호수·문묘 및 36거리 야시장을 탐방합니다.",
        "meal": "조식: 호텔식 / 중식: 선상 해산물식 / 석식: 하노이 전통식",
        "hotel": "하노이 4성급 호텔 (3박)"
      },
      {
        "day": 4,
        "title": "12:00 체크아웃 투어 · 바딘 광장 · 호치민 묘소 · 동쑤언 시장 · 90분 스파 ➔ 심야 공항 출발",
        "description": "조식 후 12:00 체크아웃(전용 차량 짐 보관). 바딘 광장, 호치민 영묘, 한기둥 사원, 쩐꾸옥 사원을 순례하고 동쑤언 시장 쇼핑 후 90분 전신 스파(샤워 가능)와 쌀국수 만찬을 즐긴 뒤 22:00 노이바이 공항으로 샌딩합니다.",
        "meal": "조식: 호텔식 / 중식: 하노이 쌀국수 특식 / 석식: 하노이 로컬 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-north-vntravel-hanoi-halong-sapa-6d5n",
    "title": "[북부그랜드일주] 하노이 · 닌빈 짱안 · 하롱베이 · 옌뜨 · 고산 힐링 사파 & 판시판 5박 7일 (기내 1박)",
    "subTitle": "한국인 야간비행 맞춤 5박 7일! 하롱베이 · 닌빈 짱안 · 인도차이나 최고봉 판시판(3,143m) & 깟깟마을 완전정복",
    "category": "자유여행",
    "region": "북부",
    "city": "사파",
    "priceKRW": 1080000,
    "priceVND": 18475000,
    "duration": "5박 7일 (기내 1박)",
    "imageUrl": "/images/sapa_fansipan.jpg",
    "additionalImages": [
      "/images/sapa_fansipan.jpg",
      "/images/sapa_fansipan_clouds.jpg",
      "/images/sapa_fansipan_terraces_1786458401102.jpg",
      "/images/halong_cruise.jpg",
      "/images/ninhbinh_hangmua.jpg"
    ],
    "galleryImages": [
      "/images/sapa_fansipan.jpg",
      "/images/sapa_fansipan_clouds.jpg",
      "/images/sapa_fansipan_terraces_1786458401102.jpg",
      "/images/halong_cruise.jpg",
      "/images/ninhbinh_hangmua.jpg"
    ],
    "rating": 5,
    "reviewCount": 48,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "하노이 노이바이 국제공항"
    ],
    "tags": [
      "#사파여행",
      "#판시판케이블카",
      "#깟깟마을",
      "#하롱베이",
      "#닌빈짱안",
      "#5박7일",
      "#야간비행맞춤"
    ],
    "description": "한국 출발 밤 비행기 일정(첫날 밤 하노이 공항 도착 ➔ 하롱베이·닌빈·사파 판시판 완주 ➔ 마지막 날 체크아웃 하노이 시티투어 & 스파 후 심야 출국 ➔ 다음날 새벽 한국 도착)에 맞춘 궁극의 5박 7일 북부 그랜드 일주입니다.",
    "highlights": [
      "한국인 야간 비행 5박 7일 최적화 (심야 공항 픽업 숙면 + 마지막 날 하노이 시내·쇼핑·스파 후 심야 샌딩)",
      "해발 3,143m '인도차이나의 지붕' 판시판(Fansipan) 케이블카 정상 등정",
      "블랙 흐몽족 전통과 계단식 논이 펼쳐진 사파 깟깟(Cát Cát) 마을",
      "유네스코 하롱베이 전용선 크루즈 & 닌빈 짱안 나룻배 & 바이딘 대사원",
      "옌뜨 선불교 성지 & 하노이 바딘 광장 · 호치민 생가 · 동쑤언 시장"
    ],
    "vehicleInfo": "최신형 전용 리무진 & 하롱베이 전용 유람선",
    "guideInfo": "신짜오투어 전담 가이드 (한국어 안내 지원)",
    "travelTheme": "북부 대자연 완전정복 일주",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩 포함)",
      "일정표 내 명시된 5박 호텔 (2인 1실 기준)",
      "전 일정 식사 (호텔 조식, 닌빈 특식, 하롱베이 선상 해산물식, 사파 철갑상어 전골 등)",
      "일정 내 모든 관광지 입장료 (하롱베이 유람선, 짱안 나룻배, 바이딘 전동차, 깟깟마을 등)",
      "생수(1일 1인 500ml) 및 물티슈 제공, 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국제선 항공권",
      "판시판 케이블카 탑승권 (약 750,000~850,000 VND / 선택 사항)",
      "옌뜨 케이블카 탑승권 (약 280,000 VND / 선택 사항)",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "인천/부산 저녁 항공편 출발 후 늦은 밤 노이바이 공항에 도착해 전담 가이드 미팅 후 시내 4성급 호텔 체크인 및 편안히 숙면합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 4성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 · 닌빈 바이딘 사원 · 짱안 나룻배 동굴 투어 · 하롱베이",
        "description": "조식 후 닌빈으로 이동해 바이딘 사원을 전동차로 관람하고 짱안 수로 나룻배 투어를 즐깁니다. 오후에 하롱베이로 이동해 해산물 석식을 맛봅니다.",
        "meal": "조식: 호텔식 / 중식: 닌빈 특식 / 석식: 하롱베이 해산물식",
        "hotel": "하롱베이 4성급 호텔 (2박)"
      },
      {
        "day": 3,
        "title": "하롱베이 유람선 · 천궁동굴 · 옌뜨 성지 · 하노이 귀환",
        "description": "하롱베이 전용선으로 기암괴석과 천궁동굴을 탐험하고 선상 해산물 중식을 즐깁니다. 하선 후 옌뜨 성지를 거쳐 하노이로 돌아와 호안끼엠·야시장을 산책합니다.",
        "meal": "조식: 호텔식 / 중식: 선상 해산물식 / 석식: 하노이 전통식",
        "hotel": "하노이 4성급 호텔 (3박)"
      },
      {
        "day": 4,
        "title": "하노이 출발 · 라오까이 고속도로 · 사파 깟깟 소수민족 마을",
        "description": "고속도로를 달려 고산마을 사파에 도착 후 중식, 깟깟(Cát Cát) 마을 계단식 논과 폭포 트레킹 후 사파 야시장을 체험합니다.",
        "meal": "조식: 호텔식 / 중식: 사파 향토식 / 석식: 사파 철갑상어/연어 전골",
        "hotel": "사파 고산 전망 4성급 호텔 (4박)"
      },
      {
        "day": 5,
        "title": "사파 · 판시판 3,143m 정상 등정 · 라오까이 국경시장 · 하노이 복귀",
        "description": "케이블카와 산악열차로 해발 3,143m 판시판 정상에 등정하고, 라오까이 국경 시장을 둘러본 뒤 하노이로 귀환합니다.",
        "meal": "조식: 호텔식 / 중식: 라오까이 현지식 / 석식: 하노이 특식",
        "hotel": "하노이 시내 4성급 호텔 (5박)"
      },
      {
        "day": 6,
        "title": "12:00 체크아웃 투어 · 바딘 광장 · 호치민 생가 · 동쑤언 시장 · 스파 ➔ 심야 공항 출발",
        "description": "12:00 체크아웃(전용 차량 짐 보관) 후 바딘 광장, 호치민 생가, 한기둥 사원, 쩐꾸옥 사원 및 동쑤언 시장 쇼핑을 즐깁니다. 분짜 특식과 90분 VIP 스파(샤워 가능)를 마치고 22:00 노이바이 공항에서 심야 귀국편에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 하노이 전통 분짜 / 석식: 하노이 로컬 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 7,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침(06:00~08:30) 인천/부산 공항에 도착하여 소중한 추억과 함께 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-north-vntravel-hanoi-halong-sapa-5d4n",
    "title": "[베스트셀러북부] 하노이 · 닌빈 짱안 · 하롱베이 & 사파 깟깟마을 · 판시판 4박 6일 (기내 1박)",
    "subTitle": "한국인 야간비행 맞춤 4박 6일! 하롱베이 유람선 · 닌빈 짱안 보트 · 사파 판시판 정상 · 체크아웃 스파 샌딩",
    "category": "자유여행",
    "region": "북부",
    "city": "사파",
    "priceKRW": 901000,
    "priceVND": 15392500,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/sapa_fansipan_clouds.jpg",
    "additionalImages": [
      "/images/sapa_fansipan_clouds.jpg",
      "/images/sapa_fansipan_terraces_1786458401102.jpg",
      "/images/sapa_fansipan.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/ninhbinh_trangan.jpg"
    ],
    "galleryImages": [
      "/images/sapa_fansipan_clouds.jpg",
      "/images/sapa_fansipan_terraces_1786458401102.jpg",
      "/images/sapa_fansipan.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/ninhbinh_trangan.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 51,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "하노이 노이바이 국제공항",
      "하노이 시내 호텔"
    ],
    "tags": [
      "#사파투어",
      "#판시판정상",
      "#하롱베이",
      "#닌빈짱안",
      "#북부베스트셀러",
      "#4박6일",
      "#야간비행맞춤"
    ],
    "description": "한국 출발 야간 비행 스케줄(첫날 밤 하노이 공항 도착 ➔ 하롱베이·닌빈·사파 판시판 ➔ 5일차 하노이 복귀 후 마사지·만찬 & 심야 출국 ➔ 6일차 새벽 한국 도착)에 최적화한 북부 3대 명소 4박 6일 알짜 코스입니다.",
    "highlights": [
      "한국인 야간 비행 4박 6일 최적화 (첫날 심야 픽업·숙면 + 5일차 마사지·만찬 후 심야 샌딩)",
      "세계자연유산 하롱베이 전용 유람선 & 천궁동굴 탐방",
      "닌빈 짱안 유네스코 복합유산 석회동굴 보트 투어 & 바이딘 사원",
      "인도차이나 최고봉 해발 3,143m 판시판 정상 케이블카 등정",
      "고산마을 사파 깟깟마을 트레킹 & 하노이 시내 쩐꾸옥 사원·호안끼엠·문묘"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 하롱베이 전용선",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "북부 베스트셀러 힐링 투어",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사 (심야 픽업·샌딩 포함)",
      "일정표 내 명시된 4박 4성급 호텔 (2인 1실 기준)",
      "일정표에 포함된 전 일정 식사 (호텔 조식, 닌빈 특식, 하롱베이 선상 해산물식, 사파 특식)",
      "모든 관광지 입장료 (하롱베이 유람선, 짱안 나룻배, 바이딘 전동차, 깟깟마을)",
      "생수(1일 1인 500ml) 및 물티슈 제공, 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국제선 항공권",
      "판시판 케이블카 왕복권 (약 750,000~850,000 VND / 선택 사항)",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인 숙면",
        "description": "인천/부산 저녁 비행기 출발 후 늦은 밤 노이바이 공항 도착. 전담 가이드 미팅 후 시내 4성급 호텔로 이동해 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "하노이 시내 4성급 호텔 (1박)"
      },
      {
        "day": 2,
        "title": "하노이 · 닌빈 바이딘 사찰 · 짱안 생태 보트 투어 · 하롱베이",
        "description": "조식 후 닌빈 바이딘 사원을 전동차로 관람하고 짱안 물길을 따라 나룻배로 동굴을 통과합니다. 하롱베이로 이동해 체크인 및 해산물 석식을 즐깁니다.",
        "meal": "조식: 호텔식 / 중식: 닌빈 염소고기 정식 / 석식: 하롱베이 해산물식",
        "hotel": "하롱베이 4성급 호텔 (2박)"
      },
      {
        "day": 3,
        "title": "하롱베이 유람선 · 천궁동굴 · 하노이 복귀(쩐꾸옥 사원 · 호안끼엠 · 야시장)",
        "description": "전용 유람선으로 투계바위·천궁동굴을 탐험하고 선상 해산물 중식을 즐깁니다. 하노이로 돌아와 쩐꾸옥 사원과 호안끼엠 호수, 36거리 야시장을 둘러봅니다.",
        "meal": "조식: 호텔식 / 중식: 선상 해산물식 / 석식: 하노이 특식",
        "hotel": "하노이 4성급 호텔 (3박)"
      },
      {
        "day": 4,
        "title": "하노이 · 고속도로 이동 · 고산 힐링 사파 · 깟깟 마을 트레킹",
        "description": "고속도로를 이용해 사파로 이동 후 몽족 전통 마을 깟깟을 트레킹하며 계단식 논과 폭포를 감상하고 사파 야시장을 구경합니다.",
        "meal": "조식: 호텔식 / 중식: 사파 현지식 / 석식: 사파 특식",
        "hotel": "사파 4성급 호텔 (4박)"
      },
      {
        "day": 5,
        "title": "체크아웃 · 판시판 3,143m 케이블카 등정 · 하노이 귀환 · 스파/만찬 ➔ 심야 공항 출발",
        "description": "조식 후 체크아웃(차량 짐 보관). 케이블카로 해발 3,143m 판시판 정상에 오른 뒤 하노이로 복귀해 롯데마트 쇼핑과 90분 마사지(샤워 가능), 하노이 특식을 즐기고 22:00 노이바이 공항에서 심야 귀국편에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 라오까이 현지식 / 석식: 하노이 공항·시내 특식",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 6,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (한국 도착)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-danang-bana-hoian-4d3n",
    "title": "[다낭/호이안/바나힐 3박5일] 다낭 영응사 · 바나힐 골든브릿지 · 호이안 고도시 & 투본강 바구니배 3박 5일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 다낭 심야 도착 픽업 · 바나힐 1,487m 골든브릿지 · 호이안 야경 & 바구니배 · 마지막 날 스파/쇼핑 후 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 644000,
    "priceVND": 11010000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/danang_golden_bridge.jpg",
    "additionalImages": [
      "/images/danang_golden_bridge.jpg",
      "/images/banahills_clouds.jpg",
      "/images/hoian_lantern.jpg",
      "/images/danang_city_dragon.jpg",
      "/images/mykhe_beach.jpg"
    ],
    "galleryImages": [
      "/images/danang_golden_bridge.jpg",
      "/images/banahills_clouds.jpg",
      "/images/hoian_lantern.jpg",
      "/images/danang_city_dragon.jpg",
      "/images/mykhe_beach.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 48,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#다낭여행",
      "#바나힐골든브릿지",
      "#호이안올드타운",
      "#투본강바구니배",
      "#손짜반도",
      "#자유여행",
      "#추천패키지"
    ],
    "description": "한국 출발 저녁 비행기(늦은 밤 다낭 도착)와 마지막 날 심야 귀국편 스케줄에 완벽히 맞춘 베트남 중부 베스트셀러 3박 5일 코스입니다. 첫날 밤 편안한 공항 픽업 및 숙면을 취한 뒤, 해발 1,487m 바나힐 골든브릿지와 유네스코 호이안 구시가지 야경, 깜탄 코코넛 숲 바구니배, 손짜반도 린응사까지 알차게 즐기고 마지막 날 체크아웃 투어 및 VIP 스파 후 밤 비행기로 귀국합니다.",
    "highlights": [
      "손짜반도(Bán đảo Sơn Trà) 영응사 67m 동양 최대 해수관음상 및 다낭 비치 파노라마",
      "바나힐(Bà Nà Hills) 해발 1,487m 세계 최장 케이블카 & 신의 손 골든 브릿지(Golden Bridge)",
      "유네스코 세계문화유산 호이안(Hội An) 고도시 구시가지, 내원교, 풍흥 고가, 야간 풍등거리",
      "깜탄 코코넛 바구니배(Thuyền Thúng) 수상 액티비티 & 어부 전통 그물 던지기 체험",
      "다낭 용다리(Cầu Rồng) 및 사랑의 부두(Cầu Tình Yêu) 야경 & 체크아웃 전신 마사지 후 심야 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "다낭 & 호이안 낭만 힐링 베스트셀러",
    "included": [
      "전용 에어컨 리무진 / 최신형 전용 차량 및 전문 베테랑 기사",
      "일정표 내 명시된 다낭/호이안 4성급 호텔 3박 (2인 1실 기준)",
      "일정표에 포함된 전 일정 식사 (호텔 조식, 다낭 해산물 특식, 호이안 전통 반쎄오/화이트로즈 등)",
      "일정 내 모든 관광지 입장료 (바나힐 케이블카 왕복, 호이안 구시가지 통합입장권, 코코넛 바구니배 탑승료 등)",
      "생수(1일 1인 500ml) 및 물티슈 제공",
      "신짜오투어 전담 한국어 가이드 및 24시간 실시간 케어",
      "베트남 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 (음료, 주류, 개인 기호품 등)",
      "국제선 왕복 항공권 (희망 시 발권 대행 가능)",
      "가이드 & 기사 매너팁",
      "바나힐 밀랍인형 박물관 등 일부 선택 유료 시설",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 다낭 공항 도착 ➔ 전용 픽업 & 호텔 체크인 휴식",
        "description": "인천·부산 등 한국 공항에서 저녁 출발하여 늦은 밤(21:30~01:30) 다낭 국제공항 도착. 신짜오투어 전용 피켓을 든 기사/가이드 미팅 후 대기 없이 전용 리무진으로 호텔로 이동하여 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "다낭 4성급 비치 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "바나힐 국립공원 케이블카 · 골든브릿지 신의 손 · 프랑스 마을 · 용다리 야경",
        "description": "호텔 조식 후 바나힐로 이동하여 기네스북 등재 세계 최장 케이블카에 탑승합니다. 구름 위 거대한 두 손이 다리를 받치고 있는 골든브릿지에서 인생샷을 남기고 프랑스 중세 마을과 판타지 파크를 즐깁니다. 저녁에는 한강 사랑의 부두와 용다리 야경을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 해산물 BBQ 특식",
        "hotel": "다낭 4성급 비치 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "손짜반도 영응사 · 깜탄 코코넛숲 바구니배 · 호이안 올드타운 & 투본강 소원배 야경",
        "description": "조식 후 손짜반도 영응사에 올라 67m 해수관음상과 미케비치를 조망한 뒤 깜탄 코코넛 숲에서 전통 대나무 바구니배와 그물 던지기를 체험합니다. 오후에는 호이안 구시가지를 탐방하고 해 질 녘 오색 풍등과 투본강 촛불 소원배의 낭만을 만끽합니다.",
        "meal": "조식: 호텔식 / 중식: 호이안 화이트로즈 & 까오러우 특식 / 석식: 마담란/모닝글로리 특식",
        "hotel": "호이안 리조트 또는 다낭 4성급 호텔 (2인 1실 · 3박)"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) · 다낭 대성당 · 한시장 쇼핑 · 90분 VIP 스파 ➔ 심야 공항 샌딩",
        "description": "여유로운 조식 및 오전 수영장 휴식 후 12:00 체크아웃(전용 차량 짐 보관). 핑크빛 다낭 대성당을 관람하고 한시장·롯데마트에서 기념품 쇼핑을 즐깁니다. 저녁 식사 후 90분 전신 스파(샤워 완비)로 여독을 풀고 심야 귀국편 시간에 맞춰 다낭 국제공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 냐벱 반쎄오 맛집 특식 / 석식: 현지 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침(06:00~08:30) 인천·부산·대구 공항에 안전하게 도착하여 3박 5일의 행복한 다낭·호이안 여행을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-danang-hue-phongnha-4d3n",
    "title": "[다낭/후에/퐁냐 3박5일] 바나힐 골든브릿지 · 유네스코 고도 후에 황궁 · 퐁냐케방 국립공원 천연동굴 3박 5일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 다낭 심야 도착 · 세계 최대 퐁냐 동굴 지하강 유람 · 후에 황궁 대내 · 바나힐 골든브릿지 ➔ 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "후에",
    "priceKRW": 697000,
    "priceVND": 11910000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/phong_nha_river.jpg",
    "additionalImages": [
      "/images/phong_nha_river.jpg",
      "/images/phong_nha_cave.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/banahills_clouds.jpg",
      "/images/danang_golden_bridge.jpg"
    ],
    "galleryImages": [
      "/images/phong_nha_river.jpg",
      "/images/phong_nha_cave.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/banahills_clouds.jpg",
      "/images/danang_golden_bridge.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 39,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 8,
    "departureCities": [
      "인천",
      "부산",
      "다낭 국제공항",
      "후에 푸바이 공항"
    ],
    "tags": [
      "#후에황궁",
      "#퐁냐케방국립공원",
      "#퐁냐동굴",
      "#바나힐",
      "#라방성지",
      "#유네스코헤리티지",
      "#자유여행"
    ],
    "description": "한국인 야간 비행 스케줄(심야 다낭 도착·심야 다낭 출국)에 맞춰 동선을 최적화한 3박 5일 중부 역사·자연탐험 여정입니다. 첫날 밤 다낭 호텔에서 편안히 숙면한 뒤 하이반 패스를 넘어 고도 후에 황궁과 세계 최대 카르스트 퐁냐-케방 국립공원 지하강 동굴을 탐험하고, 마지막 날 바나힐 골든브릿지와 시내 쇼핑·스파 후 밤 비행기로 귀국합니다.",
    "highlights": [
      "유네스코 세계자연유산 퐁냐-케방(Phong Nha - Kẻ Bàng) 국립공원 지하강 동굴 배 유람 & 기암괴석 탐험",
      "베트남 마지막 봉건 왕조 응우옌 왕조의 황궁 후에 대내(Đại Nội - Hoàng Thành Huế)",
      "흐엉강(Sông Hương) 강변의 유서 깊은 7층 팔각탑 티엔무 사원(Chùa Thiên Mụ)",
      "웅장한 프랑스-베트남 융합 바로크 양식 카이딘 황제릉(Lăng Khải Định)",
      "바나힐 골든브릿지 및 하이반 패스(Đèo Hải Vân) 해안 절경 드라이브"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "유네스코 고도 후에 & 퐁냐케방 자연유산 탐험",
    "included": [
      "전용 에어컨 리무진 / 최신형 투어 전용 차량 및 기사",
      "일정표 내 명시된 다낭/후에 4성급 호텔 3박 (2인 1실 기준)",
      "전 일정 식사 (호텔 조식, 후에 황실 궁중요리, 퐁냐 현지식 특식 등)",
      "일정 내 모든 관광지 입장료 (후에 황궁 대내, 티엔무 사원, 카이딘 릉, 퐁냐 동굴 보트 승선권 등)",
      "바나힐 케이블카 왕복 이용권",
      "생수 및 물티슈 제공, 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국제선 항공권",
      "천국의 동굴(Thiên Đường) 전동차 선택 이용",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 다낭 공항 도착 ➔ 전용 픽업 & 호텔 체크인 휴식",
        "description": "한국에서 저녁 출발하여 늦은 밤(21:30~01:30) 다낭 국제공항 도착. 가이드 미팅 후 전용 차량으로 다낭 호텔로 이동하여 체크인 및 숙면(1박)을 취합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "다낭 출발 · 하이반 패스 · 후에 황궁 대내 · 티엔무 사원 · 카이딘 릉 · 흐엉강 야경",
        "description": "조식 후 하이반 고개를 넘어 랑코 해변을 조망하며 후에로 이동합니다. 13대 황제가 다스린 후에 대내(오문·태화전·자금성), 티엔무 사원, 카이딘 황제릉을 집중 답사한 뒤 흐엉강 야경과 후에 궁중요리 디너를 즐깁니다.",
        "meal": "조식: 호텔식 / 중식: 랑코 해산물식 / 석식: 후에 전통 궁중요리",
        "hotel": "후에 4성급 헤리티지 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "후에 출발 · 꽝찌 라방 성지 · 퐁냐케방 국립공원 보트 탐험 · 다낭 복귀",
        "description": "조식 후 꽝찌 라방 바실리카 성지를 거쳐 유네스코 세계자연유산 퐁냐-케방 국립공원으로 이동합니다. 전통 모터보트로 손강을 거슬러 퐁냐 지하강 동굴 내부의 장엄한 종유석과 석순을 탐험한 뒤 다낭으로 귀환해 투숙합니다.",
        "meal": "조식: 호텔식 / 중식: 퐁냐 토종닭 구이 특식 / 석식: 다낭 한강변 디너",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 3박)"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) · 바나힐 골든브릿지 케이블카 · 시내 쇼핑 & 스파 ➔ 심야 공항 샌딩",
        "description": "조식 및 체크아웃 후 전용 차량에 짐을 보관하고 바나힐로 이동해 골든브릿지 산책과 프랑스 마을을 관람합니다. 다낭 시내로 내려와 롯데마트·한시장 특산품 쇼핑과 석식·전신 스파(샤워)를 마친 뒤 심야 항공편에 맞춰 다낭 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 로컬 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 3박 5일 후에·퐁냐·바나힐 명품 일주를 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-danang-marblemountain-bana-hoian-phongnha-4d3n",
    "title": "[중부핵심 4대명소 3박5일] 다낭 오행산 · 바나힐 · 호이안 유네스코 구시가지 · 후에 & 퐁냐 동굴 3박 5일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 다낭 심야 도착 · 오행산·바나힐·호이안 풍등 · 후에·퐁냐 동굴 4대 명소 ➔ 마지막 날 스파 후 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 718000,
    "priceVND": 12270000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/danang_marble_mountains.jpg",
    "additionalImages": [
      "/images/danang_marble_mountains.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/phong_nha_cave.jpg",
      "/images/hue_imperial_citadel.jpg"
    ],
    "galleryImages": [
      "/images/danang_marble_mountains.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/phong_nha_cave.jpg",
      "/images/hue_imperial_citadel.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 35,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 7,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#오행산",
      "#마블마운틴",
      "#바나힐",
      "#호이안풍등",
      "#후에황궁",
      "#퐁냐케방",
      "#자유여행"
    ],
    "description": "한국 출발 저녁 비행기(심야 다낭 도착) 및 심야 귀국 항공편에 맞춘 중부 4대 명소 일주 3박 5일 일정입니다. 다낭의 오행산과 호이안 풍등 야경, 바나힐 골든브릿지, 유네스코 세계유산 후에 황궁과 퐁냐케방 천연동굴까지 한국인 여행객의 체력과 동선을 고려해 가장 알차게 구성했습니다.",
    "highlights": [
      "5개의 음양오행 봉우리 오행산(마블마운틴) 현공동굴 & 수산 전망대",
      "호이안 투본강 야간 나룻배 소원초 띄우기 & 낭만 등불 거리",
      "구름 위 프랑스 테마파크 바나힐 골든브릿지 & 루지 레일바이크",
      "유네스코 세계자연유산 퐁냐케방 지하강 동굴 & 후에 황궁 대내 탐험",
      "한국인 심야 공항 도착 즉시 픽업 & 마지막 날 전신 스파 후 심야 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "중부 4대 명소 압축 일주 & 자연 문화 힐링",
    "included": [
      "전용 에어컨 리무진 / 최신 차량 및 기사",
      "일정표 내 명시된 다낭/후에 4성급 호텔 3박 (2인 1실)",
      "전 일정 식사 및 현지 특식 (호이안 전통식, 후에 궁중식 등)",
      "모든 관광지 입장료 (바나힐, 호이안, 오행산 엘리베이터, 퐁냐 동굴 보트)",
      "생수 및 물티슈, 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 다낭 공항 도착 ➔ 전용 픽업 & 호텔 체크인 휴식",
        "description": "한국에서 저녁 출발하여 늦은 밤(21:30~01:30) 다낭 공항 도착. 가이드 미팅 후 전용 차량으로 호텔에 체크인하고 첫날 밤 편안히 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "바나힐 골든브릿지 · 오행산(마블마운틴) · 호이안 고도시 & 투본강 소원배 야경",
        "description": "조식 후 바나힐 케이블카를 타고 골든브릿지와 프랑스 마을을 관광합니다. 오후에는 대리석 오행산 현공동굴을 둘러본 뒤 호이안 구시가지로 이동하여 오색 풍등과 투본강 촛불 소원배 야경을 즐기고 다낭 호텔로 귀환합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 호이안 반쎄오 & 분짜",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "다낭 출발 · 라방 성지 경유 · 유네스코 퐁냐케방 천연동굴 보트 탐험 · 후에 이동 숙박",
        "description": "조식 후 하이반 터널과 라방 성모 성지를 거쳐 유네스코 세계자연유산 퐁냐케방 국립공원으로 이동합니다. 모터보트로 손강을 건너 신비한 퐁냐 동굴 지하강을 탐험한 뒤, 고도 후에로 이동해 황실 약선요리 석식을 즐깁니다.",
        "meal": "조식: 호텔식 / 중식: 퐁냐 현지식 / 석식: 후에 황실 약선요리",
        "hotel": "후에 4성급 호텔 (2인 1실 · 3박)"
      },
      {
        "day": 4,
        "title": "체크아웃(12:00) · 후에 황궁 대내 관람 · 동바 시장 · 다낭 복귀 스파 ➔ 심야 공항 샌딩",
        "description": "조식 후 체크아웃하여 응우옌 왕조의 황궁 후에 대내(태화전·자금성)를 관람하고 동바시장에서 기념품을 쇼핑합니다. 하이반 패스를 지나 다낭으로 복귀해 석식 및 전신 마사지(샤워 완비)로 휴식한 뒤 심야 항공편에 맞춰 다낭 공항으로 이동(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 후에 로컬 쌀국수 / 석식: 다낭 해산물 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 중부 4대 명소 3박 5일 일정을 안전하게 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-central-grand-tour-5d4n",
    "title": "[중부그랜드완전정복 4박6일] 다낭 · 손짜반도 · 오행산 · 바나힐 · 호이안 · 후에 황궁 · 퐁냐케방 4박 6일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 다낭 심야 도착 · 베트남 중부 3대 유네스코 세계유산 완전정복 ➔ 마지막 날 스파 후 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 750000,
    "priceVND": 12780000,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/banahills_clouds.jpg",
    "additionalImages": [
      "/images/banahills_clouds.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/danang_marble_mountains.jpg",
      "/images/hoian_lantern.jpg",
      "/images/hue_imperial_citadel_1788400737935.jpg"
    ],
    "galleryImages": [
      "/images/banahills_clouds.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/danang_marble_mountains.jpg",
      "/images/hoian_lantern.jpg",
      "/images/hue_imperial_citadel_1788400737935.jpg"
    ],
    "rating": 5,
    "reviewCount": 52,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 12,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#중부대종주",
      "#다낭",
      "#호이안올드타운",
      "#바나힐",
      "#후에황궁",
      "#퐁냐케방",
      "#완전정복",
      "#자유여행"
    ],
    "description": "한국 출발 저녁 비행기(늦은 밤 다낭 도착)와 마지막 날 심야 출국편에 맞춰 설계한 베트남 중부 3대 유네스코 세계유산(호이안 구시가지, 후에 황궁, 퐁냐케방 국립공원) 그랜드 마스터 4박 6일 투어입니다. 첫날 심야 도착 직후 호텔 숙면을 취한 뒤 4박 내내 여유롭고 품격 있게 중부의 역사·문화·대자연을 섭렵합니다.",
    "highlights": [
      "중부 3대 유네스코 세계유산(호이안 구시가지, 고도 후에 황궁, 퐁냐케방 국립공원) 그랜드 슬램 일주",
      "손짜반도 영응사 67m 해수관음상 & 오행산 마블마운틴 동굴사원",
      "구름 위 프랑스 휴양지 바나힐 골든브릿지 & 판타지 파크",
      "호이안 투본강 나룻배 소원등 띄우기 & 낭만 풍등 야경",
      "후에 황궁 대내 및 카이딘 황제릉 · 퐁냐 지하동굴 탐험 & 마지막 날 스파 후 심야 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "베트남 중부 3대 세계유산 그랜드 일주",
    "included": [
      "전용 에어컨 리무진 / 최신형 투어 전용 차량 및 전문 기사",
      "일정표 내 명시된 다낭/후에 4성급 호텔 4박 (2인 1실)",
      "전 일정 식사 (호텔 조식, 다낭 해산물 특식, 호이안 특미, 후에 황실 만찬 등)",
      "일정 내 모든 입장료 (바나힐 케이블카 왕복, 호이안 통합권, 후에 황궁, 카이딘 릉, 퐁냐 동굴 보트 승선권 등)",
      "생수 및 물티슈, 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 기사/가이드 팁",
      "국제선 왕복 항공권",
      "선택 관광 및 주류/음료",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 다낭 공항 도착 ➔ 전용 픽업 & 호텔 체크인 휴식",
        "description": "인천·부산 등 한국 공항에서 저녁 출발하여 늦은 밤(21:30~01:30) 다낭 국제공항 도착. 가이드 미팅 후 전용 차량으로 미케비치 인근 호텔로 이동하여 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "손짜반도 영응사 · 오행산(마블마운틴) · 호이안 고도시 투본강 나룻배 & 풍등 야경",
        "description": "조식 후 손짜반도 영응사 67m 해수관음상과 오행산 현공동굴을 관람합니다. 오후에는 유네스코 호이안 올드타운으로 이동해 내원교·풍흥고가·광동회관을 탐방하고, 저녁에는 투본강 촛불 소원배와 오색 풍등 거리를 산책합니다.",
        "meal": "조식: 호텔식 / 중식: 다낭 씨푸드 로컬식 / 석식: 호이안 화이트로즈 & 프라이드완탄",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "바나힐 케이블카 & 골든브릿지 · 하이반 패스 터널 · 고도 후에 이동 & 황실 만찬",
        "description": "호텔 조식 후 바나힐로 이동하여 골든브릿지의 신비로운 풍경과 프랑스 고성 마을, 꽃정원, 루지를 즐깁니다. 오후에는 하이반 고개/터널을 넘어 고도 후에에 도착해 흐엉강 야경과 후에 궁중 특식을 맛봅니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 후에 전통 궁중요리",
        "hotel": "후에 4성급 호텔 (2인 1실 · 3박)"
      },
      {
        "day": 4,
        "title": "후에 출발 · 꽝찌 라방 성지 · 퐁냐케방 국립공원 지하강 보트 탐험 · 후에 복귀",
        "description": "조식 후 꽝찌성을 지나 라방 바실리카 성지를 참배하고 퐁냐케방 국립공원으로 이동합니다. 손강 모터보트에 승선하여 세계 최대 카르스트 퐁냐 동굴 내부의 종유석 숲을 탐험한 뒤 후에로 귀환해 휴식합니다.",
        "meal": "조식: 호텔식 / 중식: 퐁냐 로컬 닭구이 / 석식: 후에 분보후에 특식",
        "hotel": "후에 4성급 호텔 (2인 1실 · 4박)"
      },
      {
        "day": 5,
        "title": "체크아웃(12:00) · 후에 황궁 대내 · 티엔무 사원 · 카이딘 릉 · 다낭 복귀 스파 ➔ 심야 공항 샌딩",
        "description": "조식 및 체크아웃 후 후에 대내(오문·태화전·자금성), 티엔무 사원, 카이딘 황제릉을 관람합니다. 하이반 터널을 지나 다낭으로 이동해 롯데마트·한시장 쇼핑과 석식 및 90분 VIP 전신 스파(샤워)를 마친 뒤 심야 항공편에 맞춰 다낭 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 후에 전통 한상차림 / 석식: 다낭 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 6,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 찬란한 중부 3대 세계유산 4박 6일 대종주 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-quynhon-phuyen-4d3n",
    "title": "[꾸이년/푸옌 에메랄드 3박5일] 끼꼬 몰디브 해변 · 에오조 해안절벽 · 간다디아 주상절리 · 바이셉 3박 5일 (기내 1박)",
    "subTitle": "한국 저녁 출발 심야 베트남 도착 연계 · 끼꼬 스노클링 · 간다디아 주상절리 · 바이셉 언덕 ➔ 마지막 날 스파 후 심야 귀국",
    "category": "자유여행",
    "region": "중부",
    "city": "꾸이년",
    "priceKRW": 649000,
    "priceVND": 11085000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/quynhon_eogio.jpg",
    "additionalImages": [
      "/images/quynhon_eogio.jpg",
      "/images/phuyen_ganhdadia.jpg",
      "/images/quynhon_beach.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/mykhe_beach.jpg"
    ],
    "galleryImages": [
      "/images/quynhon_eogio.jpg",
      "/images/phuyen_ganhdadia.jpg",
      "/images/quynhon_beach.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/mykhe_beach.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 29,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 5,
    "departureCities": [
      "인천",
      "부산",
      "호치민/하노이/다낭 경유",
      "꾸이년 푸깟 공항"
    ],
    "tags": [
      "#꾸이년",
      "#푸옌",
      "#끼꼬해변",
      "#에오조",
      "#간다디아주상절리",
      "#바이셉",
      "#에메랄드바다",
      "#자유여행"
    ],
    "description": "한국 저녁 출발 심야 도착/출국 항공 스케줄에 맞춰 꾸이년과 푸옌의 숨겨진 에메랄드 비경을 여유롭게 누리는 3박 5일 감성 힐링 여행입니다. 첫날 심야 입국 후 호텔에서 편안히 휴식을 취한 뒤, 몰디브를 닮은 끼꼬 해변 스노클링, 에오조 절벽길, 간다디아 육각 주상절리, 바이셉 언덕을 차례로 만끽하고 마지막 날 체크아웃 투어·스파 후 밤 귀국편으로 돌아갑니다.",
    "highlights": [
      "베트남의 숨겨진 에메랄드 낙원 끼꼬(Kỳ Co) 스피드보트 & 산호초 스노클링",
      "한국의 섭지코지를 닮은 바람이 머무는 낭만의 해안 산책로 에오조(Eo Gió)",
      "화산암이 식어 형성된 신비로운 세계적 천연기념물 간다디아(Gành Đá Đĩa) 육각 주상절리",
      "영화 노란 꽃이 피는 들판 배경 바이셉(Bãi Xép)의 푸른 바다와 언덕",
      "오로안 늪(Đầm Ô Loan)의 신선한 붉은 피조개 만찬 & 마지막 날 스파 후 심야 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "꾸이년 푸옌 청정 에메랄드 감성 힐링",
    "included": [
      "전용 에어컨 리무진 / 전용 투어 차량 및 기사",
      "일정표 내 명시된 꾸이년 4성급 오션뷰 호텔 3박 (2인 1실)",
      "전 일정 식사 (호텔 조식, 오로안 늪 피조개 해산물식, 끼꼬 해변식 등)",
      "끼꼬 스피드보트 탑승료 & 스노클링 장비 일체",
      "일정 내 모든 관광지 입장료 (에오조, 간다디아, 바이셉, 망랑 성당 등)",
      "생수 및 물티슈, 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 가이드/기사 매너팁",
      "국내선/국제선 항공권",
      "해양 스포츠(제트스키, 패러세일링 등) 선택 이용",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 베트남(호치민·하노이 또는 꾸이년) 도착 ➔ 호텔 체크인 휴식",
        "description": "한국에서 저녁 항공편으로 출발하여 늦은 밤(심야) 베트남 도착(꾸이년 직항/연계 도착 시 푸깟 공항 픽업 또는 경유지 연결). 전용 기사/가이드 미팅 후 호텔로 이동해 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "꾸이년 4성급 오션뷰 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "푸옌 이동 · 망랑 성당 · 간다디아 주상절리 · 오로안 늪 해산물식 · 바이셉 언덕",
        "description": "조식 후 푸옌으로 이동하여 130년 고딕 양식 망랑 성당을 둘러보고, 바닷가로 뻗은 천연 육각 돌기둥 간다디아 주상절리를 관람합니다. 오로안 늪에서 명물 붉은 피조개 해산물 만찬 후 영화 촬영지 바이셉 언덕에서 푸른 바다를 조망합니다.",
        "meal": "조식: 호텔식 / 중식: 오로안 늪 신선 해산물 만찬 / 석식: 꾸이년 로컬 바비큐",
        "hotel": "꾸이년 4성급 오션뷰 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "끼꼬 에메랄드 비치 스피드보트 · 산호초 스노클링 · 에오조 해안 절벽 둘레길",
        "description": "조식 후 스피드보트를 타고 투명한 에메랄드빛 끼꼬(Kỳ Co) 해변으로 향해 산호초 스노클링과 휴양을 만끽합니다. 오후에는 절벽 해안 산책로 에오조(Eo Gió)와 푸엉마이 거대 사구에서 인생샷을 남깁니다.",
        "meal": "조식: 호텔식 / 중식: 끼꼬 비치 8품 해산물 정식 / 석식: 꾸이년 해산물 핫팟",
        "hotel": "꾸이년 4성급 오션뷰 호텔 (2인 1실 · 3박)"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) · 티엔흥 사원 · 참파 탑도이 · 겐랑 해변 · 스파 ➔ 심야 귀국편 샌딩",
        "description": "조식 및 체크아웃(전용 차량 짐 보관) 후 동양 건축미가 돋보이는 티엔흥 사원과 12세기 참파 유산 쌍탑 탑도이, 겐랑 띠엔사 해변을 산책합니다. 재래시장 특산품 쇼핑과 석식·힐링 스파 후 저녁/심야 귀국 항공편(국내선 환승 또는 국제공항 연결)에 맞춰 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 꾸이년 반호이·쌀국수 특식 / 석식: 해변 레스토랑 디너",
        "hotel": "기내 숙면 (심야 귀국편 · 기내 1박)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 청정 꾸이년·푸옌 3박 5일 힐링 여정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-quynhon-martial-3d2n",
    "title": "[꾸이년 무술&헤리티지 2박4일] 전설의 무술 고향 · 꽝쭝 황제 박물관 · 끼꼬 비치 & 함호 원시림 계곡 2박 4일 (기내 1박)",
    "subTitle": "한국 저녁 출발 심야 도착 연계 · 떠이선 전통 무예 시연 · 함호 계곡 트레킹 · 끼꼬 해변 ➔ 마지막 날 스파 후 심야 귀국",
    "category": "자유여행",
    "region": "중부",
    "city": "꾸이년",
    "priceKRW": 442000,
    "priceVND": 7560000,
    "duration": "2박 4일 (기내 1박)",
    "imageUrl": "/images/quynhon_beach.jpg",
    "additionalImages": [
      "/images/quynhon_beach.jpg",
      "/images/quynhon_eogio.jpg",
      "/images/phuyen_ganhdadia.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/coral_reef_fish.jpg"
    ],
    "galleryImages": [
      "/images/quynhon_beach.jpg",
      "/images/quynhon_eogio.jpg",
      "/images/phuyen_ganhdadia.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/coral_reef_fish.jpg"
    ],
    "rating": 4.8,
    "reviewCount": 26,
    "isPopular": false,
    "isHotDeal": false,
    "discountPercent": 5,
    "departureCities": [
      "인천",
      "부산",
      "호치민/하노이/다낭 경유",
      "꾸이년 푸깟 공항"
    ],
    "tags": [
      "#무술의고향",
      "#꽝쭝박물관",
      "#함호생태국립공원",
      "#끼꼬해변",
      "#참파탑도이",
      "#자유여행"
    ],
    "description": "한국 저녁 출발 심야 도착·귀국 스케줄에 맞춰 꽝쭝 황제와 떠이선 전통 무예의 본고장 꾸이년의 역사와 대자연을 2박 4일로 압축 탐방하는 테마 투어입니다. 첫날 심야 도착 휴식 후 둘째 날 끼꼬 해변 스노클링과 에오조 절벽길, 셋째 날 체크아웃 후 꽝쭝 박물관 무술 시연과 함호 원시림 계곡 투어를 마치고 심야 귀국편으로 돌아갑니다.",
    "highlights": [
      "베트남 전통 무술의 발상지 떠이선 꽝쭝(Quang Trung) 황제 박물관 및 무술 시연",
      "신비한 원시림과 에메랄드빛 계곡 함호(Hầm Hô) 대나무 보트 유람",
      "끼꼬 해변 스피드보트 & 에오조 절벽길 · 옥호아 정사 황금 쌍불상",
      "천년의 세월을 간직한 참파 왕국의 탑도이(Tháp Đôi) & 티엔흥 사원",
      "한국인 심야 비행 스케줄 맞춘 2박 4일(기내 1박) 알찬 일정"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "떠이선 무술 헤리티지 & 함호 원시림 계곡 탐방",
    "included": [
      "전용 차량 및 전문 기사",
      "꾸이년 시내 4성급 호텔 2박 (2인 1실)",
      "전 일정 식사 및 전통 특식",
      "관광지 입장료 및 무술 시연 관람료, 함호 보트 승선권",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 베트남(경유지 또는 꾸이년) 도착 ➔ 호텔 체크인 휴식",
        "description": "한국에서 저녁 출발하여 늦은 밤 베트남 도착 후 전용 픽업 차량으로 꾸이년 4성급 호텔로 이동하여 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "꾸이년 4성급 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "티엔흥 사원 · 참파 탑도이 · 끼꼬 해변 스노클링 · 에오조 절벽길 & 옥호아 정사",
        "description": "조식 후 티엔흥 사원과 참파 왕국 쌍탑 탑도이를 둘러보고, 스피드보트로 끼꼬 해변으로 이동해 산호초 스노클링을 즐깁니다. 오후에는 에오조 해안 절벽길과 바다를 굽어보는 30m 옥호아 정사 황금 쌍불상을 참배합니다.",
        "meal": "조식: 호텔식 / 중식: 끼꼬 해산물식 / 석식: 로컬 특식",
        "hotel": "꾸이년 4성급 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "호텔 체크아웃(12:00) · 꽝쭝 박물관 & 전통 무예 관람 · 함호 계곡 트레킹 · 스파 ➔ 심야 귀국편",
        "description": "조식 후 체크아웃(차량 짐 보관). 떠이선 꽝쭝 박물관에서 웅장한 전통 북 공연과 베트남 고유 무예 시연을 관람하고, 함호 생태지구에서 나룻배와 원시림 계곡 숲길을 산책합니다. 석식 및 휴식 스파 후 밤 귀국 항공편(기내 1박)에 맞춰 공항으로 샌딩합니다.",
        "meal": "조식: 호텔식 / 중식: 함호 계곡 민물 생선 & 토종닭 특식 / 석식: 꾸이년 해변식",
        "hotel": "기내 숙면 (심야 귀국편 · 기내 1박)"
      },
      {
        "day": 4,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 꾸이년 헤리티지 2박 4일 투어를 마칩니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-danang-cu-lao-cham-3d2n",
    "title": "[다낭/참섬스노클링 2박4일] 유네스코 생물권보전지역 참섬 호핑투어 & 호이안 낭만 야경 2박 4일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 다낭 심야 도착 · 참섬 산호 스노클링 · 호이안 풍등 야경 · 마지막 날 오행산/스파 후 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "호이안",
    "priceKRW": 468000,
    "priceVND": 8020000,
    "duration": "2박 4일 (기내 1박)",
    "imageUrl": "/images/coral_reef_fish.jpg",
    "additionalImages": [
      "/images/coral_reef_fish.jpg",
      "/images/mykhe_beach.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/danang_city_dragon.jpg",
      "/images/quynhon_beach.jpg"
    ],
    "galleryImages": [
      "/images/coral_reef_fish.jpg",
      "/images/mykhe_beach.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/danang_city_dragon.jpg",
      "/images/quynhon_beach.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 38,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 8,
    "departureCities": [
      "인천",
      "부산",
      "다낭 국제공항",
      "다낭/호이안 호텔"
    ],
    "tags": [
      "#참섬",
      "#쿠라오참",
      "#호핑투어",
      "#스노클링",
      "#호이안소원배",
      "#미케비치",
      "#자유여행"
    ],
    "description": "한국 출발 저녁 비행기(늦은 밤 다낭 도착)와 마지막 날 심야 귀국편에 맞춘 청정 산호섬 참섬(Cù Lao Chàm) 2박 4일 휴양 코스입니다. 첫날 심야 도착 후 호텔에서 푹 쉬고, 둘째 날 참섬 스피드보트 스노클링과 호이안 풍등 야경·한강 크루즈를 즐기며, 셋째 날 오행산·한시장 쇼핑·전신 스파 후 밤 비행기로 귀국합니다.",
    "highlights": [
      "유네스코 세계생물권보전지역 끄라오참(참섬) 스피드보트 & 바다 스노클링",
      "참섬 해양보호구역 산호초 관찰 및 해산물 로컬 바비큐 런치",
      "호이안 올드타운 풍등 거리 & 투본강 소원초 나룻배 야경",
      "다낭 오행산(마블마운틴) 동굴사원 · 핑크성당 · 한시장 쇼핑",
      "한국인 야간비행 맞춤: 심야 공항 픽업 & 마지막 날 VIP 스파 후 심야 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 고속 스피드보트",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "참섬 에메랄드 스노클링 & 호이안 낭만 야경",
    "included": [
      "전용 차량 및 참섬 왕복 고속 스피드보트",
      "다낭 또는 호이안 4성급 호텔 2박 (2인 1실)",
      "전 일정 식사 (호텔 조식, 참섬 해산물 BBQ 등)",
      "스노클링 장비 (구명조끼, 수경, 스노클) 및 해양보존구역 환경세",
      "호이안 구시가지 입장료 및 소원배 탑승권",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "스쿠버 다이빙 / 씨워커 선택 이용료",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 다낭 공항 도착 ➔ 전용 픽업 & 호텔 체크인 휴식",
        "description": "한국에서 저녁 항공편 출발 후 늦은 밤(21:30~01:30) 다낭 국제공항 도착. 가이드 미팅 후 전용 차량으로 미케비치 인근 호텔로 이동하여 체크인 및 숙면(1박)을 취합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "끄다이 항구 출발 · 참섬 스피드보트 스노클링 & 해산물 BBQ · 호이안 풍등 야경",
        "description": "조식 후 끄다이 항구에서 스피드보트를 타고 청정 참섬에 도착하여 바이총 해변 산호초 스노클링과 해산물 BBQ를 즐깁니다. 오후에는 호이안 올드타운으로 이동해 오색 풍등 거리와 투본강 촛불 소원배 야경을 만끽합니다.",
        "meal": "조식: 호텔식 / 중식: 참섬 해산물 BBQ 정식 / 석식: 호이안 모닝글로리 전통식",
        "hotel": "호이안 4성급 리조트 또는 다낭 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "호텔 체크아웃(12:00) · 오행산 · 핑크성당 · 한시장 쇼핑 · 한강 야경 & 스파 ➔ 심야 공항 샌딩",
        "description": "조식 및 미케비치 오전 휴식 후 12:00 체크아웃(전용 차량 짐 보관). 대리석 오행산 현공동굴과 다낭 대성당, 한시장을 둘러보며 기념품을 쇼핑합니다. 한강변 디너와 90분 전신 스파(샤워)로 피로를 푼 뒤 심야 다낭 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 다낭 반쎄오 맛집 / 석식: 다낭 한강변 씨푸드",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 4,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 안전하게 도착하여 2박 4일 참섬·호이안 여행을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-vntravel-hue-heritage-royal-3d2n",
    "title": "[후에/황실헤리티지 2박4일] 유네스코 후에 황궁 · 카이딘 왕릉 · 티엔무 사원 & 흐엉강 선상 디너 2박 4일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 다낭·후에 심야 도착 · 후에 황궁 대내 & 흐엉강 용선 디너 ➔ 마지막 날 다낭 스파 후 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "후에",
    "priceKRW": 444000,
    "priceVND": 7600000,
    "duration": "2박 4일 (기내 1박)",
    "imageUrl": "/images/hue_imperial_citadel.jpg",
    "additionalImages": [
      "/images/hue_imperial_citadel.jpg",
      "/images/hue_imperial_citadel_1788400737935.jpg",
      "/images/phong_nha_river.jpg",
      "/images/danang_marble_mountains.jpg",
      "/images/hoian_lantern.jpg"
    ],
    "galleryImages": [
      "/images/hue_imperial_citadel.jpg",
      "/images/hue_imperial_citadel_1788400737935.jpg",
      "/images/phong_nha_river.jpg",
      "/images/danang_marble_mountains.jpg",
      "/images/hoian_lantern.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 31,
    "isPopular": false,
    "isHotDeal": false,
    "discountPercent": 5,
    "departureCities": [
      "인천",
      "부산",
      "다낭 국제공항",
      "후에 푸바이 공항"
    ],
    "tags": [
      "#후에황궁",
      "#티엔무사원",
      "#카이딘릉",
      "#뜨득릉",
      "#흐엉강선상디너",
      "#황실요리",
      "#자유여행"
    ],
    "description": "한국 출발 야간 비행 스케줄(심야 도착 및 심야 귀국)에 맞춰 베트남 고도 후에의 천년 역사와 황실 문화를 압축 답사하는 2박 4일 품격 헤리티지 투어입니다. 첫날 심야 입국 후 호텔에서 편안히 휴식을 취한 뒤 유네스코 후에 황궁 대내, 카이딘·뜨득 황제릉, 흐엉강 용선 궁중음악 선상 디너, 투이쑤언 향마을을 거치고 마지막 날 전신 스파 후 밤 비행기로 귀국합니다.",
    "highlights": [
      "응우옌 왕조의 웅장한 수도 후에 대내(황궁) 정문 오문, 태화전, 자금성",
      "서양 바로크와 동양 건축이 어우러진 걸작 카이딘 황제릉 & 뜨득 황제릉",
      "흐엉강 강변 7층 팔각탑 티엔무 사원 & 투이쑤언 무지개 향마을",
      "흐엉강 용선(Dragon Boat) 승선 & 후에 궁중음악 냐냑 선상 디너",
      "한국인 심야 공항 도착 픽업 & 마지막 날 마사지·쇼핑 후 심야 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "유네스코 고도 후에 황실 헤리티지 완벽 답사",
    "included": [
      "전용 차량 및 전담 기사",
      "후에 4성급 헤리티지 호텔 2박 (2인 1실)",
      "전 일정 식사 (호텔 조식, 후에 황실 궁중 만찬, 흐엉강 선상식 등)",
      "모든 유적지 입장료 (황궁, 티엔무 사원, 카이딘 릉, 뜨득 릉)",
      "흐엉강 용선 보트 탑승료",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 다낭/후에 공항 도착 ➔ 전용 픽업 & 후에 호텔 체크인 휴식",
        "description": "한국에서 저녁 출발하여 늦은 밤(심야) 다낭 국제공항 또는 후에 푸바이 공항 도착. 가이드 미팅 후 전용 차량으로 후에 헤리티지 호텔로 이동하여 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "후에 4성급 호텔 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "후에 황궁(대내) · 티엔무 사원 · 카이딘 & 뜨득 황제릉 · 흐엉강 용선 선상 디너",
        "description": "조식 후 응우옌 왕조의 황궁 후에 대내(오문·태화전·자금성)를 전문 해설과 함께 답사합니다. 티엔무 사원과 카이딘·뜨득 황제릉을 둘러본 뒤, 해 질 녘 흐엉강 전통 용선에 올라 궁중음악과 함께 낭만적인 선상 디너를 즐깁니다.",
        "meal": "조식: 호텔식 / 중식: 후에 전통 궁중요리 한상 / 석식: 흐엉강 선상 궁중 디너",
        "hotel": "후에 4성급 호텔 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "호텔 체크아웃(12:00) · 동바 전통시장 · 투이쑤언 향마을 · 하이반 패스 다낭 이동 스파 ➔ 심야 공항 샌딩",
        "description": "조식 및 체크아웃 후 동바 전통시장 쇼핑과 무지갯빛 투이쑤언(Thủy Xuân) 향마을 포토타임을 즐깁니다. 이후 하이반 패스를 넘어 다낭으로 이동, 석식과 90분 전신 스파(샤워)로 여독을 푼 뒤 심야 항공편 시간에 맞춰 다낭/후에 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 분보후에 로컬 특식 / 석식: 다낭 해변 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 4,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 유네스코 고도 후에 2박 4일 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-south-vntravel-phuquoc-grandworld-4islands-3d2n",
    "title": "[푸꾸옥/그랜드월드&4대섬 2박4일] 잠들지 않는 도시 그랜드월드 · 베니스 곤돌라 & 남부 4대 섬 호핑투어 2박 4일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 푸꾸옥 심야 도착 · 남부 4대 섬 스노클링 & 드론 촬영 · 선셋 사나토 · 그랜드월드 21:30 분수쇼 & 분콰이 ➔ 심야 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "푸꾸옥",
    "priceKRW": 479000,
    "priceVND": 8185000,
    "duration": "2박 4일 (기내 1박)",
    "imageUrl": "/images/phuquoc_grand_world.jpg",
    "additionalImages": [
      "/images/phuquoc_grand_world.jpg",
      "/images/phuquoc_grand_world_night.jpg",
      "/images/phuquoc_kem_beach.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/phuquoc_sunset.jpg"
    ],
    "galleryImages": [
      "/images/phuquoc_grand_world.jpg",
      "/images/phuquoc_grand_world_night.jpg",
      "/images/phuquoc_kem_beach.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/phuquoc_sunset.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 42,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "푸꾸옥 국제공항",
      "즈엉동 시내 호텔"
    ],
    "tags": [
      "#푸꾸옥여행",
      "#그랜드월드",
      "#베니스쇼",
      "#4대섬호핑투어",
      "#산호스노클링",
      "#선셋사나토",
      "#분콰이",
      "#자유여행",
      "#추천패키지"
    ],
    "description": "한국 출발 저녁 비행기(늦은 밤 푸꾸옥 도착) 및 마지막 날 심야 귀국편 스케줄에 맞춘 푸꾸옥 핵심 2박 4일 투어입니다. 첫날 심야 도착 직후 리조트에서 편안히 숙면을 취하고, 둘째 날 안터이 항구 스피드 카누로 남부 4대 섬(혼머이룻·혼감기·혼몽따이·산호공원) 스노클링, 드론(Flycam) 무료 촬영, 선셋 사나토 노을까지 만끽합니다. 셋째 날 체크아웃 후 킹콩마트/특산품 쇼핑과 90분 VIP 스파, 그랜드월드 곤돌라·분콰이 석식·21:30 베니스의 색채 레이저쇼까지 완벽하게 즐긴 뒤 심야 공항 샌딩으로 귀국합니다.",
    "highlights": [
      "24시간 잠들지 않는 도시 '그랜드 월드(Grand World)' 베니스 운하, 대나무 전설, 매일 밤 21:30 레이저 분수쇼 '베니스의 색채'",
      "안터이(An Thới) 항구 전용 고속 스피드 카누 & 남부 4대 섬 호핑 · 산호 스노클링",
      "전문 포토그래퍼의 드론(Flycam) 무료 항공 촬영 & SUP 패들보드 인생샷 서비스",
      "바다 위 환상적인 조형물과 노을이 펼쳐지는 선셋 사나토(Sunset Sanato)",
      "푸꾸옥 명물 '분콰이(Bún Quậy)' 석식 & 심야 공항 픽업/샌딩 완벽 연계"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 최신 고속 스피드 카누",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "그랜드월드 나이트 쇼 & 남부 4대 섬 스노클링",
    "included": [
      "즈엉동 시내 호텔 및 공항 심야 픽업/샌딩 전용 차량",
      "최신 안전장비 완비 고속 카누, 낚싯대, 스노클링 마스크, 오리발, 구명조끼 일체",
      "일정표 내 명시된 푸꾸옥 4성급 리조트/호텔 2박 (2인 1실, 조식 포함)",
      "일정표 내 식사: 남부 4대 섬 해산물 정식 + 푸꾸옥 명물 '분콰이' 특식 등",
      "드론(Flycam) 무료 항공 촬영 및 SUP 패들보드 인생샷 촬영",
      "입장료 및 항만 이용료, 생수 제공",
      "신짜오투어 전담 가이드 및 24시간 실시간 한국어 케어",
      "베트남 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "국내선/국제선 항공권 (요청 시 최저가 발권 대행 가능)",
      "그랜드월드 베니스 곤돌라 보트 탑승권(약 300,000 VND) 및 테디베어 뮤지엄 입장권",
      "씨워커(Sea Walker) 바다 밑 산책 및 스쿠버다이빙 선택 체험(약 1,350,000 VND)",
      "선셋 사나토 입장료(약 100,000 VND) 및 수상 레저(제트스키, 바나나보트 등)",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 푸꾸옥 공항 도착 ➔ 전용 픽업 & 리조트 체크인 휴식",
        "description": "인천·부산 등 한국 공항에서 저녁 출발하여 늦은 밤(21:30~01:30) 푸꾸옥 국제공항 도착. 신짜오투어 전용 차량/가이드 미팅 후 리조트로 이동하여 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "푸꾸옥 4성급 비치 리조트 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "진주 양식장 · 안터이 항구 스피드 카누 남부 4대 섬 호핑 & 드론 촬영 · 선셋 사나토 일몰",
        "description": "조식 후 푸꾸옥 진주 양식장을 견학하고 안터이 항구에서 고속 스피드 카누에 탑승합니다. 혼머이룻, 산호의 왕국 혼감기, 혼몽따이를 순회하며 산호초 스노클링과 섬 해산물 정식, SUP 패들보드·드론(Flycam) 무료 촬영을 만끽합니다. 오후 15시 이후 안터이로 귀환해 선셋 사나토(Sunset Sanato)에서 황금빛 일몰을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 혼몽따이 섬 해산물 8품 정식 / 석식: 즈엉동 해변 자유식",
        "hotel": "푸꾸옥 4성급 비치 리조트 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "체크아웃(12:00) · 후추/느억맘 특산품 · 그랜드월드 분콰이 석식 & 21:30 분수쇼 ➔ 심야 공항 샌딩",
        "description": "조식 및 리조트 해변/수영장 자유 휴식 후 12:00 체크아웃(전용 차량 짐 보관). 후추 농장·전통 느억맘 공장과 킹콩마트 쇼핑 후 전신 스파(샤워 완비)로 여독을 풉니다. 저녁에는 그랜드월드로 이동해 베니스 운하·상하이 거리를 산책하고 명물 생면 '분콰이(Bún Quậy)' 석식 및 21:30 레이저 분수쇼 '베니스의 색채'를 관람한 뒤 공항으로 이동해 심야 귀국편에 탑승(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 특식 / 석식: 푸꾸옥 명물 생면 분콰이(Bún Quậy) 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 4,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 2박 4일 푸꾸옥 그랜드월드·4대 섬 여행을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-south-vntravel-phuquoc-grandworld-honthom-safari-4d3n",
    "title": "[푸꾸옥/완전정복 3박5일] 그랜드월드 & 빈펄 사파리 · 혼텀섬 해상 케이블카 · 4대 섬 스노클링 3박 5일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 푸꾸옥 심야 도착 · 빈펄 사파리 · 그랜드월드 21:30 쇼 · 혼텀 7,899m 케이블카 & 4대 섬 호핑 ➔ 심야 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "푸꾸옥",
    "priceKRW": 747000,
    "priceVND": 12775000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/hon_thom_aerial.jpg",
    "additionalImages": [
      "/images/hon_thom_aerial.jpg",
      "/images/phuquoc_sunset_cablecar_1787098424693.jpg",
      "/images/phuquoc_grand_world_night.jpg",
      "/images/phuquoc_kem_beach.jpg",
      "/images/phuquoc_sunset_beach.jpg"
    ],
    "galleryImages": [
      "/images/hon_thom_aerial.jpg",
      "/images/phuquoc_sunset_cablecar_1787098424693.jpg",
      "/images/phuquoc_grand_world_night.jpg",
      "/images/phuquoc_kem_beach.jpg",
      "/images/phuquoc_sunset_beach.jpg"
    ],
    "rating": 5,
    "reviewCount": 36,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 8,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "푸꾸옥 국제공항"
    ],
    "tags": [
      "#푸꾸옥완전정복",
      "#빈펄사파리",
      "#혼텀케이블카",
      "#아쿠아토피아",
      "#4대섬호핑",
      "#그랜드월드",
      "#자유여행"
    ],
    "description": "한국 출발 저녁 비행기(심야 푸꾸옥 도착) 및 심야 귀국편 스케줄에 완벽히 맞춘 푸꾸옥 북부·남부 총망라 3박 5일 완전정복 패키지입니다. 첫날 심야 도착 직후 리조트 숙면을 취한 뒤 둘째 날 빈펄 사파리·그랜드월드 21:30 레이저쇼, 셋째 날 세계 최장 7,899m 혼텀 해상 케이블카·남부 4대 섬 호핑·드론 촬영·선셋 사나토를 즐기고, 넷째 날 체크아웃 투어와 마사지·킹콩마트 쇼핑 후 심야 항공편으로 귀국합니다.",
    "highlights": [
      "아시아 최대 야생 동물원 빈펄 사파리(Vinpearl Safari) 사파리 버스 투어 & 기린 레스토랑",
      "기네스 세계 최장 7,899m 혼텀섬(Hòn Thơm) 해상 케이블카 탑승 & 아쿠아토피아 워터파크",
      "그랜드월드 베니스 운하 곤돌라 & 매일 밤 21:30 수상 분수 레이저쇼 '베니스의 색채'",
      "남부 4대 청정 섬(혼머이룻, 혼감기, 혼몽따이, 산호공원) 고속 카누 호핑 & 스노클링 · 드론 무료 촬영",
      "선셋 사나토 노을 & 마지막 날 쇼핑·VIP 스파 후 심야 푸꾸옥 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 고속 카누",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "사파리 & 혼텀 케이블카 & 4대 섬 호핑 올인원",
    "included": [
      "전용 차량 및 전담 기사",
      "푸꾸옥 4성급 비치 리조트 3박 (2인 1실, 조식 포함)",
      "전 일정 식사 (호텔 조식, 섬 해산물식, 빈펄 뷔페, 분콰이 특식 등)",
      "빈펄 사파리 입장권 및 전용 사파리 버스",
      "혼텀 케이블카 왕복권 & 아쿠아토피아 워터파크 입장권",
      "4대 섬 카누 호핑투어 & 스노클링 장비 일체",
      "드론 무료 항공 촬영 서비스",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "왕복 항공권",
      "씨워커 및 해양 스포츠 선택 이용료",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 푸꾸옥 공항 도착 ➔ 전용 픽업 & 리조트 체크인 휴식",
        "description": "인천·부산 등 한국 공항에서 저녁 출발하여 늦은 밤(21:30~01:30) 푸꾸옥 국제공항 도착. 가이드 미팅 후 전용 리무진으로 비치 리조트에 체크인하고 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "푸꾸옥 4성급 리조트 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "빈펄 사파리 야생동물 탐험 · 기린 레스토랑 · 그랜드월드 분콰이 & 21:30 베니스 쇼",
        "description": "조식 후 아시아 최대 빈펄 사파리에서 전용 사파리 버스를 타고 맹수를 관찰하며 기린 레스토랑에서 이색 중식을 즐깁니다. 오후에는 24시간 잠들지 않는 그랜드월드로 이동해 베니스 곤돌라·상하이 야경, 푸꾸옥 명물 생면 '분콰이' 석식 후 21:30 수상 분수쇼 '베니스의 색채'를 관람합니다.",
        "meal": "조식: 호텔식 / 중식: 기린 레스토랑 특식 / 석식: 푸꾸옥 명물 분콰이 특식",
        "hotel": "푸꾸옥 4성급 리조트 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "세계 최장 혼텀 해상 케이블카 · 남부 4대 섬 카누 호핑 스노클링 · 드론 촬영 · 선셋 사나토",
        "description": "조식 후 7,899m 해상 케이블카로 혼텀섬 아쿠아토피아 워터파크를 즐긴 뒤, 스피드 카누로 혼감기 산호 왕국과 혼몽따이 섬을 호핑하며 스노클링과 무료 드론(Flycam) 항공 촬영을 진행합니다. 해 질 녘 선셋 사나토에서 노을을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 섬 해산물 정식 / 석식: 즈엉동 야시장 씨푸드 바비큐",
        "hotel": "푸꾸옥 4성급 리조트 (2인 1실 · 3박)"
      },
      {
        "day": 4,
        "title": "체크아웃(12:00) · 딘꺼우 바다사원 · 후추/진주 쇼핑 · 90분 VIP 스파 ➔ 심야 공항 샌딩",
        "description": "조식 및 리조트 수영장 여유 휴식 후 12:00 체크아웃(전용 차량 짐 보관). 딘꺼우 바다 사원 산책과 후추 농장·진주 양식장·킹콩마트 특산품 쇼핑 후 저녁 식사와 90분 VIP 스파(샤워 완비)로 개운하게 여독을 풀고 심야 귀국편에 맞춰 푸꾸옥 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 쌀국수 특식 / 석식: 푸꾸옥 로컬 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 3박 5일 푸꾸옥 완전정복 일정을 마칩니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-south-vntravel-phuquoc-sunset-sanato-healing-3d2n",
    "title": "[푸꾸옥/선셋&호핑 2박4일] 선셋 사나토 비치클럽 · 낭만 선셋 투어 & 핑거네일 에메랄드 비치 2박 4일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 푸꾸옥 심야 도착 · 혼몽따이 스노클링 · 선셋 사나토 황금 노을 ➔ 마지막 날 스파/쇼핑 후 심야 공항 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "푸꾸옥",
    "priceKRW": 469000,
    "priceVND": 8015000,
    "duration": "2박 4일 (기내 1박)",
    "imageUrl": "/images/phuquoc_sunset.jpg",
    "additionalImages": [
      "/images/phuquoc_sunset.jpg",
      "/images/phuquoc_sunset_beach.jpg",
      "/images/phuquoc_kem_beach.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/phuquoc_grand_world.jpg"
    ],
    "galleryImages": [
      "/images/phuquoc_sunset.jpg",
      "/images/phuquoc_sunset_beach.jpg",
      "/images/phuquoc_kem_beach.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/phuquoc_grand_world.jpg"
    ],
    "rating": 4.8,
    "reviewCount": 28,
    "isPopular": false,
    "isHotDeal": true,
    "discountPercent": 12,
    "departureCities": [
      "인천",
      "부산",
      "푸꾸옥 국제공항"
    ],
    "tags": [
      "#푸꾸옥선셋",
      "#선셋사나토",
      "#핑거네일섬",
      "#호핑투어",
      "#자유여행",
      "#힐링"
    ],
    "description": "한국 출발 저녁 비행기(늦은 밤 푸꾸옥 도착) 및 마지막 날 심야 출국편에 맞춘 푸꾸옥 감성 힐링 2박 4일 코스입니다. 첫날 심야 입국 후 리조트에서 편안히 숙면하고, 둘째 날 에메랄드빛 혼몽따이(핑거네일 섬)·혼감기 스노클링과 무료 드론 촬영 후 선셋 사나토에서 황금빛 일몰을 감상합니다. 셋째 날 체크아웃 후 딘꺼우 사원·쇼핑·90분 전신 스파를 마치고 심야 항공편으로 귀국합니다.",
    "highlights": [
      "푸꾸옥 최고의 인생샷 명소 '선셋 사나토(Sunset Sanato)' 비치클럽 & 황금 노을",
      "에메랄드빛 혼몽따이(핑거네일 섬) 스피드 카누 & 산호 스노클링",
      "드론(Flycam) 무료 항공 촬영 서비스 & 즈엉동 야시장 탐방",
      "바다 위 절벽 사원 딘꺼우(Dinh Cậu) 산책 & 푸꾸옥 명물 분콰이 특미",
      "한국인 야간비행 맞춤: 심야 공항 픽업 & 마지막 날 VIP 스파 후 심야 공항 샌딩"
    ],
    "vehicleInfo": "전용 에어컨 차량 & 스피드 카누",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "선셋 사나토 낭만 노을 & 에메랄드 섬 힐링",
    "included": [
      "전용 차량 및 가이드 (심야 공항 픽업·샌딩 포함)",
      "푸꾸옥 4성급 리조트 2박 (조식 포함)",
      "전 일정 식사 (호텔 조식, 섬 해산물 점심, 분콰이 석식)",
      "스피드 카누 탑승 및 스노클링 장비",
      "드론 무료 촬영",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 푸꾸옥 공항 도착 ➔ 전용 픽업 & 리조트 체크인 휴식",
        "description": "한국에서 저녁 출발하여 늦은 밤(21:30~01:30) 푸꾸옥 공항 도착. 가이드 미팅 후 전용 차량으로 비치 리조트에 체크인하고 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "푸꾸옥 4성급 리조트 (2인 1실 · 1박)"
      },
      {
        "day": 2,
        "title": "혼몽따이 카누 호핑 스노클링 · 드론 촬영 · 선셋 사나토 비치클럽 황금 일몰 & 야시장",
        "description": "조식 후 스피드 카누로 남부 청정 섬으로 출항하여 혼몽따이(핑거네일 섬)와 혼감기에서 산호초 스노클링, 해수욕, 무료 드론 촬영을 즐깁니다. 오후에는 선셋 사나토 비치클럽으로 이동해 바다 위 코끼리 조형물과 천국의 문 포토존에서 낭만적인 일몰을 감상한 뒤 즈엉동 야시장에서 분콰이·씨푸드로 밤을 만끽합니다.",
        "meal": "조식: 호텔식 / 중식: 섬 해산물 바비큐 / 석식: 분콰이 특미 & 해변 씨푸드",
        "hotel": "푸꾸옥 4성급 리조트 (2인 1실 · 2박)"
      },
      {
        "day": 3,
        "title": "체크아웃(12:00) · 바다 사원 딘꺼우 · 후추/특산품 쇼핑 · 90분 VIP 스파 ➔ 심야 공항 샌딩",
        "description": "조식 및 리조트 해변 휴식 후 12:00 체크아웃(전용 차량 짐 보관). 바위 위 바다 사원 딘꺼우를 산책하고 후추 농장·킹콩마트 쇼핑과 90분 전신 스파(샤워)를 즐긴 뒤 심야 귀국편 시간에 맞춰 푸꾸옥 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 쌀국수 특식 / 석식: 해변 레스토랑 디너",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)"
      },
      {
        "day": 4,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 도착하여 로맨틱한 푸꾸옥 2박 4일 힐링 일정을 마칩니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-central-신짜오투어-01-danang-bana-hoian-3n5d",
    "title": "[다낭/호이안/바나힐 3박5일] 한국인 맞춤 야간비행 플랜 · 바나힐 골든브릿지 · 호이안 유네스코 고도시 & 미케비치 힐링 (01)",
    "subTitle": "✈️ 늦은 밤 다낭 도착 & 마지막 날 늦은 밤 출발 안심 케어! 바나힐 신의 손 골든브릿지 · 호이안 풍등 야경 & 투본강 소원배 · 체크아웃 스파 쇼핑 투어",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 679000,
    "priceVND": 11590000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/danang_golden_bridge_1786255489649.jpg",
    "additionalImages": [
      "/images/danang_golden_bridge_1786255489649.jpg",
      "/images/hoian_lantern.jpg",
      "/images/my_khe_beach_1786255505556.jpg",
      "/images/banahills_clouds.jpg",
      "/images/danang_city_dragon.jpg"
    ],
    "galleryImages": [
      "/images/danang_golden_bridge_1786255489649.jpg",
      "/images/hoian_lantern.jpg",
      "/images/my_khe_beach_1786255505556.jpg",
      "/images/banahills_clouds.jpg",
      "/images/danang_city_dragon.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 54,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#01",
      "#다낭베스트셀러",
      "#바나힐골든브릿지",
      "#호이안올드타운",
      "#미케비치",
      "#한국인야간비행패턴",
      "#3박5일",
      "#자유여행"
    ],
    "description": "신짜오투어의 가장 사랑받는 다낭·호이안 정통 베스트셀러 투어(01)를 한국인 밤 비행기 일정에 맞춰 완성한 3박 5일 코스입니다. 첫날 늦은 밤 다낭 공항에 도착하면 전담 가이드가 편안하게 호텔로 모셔 푹 쉴 수 있도록 케어해 드립니다. 해발 1,487m 바나힐 정상에서 신비로운 골든브릿지와 프랑스 고성 마을을 만끽하고, 유네스코 호이안 올드타운의 따뜻한 오색 풍등과 투본강 소원배를 즐깁니다. 마지막 날은 12시 체크아웃 투어로 핑크성당, 한시장/롯데마트 쇼핑, 90분 VIP 스파 마사지, 다낭 해산물 만찬을 즐긴 후 늦은 밤 공항으로 여유롭게 이동합니다.",
    "highlights": [
      "한국인 최선호 야간 비행 스케줄 100% 최적화 (첫날 심야 픽업 + 마지막 날 심야 샌딩)",
      "바나힐(Bà Nà Hills) 세계 최장 케이블카 & 신의 손 '골든브릿지' 인생 사진 촬영",
      "유네스코 세계문화유산 호이안(Hội An) 고도시 구시가지, 내원교, 투본강 소원초 띄우기",
      "손짜반도 린응사 67m 동양 최대 해수관음상 & 오행산(마블마운틴) 동굴사원 탐방",
      "마지막 날 12:00 체크아웃 투어 + 한시장/롯데마트 쇼핑 + 90분 VIP 전신 힐링 스파 마사지(샤워 완비)",
      "다낭 용다리(Cầu Rồng) 및 한강변 사랑의 부두 로맨틱 야경 감상",
      "다낭 미케비치 신선 해산물 만찬 & 호이안 전통 반쎄오/화이트로즈 특식"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "다낭 & 호이안 낭만 힐링 베스트셀러 (01)",
    "included": [
      "한국인 맞춤 전 일정 전용 차량 (첫날 늦은 밤 픽업 + 투어 + 마지막 날 늦은 밤 샌딩)",
      "다낭 시내/비치 4성급 호텔 3박 (2인 1실, 매일 조식 포함)",
      "일정표 내 명시된 식사 (호텔 조식 3회, 바나힐 뷔페식, 호이안 특미, 다낭 해산물 만찬 등)",
      "바나힐 케이블카 왕복 이용권 및 국립공원 입장료",
      "호이안 고도시 통합 입장권 및 투본강 소원배 탑승권",
      "마지막 날 90분 VIP 전신 아로마 힐링 마사지 (개별 샤워 가능)",
      "매일 생수(1인 1병) 및 물티슈, 현지 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "왕복 항공권 (요청 시 최저가 항공권 발권 대행 가능)",
      "바나힐 밀랍인형 박물관 등 일부 선택 유료 시설",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤(심야) 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "인천 또는 부산 국제공항에서 저녁 비행기로 출발하여, 다낭 국제공항에 늦은 밤(심야 21:00~00:30)에 도착합니다. 입국장 밖에서 신짜오투어 전용 피켓을 든 전담 한국어 가이드 및 전용 기사와 반갑게 미팅합니다. 전용 에어컨 리무진 차량으로 호텔로 이동하여 신속하게 체크인을 마치고 첫날 밤 편안한 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 특급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "호텔 조식 ➔ 바나힐 케이블카 & 골든브릿지 신의 손 ➔ 프랑스 마을 & 루지 ➔ 미케비치 & 한강 용다리 야경",
        "description": "호텔 조식 후 바나힐로 이동하여 기네스북 등재 세계 최장 케이블카에 탑승합니다. 구름 위 거대한 두 손이 다리를 받치고 있는 경이로운 골든 브릿지에서 인생샷을 남기고 프랑스 중세 고성 마을과 지하 판타지 파크, 알파인 코스터 루지를 자유롭게 만끽합니다. 오후에는 미케비치로 내려와 시원한 파도를 바라보며 커피 한잔의 여유를 즐기고, 저녁에는 용다리와 사랑의 부두 야경을 감상합니다.",
        "meal": "조식: 호텔 뷔페식 / 중식: 바나힐 인터내셔널 뷔페 / 석식: 다낭 마담란 베트남 정식",
        "hotel": "다낭 4성급 특급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "손짜반도 린응사(해수관음상) ➔ 오행산(마블마운틴) 동굴사원 ➔ 호이안 유네스코 올드타운 풍등거리 & 소원배",
        "description": "호텔 조식 후 손짜반도 영응사(린응사)에 올라 67m 해수관음상과 다낭 미케비치 전경을 감상합니다. 대리석으로 이루어진 신비로운 오행산의 현공동굴과 전망대를 관람한 후 호이안으로 이동합니다. 유네스코 고도시 호이안 올드타운에서 일본다리(내원교), 풍흥고가를 둘러보고, 해 질 녘 수천 개의 풍등이 빛나는 투본강에서 촛불 소원배를 띄웁니다.",
        "meal": "조식: 호텔 뷔페식 / 중식: 다낭 로컬식 / 석식: 호이안 화이트로즈 & 모닝글로리 전통식",
        "hotel": "다낭 4성급 특급 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "체크아웃 투어 ➔ 핑크성당 ➔ 한시장 & 롯데마트 쇼핑 ➔ 90분 VIP 힐링 스파 ➔ 해산물 만찬 ➔ 늦은 밤 공항 출발",
        "description": "여유로운 조식 후 12:00 체크아웃합니다. 짐은 전용 투어 차량에 안전하게 싣고 체크아웃 투어를 시작합니다. 프랑스풍 분홍빛 다낭 대성당(핑크성당)을 관람하고, 한시장과 롯데마트에서 아오자이, 건망고, 베트남 커피, 라탄백 등을 쇼핑합니다. 여행의 피로를 풀어주는 90분 VIP 힐링 전신 아로마 마사지(개별 샤워 가능)를 받은 후, 푸짐한 다낭 해산물 만찬을 즐깁니다. 21:30~22:30 다낭 공항으로 이동하여 가이드 인솔 하에 안심 출국 수속을 마치고 늦은 밤 비행기에 탑승합니다.",
        "meal": "조식: 호텔 뷔페식 / 중식: 냐벱 반쎄오 맛집 / 석식: 다낭 씨푸드 해산물 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "밤새 기내에서 편안히 숙면을 취한 후, 이른 아침(06:00~08:30) 인천 또는 부산 국제공항에 도착합니다. 입국 수속 및 수하물 수령 후 행복하고 소중한 추억을 가득 안고 따뜻한 집으로 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-02-danang-cu-lao-cham-3n5d",
    "title": "[다낭/참섬스노클링&바나힐 3박5일] 한국인 맞춤 야간비행 플랜 · 에메랄드 참섬 스노클링 · 바나힐 신의손 & 호이안 풍등 (02)",
    "subTitle": "✈️ 야간 비행기 맞춤 3박 5일 풀코스! 청정 참섬(Cù Lao Chàm) 스피드보트 & 산호초 호핑 · 바나힐 골든브릿지 · 호이안 소원배 · 체크아웃 스파 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 723000,
    "priceVND": 12350000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/my_khe_beach_1786255505556.jpg",
    "additionalImages": [
      "/images/my_khe_beach_1786255505556.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/danang_city_dragon_1788400718422.jpg"
    ],
    "galleryImages": [
      "/images/my_khe_beach_1786255505556.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/danang_city_dragon_1788400718422.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 46,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 8,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#02",
      "#참섬스노클링",
      "#쿠라오참",
      "#바나힐",
      "#호이안소원배",
      "#3박5일",
      "#한국인야간비행패턴",
      "#자유여행"
    ],
    "description": "유네스코 세계생물권보전지역인 청정 산호섬 '참섬(Cù Lao Chàm)'의 투명한 바다 스노클링과 바나힐 골든브릿지, 호이안 고도시를 함께 묶은 신짜오투어의 02 정품 투어입니다. 늦은 밤 다낭 공항 도착부터 마지막 날 늦은 밤 공항 샌딩까지 한국인 비행 패턴에 맞춰 완벽하게 진행됩니다. 쾌속 스피드보트로 참섬에 도착하여 열대어와 산호초를 감상하고 섬 특산 해산물 점심을 즐긴 뒤 호이안 야간 풍등거리와 바나힐 케이블카를 누립니다.",
    "highlights": [
      "유네스코 세계생물권보전지역 참섬(Cù Lao Chàm) 스피드보트 & 산호초 스노클링",
      "바나힐(Bà Nà Hills) 해발 1,487m 국립공원 케이블카 & 신의 손 골든브릿지",
      "유네스코 호이안 올드타운 풍등거리 야경 & 투본강 나룻배 소원초 띄우기",
      "손짜반도 린응사 67m 해수관음상 & 오행산 마블마운틴 동굴",
      "마지막 날 12시 체크아웃 투어 + 한시장 쇼핑 + 90분 VIP 스파 마사지 + 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 고속 스피드보트",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "참섬 에메랄드 스노클링 & 바나힐 호이안 힐링 (02)",
    "included": [
      "한국인 맞춤 전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "참섬 왕복 고속 스피드보트 및 스노클링 장비 일체(마스크, 구명조끼, 오리발)",
      "다낭 4성급 호텔 3박 (조식 포함)",
      "바나힐 케이블카 왕복권 및 입장료, 호이안 통합권 및 소원배",
      "전 일정 식사 (호텔 조식 3회, 참섬 해산물 BBQ, 바나힐 뷔페 등)",
      "마지막 날 90분 VIP 힐링 전신 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "왕복 항공권",
      "씨워커(Sea Walker) 선택 체험",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 편안히 숙면합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "끄다이 항구 출발 ➔ 참섬(Cù Lao Chàm) 스피드보트 ➔ 산호초 스노클링 & 해산물 중식 ➔ 호이안 올드타운 풍등 야경",
        "description": "호텔 조식 후 끄다이 항구로 이동하여 스피드보트를 타고 청정 참섬으로 출항합니다. 산호초가 화려한 포인트에서 스노클링을 즐기고 신선한 섬 해산물 바비큐 점심을 맛봅니다. 오후에 호이안으로 이동하여 고도시를 산책하고 해 질 녘 투본강에서 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 참섬 해산물 BBQ 특식 / 석식: 호이안 전통 정식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "바나힐 국립공원 케이블카 ➔ 골든브릿지 신의 손 ➔ 프랑스 마을 판타지 파크 ➔ 미케비치 산책",
        "description": "조식 후 바나힐로 이동하여 케이블카에 탑승합니다. 골든브릿지와 프랑스 고성 마을, 꽃정원, 루지를 자유롭게 즐기고 다낭으로 돌아와 미케비치를 산책합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 마담란 베트남식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "체크아웃 투어 ➔ 손짜반도 린응사 ➔ 오행산 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 12:00 체크아웃. 짐을 전용 차량에 싣고 손짜반도 해수관음상과 오행산을 관람합니다. 한시장에서 특산품을 쇼핑하고 90분 VIP 전신 마사지로 피로를 푼 뒤 해산물 만찬을 즐기고 늦은 밤 다낭 공항으로 이동하여 출국 비행기에 탑승합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 쌀국수 / 석식: 다낭 해산물 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-03-danang-hoian-hue-3n5d",
    "title": "[다낭/호이안/고도 후에 3박5일] 한국인 맞춤 야간비행 플랜 · 고도 후에 황궁 & 바나힐 · 호이안 유네스코 문화유산 답사 (03)",
    "subTitle": "✈️ 야간 비행기 맞춤 3박 5일 헤리티지! 베트남 마지막 응우옌 왕조 황궁 대내 · 바나힐 골든브릿지 · 호이안 풍등거리 & 체크아웃 스파",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 704000,
    "priceVND": 12025000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/hue_imperial_citadel_1788400737935.jpg",
    "additionalImages": [
      "/images/hue_imperial_citadel_1788400737935.jpg",
      "/images/hoian_lantern.jpg",
      "/images/banahills_clouds.jpg",
      "/images/danang_marble_mountains.jpg",
      "/images/hue_imperial_citadel.jpg"
    ],
    "galleryImages": [
      "/images/hue_imperial_citadel_1788400737935.jpg",
      "/images/hoian_lantern.jpg",
      "/images/banahills_clouds.jpg",
      "/images/danang_marble_mountains.jpg",
      "/images/hue_imperial_citadel.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 41,
    "isPopular": false,
    "isHotDeal": false,
    "discountPercent": 7,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#03",
      "#후에황궁",
      "#바나힐",
      "#호이안올드타운",
      "#티엔무사원",
      "#카이딘릉",
      "#3박5일",
      "#자유여행"
    ],
    "description": "베트남 중부의 2대 유네스코 세계문화유산인 고도 후에 황궁과 호이안 올드타운, 그리고 현대적인 바나힐 골든브릿지를 3박 5일로 압축 정복하는 신짜오투어의 03 정품 투어입니다. 늦은 밤 다낭 공항 도착 시 단독 픽업으로 편안하게 휴식하고, 다음 날 웅장한 바나힐과 호이안을 거쳐 하이반 고개를 넘어 고도 후에로 향합니다. 응우옌 왕조의 황궁 대내와 카이딘 왕릉을 깊이 있게 답사하고 마지막 날 체크아웃 스파 쇼핑 후 늦은 밤 공항으로 샌딩됩니다.",
    "highlights": [
      "한국인 맞춤 야간비행 3박 5일 안심 케어 (심야 픽업 + 심야 샌딩)",
      "유네스코 세계문화유산 후에 대내(Đại Nội) 황궁 & 카이딘 황제릉 답사",
      "흐엉강 강변 7층 팔각탑 티엔무 사원(Chùa Thiên Mụ) 관람",
      "바나힐 케이블카 & 신의 손 골든브릿지 파노라마",
      "호이안 고도시 투본강 소원배 & 오색 풍등거리 야간 투어",
      "마지막 날 12시 체크아웃 투어 + 90분 VIP 스파 마사지 + 디너 만찬"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "다낭 & 호이안 & 고도 후에 헤리티지 일주 (03)",
    "included": [
      "전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "4성급 호텔 3박 (다낭 2박 + 후에 1박, 조식 포함)",
      "전 일정 식사 (호텔 조식 3회, 바나힐 뷔페, 후에 궁중요리 등)",
      "후에 황궁 대내, 카이딘 릉, 티엔무 사원, 바나힐 케이블카, 호이안 통합권",
      "마지막 날 90분 VIP 힐링 전신 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "바나힐 골든브릿지 & 케이블카 ➔ 호이안 유네스코 올드타운 & 투본강 소원배 야경",
        "description": "조식 후 바나힐로 이동하여 케이블카를 타고 골든브릿지와 프랑스 마을을 관람합니다. 오후에는 호이안으로 이동하여 일본다리와 구시가지를 둘러보고 저녁에 투본강에서 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 호이안 전통식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "하이반 고개 드라이브 ➔ 고도 후에 이동 ➔ 유네스코 후에 대내 황궁 ➔ 티엔무 사원 & 카이딘 릉",
        "description": "조식 후 하이반 고개를 넘어 고도 후에로 이동합니다. 13대 황제가 다스렸던 후에 대내 황궁과 흐엉강변의 티엔무 사원, 동서양 양식이 융합된 카이딘 황제릉을 둘러본 뒤 후에 시내 호텔에 체크인합니다.",
        "meal": "조식: 호텔식 / 중식: 후에 전통 궁중요리 / 석식: 후에 분보후에 특식",
        "hotel": "후에 4성급 헤리티지 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "체크아웃 투어 ➔ 다낭 귀환 ➔ 핑크성당 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 체크아웃. 하이반 터널을 지나 다낭으로 복귀하여 핑크성당과 한시장에서 기념품을 쇼핑합니다. 90분 VIP 전신 마사지로 피로를 풀고 다낭 해산물 만찬을 즐긴 뒤 늦은 밤 공항으로 이동합니다.",
        "meal": "조식: 호텔식 / 중식: 랑코 해변식 / 석식: 다낭 씨푸드 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-04-danang-nui-than-tai-3n5d",
    "title": "[다낭/누이탄타이 온천/바나힐 3박5일] 한국인 맞춤 야간비행 플랜 · 누이탄타이 천연온천 워터파크 & 바나힐 · 호이안 힐링 (04)",
    "subTitle": "✈️ 야간 비행기 최적화 3박 5일 웰니스 힐링! 누이탄타이(Núi Thần Tài) 온천 국립공원 미네랄 온천욕 & 머드온천 · 바나힐 골든브릿지 · 체크아웃 스파",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 713000,
    "priceVND": 12180000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/nui_than_tai_park.jpg",
    "additionalImages": [
      "/images/nui_than_tai_park.jpg",
      "/images/banahills_clouds.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/mykhe_beach.jpg"
    ],
    "galleryImages": [
      "/images/nui_than_tai_park.jpg",
      "/images/banahills_clouds.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/mykhe_beach.jpg"
    ],
    "rating": 4.8,
    "reviewCount": 38,
    "isPopular": false,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#04",
      "#누이탄타이",
      "#천연온천",
      "#바나힐",
      "#호이안풍등",
      "#온천워터파크",
      "#3박5일",
      "#자유여행"
    ],
    "description": "바나산 국립공원 자락에 위치한 다낭 최고의 천연 온천 테마파크 '누이탄타이(Núi Thần Tài)'에서 천연 미네랄 온천욕과 일본식 온천달걀, 머드 스파, 워터파크를 즐기고 바나힐 골든브릿지와 호이안 올드타운을 엮은 신짜오투어의 04 웰니스 힐링 투어입니다. 늦은 밤 다낭 공항 도착부터 마지막 날 늦은 밤 샌딩까지 완벽하게 전담 가이드가 풀케어합니다.",
    "highlights": [
      "누이탄타이(Núi Thần Tài) 천연 미네랄 유황 온천욕 & 자연 속 워터파크",
      "온천수로 삶은 일본식 온천 달걀 체험 & 롱띠엔 동굴 관람",
      "바나힐(Bà Nà Hills) 골든브릿지 신의 손 & 프랑스 테마파크",
      "호이안 고도시 투본강 소원배 & 낭만 풍등 야간 투어",
      "마지막 날 12시 체크아웃 투어 + 한시장 쇼핑 + 90분 VIP 스파 마사지 + 공항 샌딩"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "누이탄타이 온천 웰니스 & 바나힐 호이안 힐링 (04)",
    "included": [
      "한국인 맞춤 전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "다낭 4성급 호텔 3박 (조식 포함)",
      "누이탄타이 온천 테마파크 통합 입장권 및 온천욕",
      "바나힐 케이블카 왕복권 및 호이안 통합권/소원배",
      "전 일정 식사 (호텔 조식 3회, 온천 뷔페, 바나힐 뷔페, 해산물 만찬 등)",
      "마지막 날 90분 VIP 힐링 전신 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "누이탄타이 프리미엄 머드탕/우유탕 선택 이용료",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "누이탄타이(Núi Thần Tài) 온천 국립공원 ➔ 천연 미네랄 온천욕 & 워터파크 ➔ 온천달걀 체험 ➔ 호이안 올드타운 풍등 야경",
        "description": "조식 후 누이탄타이 온천 테마파크로 이동합니다. 피로를 풀어주는 천연 미네랄 온천욕과 유황 노천탕, 파도풀 워터파크를 즐기고 온천수로 삶은 달걀을 맛봅니다. 오후에 호이안으로 이동하여 고도시 풍등 거리를 산책하고 투본강에서 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 누이탄타이 뷔페식 / 석식: 호이안 전통 정식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "바나힐 국립공원 케이블카 ➔ 골든브릿지 신의 손 ➔ 프랑스 마을 판타지 파크 ➔ 미케비치",
        "description": "조식 후 바나힐로 이동하여 케이블카를 타고 골든브릿지와 프랑스 마을, 루지를 즐깁니다. 미케비치 해변 카페에서 휴식을 취합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 마담란 베트남 정식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "체크아웃 투어 ➔ 핑크성당 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 해산물 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 12:00 체크아웃. 짐을 싣고 핑크성당과 한시장 쇼핑 후 90분 VIP 전신 마사지로 피로를 풉니다. 해산물 만찬을 즐긴 뒤 늦은 밤 공항으로 이동하여 출국합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 쌀국수 / 석식: 다낭 씨푸드 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 5,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-05-danang-cu-lao-cham-4n6d",
    "title": "[다낭/호이안/바나힐/참섬 4박6일] 한국인 맞춤 야간비행 플랜 · 청정 참섬 스노클링 · 바나힐 골든브릿지 & 호이안 여유일주 (05)",
    "subTitle": "✈️ 야간 비행기 맞춤 4박 6일 여유 일주! 유네스코 참섬 스노클링 & 깜탄 코코넛 바구니배 · 바나힐 골든브릿지 · 체크아웃 스파 쇼핑",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 855000,
    "priceVND": 14617500,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/hoian_lantern_night_1787097792559.jpg",
    "additionalImages": [
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/mykhe_beach.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "galleryImages": [
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/coral_reef_fish.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/mykhe_beach.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 49,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 8,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#05",
      "#4박6일",
      "#참섬스노클링",
      "#깜탄바구니배",
      "#바나힐",
      "#호이안올드타운",
      "#한국인야간비행패턴",
      "#자유여행"
    ],
    "description": "신짜오투어의 인기 4일 코스(05)를 한국인 밤 비행 스케줄에 맞춰 여유로운 4박 6일로 확장한 프리미엄 패키지입니다. 참섬의 아름다운 산호초 스노클링뿐 아니라 울창한 깜탄 코코넛 숲에서 흥겨운 바구니배(Thuyền Thúng) 체험까지 모두 포함되어 있습니다. 바나힐 골든브릿지와 호이안 올드타운 풍등 야경, 미케비치 자유 시간까지 알차게 즐긴 후 늦은 밤 출국합니다.",
    "highlights": [
      "한국인 최선호 야간 비행 스케줄 100% 최적화 (첫날 심야 픽업 + 마지막 날 심야 샌딩)",
      "유네스코 참섬(Cù Lao Chàm) 스피드보트 & 산호초 스노클링",
      "깜탄 코코넛숲 전통 원형 바구니배 탑승 & 어부 그물 던지기 체험",
      "바나힐 국립공원 케이블카 & 신의 손 골든브릿지",
      "유네스코 호이안 올드타운 풍등거리 & 투본강 소원배",
      "마지막 날 12:00 체크아웃 투어 + 90분 VIP 스파 마사지 + 해산물 만찬"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 & 고속 스피드보트",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "참섬 스노클링 & 바구니배 & 바나힐 여유 일주 (05)",
    "included": [
      "전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "참섬 왕복 스피드보트 및 스노클링 장비 일체, 코코넛 바구니배 탑승권",
      "다낭 4성급 호텔 4박 (조식 포함)",
      "바나힐 케이블카 왕복권 및 호이안 통합권/소원배",
      "전 일정 식사 (호텔 조식 4회, 참섬 해산물 BBQ, 바나힐 뷔페 등)",
      "마지막 날 90분 VIP 전신 힐링 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "끄다이 항구 출발 ➔ 참섬(Cù Lao Chàm) 스피드보트 ➔ 산호초 스노클링 & 해산물 중식 ➔ 미케비치 휴식",
        "description": "조식 후 끄다이 항구로 이동하여 스피드보트를 타고 참섬으로 향합니다. 알록달록한 산호초 스노클링을 즐기고 신선한 해산물 바비큐 점심을 즐긴 뒤 다낭으로 돌아와 미케비치에서 휴식합니다.",
        "meal": "조식: 호텔식 / 중식: 참섬 해산물 BBQ / 석식: 다낭 로컬 특식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "깜탄 코코넛숲 전통 바구니배 체험 ➔ 유네스코 호이안 올드타운 & 투본강 소원배 야경",
        "description": "조식 후 깜탄 코코넛 숲으로 이동하여 전통 바구니배를 타고 스릴 넘치는 스핀 쇼와 전통 그물 던지기를 체험합니다. 오후에는 호이안 올드타운으로 이동하여 구시가지를 산책하고 저녁에 투본강에서 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 호이안 로컬식 / 석식: 호이안 모닝글로리 전통식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "바나힐 국립공원 케이블카 ➔ 골든브릿지 신의 손 ➔ 프랑스 마을 판타지 파크 ➔ 한강 용다리 야경",
        "description": "조식 후 바나힐로 이동하여 케이블카를 타고 골든브릿지와 프랑스 고성 마을, 루지를 즐깁니다. 저녁에는 다낭 한강변 사랑의 부두와 용다리 야경을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 마담란 베트남 정식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 5,
        "title": "체크아웃 투어 ➔ 손짜반도 린응사 ➔ 오행산 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 12:00 체크아웃. 짐을 싣고 손짜반도 해수관음상과 오행산 동굴사원을 둘러봅니다. 한시장에서 특산품을 쇼핑하고 90분 VIP 마사지로 피로를 푼 뒤 해산물 만찬을 즐기고 늦은 밤 공항으로 이동하여 출국합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 쌀국수 / 석식: 다낭 씨푸드 해산물 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 6,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-06-danang-hoian-hue-4n6d",
    "title": "[다낭/호이안/고도 후에 4박6일] 한국인 맞춤 야간비행 플랜 · 응우옌 황궁 대내 & 바나힐 · 호이안 유네스코 그랜드 (06)",
    "subTitle": "✈️ 야간 비행기 최적화 4박 6일 그랜드 헤리티지! 베트남 천년 고도 후에 황궁 & 카이딘 왕릉 · 바나힐 골든브릿지 · 호이안 풍등거리 & 체크아웃 스파",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 832000,
    "priceVND": 14217500,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/danang_city_dragon_1788400718422.jpg",
    "additionalImages": [
      "/images/danang_city_dragon_1788400718422.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/hoian_lantern.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "galleryImages": [
      "/images/danang_city_dragon_1788400718422.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/hoian_lantern.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "rating": 5,
    "reviewCount": 52,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 12,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#06",
      "#4박6일",
      "#후에황궁",
      "#바나힐골든브릿지",
      "#호이안올드타운",
      "#한국인야간비행패턴",
      "#헤리티지일주",
      "#자유여행"
    ],
    "description": "신짜오투어의 대표 헤리티지 투어(06)를 한국인 밤 비행 일정에 맞춘 4박 6일 풀코스입니다. 베트남 마지막 왕조의 수도 후에 대내(황궁), 카이딘 왕릉, 티엔무 사원을 여유롭게 둘러보고 바나힐 골든브릿지와 호이안 올드타운의 오색 풍등 야경까지 중부의 핵심 명소를 완벽히 답사합니다. 첫날 늦은 밤 다낭 공항 도착부터 마지막 날 체크아웃 스파 쇼핑 후 늦은 밤 샌딩까지 안전하게 모십니다.",
    "highlights": [
      "한국인 맞춤 야간비행 4박 6일 안심 케어 (심야 픽업 + 심야 샌딩)",
      "유네스코 후에 황궁(대내) 오문, 태화전, 자금성 집중 답사",
      "서양 바로크와 동양미의 결합 카이딘 황제릉 & 티엔무 사원",
      "바나힐 케이블카 & 신의 손 골든브릿지",
      "호이안 고도시 투본강 소원배 & 낭만 풍등 야간 투어",
      "마지막 날 12시 체크아웃 투어 + 한시장 쇼핑 + 90분 VIP 스파 마사지 + 만찬"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "다낭 & 호이안 & 고도 후에 황궁 그랜드 일주 (06)",
    "included": [
      "전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "4성급 호텔 4박 (다낭 3박 + 후에 1박, 조식 포함)",
      "후에 황궁 대내, 카이딘 릉, 티엔무 사원, 바나힐 케이블카, 호이안 통합권/소원배",
      "전 일정 식사 (호텔 조식 4회, 바나힐 뷔페, 후에 황실 궁중요리 등)",
      "마지막 날 90분 VIP 힐링 전신 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "손짜반도 린응사 ➔ 오행산(마블마운틴) ➔ 호이안 유네스코 올드타운 & 투본강 소원배 야경",
        "description": "조식 후 손짜반도 해수관음상과 오행산을 둘러봅니다. 오후에 호이안으로 이동하여 구시가지의 고택들을 관람하고 밤에는 투본강에서 촛불 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 다낭 로컬식 / 석식: 호이안 화이트로즈 & 반쎄오",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "바나힐 국립공원 케이블카 ➔ 골든브릿지 신의 손 ➔ 프랑스 마을 판타지 파크 ➔ 한강 용다리 야경",
        "description": "조식 후 바나힐로 이동하여 케이블카를 타고 골든브릿지와 프랑스 고성 마을, 루지를 즐깁니다. 저녁에는 다낭 한강변 사랑의 부두와 용다리 야경을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 마담란 베트남식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "하이반 고개 드라이브 ➔ 고도 후에 이동 ➔ 후에 황궁 대내 ➔ 티엔무 사원 & 카이딘 릉",
        "description": "조식 후 하이반 고개를 넘어 고도 후에로 이동합니다. 웅장한 후에 대내 황궁과 티엔무 사원, 카이딘 황제릉을 집중 답사하고 후에 호텔에 투숙합니다.",
        "meal": "조식: 호텔식 / 중식: 후에 전통 궁중요리 / 석식: 후에 분보후에 특식",
        "hotel": "후에 4성급 헤리티지 호텔 (2인 1실)"
      },
      {
        "day": 5,
        "title": "체크아웃 투어 ➔ 다낭 복귀 ➔ 핑크성당 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 해산물 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 체크아웃. 다낭으로 돌아와 핑크성당과 한시장에서 쇼핑을 즐깁니다. 90분 VIP 전신 마사지로 피로를 푼 뒤 해산물 만찬을 즐기고 늦은 밤 공항으로 이동하여 출국합니다.",
        "meal": "조식: 호텔식 / 중식: 랑코 해변식 / 석식: 다낭 씨푸드 해산물 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 6,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-07-danang-nui-than-tai-4n6d",
    "title": "[다낭/누이탄타이 온천/바나힐 4박6일] 한국인 맞춤 야간비행 플랜 · 누이탄타이 천연온천 & 바나힐 · 호이안 프리미엄 힐링 (07)",
    "subTitle": "✈️ 야간 비행기 최적화 4박 6일 힐링 웰니스! 누이탄타이 천연 온천 테마파크 워터파크 & 머드욕 · 바나힐 골든브릿지 · 호이안 풍등 & 체크아웃 스파",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 843000,
    "priceVND": 14417500,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/mykhe_beach.jpg",
    "additionalImages": [
      "/images/mykhe_beach.jpg",
      "/images/nui_than_tai_park.jpg",
      "/images/danang_golden_bridge_1786255489649.jpg",
      "/images/hoian_lantern.jpg",
      "/images/danang_city_dragon.jpg"
    ],
    "galleryImages": [
      "/images/mykhe_beach.jpg",
      "/images/nui_than_tai_park.jpg",
      "/images/danang_golden_bridge_1786255489649.jpg",
      "/images/hoian_lantern.jpg",
      "/images/danang_city_dragon.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 36,
    "isPopular": false,
    "isHotDeal": true,
    "discountPercent": 10,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#07",
      "#4박6일",
      "#누이탄타이",
      "#천연온천",
      "#바나힐",
      "#호이안올드타운",
      "#한국인야간비행패턴",
      "#웰니스힐링"
    ],
    "description": "다낭 천연 온천 테마파크 '누이탄타이(Núi Thần Tài)'에서의 힐링 온천욕과 바나힐 골든브릿지, 유네스코 호이안 올드타운을 여유롭게 누리는 4박 6일 프리미엄 힐링 패키지(07)입니다. 첫날 늦은 밤 다낭 공항 도착 시 단독 픽업으로 편안하게 휴식하고, 온천과 테마파크, 문화 유적을 균형 있게 탐방한 뒤 마지막 날 12시 체크아웃 투어와 90분 VIP 스파 후 늦은 밤 공항에 안전하게 탑승합니다.",
    "highlights": [
      "한국인 맞춤 야간비행 4박 6일 안심 케어 (심야 픽업 + 심야 샌딩)",
      "누이탄타이 천연 미네랄 온천욕 & 워터파크 & 온천달걀 체험",
      "바나힐 케이블카 & 신의 손 골든브릿지 & 프랑스 마을 루지",
      "호이안 올드타운 풍등거리 야경 & 투본강 소원배",
      "손짜반도 린응사 67m 해수관음상 & 오행산 동굴사원",
      "마지막 날 12시 체크아웃 투어 + 한시장 쇼핑 + 90분 VIP 스파 마사지 + 해산물 만찬"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "누이탄타이 온천 웰니스 & 바나힐 호이안 4박 6일 (07)",
    "included": [
      "전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "다낭 4성급 호텔 4박 (조식 포함)",
      "누이탄타이 온천 테마파크 통합 입장권 및 온천욕",
      "바나힐 케이블카 왕복권 및 호이안 통합권/소원배",
      "전 일정 식사 (호텔 조식 4회, 온천 뷔페, 바나힐 뷔페, 해산물 만찬 등)",
      "마지막 날 90분 VIP 힐링 전신 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "누이탄타이(Núi Thần Tài) 온천 테마파크 ➔ 천연 유황 온천욕 & 워터파크 ➔ 온천달걀 체험 ➔ 미케비치 야경",
        "description": "조식 후 누이탄타이 온천 테마파크로 이동하여 천연 미네랄 온천욕과 워터파크, 온천 달걀을 즐깁니다. 다낭으로 돌아와 미케비치 해안 야경을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 누이탄타이 뷔페식 / 석식: 다낭 마담란 베트남식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "바나힐 국립공원 케이블카 ➔ 골든브릿지 신의 손 ➔ 프랑스 고성 마을 ➔ 한강 용다리 야경",
        "description": "조식 후 바나힐로 이동하여 케이블카를 타고 골든브릿지와 프랑스 마을, 루지를 즐깁니다. 저녁에는 다낭 한강변 사랑의 부두와 용다리 야경을 감상합니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 다낭 로컬 특식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "손짜반도 린응사 ➔ 오행산(마블마운틴) ➔ 유네스코 호이안 올드타운 & 투본강 소원배 야경",
        "description": "조식 후 손짜반도 해수관음상과 오행산 동굴사원을 둘러봅니다. 오후에 호이안으로 이동하여 구시가지를 산책하고 밤에는 투본강에서 촛불 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 다낭 현지식 / 석식: 호이안 모닝글로리 전통식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 5,
        "title": "체크아웃 투어 ➔ 핑크성당 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 해산물 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 12:00 체크아웃. 짐을 싣고 핑크성당과 한시장에서 기념품을 쇼핑합니다. 90분 VIP 전신 마사지로 피로를 푼 뒤 해산물 만찬을 즐기고 늦은 밤 공항으로 이동하여 출국합니다.",
        "meal": "조식: 호텔식 / 중식: 현지 쌀국수 / 석식: 다낭 씨푸드 해산물 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 6,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-central-신짜오투어-08-danang-hue-phongnha-4n6d",
    "title": "[다낭/후에/광빈 퐁냐 4박6일] 한국인 맞춤 야간비행 플랜 · 퐁냐케방 세계자연유산 & 고도 후에 황궁 · 바나힐 그랜드일주 (08)",
    "subTitle": "✈️ 야간 비행기 최적화 4박 6일 중부 대종주! 세계 최대 카르스트 퐁냐 동굴 지하강 유람 · 고도 후에 황궁 · 바나힐 골든브릿지 · 체크아웃 스파 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 912000,
    "priceVND": 15580000,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/phong_nha_cave.jpg",
    "additionalImages": [
      "/images/phong_nha_cave.jpg",
      "/images/phong_nha_river.jpg",
      "/images/hue_imperial_citadel_1788400737935.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "galleryImages": [
      "/images/phong_nha_cave.jpg",
      "/images/phong_nha_river.jpg",
      "/images/hue_imperial_citadel_1788400737935.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "rating": 5,
    "reviewCount": 44,
    "isPopular": true,
    "isHotDeal": false,
    "discountPercent": 8,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "다낭 국제공항"
    ],
    "tags": [
      "#08",
      "#4박6일",
      "#퐁냐케방국립공원",
      "#퐁냐동굴",
      "#후에황궁",
      "#바나힐",
      "#한국인야간비행패턴",
      "#자유여행"
    ],
    "description": "유네스코 세계자연유산인 광빈 퐁냐-케방 국립공원의 지하강 동굴과 고도 후에 황궁, 바나힐 골든브릿지, 호이안 고도시까지 중부의 3대 세계유산을 총망라한 신짜오투어의 최고봉 투어(08)입니다. 늦은 밤 다낭 공항 도착 픽업으로 편안히 휴식하고, 손강 모터보트를 타고 거대한 퐁냐 동굴 내부를 탐험하며 후에 왕조의 화려한 궁궐을 답사합니다. 마지막 날 체크아웃 투어와 90분 VIP 스파 후 늦은 밤 공항에 안전하게 탑승합니다.",
    "highlights": [
      "한국인 맞춤 야간비행 4박 6일 안심 케어 (심야 픽업 + 심야 샌딩)",
      "유네스코 세계자연유산 퐁냐-케방(Phong Nha - Kẻ Bàng) 국립공원 지하강 동굴 보트 탐험",
      "광찌 라방(La Vang) 가톨릭 대성지 순례",
      "유네스코 후에 황궁(대내) 및 카이딘 황제릉 답사",
      "바나힐 케이블카 & 신의 손 골든브릿지 파노라마",
      "호이안 올드타운 풍등거리 야경 & 투본강 소원배",
      "마지막 날 12시 체크아웃 투어 + 한시장 쇼핑 + 90분 VIP 스파 마사지 + 해산물 만찬"
    ],
    "vehicleInfo": "최신형 전용 에어컨 리무진 / 전용 투어 차량",
    "guideInfo": "신짜오투어 전담 현지 가이드 (한국어 안내 지원)",
    "travelTheme": "퐁냐케방 국립공원 & 고도 후에 황궁 대종주 (08)",
    "included": [
      "전 일정 전용 차량 (첫날 심야 픽업 + 투어 + 마지막 날 심야 샌딩)",
      "4성급 호텔 4박 (다낭 2박 + 후에 2박, 조식 포함)",
      "퐁냐 동굴 모터보트 승선권 및 국립공원 입장료",
      "후에 황궁 대내, 카이딘 릉, 바나힐 케이블카, 호이안 통합권/소원배",
      "전 일정 식사 (호텔 조식 4회, 퐁냐 토종닭 특식, 후에 궁중요리, 바나힐 뷔페 등)",
      "마지막 날 90분 VIP 힐링 전신 마사지",
      "생수 및 여행자 보험"
    ],
    "excluded": [
      "개인 경비 및 매너팁",
      "항공권",
      "천국의 동굴(Thiên Đường) 전동차 선택 이용",
      "부가세(VAT)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 다낭 늦은 밤 도착 ➔ 가이드 미팅 ➔ 호텔 체크인 & 숙면",
        "description": "한국에서 저녁 비행기로 출발하여 늦은 밤 다낭 공항에 도착합니다. 가이드 미팅 후 전용 리무진으로 호텔로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 2,
        "title": "바나힐 국립공원 케이블카 ➔ 골든브릿지 신의 손 ➔ 호이안 유네스코 올드타운 & 투본강 소원배 야경",
        "description": "조식 후 바나힐로 이동하여 케이블카를 타고 골든브릿지와 프랑스 고성 마을을 즐깁니다. 오후에 호이안으로 이동하여 구시가지를 산책하고 밤에는 투본강에서 촛불 소원배를 띄웁니다.",
        "meal": "조식: 호텔식 / 중식: 바나힐 뷔페식 / 석식: 호이안 전통식",
        "hotel": "다낭 4성급 호텔 (2인 1실)"
      },
      {
        "day": 3,
        "title": "하이반 고개 드라이브 ➔ 고도 후에 이동 ➔ 후에 황궁 대내 & 카이딘 황제릉 ➔ 티엔무 사원",
        "description": "조식 후 하이반 고개를 넘어 고도 후에로 이동합니다. 응우옌 왕조의 황궁 대내와 카이딘 황제릉, 티엔무 사원을 관람하고 후에 호텔에 체크인합니다.",
        "meal": "조식: 호텔식 / 중식: 후에 전통 궁중요리 / 석식: 후에 로컬 특미",
        "hotel": "후에 4성급 헤리티지 호텔 (2인 1실)"
      },
      {
        "day": 4,
        "title": "후에 출발 ➔ 꽝찌 라방 성지 ➔ 유네스코 퐁냐케방 국립공원 천연동굴 지하강 보트 탐험 ➔ 후에 복귀",
        "description": "이른 아침 조식 후 라방 성모 성지를 거쳐 퐁냐케방 국립공원으로 이동합니다. 손강 모터보트를 타고 세계 최대 카르스트 퐁냐 동굴 내부로 들어가 화려한 종유석과 석순을 탐험한 후 후에로 복귀합니다.",
        "meal": "조식: 호텔식 / 중식: 퐁냐 토종닭 구이 특식 / 석식: 후에 분보후에 특미",
        "hotel": "후에 4성급 헤리티지 호텔 (2인 1실)"
      },
      {
        "day": 5,
        "title": "체크아웃 투어 ➔ 다낭 복귀 ➔ 핑크성당 ➔ 한시장 쇼핑 ➔ 90분 VIP 스파 ➔ 해산물 만찬 ➔ 늦은 밤 공항 출발",
        "description": "조식 후 체크아웃. 다낭으로 돌아와 핑크성당과 한시장에서 쇼핑을 즐깁니다. 90분 VIP 전신 마사지로 피로를 푼 뒤 해산물 만찬을 즐기고 늦은 밤 공항으로 이동하여 출국합니다.",
        "meal": "조식: 호텔식 / 중식: 랑코 해변식 / 석식: 다낭 씨푸드 해산물 만찬",
        "hotel": "기내 1박 (기내 숙면)"
      },
      {
        "day": 6,
        "title": "새벽 인천/부산 국제공항 도착 & 안락한 귀가",
        "description": "기내 숙면 후 이른 아침 인천/부산 공항에 도착하여 수하물 수령 후 귀가합니다.",
        "meal": "기내식 또는 개별식",
        "hotel": "투어 종료 (인천/부산 도착)"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-hanoi-halong-pkg-02",
    "title": "[하노이/하롱베이 당일크루즈+닌빈 3박5일] 한국인 맞춤 야간비행 플랜 · 럭셔리 크루즈 & 짱안 생태보트 · 항무아 파노라마 (베스트셀러)",
    "subTitle": "밤 도착 & 밤 출발 맞춤 · 하노이 5성급 호텔 연박 + 하롱베이 럭셔리 당일 크루즈 & 뷔페 + 닌빈 짱안 나룻배 & 항무아 용의 능선",
    "category": "자유여행",
    "region": "북부",
    "city": "하노이",
    "priceKRW": 758000,
    "priceVND": 12965000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/halong_emerald_cruise_1787097807698.jpg",
    "additionalImages": [
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/ninhbinh_hangmua.jpg",
      "/images/ninhbinh_panorama.jpg",
      "/images/hanoi_lake_view.jpg",
      "/images/ninhbinh_trangan.jpg"
    ],
    "galleryImages": [
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/ninhbinh_hangmua.jpg",
      "/images/ninhbinh_panorama.jpg",
      "/images/hanoi_lake_view.jpg",
      "/images/ninhbinh_trangan.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 142,
    "isPopular": true,
    "isHotDeal": true,
    "departureCities": [
      "인천",
      "부산",
      "대구"
    ],
    "tags": [
      "#하노이",
      "#하롱베이",
      "#닌빈짱안",
      "#항무아",
      "#한국인가이드",
      "#야간비행플랜",
      "#노쇼핑"
    ],
    "description": "한국 관광객의 항공 스케줄(첫날 밤 노이바이 공항 도착, 마지막 날 밤 노이바이 공항 출발 및 다음날 새벽 한국 도착)에 완벽하게 맞춘 프리미엄 북부 핵심 패키지입니다. 잦은 호텔 이동 없이 하노이 5성급 호텔에 편안하게 연박하며, 하롱베이 럭셔리 당일 크루즈와 닌빈 짱안 생태 보트, 항무아 파노라마 전망대를 전용 VIP 차량과 한국어 전문 가이드와 함께 여유롭게 여행합니다.",
    "included": [
      "하노이 시내 5성급 호텔 3박 (조식 포함)",
      "전 일정 단독 VIP 전용 리무진 차량 & 유류비 & 도로비",
      "한국어 전문 현지 가이드 전 일정 동행",
      "하롱베이 럭셔리 당일 크루즈 승선권 & 선상 씨푸드 뷔페 중식",
      "하롱베이 카약/대나무배 체험 & 티톱섬 전망대 입장료",
      "닌빈 짱안 유네스코 생태 보트투어 나룻배 탑승권 & 뱃사공 매너팁",
      "항무아(Hang Mua) 용의 능선 파노라마 전망대 입장료",
      "전 일정 명시된 식사 (선상 뷔페, 분짜, 쌀국수, 로컬 특식 등)",
      "생수 매일 1인 2병 제공, 여행자 보험"
    ],
    "excluded": [
      "왕복 국제선 항공권 (원하시는 항공편으로 실시간 발권 대행 가능)",
      "가이드 & 기사 매너팁 (1인 전 일정 $30~40 권장)",
      "개인 음료, 주류 및 기타 개인 경비"
    ],
    "highlights": [
      "한국인 비행 스케줄 최적화: 1일차 늦은 밤 도착 호텔 직행 숙면, 마지막 날 밤 출발 전 시티투어&쇼핑&공항 샌딩",
      "호텔 체크인/체크아웃 반복 없는 하노이 5성급 호텔 3연박의 안락함",
      "유네스코 세계자연유산 하롱베이 럭셔리 크루즈 & 환상적인 선상 씨푸드 뷔페",
      "‘육지의 하롱베이’ 닌빈 짱안 나룻배 투어 및 항무아 500계단 정상 파노라마",
      "하노이 명소 호안끼엠 호수, 성 요셉 성당, 36 구시가지 스트리트카 체험"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 출발 ➔ 늦은 밤(심야) 하노이 노이바이 국제공항 도착 ➔ 가이드 미팅 & 호텔 체크인",
        "description": "저녁 시간대 한국(인천/부산) 공항을 출발하여 늦은 밤 하노이 노이바이 국제공항에 도착합니다. 입국 심사 및 수하물 수령 후 공항 입국장 앞 전용 한국어 가이드와 미팅하여 전용 차량으로 하노이 5성급 호텔로 편안하게 이동합니다. 체크인 후 편안한 휴식과 숙면을 취합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "하노이 시내 5성급 호텔 (그랜드 플라자 또는 동급)",
        "vehicle": "단독 VIP 전용 리무진 차량"
      },
      {
        "day": 2,
        "title": "하노이 ➔ 하롱베이 럭셔리 당일 크루즈 & 카약/대나무배 · 티톱섬 전망대 ➔ 하노이 귀환",
        "description": "호텔 조식 후 고속도로를 이용하여 하롱베이 국제 여객터미널로 이동(약 2시간 30분)합니다. 럭셔리 크루즈선에 승선하여 웰컴 드링크와 함께 기암괴석이 펼쳐진 에메랄드빛 만을 항해합니다. 선상 씨푸드 뷔페 중식을 즐긴 후 티톱섬 정상에 올라 360도 하롱베이 파노라마를 감상하고, 승솟 석회동굴 탐방 및 루온 동굴 카약/대나무배를 체험합니다. 오후 하롱베이 항구 귀환 후 하노이 호텔로 복귀하여 휴식을 취합니다.",
        "meal": "조식: 호텔식 | 중식: 선상 씨푸드 뷔페 | 석식: 하노이 전통 분짜 & 스프링롤 정식",
        "hotel": "하노이 시내 5성급 호텔",
        "vehicle": "단독 VIP 전용 리무진 차량"
      },
      {
        "day": 3,
        "title": "하노이 ➔ 닌빈 짱안 유네스코 생태 보트투어 · 항무아 용의 능선 파노라마 ➔ 하노이",
        "description": "호텔 조식 후 닌빈으로 이동합니다. 유네스코 세계복합유산인 짱안에서 전통 나룻배를 타고 맑은 강물을 따라 신비로운 천연 석회동굴을 통과하는 힐링 보트투어를 즐깁니다. 닌빈 향토 염소고기 및 로컬 특식으로 중식을 마친 뒤, 항무아로 이동하여 500개의 돌계단을 올라 용의 조각상이 있는 산 정상에서 짱안의 기암괴석과 강줄기가 한눈에 내려다보이는 절경을 감상합니다. 하노이로 돌아와 저녁 식사 후 휴식합니다.",
        "meal": "조식: 호텔식 | 중식: 닌빈 로컬 특식 | 석식: 하노이 고급 베트남 가정식 요리",
        "hotel": "하노이 시내 5성급 호텔",
        "vehicle": "단독 VIP 전용 리무진 차량"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃 ➔ 하노이 시티투어 (호안끼엠, 성요셉성당, 36거리) ➔ 한시장/마트 쇼핑 ➔ 늦은 밤 공항 샌딩",
        "description": "오전 여유롭게 호텔 조식 후 12:00 체크아웃합니다. 짐은 전용 차량에 안전하게 싣고 하노이 시티투어를 진행합니다. 하노이의 심장 호안끼엠 호수와 응옥선 사당, 파리의 노트르담을 닮은 성 요셉 성당을 관람하고 전기차(스트리트카)를 타고 36 구시가지 골목을 누빕니다. 롯데마트 또는 특산품점에서 기념품 쇼핑을 즐긴 후, 여행의 피로를 풀어주는 90분 VIP 전신 마사지(샤워 시설 완비)를 받습니다. 하노이 전통 쌀국수와 분짜 만찬을 즐긴 후 늦은 밤 노이바이 국제공항으로 이동하여 출국 수속을 밟습니다.",
        "meal": "조식: 호텔식 | 중식: 현지식 | 석식: 하노이 정통 미식 만찬",
        "hotel": "기내 숙면 (비행기 기내박)",
        "vehicle": "단독 VIP 전용 리무진 차량"
      },
      {
        "day": 5,
        "title": "기내 숙면 ➔ 이른 아침 한국(인천/부산) 공항 도착 및 귀가",
        "description": "기내에서 편안히 숙면을 취한 후 이른 아침(05:30~07:00경) 인천/부산 국제공항에 안전하게 도착하여 따뜻한 추억과 함께 모든 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-free-danang-hoian-3n5d",
    "title": "[다낭+호이안/자유3박5일] 다낭 오션뷰 5성급 호텔 3박 & 호이안 올드타운 + 바나힐 단독 차량 팩",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 심야 도착 전용 픽업 + 바나힐 1일 단독 렌터카 + 호이안 야경 소원배 + 마지막 날 체크아웃 투어 & 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 484000,
    "priceVND": 8260000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/hoian_lantern.jpg",
    "additionalImages": [
      "/images/hoian_lantern.jpg",
      "/images/danang_city_dragon.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/mykhe_beach.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "galleryImages": [
      "/images/hoian_lantern.jpg",
      "/images/danang_city_dragon.jpg",
      "/images/danang_golden_bridge.jpg",
      "/images/mykhe_beach.jpg",
      "/images/danang_marble_mountains.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 278,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 12,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "청주",
      "무안"
    ],
    "tags": [
      "#다낭자유여행",
      "#호이안연계",
      "#3박5일",
      "#심야도착픽업",
      "#바나힐단독렌터카",
      "#체크아웃투어"
    ],
    "description": "한국 출발 저녁 비행기(21:00~01:00 다낭 도착)와 마지막 날 밤 심야 비행기(22:00~02:00 출발) 패턴에 100% 최적화된 고품격 자유여행입니다. 이동 걱정 없이 단독 렌터카로 다낭, 호이안, 바나힐을 내 맘대로 즐기세요.",
    "included": [
      "다낭 미케비치 5성급 호텔 3박 (2인 1실, 조식 포함)",
      "1일차 심야 공항 도착 시 단독 피켓 픽업 차량 (대기료 무료)",
      "2일차 바나힐 왕복 전용 렌터카 (케이블카+골든브릿지 입장권 포함)",
      "3일차 호이안 올드타운 & 야시장 왕복 단독 렌터카 (소원배 탑승권 포함)",
      "4일차 체크아웃 투어 (호텔 픽업 ➔ 쇼핑/마사지/미식 ➔ 심야 다낭공항 샌딩)",
      "기사 식대, 유류비, 고속도로 톨게이트비, 공항 주차비 일체 포함"
    ],
    "excluded": [
      "국제선 왕복 항공권 (원하시는 항공편으로 실시간 발권 대행 가능)",
      "일정 외 개인 식사비 및 쇼핑",
      "기사 매너팁 (팀당 $10/일 권장)"
    ],
    "highlights": [
      "한국인 비행 스케줄 100% 맞춤: 심야 공항 도착 즉시 단독 픽업 & 마지막 날 심야 출국 전 체크아웃 투어",
      "패키지의 간섭은 NO! 원하는 시간, 원하는 동선대로 움직이는 100% 프라이빗 단독 차량",
      "바나힐 골든브릿지 & 썬월드 케이블카, 호이안 구시가지 풍등 야경 및 투본강 소원배 포함",
      "다낭 미케비치 5성급 호텔 3연박으로 호텔 이동 피로 제로"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/지방 공항 저녁 출발 ➔ 다낭 공항 심야 도착 ➔ 전용 차량 픽업 ➔ 호텔 체크인 & 휴식",
        "description": "다낭 공항 입국장 앞에서 신짜오투어 전용 네임피켓 기사님 미팅. 타인 대기 없이 바로 전용 리무진 탑승 후 미케비치 5성급 호텔로 편안하게 이동하여 체크인 및 취침합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "미케비치 5성급 오션뷰 호텔",
        "vehicle": "최신형 전용 단독 리무진"
      },
      {
        "day": 2,
        "title": "호텔 조식 ➔ 바나힐 국립공원 & 골든브릿지 단독 데이투어 ➔ 다낭 시내 자유일정",
        "description": "오전 원하는 시간에 호텔 로비에서 기사님 미팅. 세계 최장 케이블카를 타고 바나힐 정상으로 이동하여 골든브릿지 인생샷과 프랑스 테마파크 자유 관광. 저녁엔 다낭 시내 안트엉 카페거리 자유 탐방.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (현지 맛집 추천 지원)",
        "hotel": "미케비치 5성급 오션뷰 호텔",
        "vehicle": "전용 단독 렌터카 (10시간 대절)"
      },
      {
        "day": 3,
        "title": "오전 미케비치 해변 & 수영장 힐링 ➔ 오후 호이안 올드타운 & 투본강 소원배 야경 투어",
        "description": "오후 원하는 시간 전용 차량 탑승 후 유네스코 세계문화유산 호이안으로 이동. 감성 가득한 노란 골목길과 카페 탐방, 해질녘 투본강 소원배를 띄우고 야시장과 야경을 즐긴 뒤 안전하게 호텔로 복귀합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (호이안 미식 추천)",
        "hotel": "미케비치 5성급 오션뷰 호텔",
        "vehicle": "전용 단독 렌터카"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) ➔ 짐보관 ➔ 롯데마트/한시장 쇼핑 & 전신 스파 ➔ 심야 다낭공항 샌딩",
        "description": "정오 체크아웃 후 전용 차량에 캐리어를 싣고 한시장, 롯데마트 기념품 쇼핑과 핑크성당 탐방. 저녁엔 90분 힐링 전신 마사지(샤워 완비)를 받고 개운하게 다낭 국제공항으로 이동하여 심야 비행기에 탑승합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (비행기 기내박)",
        "vehicle": "전용 단독 렌터카 (심야 공항 샌딩 포함)"
      },
      {
        "day": 5,
        "title": "이른 아침 한국(인천/부산/대구 등) 공항 도착 및 귀가",
        "description": "오전 06:00~08:30 한국 공항 도착. 일상으로 복귀하여 활기찬 하루를 시작합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-11-09T11:39:08.436Z"
  },
  {
    "id": "prod-free-danang-hoian-hue-4n6d",
    "title": "[다낭+호이안+후에/자유4박6일] 중부 3대 도시 완전 정복 & 5성급 리조트 4박 여유 팩",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 심야 도착 픽업 + 바나힐 투어 + 호이안 낭만 야경 + 후에 유네스코 왕궁 하이반고개 투어 + 심야 공항 샌딩",
    "category": "자유여행",
    "region": "중부",
    "city": "다낭",
    "priceKRW": 625000,
    "priceVND": 10677500,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/danang_city_dragon.jpg",
    "additionalImages": [
      "/images/danang_city_dragon.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/banahills_clouds.jpg",
      "/images/my_khe_beach_1786255505556.jpg"
    ],
    "galleryImages": [
      "/images/danang_city_dragon.jpg",
      "/images/hue_imperial_citadel.jpg",
      "/images/hoian_lantern_night_1787097792559.jpg",
      "/images/banahills_clouds.jpg",
      "/images/my_khe_beach_1786255505556.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 184,
    "isPopular": true,
    "isHotDeal": false,
    "departureCities": [
      "인천",
      "부산",
      "대구"
    ],
    "tags": [
      "#다낭자유여행",
      "#호이안",
      "#후에왕궁",
      "#4박6일",
      "#단독차량",
      "#체크아웃투어"
    ],
    "description": "다낭, 호이안의 휴양과 고도 후에의 역사 유적지를 모두 품은 4박 6일 프리미엄 자유여행 플랜입니다. 한국인 맞춤 심야 비행 일정으로 알차고 여유롭게 구성되었습니다.",
    "included": [
      "다낭/호이안 5성급 오션뷰 리조트 4박 (조식 포함)",
      "1일차 심야 공항 도착 시 단독 피켓 픽업 차량",
      "바나힐 1일 전용 렌터카 & 케이블카 입장권",
      "호이안 구시가지 & 투본강 소원배 렌터카",
      "후에 유네스코 왕궁 & 하이반 고개 1일 전용 렌터카",
      "마지막 날 체크아웃 투어 & 심야 공항 샌딩"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 경비 및 식사",
      "기사 매너팁"
    ],
    "highlights": [
      "한국인 비행 스케줄 100% 최적화 (첫날 심야 도착 픽업, 마지막 날 심야 출발 샌딩)",
      "다낭, 호이안, 후에 중부 3대 핵심 도시를 단독 전용 차량으로 자유롭게 여행",
      "후에 황궁 대내, 카이딘 왕릉, 하이반 고개 파노라마 감상"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 저녁 출발 ➔ 늦은 밤 다낭 공항 도착 ➔ 가이드 미팅 & 리조트 체크인",
        "description": "다낭 공항 도착 후 전용 기사님 미팅, 5성급 리조트로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "다낭 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 리무진"
      },
      {
        "day": 2,
        "title": "호텔 조식 ➔ 바나힐 국립공원 & 골든브릿지 단독 데이투어 ➔ 미케비치 자유 휴식",
        "description": "바나힐 케이블카를 탑승하여 신의 손 골든브릿지와 테마파크 자유 관람 후 리조트 귀환.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (바나힐·다낭 맛집 안내)",
        "hotel": "다낭 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 3,
        "title": "후에 왕궁 & 카이딘 왕릉 · 하이반 고개 드라이브 ➔ 다낭 복귀",
        "description": "세계적인 드라이브 코스 하이반 고개를 넘어 유네스코 세계문화유산 후에 황궁과 카이딘 왕릉을 탐방합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (후에 궁중식·랑코 해산물 추천)",
        "hotel": "다낭 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 4,
        "title": "리조트 수영장 여유 ➔ 오후 호이안 올드타운 & 투본강 소원배 야경",
        "description": "오전 리조트에서 여유로운 휴식 후, 오후 호이안으로 이동하여 풍등 야시장과 소원배를 즐깁니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (호이안 맛집 안내)",
        "hotel": "다낭 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 5,
        "title": "호텔 체크아웃(12:00) ➔ 짐보관 ➔ 핑크성당/한시장 쇼핑 ➔ VIP 스파 마사지 ➔ 심야 다낭공항 샌딩",
        "description": "체크아웃 후 차량에 짐을 싣고 다낭 시내 명소 관광 및 쇼핑. 90분 VIP 스파(샤워 완비) 후 공항으로 이동합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (기내박)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 6,
        "title": "이른 아침 한국 공항 도착 및 귀가",
        "description": "이른 아침 인천/부산 공항에 안전하게 도착하여 모든 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-free-nhatrang-dalat-3n5d",
    "title": "[나트랑+달랏/자유3박5일] 에메랄드 해변 나트랑 & 영원한 봄의 고원도시 달랏 콤보 자유여행",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 심야 깜란공항 픽업 + 나트랑 5성 리조트 + 달랏 고원 데이투어 + 체크아웃 스파 & 심야 공항 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "나트랑",
    "priceKRW": 503000,
    "priceVND": 8595000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/nhatrang_bay.jpg",
    "additionalImages": [
      "/images/nhatrang_bay.jpg",
      "/images/dalat.jpg",
      "/images/dalat_flower_garden.jpg",
      "/images/nhatrang_ocean_bay_1787097818318.jpg",
      "/images/dalat_spring_lake_1787099173538.jpg"
    ],
    "galleryImages": [
      "/images/nhatrang_bay.jpg",
      "/images/dalat.jpg",
      "/images/dalat_flower_garden.jpg",
      "/images/nhatrang_ocean_bay_1787097818318.jpg",
      "/images/dalat_spring_lake_1787099173538.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 165,
    "isPopular": true,
    "isHotDeal": true,
    "departureCities": [
      "인천",
      "부산"
    ],
    "tags": [
      "#나트랑자유여행",
      "#달랏연계",
      "#3박5일",
      "#단독렌터카",
      "#체크아웃투어"
    ],
    "description": "베트남 최고의 휴양지 나트랑의 아름다운 에메랄드빛 바다와 해발 1,500m 시원한 봄의 도시 달랏을 단독 전용 차량으로 가장 편안하게 누리는 자유여행 패키지입니다.",
    "included": [
      "나트랑 5성급 오션뷰 리조트 3박 (조식 포함)",
      "깜란 국제공항 심야 도착 단독 피켓 픽업 차량",
      "달랏 고원 1일 왕복 단독 전용 렌터카 (랑비앙산, 쑤언흐엉 호수, 크레이지하우스)",
      "나트랑 시내 & 머드온천 단독 차량",
      "체크아웃 투어 & 90분 VIP 스파 & 심야 공항 샌딩"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 경비 및 식사",
      "기사 매너팁"
    ],
    "highlights": [
      "휴양(나트랑)과 힐링(달랏)을 한 번에 만끽하는 1석 2조 콤보 일정",
      "한국인 야간비행 스케줄 100% 최적화 (심야 도착 & 심야 출발)",
      "단독 차량으로 이동 스트레스 없이 프라이빗한 자유 일정"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 저녁 출발 ➔ 늦은 밤 깜란 공항 도착 ➔ 가이드 미팅 & 리조트 체크인",
        "description": "깜란 공항 도착 후 전용 기사님 미팅. 5성급 리조트로 이동하여 체크인 후 숙면을 취합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "나트랑 5성급 비치 리조트",
        "vehicle": "단독 전용 리무진"
      },
      {
        "day": 2,
        "title": "리조트 조식 ➔ 나트랑 에메랄드 해변 & 빈원더스 또는 호핑투어 자유일정",
        "description": "에메랄드빛 해변에서 해수욕을 즐기거나 빈원더스 테마파크 자유 관람.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (나트랑 해산물 맛집 추천)",
        "hotel": "나트랑 5성급 비치 리조트",
        "vehicle": "단독 전용 차량"
      },
      {
        "day": 3,
        "title": "나트랑 출발 ➔ 달랏 고원 1일 투어 (랑비앙산, 화원, 기차역, 카페) ➔ 나트랑 복귀",
        "description": "시원한 고원도시 달랏으로 이동하여 랑비앙산과 인스타 핫플 카페, 야시장을 탐방한 뒤 나트랑으로 복귀합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (달랏 고원 핫팟/바베큐 추천)",
        "hotel": "나트랑 5성급 비치 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) ➔ 포나가르 사원 & 롯데마트 쇼핑 ➔ VIP 머드스파 ➔ 심야 깜란공항 샌딩",
        "description": "체크아웃 후 짐을 싣고 시내 관광 및 쇼핑. 미네랄 머드온천과 90분 스파(샤워 완비) 후 공항으로 이동합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (기내박)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 5,
        "title": "이른 아침 한국 공항 도착 및 귀가",
        "description": "이른 아침 인천/부산 공항에 안전하게 도착하여 여행을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-free-nhatrang-phanrang-dalat-4n6d",
    "title": "[나트랑+판랑사막+달랏/자유4박6일] 해변 휴양 & 붉은 사막 지프투어 & 달랏 꽃의 도시 완전일주",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 심야 깜란 픽업 + 판랑 사막 지프 샌드보딩 + 달랏 5성 호텔 1박 + 나트랑 리조트 3박 + 체크아웃 스파",
    "category": "자유여행",
    "region": "남부",
    "city": "나트랑",
    "priceKRW": 631000,
    "priceVND": 10772500,
    "duration": "4박 6일 (기내 1박)",
    "imageUrl": "/images/phanrang_desert_jeep.jpg",
    "additionalImages": [
      "/images/phanrang_desert_jeep.jpg",
      "/images/phanrang_desert_jeep_1788400701381.jpg",
      "/images/nhatrang_ocean_bay_1787097818318.jpg",
      "/images/dalat_flower_garden_1788400752600.jpg",
      "/images/dalat.jpg"
    ],
    "galleryImages": [
      "/images/phanrang_desert_jeep.jpg",
      "/images/phanrang_desert_jeep_1788400701381.jpg",
      "/images/nhatrang_ocean_bay_1787097818318.jpg",
      "/images/dalat_flower_garden_1788400752600.jpg",
      "/images/dalat.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 142,
    "isPopular": true,
    "isHotDeal": false,
    "departureCities": [
      "인천",
      "부산"
    ],
    "tags": [
      "#나트랑자유여행",
      "#판랑사막",
      "#달랏",
      "#사막지프투어",
      "#4박6일"
    ],
    "description": "나트랑의 푸른 바다, 판랑의 이국적인 붉은 사막과 오프로드 지프 샌드보딩, 달랏의 낭만적인 고원 호수를 모두 경험하는 4박 6일 맞춤 자유여행입니다.",
    "included": [
      "나트랑 5성급 리조트 3박 + 달랏 5성급 호텔 1박 (조식 포함)",
      "깜란 공항 심야 도착 단독 픽업 & 마지막 날 심야 공항 샌딩",
      "판랑 사막 1일 전용 렌터카 & 4륜구동 지프투어 탑승권",
      "달랏 고원 이동 및 시내 관광 전용 렌터카",
      "90분 VIP 힐링 스파 마사지"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 경비 및 식사",
      "기사 매너팁"
    ],
    "highlights": [
      "한국인 비행 스케줄 100% 최적화 (첫날 심야 도착, 마지막 날 심야 출발)",
      "판랑 사막에서 펼쳐지는 스릴 넘치는 지프 샌드보딩 & 인생샷",
      "나트랑 해변과 달랏 고원 도시를 모두 섭렵하는 황금 코스"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 저녁 출발 ➔ 늦은 밤 깜란 공항 도착 ➔ 가이드 미팅 & 리조트 체크인",
        "description": "공항 도착 후 전용 리무진 탑승, 나트랑 리조트 체크인 후 편안히 휴식합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "나트랑 5성급 비치 리조트",
        "vehicle": "단독 전용 리무진"
      },
      {
        "day": 2,
        "title": "나트랑 ➔ 판랑 사막 오프로드 지프투어 & 샌드보딩 · 참파 포클롱가라이 탑 ➔ 나트랑 귀환",
        "description": "판랑 붉은 사막으로 이동하여 전용 오픈탑 지프를 타고 모래 언덕을 질주하고 샌드보딩을 즐깁니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "나트랑 5성급 비치 리조트",
        "vehicle": "단독 전용 렌터카 & 사막 지프"
      },
      {
        "day": 3,
        "title": "나트랑 출발 ➔ 달랏 고원 이동 (케이블카, 린푸억 사원, 쑤언흐엉 호수) ➔ 달랏 호텔 체크인",
        "description": "달랏으로 이동하여 도자기 사원과 케이블카, 달랏 야시장을 즐기고 달랏 5성급 호텔에서 숙박합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "달랏 5성급 호텔 (아나만다라 또는 동급)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 4,
        "title": "달랏 오전 카페투어 & 다딴라 폭포 루지 ➔ 나트랑 귀환 ➔ 나트랑 5성 리조트 체크인",
        "description": "아시아 최장 알파인 코스터 루지를 체험하고 나트랑으로 복귀하여 바다 힐링을 누립니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "나트랑 5성급 비치 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 5,
        "title": "호텔 체크아웃(12:00) ➔ 짐보관 ➔ 롯데마트 쇼핑 ➔ VIP 전신 스파 ➔ 심야 깜란공항 샌딩",
        "description": "체크아웃 후 쇼핑과 미식을 즐기고 90분 VIP 스파(샤워 완비) 후 공항으로 이동합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (기내박)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 6,
        "title": "이른 아침 한국 공항 도착 및 귀가",
        "description": "이른 아침 인천/부산 공항에 도착하여 모든 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-free-hanoi-halong-ninbinh-3n5d",
    "title": "[하노이+하롱베이+닌빈/자유3박5일] 북부 3대 유네스코 명소 & 5성급 호텔 3박 단독 렌터카 팩",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 노이바이 공항 심야 픽업 + 하노이 5성 호텔 연박 + 하롱베이 당일 크루즈 + 닌빈 짱안 보트 + 심야 공항 샌딩",
    "category": "자유여행",
    "region": "북부",
    "city": "하노이",
    "priceKRW": 558000,
    "priceVND": 9545000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/hanoi_lake_view.jpg",
    "additionalImages": [
      "/images/hanoi_lake_view.jpg",
      "/images/hanoi_the_huc.jpg",
      "/images/ninhbinh_panorama.jpg",
      "/images/halong_cruise.jpg",
      "/images/ninh_binh_trangan_1787098412494.jpg"
    ],
    "galleryImages": [
      "/images/hanoi_lake_view.jpg",
      "/images/hanoi_the_huc.jpg",
      "/images/ninhbinh_panorama.jpg",
      "/images/halong_cruise.jpg",
      "/images/ninh_binh_trangan_1787098412494.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 231,
    "isPopular": true,
    "isHotDeal": true,
    "departureCities": [
      "인천",
      "부산",
      "대구"
    ],
    "tags": [
      "#하노이자유여행",
      "#하롱베이당일크루즈",
      "#닌빈짱안",
      "#3박5일",
      "#체크아웃투어"
    ],
    "description": "호텔 이동 없이 하노이 5성급 호텔에 편안하게 연박하며, 하롱베이 럭셔리 당일 크루즈와 닌빈 짱안 생태 보트투어를 단독 전용 차량으로 자유롭게 즐기는 북부 베스트셀러 자유여행입니다.",
    "included": [
      "하노이 시내 5성급 호텔 3박 (조식 포함)",
      "1일차 심야 공항 도착 시 단독 피켓 픽업 차량",
      "하롱베이 왕복 전용 렌터카 & 럭셔리 당일 크루즈 승선권 (뷔페 중식 포함)",
      "닌빈 짱안 왕복 전용 렌터카 & 나룻배 생태 투어 탑승권",
      "마지막 날 체크아웃 투어 & 90분 VIP 마사지 & 심야 노이바이 공항 샌딩"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 경비 및 식사",
      "기사 매너팁"
    ],
    "highlights": [
      "한국인 비행 스케줄 100% 최적화 (첫날 심야 도착 픽업, 마지막 날 심야 출발 샌딩)",
      "하노이 5성급 호텔 3연박으로 캐리어 짐 싸기 번거로움 제로",
      "유네스코 세계자연유산 하롱베이 & 세계복합유산 닌빈 짱안 나룻배 올인원"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 저녁 출발 ➔ 늦은 밤 하노이 노이바이 공항 도착 ➔ 가이드 미팅 & 호텔 체크인",
        "description": "공항 도착 후 전용 기사님 미팅. 하노이 5성급 호텔로 편안히 이동하여 체크인 후 숙면합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "하노이 5성급 호텔 (그랜드 플라자 또는 동급)",
        "vehicle": "단독 전용 리무진"
      },
      {
        "day": 2,
        "title": "하노이 ➔ 하롱베이 럭셔리 당일 크루즈선 탑승 & 선상 뷔페 · 카약 체험 ➔ 하노이 복귀",
        "description": "전용 차량으로 하롱베이로 이동하여 럭셔리 크루즈선에서 에메랄드빛 만과 기암괴석을 감상합니다.",
        "meal": "조식: 호텔 뷔페 / 중식: 크루즈 선상 뷔페 / 석식: 자유식",
        "hotel": "하노이 5성급 호텔",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 3,
        "title": "하노이 ➔ 닌빈 짱안 유네스코 생태 보트투어 & 항무아 용의 능선 정상 ➔ 하노이 복귀",
        "description": "육지의 하롱베이라 불리는 닌빈 짱안에서 나룻배를 타고 천연 석회동굴을 통과하며 힐링합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (닌빈·하노이 로컬 맛집 추천)",
        "hotel": "하노이 5성급 호텔",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) ➔ 하노이 시티투어(호안끼엠, 성요셉성당) ➔ 쇼핑 ➔ VIP 스파 ➔ 심야 공항 샌딩",
        "description": "체크아웃 후 차량에 짐을 싣고 시내 명소 탐방. 롯데마트 쇼핑과 90분 VIP 스파 후 공항으로 이동합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (기내박)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 5,
        "title": "이른 아침 한국 공항 도착 및 귀가",
        "description": "이른 아침 한국 공항에 안전하게 도착하여 모든 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-free-hochiminh-muine-3n5d",
    "title": "[호치민+무이네사막/자유3박5일] 경제수도 호치민 시내 & 무이네 화이트샌듄 일출 지프투어 팩",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 탄손누트 공항 심야 픽업 + 호치민 5성 호텔 + 무이네 4륜 지프 일출 투어 + 체크아웃 스파 & 심야 공항 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "호치민",
    "priceKRW": 491000,
    "priceVND": 8405000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/muine_sand.jpg",
    "additionalImages": [
      "/images/muine_sand.jpg",
      "/images/saigon_post_office.jpg",
      "/images/saigon_skyline_day.jpg",
      "/images/muine_sand_dunes_1787098437757.jpg",
      "/images/mekong_river_boat.jpg"
    ],
    "galleryImages": [
      "/images/muine_sand.jpg",
      "/images/saigon_post_office.jpg",
      "/images/saigon_skyline_day.jpg",
      "/images/muine_sand_dunes_1787098437757.jpg",
      "/images/mekong_river_boat.jpg"
    ],
    "rating": 4.8,
    "reviewCount": 154,
    "isPopular": true,
    "isHotDeal": true,
    "departureCities": [
      "인천",
      "부산"
    ],
    "tags": [
      "#호치민자유여행",
      "#무이네사막",
      "#사막일출지프",
      "#3박5일",
      "#체크아웃투어"
    ],
    "description": "베트남 경제 중심지 호치민의 세련된 도시 매력과 무이네의 끝없는 백색 사막에서 맞이하는 환상적인 일출 지프투어를 결합한 자유여행 상품입니다.",
    "included": [
      "호치민 시내 5성급 호텔 3박 (조식 포함)",
      "1일차 탄손누트 공항 심야 단독 픽업 차량",
      "무이네 왕복 단독 전용 렌터카 & 오픈탑 지프 일출 투어",
      "호치민 시내 랜드마크 1일 단독 차량",
      "체크아웃 투어 & 90분 VIP 스파 & 심야 공항 샌딩"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 경비 및 식사",
      "기사 매너팁"
    ],
    "highlights": [
      "한국인 비행 스케줄 100% 최적화 (첫날 심야 도착 픽업, 마지막 날 심야 출발 샌딩)",
      "무이네 화이트샌듄에서 인생샷을 남기는 환상의 일출 지프 사파리",
      "호치민 노트르담 성당, 중앙우체국, 벤탄시장 쇼핑"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 저녁 출발 ➔ 늦은 밤 호치민 탄손누트 공항 도착 ➔ 전용 픽업 ➔ 호텔 체크인 & 휴식",
        "description": "공항 도착 후 전용 기사님 미팅, 5성급 호텔로 이동하여 체크인 후 숙면합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "호치민 시내 5성급 호텔",
        "vehicle": "단독 전용 리무진"
      },
      {
        "day": 2,
        "title": "호치민 ➔ 무이네 이동 ➔ 화이트샌듄 붉은 모래언덕 & 요정의 샘물 지프투어 ➔ 호치민 복귀",
        "description": "무이네로 이동하여 전용 오픈탑 지프를 타고 끝없이 펼쳐진 모래사막과 요정의 샘물을 탐방합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (무이네 해산물·호치민 맛집 안내)",
        "hotel": "호치민 시내 5성급 호텔",
        "vehicle": "단독 전용 렌터카 & 지프"
      },
      {
        "day": 3,
        "title": "호치민 시내 명소 탐방 (노트르담 성당, 중앙우체국, 통일궁, 카페 아파트먼트) 자유일정",
        "description": "프랑스 식민지 시대의 고풍스러운 건축물과 젊은 감성의 카페 아파트먼트를 여유롭게 탐방합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (벤탄시장·사이공 맛집 추천)",
        "hotel": "호치민 시내 5성급 호텔",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) ➔ 짐보관 ➔ 벤탄시장/쇼핑몰 ➔ 90분 VIP 스파 ➔ 심야 탄손누트 공항 샌딩",
        "description": "체크아웃 후 쇼핑을 즐기고 90분 VIP 스파(샤워 완비) 후 공항으로 이동하여 출국합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (기내박)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 5,
        "title": "이른 아침 한국 공항 도착 및 귀가",
        "description": "이른 아침 한국 공항에 안전하게 도착하여 일정을 마칩니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-free-phuquoc-3n5d",
    "title": "[푸꾸옥/자유3박5일] 남태평양 감성 에메랄드 해변 & 빈원더스 · 혼똠섬 케이블카 단독 렌터카 팩",
    "subTitle": "한국인 심야 비행 맞춤 플랜 · 심야 푸꾸옥공항 픽업 + 5성급 비치 리조트 3박 + 남부/북부 전용 렌터카 + 체크아웃 스파 & 공항 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "푸꾸옥",
    "priceKRW": 506000,
    "priceVND": 8645000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/phuquoc_kem_beach.jpg",
    "additionalImages": [
      "/images/phuquoc_kem_beach.jpg",
      "/images/phuquoc_sunset_cablecar_1787098424693.jpg",
      "/images/hon_thom_aerial.jpg",
      "/images/phuquoc_grand_world_night.jpg",
      "/images/phuquoc_sunset_beach.jpg"
    ],
    "galleryImages": [
      "/images/phuquoc_kem_beach.jpg",
      "/images/phuquoc_sunset_cablecar_1787098424693.jpg",
      "/images/hon_thom_aerial.jpg",
      "/images/phuquoc_grand_world_night.jpg",
      "/images/phuquoc_sunset_beach.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 198,
    "isPopular": true,
    "isHotDeal": true,
    "departureCities": [
      "인천",
      "부산",
      "청주"
    ],
    "tags": [
      "#푸꾸옥자유여행",
      "#혼똠섬케이블카",
      "#그랜드월드",
      "#3박5일",
      "#체크아웃투어"
    ],
    "description": "베트남의 숨겨진 보석 푸꾸옥에서 에메랄드빛 해변 휴양과 세계 최장 7,899m 해상 케이블카, 그랜드월드 분수쇼를 단독 전용 차량으로 자유롭게 즐기는 패키지입니다.",
    "included": [
      "푸꾸옥 5성급 오션뷰 리조트 3박 (조식 포함)",
      "1일차 심야 공항 도착 시 단독 피켓 픽업 차량",
      "혼똠섬 세계 최장 해상 케이블카 왕복 탑승권 & 남부 전용 렌터카",
      "그랜드월드 & 빈원더스 북부 전용 렌터카",
      "체크아웃 투어 & 90분 VIP 스파 & 심야 공항 샌딩"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 경비 및 식사",
      "기사 매너팁"
    ],
    "highlights": [
      "한국인 비행 스케줄 100% 최적화 (첫날 심야 도착 픽업, 마지막 날 심야 출발 샌딩)",
      "세계 최장 7,899m 혼똠섬 해상 케이블카 & 아쿠아토피아 워터파크",
      "그랜드월드 베니스 운하 & 야간 레이저 분수쇼"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "한국 저녁 출발 ➔ 늦은 밤 푸꾸옥 공항 도착 ➔ 전용 픽업 ➔ 리조트 체크인 & 휴식",
        "description": "공항 도착 후 전용 기사님 미팅, 5성급 오션뷰 리조트로 이동하여 체크인 후 휴식합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "푸꾸옥 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 리무진"
      },
      {
        "day": 2,
        "title": "혼똠섬 세계 최장 해상 케이블카 탑승 & 사오비치 에메랄드 해변 휴양",
        "description": "세계 최장 해상 케이블카를 타고 바다를 건너 혼똠섬과 눈부신 사오비치를 즐깁니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "푸꾸옥 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 3,
        "title": "그랜드월드 베니스 운하 곤돌라 & 빈펄 사파리 기린 레스토랑 · 야간 분수쇼",
        "description": "빈펄 사파리에서 기린에게 먹이를 주고, 밤에는 그랜드월드 레이저 분수쇼를 감상합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식 (분콰이·야시장 해산물 추천)",
        "hotel": "푸꾸옥 5성급 오션뷰 리조트",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) ➔ 선셋 사나토 비치클럽 & 킹콩마트 쇼핑 ➔ VIP 스파 ➔ 심야 공항 샌딩",
        "description": "체크아웃 후 킹콩마트 쇼핑과 90분 VIP 스파(샤워 완비) 후 공항으로 이동합니다.",
        "meal": "조식: 호텔 뷔페 / 중·석식: 자유식",
        "hotel": "기내 숙면 (기내박)",
        "vehicle": "단독 전용 렌터카"
      },
      {
        "day": 5,
        "title": "이른 아침 한국 공항 도착 및 귀가",
        "description": "이른 아침 한국 공항에 안전하게 도착하여 일정을 마칩니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "따뜻한 우리 집",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z"
  },
  {
    "id": "prod-hanoi-halong-pkg-01",
    "title": "[하노이·하롱베이/유네스코명품] 하노이 시내 & 하롱베이 6성급 럭셔리 크루즈 1박 3박 5일 (기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 노이바이 심야 도착 · 하롱베이 6성급 앰배서더 크루즈 1박 + 닌빈 짱안 유람선 + 롯데호텔 ➔ 심야 샌딩",
    "category": "자유여행",
    "region": "북부",
    "city": "하노이",
    "priceKRW": 954000,
    "priceVND": 16310000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/hanoi_the_huc.jpg",
    "additionalImages": [
      "/images/hanoi_the_huc.jpg",
      "/images/halong_cruise.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/hanoi_lake_view.jpg",
      "/images/ninhbinh_hangmua.jpg"
    ],
    "rating": 5,
    "reviewCount": 38,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 15,
    "departureCities": [
      "인천",
      "부산",
      "대구"
    ],
    "tags": [
      "#하노이",
      "#하롱베이크루즈",
      "#닌빈짱안",
      "#6성급크루즈",
      "#NO쇼핑",
      "#북부대표"
    ],
    "description": "한국 출발 저녁 비행기(늦은 밤 노이바이 공항 도착) 및 심야 귀국편 스케줄에 완벽히 맞춰 세계 7대 자연경관 하롱베이에서 6성급 크루즈 1박과 발코니 오션뷰 캐빈·선상 갈라 디너, 닌빈 짱안 유람선, 하노이 롯데호텔 숙박을 즐기는 최고급 NO쇼핑 패키지입니다.",
    "included": [
      "하노이 5성급 롯데호텔 2박 + 하롱베이 6성급 크루즈 1박",
      "전 일정 단독 최신형 16인승 리무진 차량 & 유류비/기사비 (심야 공항 픽업·샌딩 포함)",
      "베트남 관광청 라이선스 보유 한국어 전담 가이드"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 매너팁 및 자유경비"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 하노이 노이바이 공항 도착 ➔ 전용 픽업 & 롯데호텔 체크인 휴식",
        "description": "인천·부산 등 한국 공항에서 저녁 출발하여 늦은 밤(21:30~01:30) 하노이 노이바이 국제공항 도착. 전담 가이드 미팅 후 최신형 16인승 리무진으로 하노이 5성급 롯데호텔로 이동해 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "하노이 5성급 롯데호텔 (2인 1실 · 1박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 2,
        "title": "하노이 출발 ➔ 하롱베이 6성급 럭셔리 크루즈 승선 · 승솟 동굴 · 선상 갈라 디너 (크루즈 1박)",
        "description": "조식 후 하롱베이 전용 항구로 이동하여 6성급 앰배서더 크루즈에 승선합니다. 발코니 오션뷰 캐빈 배정 후 에메랄드빛 만을 항해하며 승솟 동굴, 티톱섬 전망대, 카약 체험과 럭셔리 선상 갈라 디너·선셋 파티를 즐기며 선상 1박(2박째)합니다.",
        "meal": "조식: 호텔 뷔페 / 중식: 크루즈 선상 뷔페 / 석식: 6성급 선상 갈라 디너",
        "hotel": "하롱베이 6성급 럭셔리 크루즈 (발코니 오션뷰 · 2박)",
        "vehicle": "단독 16인승 리무진 & 6성급 크루즈"
      },
      {
        "day": 3,
        "title": "하롱베이 선상 일출 · 브런치 후 하선 ➔ 닌빈 짱안 유네스코 보트 유람 ➔ 하노이 복귀",
        "description": "선상 태극권과 일출 감상 및 브런치 후 크루즈에서 하선하여 유네스코 세계복합유산 닌빈 짱안으로 이동합니다. 전통 나룻배로 천연 석회동굴 수로를 유람하고 항무아 용의 능선 전경을 감상한 뒤 하노이로 복귀해 롯데호텔에 투숙(3박째)합니다.",
        "meal": "조식: 크루즈 브런치 / 중식: 닌빈 전통 염소고기/연밥 정식 / 석식: 하노이 VIP 뷔페",
        "hotel": "하노이 5성급 롯데호텔 (2인 1실 · 3박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 4,
        "title": "호텔 체크아웃(12:00) ➔ 하노이 시내(호안끼엠·성요셉 성당) ➔ 90분 VIP 스파 ➔ 심야 공항 샌딩",
        "description": "여유로운 조식 후 12:00 체크아웃(전용 리무진 짐 보관). 호안끼엠 호수, 옥산사, 성요셉 대성당 등 하노이 시내 핵심 명소를 둘러보고 90분 고급 전신 스파(샤워 완비) 및 만찬 후 심야 귀국 항공편에 맞춰 노이바이 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔 뷔페 / 중식: 정통 분짜 맛집 특식 / 석식: 하노이 한상차림",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 안전하게 도착하여 NO쇼핑 유네스코 북부 명품 3박 5일 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z",
    "galleryImages": [
      "/images/hanoi_the_huc.jpg",
      "/images/halong_cruise.jpg",
      "/images/halong_emerald_cruise_1787097807698.jpg",
      "/images/hanoi_lake_view.jpg",
      "/images/ninhbinh_hangmua.jpg"
    ]
  },
  {
    "id": "prod-nhatrang-dalat-vip-3n5d",
    "title": "[나짱·달랏/VIP 단독 품격] 에메랄드 해변 & 영원한 봄의 고원도시 3박 5일 올인원 (NO쇼핑/NO옵션 · 기내 1박)",
    "subTitle": "한국 저녁 출발 ➔ 깜란 심야 도착 · 나트랑 5성급 2박 + 달랏 5성급 1박 · 다딴라 루지 & 머드온천 ➔ 심야 공항 샌딩",
    "category": "자유여행",
    "region": "남부",
    "city": "나트랑",
    "priceKRW": 785000,
    "priceVND": 13425000,
    "duration": "3박 5일 (기내 1박)",
    "imageUrl": "/images/dalat.jpg",
    "additionalImages": [
      "/images/dalat.jpg",
      "/images/nhatrang_ocean_bay_1787097818318.jpg",
      "/images/dalat_flower_garden_1788400752600.jpg",
      "/images/dalat_spring_lake_1787099173538.jpg",
      "/images/nhatrang_bay.jpg"
    ],
    "rating": 5,
    "reviewCount": 42,
    "isPopular": true,
    "isHotDeal": true,
    "discountPercent": 12,
    "departureCities": [
      "인천",
      "부산",
      "대구",
      "청주"
    ],
    "tags": [
      "#나트랑달랏",
      "#VIP단독품격",
      "#다딴라루지",
      "#머드온천",
      "#NO쇼핑"
    ],
    "description": "한국 출발 저녁 비행기(심야 깜란 공항 도착) 및 심야 귀국편에 맞춰 나트랑 5성급 오션뷰 리조트 2박과 달랏 5성급 호텔 1박, 16인승 리무진 단독 배차를 결합한 NO쇼핑·NO옵션 VIP 올인원 3박 5일 패키지입니다.",
    "included": [
      "나트랑 5성급 호텔 2박 + 달랏 5성급 호텔 1박",
      "전 일정 최신형 16인승 전용 차량(심야 픽업·샌딩 포함) & 한국어 전담 가이드"
    ],
    "excluded": [
      "국제선 왕복 항공권",
      "개인 자유경비"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "인천/부산 저녁 출발 ➔ 늦은 밤 깜란 공항 도착 ➔ 전용 리무진 픽업 & 나트랑 리조트 체크인",
        "description": "한국에서 저녁 출발하여 늦은 밤(21:30~01:30) 나트랑 깜란 국제공항 도착. 전담 가이드 미팅 후 최신형 16인승 리무진으로 나트랑 5성급 오션뷰 리조트로 이동해 체크인 및 숙면(1박)합니다.",
        "meal": "석식: 기내식 또는 개별식",
        "hotel": "나트랑 5성급 오션뷰 리조트 (2인 1실 · 1박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 2,
        "title": "나트랑 출발 ➔ 달랏 고원 이동 · 랑비앙산 지프차 · 다딴라 폭포 루지 · 쑤언흐엉 호수 & 야시장",
        "description": "조식 후 해발 1,500m 영원한 봄의 도시 달랏으로 이동합니다. 랑비앙산 정상 지프 투어, 아시아 최장 다딴라 폭포 알파인 코스터 루지, 크레이지 하우스, 쑤언흐엉 호수를 탐방하고 달랏 야시장 산책 후 5성급 호텔에서 숙박(2박째)합니다.",
        "meal": "조식: 호텔 뷔페 / 중식: 달랏 고원 숯불 바비큐 / 석식: 달랏 야시장 핫팟 특식",
        "hotel": "달랏 5성급 헤리티지 호텔 (2인 1실 · 2박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 3,
        "title": "달랏 린푸억 도자기 사원 & 플라워 가든 ➔ 나트랑 복귀 · 에메랄드 해변 자유 휴양",
        "description": "조식 후 화려한 도자기 모자이크 린푸억 사원과 달랏 플라워 가든·전망대 카페를 즐긴 뒤 나트랑으로 복귀합니다. 5성급 비치 리조트 프라이빗 비치와 인피니티 풀에서 여유로운 휴양과 나트랑 씨푸드 만찬을 만끽합니다.",
        "meal": "조식: 호텔 뷔페 / 중식: 달랏 로컬 정식 / 석식: 나트랑 랍스터 씨푸드 만찬",
        "hotel": "나트랑 5성급 오션뷰 리조트 (2인 1실 · 3박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 4,
        "title": "체크아웃(12:00) · 포나가르 참파 사원 · 롱선사 · 미네랄 머드온천 & VIP 스파 ➔ 심야 공항 샌딩",
        "description": "오전 리조트 휴식 후 12:00 체크아웃(전용 리무진 짐 보관). 포나가르 사원·롱선사 관광 후 나트랑 명물 프라이빗 미네랄 머드온천과 90분 VIP 스파(샤워 완비)로 개운하게 피로를 풀고, 만찬 후 심야 귀국 항공편에 맞춰 깜란 공항으로 샌딩(기내 1박)합니다.",
        "meal": "조식: 호텔 뷔페 / 중식: 나트랑 반미·쌀국수 특식 / 석식: 현지 특식",
        "hotel": "기내 숙면 (심야 항공편 · 기내 1박)",
        "vehicle": "단독 16인승 리무진"
      },
      {
        "day": 5,
        "title": "새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가",
        "description": "이른 아침 한국 공항에 안전하게 도착하여 NO쇼핑·NO옵션 VIP 나트랑·달랏 3박 5일 일정을 마무리합니다.",
        "meal": "조식: 기내식 또는 개별식",
        "hotel": "투어 종료 (한국 귀국)",
        "vehicle": "항공편 이동"
      }
    ],
    "updatedAt": "2026-12-08T18:00:00.000Z",
    "galleryImages": [
      "/images/dalat.jpg",
      "/images/nhatrang_ocean_bay_1787097818318.jpg",
      "/images/dalat_flower_garden_1788400752600.jpg",
      "/images/dalat_spring_lake_1787099173538.jpg",
      "/images/nhatrang_bay.jpg"
    ]
  }
,
  ...GOLF_PRODUCTS
];

export const SAMPLE_PRODUCTS: Product[] = INITIAL_PRODUCTS;
export const ALL_COMPREHENSIVE_PRODUCTS: Product[] = INITIAL_PRODUCTS;

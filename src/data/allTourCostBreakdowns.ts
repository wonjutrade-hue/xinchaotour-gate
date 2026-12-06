import type { TourCostBreakdown } from '../types';
import {
  CENTRAL_GRAND_TOUR_BREAKDOWN,
  CENTRAL_GRAND_TOUR_ID
} from './centralGrandTourPricing';

// 관리자 전용 대외비 항목별 예상 원가/가격표 (고객용 홈페이지에는 절대 노출하지 않음)
export const ALL_TOUR_COST_BREAKDOWNS: Record<string, TourCostBreakdown> = {
  [CENTRAL_GRAND_TOUR_ID]: CENTRAL_GRAND_TOUR_BREAKDOWN,
  "prod-north-vntravel-hagiang-babe-5d4n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 장거리 산악 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14910000,
      "totalPerPersonKRW": 871000,
      "excelFileName": "신차오투어_prod-north-vntravel-hagiang-babe-5d4n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "하장·까오방·바베 4성급/로컬 부티크 롯지 (조식 포함)",
              "basis": "1실 1박 1,200,000 VND 기준",
              "unitPriceVND": 1200000,
              "unitPriceKRW": 70000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 2400000,
              "perPersonKRW": 140000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 산악 장거리 전용 리무진 & 베테랑 기사",
              "basis": "1일 4,600,000 VND (유류·톨비 포함)",
              "unitPriceVND": 4600000,
              "unitPriceKRW": 269000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 5750000,
              "perPersonKRW": 336000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,600,000 VND 기준",
              "unitPriceVND": 1600000,
              "unitPriceKRW": 94000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 2000000,
              "perPersonKRW": 117000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "입장·투어",
              "dayOrScope": "하장·동반",
              "itemName": "동반 고원 입장·뇨퀘강/바베 호수 보트·반족 폭포·팍보 동굴",
              "basis": "전 구간 보트 및 국립공원 입장권",
              "unitPriceVND": 1970000,
              "unitPriceKRW": 115000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1970000,
              "perPersonKRW": 115000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "일정표 전 일정 특식 (산악 로컬식·바베 호수 생선요리 등)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2020000,
              "unitPriceKRW": 118000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2020000,
              "perPersonKRW": 118000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 770000,
              "unitPriceKRW": 45000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 770000,
              "perPersonKRW": 45000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 18490000,
              "perPersonKRW": 1080000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14910000,
              "perPersonKRW": 871000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 13270000,
              "perPersonKRW": 775000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-north-vntravel-hagiang-nhoque-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 장거리 산악 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11370000,
      "totalPerPersonKRW": 665000,
      "excelFileName": "신차오투어_prod-north-vntravel-hagiang-nhoque-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "하장·동반 시내 4성급/에코 롯지 (조식 포함)",
              "basis": "1실 1박 1,200,000 VND 기준",
              "unitPriceVND": 1200000,
              "unitPriceKRW": 70000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 1800000,
              "perPersonKRW": 105000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 장거리 전용 리무진 & 전문 기사",
              "basis": "1일 4,400,000 VND (유류·톨비 포함)",
              "unitPriceVND": 4400000,
              "unitPriceKRW": 257000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 4400000,
              "perPersonKRW": 257000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1550000,
              "perPersonKRW": 91000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "입장·투어",
              "dayOrScope": "동반·마피랭",
              "itemName": "뇨퀘강 투산협곡 보트·왕궁 유적·마피랭 패스 입장료",
              "basis": "보트 승선권 및 관광 입장권",
              "unitPriceVND": 1370000,
              "unitPriceKRW": 80000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1370000,
              "perPersonKRW": 80000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "일정표 전 일정 식사 (하장 로컬 특식)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1570000,
              "unitPriceKRW": 92000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1570000,
              "perPersonKRW": 92000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 680000,
              "unitPriceKRW": 40000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 680000,
              "perPersonKRW": 40000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14100000,
              "perPersonKRW": 825000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11370000,
              "perPersonKRW": 665000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10120000,
              "perPersonKRW": 592000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-north-vntravel-halong-cruise-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 하롱베이 5성급 크루즈 1박 포함)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12350000,
      "totalPerPersonKRW": 723000,
      "excelFileName": "신차오투어_prod-north-vntravel-halong-cruise-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "하노이 시내 4성급 호텔 2박 (조식 포함)",
              "basis": "1실 1박 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1550000,
              "perPersonKRW": 91000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 리무진 (하노이↔하롱베이 고속도로)",
              "basis": "1일 2,900,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2900000,
              "unitPriceKRW": 170000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2900000,
              "perPersonKRW": 170000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1500000,
              "perPersonKRW": 88000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "선상크루즈",
              "dayOrScope": "2~3일차 (1박2일)",
              "itemName": "하롱베이 5성급 럭셔리 크루즈 선상 1박 (발코니 캐빈·카약·동굴·전식)",
              "basis": "선상 1박 전식+투어 통합 패키지",
              "unitPriceVND": 4020000,
              "unitPriceKRW": 235000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 4020000,
              "perPersonKRW": 235000,
              "note": ""
          },
          {
              "category": "입장·투어",
              "dayOrScope": "하노이 시내",
              "itemName": "하노이 시티 투어 주요 유적지 입장료",
              "basis": "문묘·호안끼엠·바딘 광장 등",
              "unitPriceVND": 430000,
              "unitPriceKRW": 25000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 430000,
              "perPersonKRW": 25000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "하노이 시내 특식 (분짜·짜까·씨푸드 만찬, 크루즈 외 식사)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1230000,
              "unitPriceKRW": 72000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1230000,
              "perPersonKRW": 72000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15310000,
              "perPersonKRW": 897000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12350000,
              "perPersonKRW": 723000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10990000,
              "perPersonKRW": 643000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-north-vntravel-trangan-halong-3d2n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 전용 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8520000,
      "totalPerPersonKRW": 498000,
      "excelFileName": "신차오투어_prod-north-vntravel-trangan-halong-3d2n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "하노이·닌빈 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "7~9인승 전용 리무진 & 기사",
              "basis": "1일 2,900,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2900000,
              "unitPriceKRW": 170000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 2175000,
              "perPersonKRW": 127000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1125000,
              "perPersonKRW": 66000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "크루즈·보트",
              "dayOrScope": "닌빈·하롱베이",
              "itemName": "하롱베이 럭셔리 데이 크루즈(씨푸드 뷔페) + 짱안 보트 + 바이딘 전동차",
              "basis": "승선권 및 사원 전동차 왕복",
              "unitPriceVND": 2190000,
              "unitPriceKRW": 128000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2190000,
              "perPersonKRW": 128000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "닌빈 염소고기/로컬 특식 & 하노이 쌀국수·분짜 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 960000,
              "unitPriceKRW": 56000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 960000,
              "perPersonKRW": 56000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 620000,
              "unitPriceKRW": 36000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 620000,
              "perPersonKRW": 36000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 10560000,
              "perPersonKRW": 618000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8520000,
              "perPersonKRW": 498000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7580000,
              "perPersonKRW": 443000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-north-vntravel-hanoi-trangan-halong-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 전용 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11545000,
      "totalPerPersonKRW": 676000,
      "excelFileName": "신차오투어_prod-north-vntravel-hanoi-trangan-halong-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "하노이·하롱·닌빈 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2175000,
              "perPersonKRW": 127000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 리무진 & 기사",
              "basis": "1일 3,000,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3000000,
              "unitPriceKRW": 176000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1500000,
              "perPersonKRW": 88000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "크루즈·케이블카",
              "dayOrScope": "전 일정 핵심",
              "itemName": "하롱베이 데이 크루즈 + 짱안 보트/바이딘 + 옌뜨 성지 왕복 케이블카",
              "basis": "크루즈·보트·케이블카 통합",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "일정표 전 일정 특식 (선상식 + 하노이/닌빈 특식)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14320000,
              "perPersonKRW": 838000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11545000,
              "perPersonKRW": 676000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10280000,
              "perPersonKRW": 602000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-north-vntravel-hanoi-halong-sapa-6d5n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 장거리 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 18475000,
      "totalPerPersonKRW": 1080000,
      "excelFileName": "신차오투어_prod-north-vntravel-hanoi-halong-sapa-6d5n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "5박 (2인 1실)",
              "itemName": "하노이·하롱·사파 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "5박 ÷ 2인",
              "perPersonVND": 3750000,
              "perPersonKRW": 219000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (6일)",
              "itemName": "7~9인승 장거리 VIP 리무진 (노이바이-라오까이 고속도로)",
              "basis": "1일 3,500,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3500000,
              "unitPriceKRW": 205000,
              "quantityOrShare": "6일 ÷ 4인",
              "perPersonVND": 5250000,
              "perPersonKRW": 307000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (6일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "6일 ÷ 4인",
              "perPersonVND": 2325000,
              "perPersonKRW": 136000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "크루즈·케이블카",
              "dayOrScope": "하롱·사파·옌뜨",
              "itemName": "판시판 왕복 케이블카 + 하롱베이 크루즈 + 옌뜨 케이블카 + 짱안 보트 + 깟깟마을",
              "basis": "북부 전 지역 핵심 입장·탑승권",
              "unitPriceVND": 3900000,
              "unitPriceKRW": 228000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3900000,
              "perPersonKRW": 228000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "전 일정 특식 (사파 연어/철갑상어 전골, 하롱 선상식, 분짜 등)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2310000,
              "unitPriceKRW": 135000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2310000,
              "perPersonKRW": 135000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 940000,
              "unitPriceKRW": 55000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 940000,
              "perPersonKRW": 55000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 22910000,
              "perPersonKRW": 1339000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 18475000,
              "perPersonKRW": 1080000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 16440000,
              "perPersonKRW": 961000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-north-vntravel-hanoi-halong-sapa-5d4n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 장거리 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 15392500,
      "totalPerPersonKRW": 901000,
      "excelFileName": "신차오투어_prod-north-vntravel-hanoi-halong-sapa-5d4n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "하노이·사파 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 장거리 VIP 리무진 & 기사",
              "basis": "1일 3,500,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3500000,
              "unitPriceKRW": 205000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 4375000,
              "perPersonKRW": 256000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1937500,
              "perPersonKRW": 113000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "크루즈·케이블카",
              "dayOrScope": "하롱·사파·닌빈",
              "itemName": "사파 판시판 케이블카(모노레일) + 하롱베이 크루즈 + 짱안 보트 + 깟깟마을",
              "basis": "핵심 관광 입장·탑승권 일체",
              "unitPriceVND": 3350000,
              "unitPriceKRW": 196000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3350000,
              "perPersonKRW": 196000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "전 일정 특식 (사파 샤브샤브, 하롱 선상 뷔페, 하노이 로컬식)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1910000,
              "unitPriceKRW": 112000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1910000,
              "perPersonKRW": 112000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 19090000,
              "perPersonKRW": 1117000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 15392500,
              "perPersonKRW": 901000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 13700000,
              "perPersonKRW": 802000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-danang-bana-hoian-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 전용 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11010000,
      "totalPerPersonKRW": 644000,
      "excelFileName": "신차오투어_prod-central-vntravel-danang-bana-hoian-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 미케비치/시내 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 리무진 & 기사",
              "basis": "1일 2,600,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2600000,
              "unitPriceKRW": 152000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2600000,
              "perPersonKRW": 152000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "케이블카·입장",
              "dayOrScope": "바나힐·호이안·오행산",
              "itemName": "바나힐 케이블카+정상 뷔페 + 호이안 통합권/바구니배 + 오행산 엘리베이터",
              "basis": "중부 핵심 입장권 일체",
              "unitPriceVND": 2360000,
              "unitPriceKRW": 138000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2360000,
              "perPersonKRW": 138000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "다낭 해산물 만찬, 호이안 반쎄오/화이트로즈, 쌀국수 등 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1680000,
              "unitPriceKRW": 98000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1680000,
              "perPersonKRW": 98000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 670000,
              "unitPriceKRW": 39000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 670000,
              "perPersonKRW": 39000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 13650000,
              "perPersonKRW": 799000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11010000,
              "perPersonKRW": 644000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 9800000,
              "perPersonKRW": 573000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-danang-hue-phongnha-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 장거리 전용 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11910000,
      "totalPerPersonKRW": 697000,
      "excelFileName": "신차오투어_prod-central-vntravel-danang-hue-phongnha-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭·후에 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2100000,
              "perPersonKRW": 123000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 장거리 전용 리무진 (다낭-후에-퐁냐 왕복)",
              "basis": "1일 3,300,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3300000,
              "unitPriceKRW": 193000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3300000,
              "perPersonKRW": 193000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1500000,
              "perPersonKRW": 88000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "케이블카·동굴·유적",
              "dayOrScope": "바나힐·후에·퐁냐",
              "itemName": "바나힐 케이블카+뷔페 + 후에 황궁·카이딘릉 + 퐁냐 동굴 모터보트",
              "basis": "세계유산 입장권 및 보트 승선권",
              "unitPriceVND": 2650000,
              "unitPriceKRW": 155000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2650000,
              "perPersonKRW": 155000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "후에 황실 궁중요리, 퐁냐 토종닭 특식, 바나힐 뷔페",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1640000,
              "unitPriceKRW": 96000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1640000,
              "perPersonKRW": 96000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14770000,
              "perPersonKRW": 864000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11910000,
              "perPersonKRW": 697000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10600000,
              "perPersonKRW": 620000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-danang-marblemountain-bana-hoian-phongnha-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 장거리 전용 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12270000,
      "totalPerPersonKRW": 718000,
      "excelFileName": "신차오투어_prod-central-vntravel-danang-marblemountain-bana-hoian-phongnha-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭·후에 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2100000,
              "perPersonKRW": 123000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 장거리 전용 리무진 (중부 4대 명소 일주)",
              "basis": "1일 3,400,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3400000,
              "unitPriceKRW": 199000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3400000,
              "perPersonKRW": 199000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1500000,
              "perPersonKRW": 88000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "입장·보트·케이블카",
              "dayOrScope": "4대 명소 전체",
              "itemName": "바나힐 케이블카+뷔페 + 호이안 통합권 + 오행산 엘리베이터 + 후에 황궁 + 퐁냐 보트",
              "basis": "중부 4대 명소 전액 입장료",
              "unitPriceVND": 2870000,
              "unitPriceKRW": 168000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2870000,
              "perPersonKRW": 168000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "호이안 전통식, 후에 궁중식, 퐁냐 특식 등 전 일정 식사",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1680000,
              "unitPriceKRW": 98000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1680000,
              "perPersonKRW": 98000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15210000,
              "perPersonKRW": 890000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12270000,
              "perPersonKRW": 718000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10920000,
              "perPersonKRW": 639000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-quynhon-phuyen-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 전용 리무진)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11085000,
      "totalPerPersonKRW": 649000,
      "excelFileName": "신차오투어_prod-central-vntravel-quynhon-phuyen-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "꾸이년 4성급 오션뷰 호텔 (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2175000,
              "perPersonKRW": 127000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 리무진 (꾸이년↔푸옌 해안코스)",
              "basis": "1일 2,900,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2900000,
              "unitPriceKRW": 170000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2900000,
              "perPersonKRW": 170000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "호핑·입장",
              "dayOrScope": "끼꼬·푸옌",
              "itemName": "끼꼬 스피드보트+스노클링 장비 + 에오조·간다디아 주상절리·바이셉 입장료",
              "basis": "보트·장비 및 명소 입장권",
              "unitPriceVND": 2090000,
              "unitPriceKRW": 122000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2090000,
              "perPersonKRW": 122000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "오로안 늪 피조개 해산물식, 끼꼬 비치 해산물 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1790000,
              "unitPriceKRW": 105000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1790000,
              "perPersonKRW": 105000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 680000,
              "unitPriceKRW": 40000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 680000,
              "perPersonKRW": 40000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 13750000,
              "perPersonKRW": 805000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11085000,
              "perPersonKRW": 649000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 9870000,
              "perPersonKRW": 578000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-quynhon-martial-3d2n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 전용 차량)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 7560000,
      "totalPerPersonKRW": 442000,
      "excelFileName": "신차오투어_prod-central-vntravel-quynhon-martial-3d2n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "꾸이년 시내 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,350,000 VND 기준",
              "unitPriceVND": 1350000,
              "unitPriceKRW": 79000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1350000,
              "perPersonKRW": 79000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "7~9인승 전용 차량 & 기사",
              "basis": "1일 2,600,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2600000,
              "unitPriceKRW": 152000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1950000,
              "perPersonKRW": 114000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1050000,
              "perPersonKRW": 61000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "체험·입장",
              "dayOrScope": "꾸이년·함호",
              "itemName": "꽝쭝 황제 박물관·전통 무술 시연 관람·함호 계곡 보트·끼꼬 입장",
              "basis": "공연·박물관·보트 승선권",
              "unitPriceVND": 1280000,
              "unitPriceKRW": 75000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1280000,
              "perPersonKRW": 75000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "꾸이년 로컬 전통 특식 전 일정 식사",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1330000,
              "unitPriceKRW": 78000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1330000,
              "perPersonKRW": 78000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 600000,
              "unitPriceKRW": 35000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 600000,
              "perPersonKRW": 35000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 9370000,
              "perPersonKRW": 548000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 7560000,
              "perPersonKRW": 442000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 6730000,
              "perPersonKRW": 393000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-danang-cu-lao-cham-3d2n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 스피드보트 호핑 포함)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8020000,
      "totalPerPersonKRW": 468000,
      "excelFileName": "신차오투어_prod-central-vntravel-danang-cu-lao-cham-3d2n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "다낭/호이안 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "7~9인승 전용 차량 & 기사",
              "basis": "1일 2,400,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2400000,
              "unitPriceKRW": 140000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1800000,
              "perPersonKRW": 105000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1050000,
              "perPersonKRW": 61000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "스노클링·입장",
              "dayOrScope": "참섬·호이안",
              "itemName": "참섬 왕복 고속 스피드보트+스노클링+해양환경세 + 호이안 통합권/소원배",
              "basis": "호핑투어 및 유네스코 입장권",
              "unitPriceVND": 1680000,
              "unitPriceKRW": 98000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1680000,
              "perPersonKRW": 98000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "참섬 해산물 BBQ 특식, 호이안 로컬 만찬",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1440000,
              "unitPriceKRW": 84000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1440000,
              "perPersonKRW": 84000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 600000,
              "unitPriceKRW": 35000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 600000,
              "perPersonKRW": 35000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 9940000,
              "perPersonKRW": 580000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8020000,
              "perPersonKRW": 468000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7140000,
              "perPersonKRW": 417000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-vntravel-hue-heritage-royal-3d2n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 전용 차량)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 7600000,
      "totalPerPersonKRW": 444000,
      "excelFileName": "신차오투어_prod-central-vntravel-hue-heritage-royal-3d2n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "후에 4성급 헤리티지 호텔 (조식 포함)",
              "basis": "1실 1박 1,300,000 VND 기준",
              "unitPriceVND": 1300000,
              "unitPriceKRW": 76000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1300000,
              "perPersonKRW": 76000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "7~9인승 전용 차량 & 기사",
              "basis": "1일 2,400,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2400000,
              "unitPriceKRW": 140000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1800000,
              "perPersonKRW": 105000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1050000,
              "perPersonKRW": 61000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "유적·보트",
              "dayOrScope": "후에 황실",
              "itemName": "후에 황궁 대내·카이딘릉·뜨득릉·티엔무 사원 + 흐엉강 용선 보트",
              "basis": "유적지 통합권 및 용선 탑승료",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1400000,
              "perPersonKRW": 82000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "후에 황실 궁중 만찬 & 흐엉강 선상 디너",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1470000,
              "unitPriceKRW": 86000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1470000,
              "perPersonKRW": 86000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 580000,
              "unitPriceKRW": 34000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 580000,
              "perPersonKRW": 34000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 9420000,
              "perPersonKRW": 551000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 7600000,
              "perPersonKRW": 444000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 6760000,
              "perPersonKRW": 395000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-south-vntravel-phuquoc-grandworld-4islands-3d2n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4대섬 카누 호핑+드론)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8185000,
      "totalPerPersonKRW": 479000,
      "excelFileName": "신차오투어_prod-south-vntravel-phuquoc-grandworld-4islands-3d2n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "푸꾸옥 즈엉동 4성급 리조트/호텔 (조식 포함)",
              "basis": "1실 1박 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1550000,
              "perPersonKRW": 91000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "7~9인승 전용 차량 (공항 픽업·샌딩 포함)",
              "basis": "1일 2,300,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2300000,
              "unitPriceKRW": 135000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1725000,
              "perPersonKRW": 101000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1050000,
              "perPersonKRW": 61000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "호핑·촬영",
              "dayOrScope": "남부 4대섬·그랜드월드",
              "itemName": "고속 카누 4대섬 호핑+스노클링+SUP+드론 무료 촬영 + 베니스 곤돌라/입장료",
              "basis": "카누 호핑 패키지 및 항만세",
              "unitPriceVND": 1910000,
              "unitPriceKRW": 112000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1910000,
              "perPersonKRW": 112000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "푸꾸옥 분콰이 석식 + 섬 특산 해산물 정식 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1330000,
              "unitPriceKRW": 78000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1330000,
              "perPersonKRW": 78000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 620000,
              "unitPriceKRW": 36000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 620000,
              "perPersonKRW": 36000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 10150000,
              "perPersonKRW": 594000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8185000,
              "perPersonKRW": 479000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7280000,
              "perPersonKRW": 426000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-south-vntravel-phuquoc-grandworld-honthom-safari-4d3n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 사파리·케이블카·호핑 올인원)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12775000,
      "totalPerPersonKRW": 747000,
      "excelFileName": "신차오투어_prod-south-vntravel-phuquoc-grandworld-honthom-safari-4d3n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "푸꾸옥 4성급 비치 리조트 (조식 포함)",
              "basis": "1실 1박 1,650,000 VND 기준",
              "unitPriceVND": 1650000,
              "unitPriceKRW": 97000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2475000,
              "perPersonKRW": 145000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 & 기사",
              "basis": "1일 2,450,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2450000,
              "perPersonKRW": 143000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "테마파크·호핑",
              "dayOrScope": "사파리·혼텀·4대섬",
              "itemName": "빈펄 사파리 + 혼텀 해상케이블카+아쿠아토피아 + 4대섬 카누 호핑+드론 촬영",
              "basis": "테마파크 2종 + 카누 호핑 전액",
              "unitPriceVND": 3830000,
              "unitPriceKRW": 224000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3830000,
              "perPersonKRW": 224000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "빈펄 뷔페, 섬 해산물 특식, 분콰이 등 전 일정 식사",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1850000,
              "unitPriceKRW": 108000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1850000,
              "perPersonKRW": 108000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15840000,
              "perPersonKRW": 926000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12775000,
              "perPersonKRW": 747000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 11370000,
              "perPersonKRW": 665000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-south-vntravel-phuquoc-sunset-sanato-healing-3d2n": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 선셋 요트/카누 호핑)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8015000,
      "totalPerPersonKRW": 469000,
      "excelFileName": "신차오투어_prod-south-vntravel-phuquoc-sunset-sanato-healing-3d2n_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "푸꾸옥 4성급 리조트 (조식 포함)",
              "basis": "1실 1박 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 1550000,
              "perPersonKRW": 91000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "7~9인승 전용 차량 & 기사",
              "basis": "1일 2,300,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2300000,
              "unitPriceKRW": 135000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1725000,
              "perPersonKRW": 101000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (3일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "3일 ÷ 4인",
              "perPersonVND": 1050000,
              "perPersonKRW": 61000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "비치클럽·호핑",
              "dayOrScope": "선셋사나토·핑거네일",
              "itemName": "선셋 사나토 비치클럽 입장 + 핑거네일 호핑 카누/요트 + 스노클링 + 드론 촬영",
              "basis": "비치클럽·카누 및 드론 패키지",
              "unitPriceVND": 1790000,
              "unitPriceKRW": 105000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1790000,
              "perPersonKRW": 105000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "섬 해산물 중식, 분콰이 석식 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1300000,
              "unitPriceKRW": 76000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1300000,
              "perPersonKRW": 76000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 600000,
              "unitPriceKRW": 35000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 600000,
              "perPersonKRW": 35000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 9940000,
              "perPersonKRW": 582000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8015000,
              "perPersonKRW": 469000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7130000,
              "perPersonKRW": 417000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-01-danang-bana-hoian-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 & 90분 VIP 마사지 포함)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11590000,
      "totalPerPersonKRW": 679000,
      "excelFileName": "신차오투어_prod-central-alotravel-01-danang-bana-hoian-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 시내/비치 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 (심야 공항 픽업 + 체크아웃 샌딩 포함)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "케이블카·스파",
              "dayOrScope": "전 일정 핵심",
              "itemName": "바나힐 케이블카+정상 뷔페 + 호이안 통합권/소원배 + 90분 VIP 아로마 마사지",
              "basis": "입장료·탑승권 및 VIP 스파 포함",
              "unitPriceVND": 2770000,
              "unitPriceKRW": 162000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2770000,
              "perPersonKRW": 162000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "다낭 해산물 만찬, 호이안 특미 등 일정표 전 일정 식사",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1740000,
              "unitPriceKRW": 102000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1740000,
              "perPersonKRW": 102000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 680000,
              "unitPriceKRW": 40000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 680000,
              "perPersonKRW": 40000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14370000,
              "perPersonKRW": 842000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11590000,
              "perPersonKRW": 679000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10320000,
              "perPersonKRW": 604000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-01-danang-bana-hoian-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 & 90분 VIP 마사지 포함)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 11590000,
      "totalPerPersonKRW": 679000,
      "excelFileName": "신차오투어_prod-central-alotravel-01-danang-bana-hoian-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 시내/비치 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 (심야 공항 픽업 + 체크아웃 샌딩 포함)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "케이블카·스파",
              "dayOrScope": "전 일정 핵심",
              "itemName": "바나힐 케이블카+정상 뷔페 + 호이안 통합권/소원배 + 90분 VIP 아로마 마사지",
              "basis": "입장료·탑승권 및 VIP 스파 포함",
              "unitPriceVND": 2770000,
              "unitPriceKRW": 162000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2770000,
              "perPersonKRW": 162000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "다낭 해산물 만찬, 호이안 특미 등 일정표 전 일정 식사",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1740000,
              "unitPriceKRW": 102000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1740000,
              "perPersonKRW": 102000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 680000,
              "unitPriceKRW": 40000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 680000,
              "perPersonKRW": 40000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14370000,
              "perPersonKRW": 842000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 11590000,
              "perPersonKRW": 679000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10320000,
              "perPersonKRW": 604000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-02-danang-cu-lao-cham-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 + 참섬 호핑 + 마사지)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12350000,
      "totalPerPersonKRW": 723000,
      "excelFileName": "신차오투어_prod-central-alotravel-02-danang-cu-lao-cham-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 (심야 공항 픽업/샌딩)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "호핑·케이블카·스파",
              "dayOrScope": "참섬·바나힐·호이안",
              "itemName": "참섬 고속 스피드보트/스노클링 + 바나힐 케이블카+뷔페 + 호이안 + 90분 VIP 마사지",
              "basis": "호핑·입장권 및 스파 통합",
              "unitPriceVND": 3380000,
              "unitPriceKRW": 198000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3380000,
              "perPersonKRW": 198000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "참섬 해산물 BBQ, 바나힐 뷔페, 호이안 특식 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1850000,
              "unitPriceKRW": 108000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1850000,
              "perPersonKRW": 108000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15310000,
              "perPersonKRW": 897000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12350000,
              "perPersonKRW": 723000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10990000,
              "perPersonKRW": 643000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-02-danang-cu-lao-cham-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 + 참섬 호핑 + 마사지)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12350000,
      "totalPerPersonKRW": 723000,
      "excelFileName": "신차오투어_prod-central-alotravel-02-danang-cu-lao-cham-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 (심야 공항 픽업/샌딩)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "호핑·케이블카·스파",
              "dayOrScope": "참섬·바나힐·호이안",
              "itemName": "참섬 고속 스피드보트/스노클링 + 바나힐 케이블카+뷔페 + 호이안 + 90분 VIP 마사지",
              "basis": "호핑·입장권 및 스파 통합",
              "unitPriceVND": 3380000,
              "unitPriceKRW": 198000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3380000,
              "perPersonKRW": 198000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "참섬 해산물 BBQ, 바나힐 뷔페, 호이안 특식 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1850000,
              "unitPriceKRW": 108000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1850000,
              "perPersonKRW": 108000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15310000,
              "perPersonKRW": 897000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12350000,
              "perPersonKRW": 723000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10990000,
              "perPersonKRW": 643000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-03-danang-hoian-hue-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 + 다낭·후에 3박)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12025000,
      "totalPerPersonKRW": 704000,
      "excelFileName": "신차오투어_prod-central-alotravel-03-danang-hoian-hue-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "4성급 호텔 (다낭 2박 + 후에 1박) (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2175000,
              "perPersonKRW": 127000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 장거리 전용 차량 (다낭-바나힐-후에 심야픽업/샌딩)",
              "basis": "1일 3,000,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3000000,
              "unitPriceKRW": 176000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "유적·케이블카·스파",
              "dayOrScope": "바나힐·호이안·후에",
              "itemName": "바나힐 케이블카+뷔페 + 후에 황궁·카이딘·티엔무 + 호이안 + 90분 VIP 마사지",
              "basis": "중부 유적/테마 입장권 및 VIP 스파",
              "unitPriceVND": 2870000,
              "unitPriceKRW": 168000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2870000,
              "perPersonKRW": 168000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "후에 궁중요리, 바나힐 뷔페, 호이안 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1810000,
              "unitPriceKRW": 106000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1810000,
              "perPersonKRW": 106000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14910000,
              "perPersonKRW": 873000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12025000,
              "perPersonKRW": 704000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10700000,
              "perPersonKRW": 627000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-03-danang-hoian-hue-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 + 다낭·후에 3박)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12025000,
      "totalPerPersonKRW": 704000,
      "excelFileName": "신차오투어_prod-central-alotravel-03-danang-hoian-hue-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "4성급 호텔 (다낭 2박 + 후에 1박) (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2175000,
              "perPersonKRW": 127000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 장거리 전용 차량 (다낭-바나힐-후에 심야픽업/샌딩)",
              "basis": "1일 3,000,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3000000,
              "unitPriceKRW": 176000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "유적·케이블카·스파",
              "dayOrScope": "바나힐·호이안·후에",
              "itemName": "바나힐 케이블카+뷔페 + 후에 황궁·카이딘·티엔무 + 호이안 + 90분 VIP 마사지",
              "basis": "중부 유적/테마 입장권 및 VIP 스파",
              "unitPriceVND": 2870000,
              "unitPriceKRW": 168000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2870000,
              "perPersonKRW": 168000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "후에 궁중요리, 바나힐 뷔페, 호이안 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1810000,
              "unitPriceKRW": 106000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1810000,
              "perPersonKRW": 106000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 14910000,
              "perPersonKRW": 873000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12025000,
              "perPersonKRW": 704000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10700000,
              "perPersonKRW": 627000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-04-danang-nui-than-tai-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 + 누이탄타이 온천)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12180000,
      "totalPerPersonKRW": 713000,
      "excelFileName": "신차오투어_prod-central-alotravel-04-danang-nui-than-tai-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 (심야 공항 픽업/샌딩)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "온천·케이블카·스파",
              "dayOrScope": "누이탄타이·바나힐",
              "itemName": "누이탄타이 천연온천 워터파크 통합권 + 바나힐 케이블카+뷔페 + 호이안 + 90분 마사지",
              "basis": "온천·테마파크·스파 통합",
              "unitPriceVND": 3180000,
              "unitPriceKRW": 186000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3180000,
              "perPersonKRW": 186000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "온천 뷔페, 바나힐 뷔페, 해산물 만찬 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1880000,
              "unitPriceKRW": 110000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1880000,
              "perPersonKRW": 110000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15100000,
              "perPersonKRW": 884000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12180000,
              "perPersonKRW": 713000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10840000,
              "perPersonKRW": 635000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-04-danang-nui-than-tai-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 심야 픽업/샌딩 + 누이탄타이 온천)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12180000,
      "totalPerPersonKRW": 713000,
      "excelFileName": "신차오투어_prod-central-alotravel-04-danang-nui-than-tai-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 2250000,
              "perPersonKRW": 132000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "7~9인승 전용 차량 (심야 공항 픽업/샌딩)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2700000,
              "perPersonKRW": 158000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "온천·케이블카·스파",
              "dayOrScope": "누이탄타이·바나힐",
              "itemName": "누이탄타이 천연온천 워터파크 통합권 + 바나힐 케이블카+뷔페 + 호이안 + 90분 마사지",
              "basis": "온천·테마파크·스파 통합",
              "unitPriceVND": 3180000,
              "unitPriceKRW": 186000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3180000,
              "perPersonKRW": 186000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "온천 뷔페, 바나힐 뷔페, 해산물 만찬 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1880000,
              "unitPriceKRW": 110000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1880000,
              "perPersonKRW": 110000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 15100000,
              "perPersonKRW": 884000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12180000,
              "perPersonKRW": 713000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 10840000,
              "perPersonKRW": 635000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-05-danang-cu-lao-cham-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 심야 픽업/샌딩 + 참섬 호핑)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14617500,
      "totalPerPersonKRW": 855000,
      "excelFileName": "신차오투어_prod-central-alotravel-05-danang-cu-lao-cham-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 4박 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 전용 차량 5일 (심야 픽업/샌딩 포함)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3375000,
              "perPersonKRW": 197000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1812500,
              "perPersonKRW": 106000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "호핑·케이블카·스파",
              "dayOrScope": "전 일정 핵심",
              "itemName": "참섬 스피드보트/스노클링 + 코코넛 바구니배 + 바나힐 케이블카 + 호이안 + 90분 마사지",
              "basis": "호핑·입장권 및 VIP 마사지",
              "unitPriceVND": 3490000,
              "unitPriceKRW": 204000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3490000,
              "perPersonKRW": 204000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "참섬 해산물 BBQ, 바나힐 뷔페, 호이안/다낭 특식 전 일정",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2150000,
              "unitPriceKRW": 126000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2150000,
              "perPersonKRW": 126000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 790000,
              "unitPriceKRW": 46000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 790000,
              "perPersonKRW": 46000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 18130000,
              "perPersonKRW": 1060000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14617500,
              "perPersonKRW": 855000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 13010000,
              "perPersonKRW": 761000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-05-danang-cu-lao-cham-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 심야 픽업/샌딩 + 참섬 호핑)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14617500,
      "totalPerPersonKRW": 855000,
      "excelFileName": "신차오투어_prod-central-alotravel-05-danang-cu-lao-cham-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 4박 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 전용 차량 5일 (심야 픽업/샌딩 포함)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3375000,
              "perPersonKRW": 197000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1812500,
              "perPersonKRW": 106000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "호핑·케이블카·스파",
              "dayOrScope": "전 일정 핵심",
              "itemName": "참섬 스피드보트/스노클링 + 코코넛 바구니배 + 바나힐 케이블카 + 호이안 + 90분 마사지",
              "basis": "호핑·입장권 및 VIP 마사지",
              "unitPriceVND": 3490000,
              "unitPriceKRW": 204000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3490000,
              "perPersonKRW": 204000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "참섬 해산물 BBQ, 바나힐 뷔페, 호이안/다낭 특식 전 일정",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2150000,
              "unitPriceKRW": 126000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2150000,
              "perPersonKRW": 126000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 790000,
              "unitPriceKRW": 46000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 790000,
              "perPersonKRW": 46000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 18130000,
              "perPersonKRW": 1060000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14617500,
              "perPersonKRW": 855000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 13010000,
              "perPersonKRW": 761000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-06-danang-hoian-hue-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 다낭 3박 + 후에 1박)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14217500,
      "totalPerPersonKRW": 832000,
      "excelFileName": "신차오투어_prod-central-alotravel-06-danang-hoian-hue-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "4성급 호텔 (다낭 3박 + 후에 1박) (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 2900000,
              "perPersonKRW": 170000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 장거리 전용 차량 5일 (심야 픽업/샌딩)",
              "basis": "1일 2,900,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2900000,
              "unitPriceKRW": 170000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3625000,
              "perPersonKRW": 212000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1812500,
              "perPersonKRW": 106000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "유적·케이블카·스파",
              "dayOrScope": "바나힐·후에·호이안",
              "itemName": "바나힐 케이블카 + 후에 황궁·카이딘·티엔무 + 호이안 통합권/소원배 + 90분 마사지",
              "basis": "중부 유적 입장료 및 VIP 스파",
              "unitPriceVND": 2970000,
              "unitPriceKRW": 174000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2970000,
              "perPersonKRW": 174000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "후에 황실 궁중요리, 바나힐 뷔페, 호이안 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2120000,
              "unitPriceKRW": 124000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2120000,
              "perPersonKRW": 124000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 790000,
              "unitPriceKRW": 46000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 790000,
              "perPersonKRW": 46000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 17630000,
              "perPersonKRW": 1032000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14217500,
              "perPersonKRW": 832000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 12650000,
              "perPersonKRW": 740000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-06-danang-hoian-hue-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 다낭 3박 + 후에 1박)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14217500,
      "totalPerPersonKRW": 832000,
      "excelFileName": "신차오투어_prod-central-alotravel-06-danang-hoian-hue-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "4성급 호텔 (다낭 3박 + 후에 1박) (조식 포함)",
              "basis": "1실 1박 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 2900000,
              "perPersonKRW": 170000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 장거리 전용 차량 5일 (심야 픽업/샌딩)",
              "basis": "1일 2,900,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2900000,
              "unitPriceKRW": 170000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3625000,
              "perPersonKRW": 212000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1812500,
              "perPersonKRW": 106000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "유적·케이블카·스파",
              "dayOrScope": "바나힐·후에·호이안",
              "itemName": "바나힐 케이블카 + 후에 황궁·카이딘·티엔무 + 호이안 통합권/소원배 + 90분 마사지",
              "basis": "중부 유적 입장료 및 VIP 스파",
              "unitPriceVND": 2970000,
              "unitPriceKRW": 174000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2970000,
              "perPersonKRW": 174000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "후에 황실 궁중요리, 바나힐 뷔페, 호이안 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2120000,
              "unitPriceKRW": 124000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2120000,
              "perPersonKRW": 124000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 790000,
              "unitPriceKRW": 46000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 790000,
              "perPersonKRW": 46000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 17630000,
              "perPersonKRW": 1032000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14217500,
              "perPersonKRW": 832000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 12650000,
              "perPersonKRW": 740000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-07-danang-nui-than-tai-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 누이탄타이 온천 포함)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14417500,
      "totalPerPersonKRW": 843000,
      "excelFileName": "신차오투어_prod-central-alotravel-07-danang-nui-than-tai-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 4박 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 전용 차량 5일 (심야 픽업/샌딩)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3375000,
              "perPersonKRW": 197000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1812500,
              "perPersonKRW": 106000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "온천·케이블카·스파",
              "dayOrScope": "누이탄타이·바나힐",
              "itemName": "누이탄타이 천연온천 통합권 + 바나힐 케이블카+뷔페 + 호이안 + 90분 VIP 마사지",
              "basis": "온천·테마파크·스파 통합",
              "unitPriceVND": 3250000,
              "unitPriceKRW": 190000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3250000,
              "perPersonKRW": 190000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "온천 뷔페, 바나힐 뷔페, 해산물 만찬 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2190000,
              "unitPriceKRW": 128000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2190000,
              "perPersonKRW": 128000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 790000,
              "unitPriceKRW": 46000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 790000,
              "perPersonKRW": 46000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 17880000,
              "perPersonKRW": 1045000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14417500,
              "perPersonKRW": 843000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 12830000,
              "perPersonKRW": 750000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-07-danang-nui-than-tai-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 누이탄타이 온천 포함)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 14417500,
      "totalPerPersonKRW": 843000,
      "excelFileName": "신차오투어_prod-central-alotravel-07-danang-nui-than-tai-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "다낭 4성급 호텔 4박 (조식 포함)",
              "basis": "1실 1박 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 3000000,
              "perPersonKRW": 176000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 전용 차량 5일 (심야 픽업/샌딩)",
              "basis": "1일 2,700,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2700000,
              "unitPriceKRW": 158000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3375000,
              "perPersonKRW": 197000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,450,000 VND 기준",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1812500,
              "perPersonKRW": 106000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "온천·케이블카·스파",
              "dayOrScope": "누이탄타이·바나힐",
              "itemName": "누이탄타이 천연온천 통합권 + 바나힐 케이블카+뷔페 + 호이안 + 90분 VIP 마사지",
              "basis": "온천·테마파크·스파 통합",
              "unitPriceVND": 3250000,
              "unitPriceKRW": 190000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3250000,
              "perPersonKRW": 190000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "온천 뷔페, 바나힐 뷔페, 해산물 만찬 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2190000,
              "unitPriceKRW": 128000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2190000,
              "perPersonKRW": 128000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 790000,
              "unitPriceKRW": 46000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 790000,
              "perPersonKRW": 46000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 17880000,
              "perPersonKRW": 1045000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 14417500,
              "perPersonKRW": 843000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 12830000,
              "perPersonKRW": 750000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-alotravel-08-danang-hue-phongnha-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 퐁냐+후에+바나힐 그랜드 + 마사지)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 15580000,
      "totalPerPersonKRW": 912000,
      "excelFileName": "신차오투어_prod-central-alotravel-08-danang-hue-phongnha-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "4성급 호텔 (다낭 2박 + 후에 2박) (조식 포함)",
              "basis": "1실 1박 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 2800000,
              "perPersonKRW": 164000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 장거리 VIP 리무진 5일 (퐁냐·후에·심야 픽업/샌딩)",
              "basis": "1일 3,500,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3500000,
              "unitPriceKRW": 205000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 4375000,
              "perPersonKRW": 256000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1875000,
              "perPersonKRW": 110000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "동굴·유적·스파",
              "dayOrScope": "퐁냐·후에·바나힐",
              "itemName": "퐁냐 동굴 보트 + 후에 황궁·카이딘릉 + 바나힐 케이블카 + 호이안 + 90분 마사지",
              "basis": "3대 세계유산 입장료 + 스파",
              "unitPriceVND": 3450000,
              "unitPriceKRW": 202000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3450000,
              "perPersonKRW": 202000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "퐁냐 토종닭 특식, 후에 궁중요리, 바나힐 뷔페 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2260000,
              "unitPriceKRW": 132000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2260000,
              "perPersonKRW": 132000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 19320000,
              "perPersonKRW": 1131000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 15580000,
              "perPersonKRW": 912000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 13870000,
              "perPersonKRW": 812000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-central-신짜오투어-08-danang-hue-phongnha-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 4박6일 퐁냐+후에+바나힐 그랜드 + 마사지)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 15580000,
      "totalPerPersonKRW": 912000,
      "excelFileName": "신차오투어_prod-central-alotravel-08-danang-hue-phongnha-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "4성급 호텔 (다낭 2박 + 후에 2박) (조식 포함)",
              "basis": "1실 1박 1,400,000 VND 기준",
              "unitPriceVND": 1400000,
              "unitPriceKRW": 82000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 2800000,
              "perPersonKRW": 164000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "7~9인승 장거리 VIP 리무진 5일 (퐁냐·후에·심야 픽업/샌딩)",
              "basis": "1일 3,500,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3500000,
              "unitPriceKRW": 205000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 4375000,
              "perPersonKRW": 256000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 1875000,
              "perPersonKRW": 110000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "동굴·유적·스파",
              "dayOrScope": "퐁냐·후에·바나힐",
              "itemName": "퐁냐 동굴 보트 + 후에 황궁·카이딘릉 + 바나힐 케이블카 + 호이안 + 90분 마사지",
              "basis": "3대 세계유산 입장료 + 스파",
              "unitPriceVND": 3450000,
              "unitPriceKRW": 202000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 3450000,
              "perPersonKRW": 202000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "퐁냐 토종닭 특식, 후에 궁중요리, 바나힐 뷔페 등",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2260000,
              "unitPriceKRW": 132000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2260000,
              "perPersonKRW": 132000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 19320000,
              "perPersonKRW": 1131000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 15580000,
              "perPersonKRW": 912000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 13870000,
              "perPersonKRW": 812000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-hanoi-halong-pkg-02": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 하노이 5성급 3박 + 리무진 + 크루즈)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 12965000,
      "totalPerPersonKRW": 758000,
      "excelFileName": "신차오투어_prod-hanoi-halong-pkg-02_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "하노이 시내 5성급 호텔 3박 (조식 포함)",
              "basis": "1실 1박 2,450,000 VND 기준",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3675000,
              "perPersonKRW": 215000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "VIP 전용 리무진 4일 (심야 공항 픽업/샌딩 포함)",
              "basis": "1일 3,100,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3100000,
              "unitPriceKRW": 181000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3100000,
              "perPersonKRW": 181000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,500,000 VND 기준",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1500000,
              "perPersonKRW": 88000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "크루즈·보트",
              "dayOrScope": "하롱베이·닌빈",
              "itemName": "하롱베이 럭셔리 데이 크루즈(씨푸드 뷔페·카약) + 짱안 보트 + 항무아 전망대",
              "basis": "크루즈·보트·전망대 통합",
              "unitPriceVND": 2530000,
              "unitPriceKRW": 148000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2530000,
              "perPersonKRW": 148000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "선상 씨푸드 뷔페, 하노이 분짜·쌀국수, 로컬 특식",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1440000,
              "unitPriceKRW": 84000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1440000,
              "perPersonKRW": 84000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 720000,
              "unitPriceKRW": 42000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 720000,
              "perPersonKRW": 42000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 16080000,
              "perPersonKRW": 940000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 12965000,
              "perPersonKRW": 758000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 11540000,
              "perPersonKRW": 675000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-danang-hoian-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 5성급 3박 + 단독 렌터카 팩)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8260000,
      "totalPerPersonKRW": 484000,
      "excelFileName": "신차오투어_prod-free-danang-hoian-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "다낭 미케비치 5성급 오션뷰 호텔 (조식 포함)",
              "basis": "1실 1박 2,400,000 VND 기준",
              "unitPriceVND": 2400000,
              "unitPriceKRW": 140000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3600000,
              "perPersonKRW": 211000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "단독 전용 렌터카 & 기사 4일 (심야 픽업/바나힐/호이안/샌딩)",
              "basis": "1일 2,200,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2200000,
              "unitPriceKRW": 129000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2200000,
              "perPersonKRW": 129000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "입장·승선권",
              "dayOrScope": "바나힐·호이안",
              "itemName": "바나힐 왕복 케이블카 입장권 + 호이안 투본강 소원배 탑승권",
              "basis": "핵심 자유여행 티켓 2종",
              "unitPriceVND": 1570000,
              "unitPriceKRW": 92000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1570000,
              "perPersonKRW": 92000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 890000,
              "unitPriceKRW": 52000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 890000,
              "perPersonKRW": 52000,
              "note": "기사 식대·유류비·공항주차비·실시간 한국어 지원 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 10240000,
              "perPersonKRW": 600000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8260000,
              "perPersonKRW": 484000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7350000,
              "perPersonKRW": 431000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-danang-hoian-hue-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 5성급 리조트 4박 + 단독 렌터카 팩)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 10677500,
      "totalPerPersonKRW": 625000,
      "excelFileName": "신차오투어_prod-free-danang-hoian-hue-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "다낭/호이안 5성급 오션뷰 리조트 (조식 포함)",
              "basis": "1실 1박 2,450,000 VND 기준",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 4900000,
              "perPersonKRW": 287000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "단독 전용 렌터카 & 기사 5일 (후에 장거리 포함)",
              "basis": "1일 2,350,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2350000,
              "unitPriceKRW": 137000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 2937500,
              "perPersonKRW": 172000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "입장·승선권",
              "dayOrScope": "바나힐·호이안·후에",
              "itemName": "바나힐 케이블카 입장권 + 호이안 소원배 + 후에 유네스코 왕궁 입장권",
              "basis": "중부 3대 도시 핵심 입장권",
              "unitPriceVND": 1850000,
              "unitPriceKRW": 108000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1850000,
              "perPersonKRW": 108000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 990000,
              "unitPriceKRW": 58000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 990000,
              "perPersonKRW": 58000,
              "note": "기사 식대·고속도로 톨비·실시간 한국어 지원 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 13240000,
              "perPersonKRW": 775000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 10677500,
              "perPersonKRW": 625000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 9500000,
              "perPersonKRW": 556000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-nhatrang-dalat-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 5성급 리조트 3박 + 달랏 단독 렌터카)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8595000,
      "totalPerPersonKRW": 503000,
      "excelFileName": "신차오투어_prod-free-nhatrang-dalat-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "나트랑 5성급 오션뷰 리조트 (조식 포함)",
              "basis": "1실 1박 2,450,000 VND 기준",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3675000,
              "perPersonKRW": 215000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "단독 전용 렌터카 & 기사 4일 (달랏 고원 왕복 장거리 포함)",
              "basis": "1일 2,600,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2600000,
              "unitPriceKRW": 152000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2600000,
              "perPersonKRW": 152000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "입장·스파",
              "dayOrScope": "나트랑·달랏",
              "itemName": "나트랑 머드온천 입욕권 + 90분 VIP 스파 마사지",
              "basis": "온천 및 체크아웃 스파 포함",
              "unitPriceVND": 1500000,
              "unitPriceKRW": 88000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1500000,
              "perPersonKRW": 88000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "깜란공항 심야 픽업·유류비·한국어 케어 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 10660000,
              "perPersonKRW": 624000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8595000,
              "perPersonKRW": 503000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7650000,
              "perPersonKRW": 448000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-nhatrang-phanrang-dalat-4n6d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 5성급 4박 + 판랑 지프투어 + 스파)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 10772500,
      "totalPerPersonKRW": 631000,
      "excelFileName": "신차오투어_prod-free-nhatrang-phanrang-dalat-4n6d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "4박 (2인 1실)",
              "itemName": "나트랑 5성 리조트 3박 + 달랏 5성 호텔 1박 (조식 포함)",
              "basis": "1실 1박 2,400,000 VND 기준",
              "unitPriceVND": 2400000,
              "unitPriceKRW": 140000,
              "quantityOrShare": "4박 ÷ 2인",
              "perPersonVND": 4800000,
              "perPersonKRW": 281000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (5일)",
              "itemName": "단독 전용 렌터카 & 기사 5일 (나트랑-판랑-달랏 순환)",
              "basis": "1일 2,650,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2650000,
              "unitPriceKRW": 155000,
              "quantityOrShare": "5일 ÷ 4인",
              "perPersonVND": 3312500,
              "perPersonKRW": 194000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "지프·스파",
              "dayOrScope": "판랑사막·체크아웃",
              "itemName": "판랑 붉은사막 4륜구동 지프투어 탑승권 + 90분 VIP 힐링 스파",
              "basis": "전용 지프 대절 + 스파",
              "unitPriceVND": 1740000,
              "unitPriceKRW": 102000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1740000,
              "perPersonKRW": 102000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 920000,
              "unitPriceKRW": 54000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 920000,
              "perPersonKRW": 54000,
              "note": "유류·톨비·심야 공항 픽업/샌딩 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 13360000,
              "perPersonKRW": 782000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 10772500,
              "perPersonKRW": 631000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 9590000,
              "perPersonKRW": 562000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-hanoi-halong-ninbinh-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 5성급 3박 + 단독 렌터카 + 크루즈)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 9545000,
      "totalPerPersonKRW": 558000,
      "excelFileName": "신차오투어_prod-free-hanoi-halong-ninbinh-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "하노이 시내 5성급 호텔 (조식 포함)",
              "basis": "1실 1박 2,450,000 VND 기준",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3675000,
              "perPersonKRW": 215000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "단독 전용 렌터카 & 기사 4일 (하롱베이/닌빈 왕복)",
              "basis": "1일 2,450,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2450000,
              "perPersonKRW": 143000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "크루즈·보트·스파",
              "dayOrScope": "하롱·닌빈·하노이",
              "itemName": "하롱베이 럭셔리 당일 크루즈(뷔페 중식) + 닌빈 짱안 나룻배 + 90분 VIP 마사지",
              "basis": "크루즈·보트·마사지 통합",
              "unitPriceVND": 2600000,
              "unitPriceKRW": 152000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2600000,
              "perPersonKRW": 152000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "노이바이 공항 심야 픽업/샌딩·고속도로비 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 11840000,
              "perPersonKRW": 692000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 9545000,
              "perPersonKRW": 558000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 8500000,
              "perPersonKRW": 497000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-hochiminh-muine-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 호치민 5성급 3박 + 무이네 지프)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8405000,
      "totalPerPersonKRW": 491000,
      "excelFileName": "신차오투어_prod-free-hochiminh-muine-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "호치민 시내 5성급 호텔 (조식 포함)",
              "basis": "1실 1박 2,350,000 VND 기준",
              "unitPriceVND": 2350000,
              "unitPriceKRW": 137000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3525000,
              "perPersonKRW": 206000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "단독 전용 렌터카 & 기사 4일 (무이네 왕복 고속도로)",
              "basis": "1일 2,450,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2450000,
              "perPersonKRW": 143000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "지프·스파",
              "dayOrScope": "무이네·호치민",
              "itemName": "무이네 화이트샌듄 오픈탑 지프 일출투어 + 90분 VIP 스파 마사지",
              "basis": "프라이빗 지프 + 마사지",
              "unitPriceVND": 1610000,
              "unitPriceKRW": 94000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1610000,
              "perPersonKRW": 94000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "탄손누트 공항 심야 픽업/샌딩 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 10420000,
              "perPersonKRW": 609000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8405000,
              "perPersonKRW": 491000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7480000,
              "perPersonKRW": 437000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-free-phuquoc-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 푸꾸옥 5성급 리조트 3박 + 단독 렌터카)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 8645000,
      "totalPerPersonKRW": 506000,
      "excelFileName": "신차오투어_prod-free-phuquoc-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "푸꾸옥 5성급 오션뷰 리조트 (조식 포함)",
              "basis": "1실 1박 2,550,000 VND 기준",
              "unitPriceVND": 2550000,
              "unitPriceKRW": 149000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3825000,
              "perPersonKRW": 224000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "단독 전용 렌터카 & 기사 4일 (북부·남부·공항 왕복)",
              "basis": "1일 2,150,000 VND (유류·톨비 포함)",
              "unitPriceVND": 2150000,
              "unitPriceKRW": 126000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 2150000,
              "perPersonKRW": 126000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "케이블카·스파",
              "dayOrScope": "혼똠섬·스파",
              "itemName": "혼똠섬 세계 최장 해상 케이블카 왕복 탑승권 + 90분 VIP 스파 마사지",
              "basis": "케이블카·워터파크 + 스파",
              "unitPriceVND": 1850000,
              "unitPriceKRW": 108000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 1850000,
              "perPersonKRW": 108000,
              "note": ""
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "심야 공항 픽업/샌딩·실시간 한국어 케어 포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 10720000,
              "perPersonKRW": 627000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 8645000,
              "perPersonKRW": 506000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 7690000,
              "perPersonKRW": 450000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-hanoi-halong-pkg-01": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 롯데 5성급 2박 + 하롱베이 6성급 크루즈 1박)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 16310000,
      "totalPerPersonKRW": 954000,
      "excelFileName": "신차오투어_prod-hanoi-halong-pkg-01_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "2박 (2인 1실)",
              "itemName": "하노이 5성급 롯데호텔 2박 (조식 포함)",
              "basis": "1실 1박 3,200,000 VND 기준",
              "unitPriceVND": 3200000,
              "unitPriceKRW": 187000,
              "quantityOrShare": "2박 ÷ 2인",
              "perPersonVND": 3200000,
              "perPersonKRW": 187000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "최신형 16인승 VIP 리무진 & 베테랑 기사",
              "basis": "1일 3,100,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3100000,
              "unitPriceKRW": 181000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3100000,
              "perPersonKRW": 181000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1550000,
              "perPersonKRW": 91000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "6성급 크루즈",
              "dayOrScope": "2~3일차 (1박2일)",
              "itemName": "하롱베이 6성급 최상위 럭셔리 크루즈 선상 1박 (스위트룸·파인다이닝 전식·카약)",
              "basis": "6성급 선상 1박 올인원 패키지",
              "unitPriceVND": 6240000,
              "unitPriceKRW": 365000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 6240000,
              "perPersonKRW": 365000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "하노이 시내 5성급 특식·미슐랭 분짜 만찬 (크루즈 외 식사)",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 1450000,
              "unitPriceKRW": 85000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 1450000,
              "perPersonKRW": 85000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 770000,
              "unitPriceKRW": 45000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 770000,
              "perPersonKRW": 45000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 20220000,
              "perPersonKRW": 1183000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 16310000,
              "perPersonKRW": 954000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 14520000,
              "perPersonKRW": 849000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  },
  "prod-nhatrang-dalat-vip-3n5d": {
      "baseCondition": "성인 1인 기준 (4인 단독 출발 · 2인 1실 · 5성급 3박 VIP NO쇼핑/NO옵션 올인원)",
      "exchangeRateBasis": 5.85,
      "totalPerPersonVND": 13425000,
      "totalPerPersonKRW": 785000,
      "excelFileName": "신차오투어_prod-nhatrang-dalat-vip-3n5d_항목별_예상가격표.xlsx",
      "items": [
          {
              "category": "숙박비",
              "dayOrScope": "3박 (2인 1실)",
              "itemName": "나트랑 5성급 호텔 2박 + 달랏 5성급 호텔 1박 (조식 포함)",
              "basis": "1실 1박 2,450,000 VND 기준",
              "unitPriceVND": 2450000,
              "unitPriceKRW": 143000,
              "quantityOrShare": "3박 ÷ 2인",
              "perPersonVND": 3675000,
              "perPersonKRW": 215000,
              "note": "2인 1실 기준 (싱글룸 사용 시 추가)"
          },
          {
              "category": "전용차량",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "최신형 16인승 VIP 전용 차량 (나트랑↔달랏 왕복)",
              "basis": "1일 3,100,000 VND (유류·톨비 포함)",
              "unitPriceVND": 3100000,
              "unitPriceKRW": 181000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 3100000,
              "perPersonKRW": 181000,
              "note": "공항 픽업·샌딩 포함 단독 배차"
          },
          {
              "category": "가이드비",
              "dayOrScope": "전 일정 (4일)",
              "itemName": "신짜오투어 전담 한국어 가이드 진행비",
              "basis": "1일 1,550,000 VND 기준",
              "unitPriceVND": 1550000,
              "unitPriceKRW": 91000,
              "quantityOrShare": "4일 ÷ 4인",
              "perPersonVND": 1550000,
              "perPersonKRW": 91000,
              "note": "가이드/기사 매너팁 별도"
          },
          {
              "category": "VIP 액티비티",
              "dayOrScope": "나트랑·달랏",
              "itemName": "다딴라 알파인 루지 + 달랏 케이블카 + 머드온천 VIP + 랑비앙 지프차",
              "basis": "NO옵션 전 일정 입장료 일체",
              "unitPriceVND": 2260000,
              "unitPriceKRW": 132000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 2260000,
              "perPersonKRW": 132000,
              "note": ""
          },
          {
              "category": "식사비",
              "dayOrScope": "일정표 특식",
              "itemName": "나트랑 씨푸드 랍스터 만찬 + 달랏 고원 특식 전 일정",
              "basis": "현지 엄선 레스토랑 특식·중석식 합산",
              "unitPriceVND": 2020000,
              "unitPriceKRW": 118000,
              "quantityOrShare": "1인 전액",
              "perPersonVND": 2020000,
              "perPersonKRW": 118000,
              "note": "주류 및 개인 추가 음료 제외"
          },
          {
              "category": "기타·운영",
              "dayOrScope": "전 일정",
              "itemName": "여행자보험·생수·물티슈·현지 수배 운영비",
              "basis": "안전 관리 및 24시간 한국어 비상 케어",
              "unitPriceVND": 820000,
              "unitPriceKRW": 48000,
              "quantityOrShare": "1인 적용",
              "perPersonVND": 820000,
              "perPersonKRW": 48000,
              "note": "국제선 항공권·VAT 불포함"
          }
      ],
      "groupTiers": [
          {
              "paxLabel": "2인 단독 출발",
              "vehicleType": "4인승 승용/SUV",
              "perPersonVND": 16650000,
              "perPersonKRW": 973000,
              "note": "차량·가이드(해당 시) 2인 분담 기준"
          },
          {
              "paxLabel": "4인 단독 출발 (기본)",
              "vehicleType": "7~9인승 전용 차량",
              "perPersonVND": 13425000,
              "perPersonKRW": 785000,
              "note": "홈페이지 표시 기준 표준 단가"
          },
          {
              "paxLabel": "6~8인 가족/모임 출발",
              "vehicleType": "16인승 리무진/밴",
              "perPersonVND": 11950000,
              "perPersonKRW": 699000,
              "note": "차량·가이드 분담금 절감 반영"
          }
      ]
  }
};

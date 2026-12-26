import React, { useState, useEffect, useRef } from 'react';
import { 
  Product, 
  Category, 
  Region, 
  City, 
  ItineraryDay, 
  VillaSpecs, 
  GolfSpecs, 
  GolfCourseDetail, 
  ConsultationRequest 
} from '../types';
import { ExchangeRates, calculateVNDFromKRW, calculateKRWFromVND, formatVND, getCashBuyKRWPrice } from '../lib/exchangeRate';
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '../constants';
import { optimizeImageFile, uploadImagesToServer } from '../lib/imageUtils';
import { getProductFallbackImage, getDisplayProductImage } from '../lib/imageFallback';
import {
  ShieldCheck,
  Lock,
  Unlock,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Eye,
  Search,
  Filter,
  ArrowLeft,
  Save,
  X,
  Upload,
  Image as ImageIcon,
  Sparkles,
  CheckCircle2,
  Clock,
  MapPin,
  DollarSign,
  Calendar,
  Layers,
  Home,
  Check,
  XCircle,
  ExternalLink,
  Download,
  RotateCcw,
  MessageSquare,
  Phone,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Tag,
  Star,
  Users,
  Compass,
  FileText,
  Camera,
  Key,
  Smartphone,
  Info,
  ArrowUp,
  ArrowDown,
  GripVertical,
  ChevronsUp,
  Move,
  RefreshCw,
  Loader2,
  FolderOpen,
  BarChart3,
  BookOpen,
  FileSpreadsheet
} from 'lucide-react';
import { AdminVisitorAnalytics } from './AdminVisitorAnalytics';
import { AdminProductGuide } from './AdminProductGuide';
import { SimplePageManagerTab } from './SimplePageManagerTab';
import { AdminCostEstimateTab } from './AdminCostEstimateTab';
import { ALL_COMPREHENSIVE_PRODUCTS, INITIAL_PRODUCTS } from '../data/seedProducts';
import { productService } from '../services/productService';
import {
  getAdminAuthHeaders,
  changeAdminPassword,
  canChangeAdminPasswordInApp,
  logoutAdmin,
} from '../lib/adminAuth';

interface AdminModeProps {
  products: Product[];
  inquiries: ConsultationRequest[];
  rates: ExchangeRates;
  onSaveProducts: (products: Product[]) => void;
  onSaveInquiries: (inquiries: ConsultationRequest[]) => void;
  onExitAdmin: () => void;
  onLogoutAdmin?: () => void;
  onPreviewProduct: (product: Product) => void;
  onForceSync?: () => Promise<void> | void;
  isSyncing?: boolean;
  initialTab?: 'products' | 'inquiries' | 'analytics' | 'guide' | 'simple_page' | 'cost_estimates';
}

const POPULAR_TAGS = [
  '#가족여행', '#효도여행', '#노쇼핑', '#노옵션', '#단독차량', '#한국어가이드',
  '#전용풀빌라', '#오션뷰', '#명문골프', '#5성급호텔', '#미식투어', '#전일정식사포함',
  '#공항픽업샌딩', '#스파마사지포함', '#바나힐입장권포함', '#하롱베이크루즈'
];

// 여행사 스타일 단독 자유여행 포함 & 불포함 프리셋 (다낭 3박4일/3박5일 기준)
const FREE_TOUR_INCLUDED = [
  '다낭 5성급 프리미엄 호텔/리조트 숙박 (2인 1실, 매일 호텔 조식 뷔페 포함)',
  '전 일정 최신형 16인승/VIP 단독 전용 차량 & 베테랑 기사 (공항 픽업/샌딩 일체 포함)',
  '신짜오투어 베트남 관광청 라이선스 공인 한국어 전담 전문 가이드 풀케어',
  '바나힐 왕복 케이블카 탑승권 + 골든브릿지 + 테마파크 자유이용권 + 바나힐 정상 뷔페 중식',
  '호이안 올드타운 유네스코 입장권 + 투본강 소원배(소원초 유등 포함) + 코코넛 바구니배 탑승권',
  '오행산(마블마운틴) 입장료 및 왕복 엘리베이터 탑승권',
  '여행의 피로를 풀어주는 90분 VIP 프리미엄 전신 아로마 힐링 마사지 (1회)',
  '전 일정 엄선된 특식 (바나힐 뷔페, 호이안 전통 정식, 미케비치 씨푸드 만찬, 미슐랭 분짜 등)',
  '1억원 상당 해외 여행자 보증보험 가입 지원',
  '차량 내 시원한 생수(1일 2병/인) 및 물티슈 상시 제공',
  '24시간 카카오톡 실시간 한국어 고객 지원'
];

const FREE_TOUR_EXCLUDED = [
  '왕복 국제선 항공권 (원하시는 항공편으로 자유 발권 또는 신짜오투어 실시간 최저가 대행)',
  '개인 자유 쇼핑 경비 및 개인 음료/주류 비용',
  '가이드 및 전담 기사 매너팁 (단독 투어 1팀당 1일 $10~$20 권장, 자율 지불)',
  '마사지사 매너팁 (90분 기준 1인 약 $3~$5 / 7만~10만동 현장 지불)',
  '호텔 싱글룸 사용 시 싱글 차지 (독실 사용 시)'
];

// 골프투어 Stay & Play 전용 포함 & 불포함 프리셋
const GOLF_INCLUDED = [
  '3박 전 일정 5성급 특급 호텔/골프 리조트 숙박 (2인 1실, 조식 포함)',
  '명문 골프장 3회 54홀 그린피 100% 전액 포함',
  '전 일정 전동 카트비 (2인 1카트 기준)',
  '전 일정 1인 1캐디피 포함',
  '공항 ↔ 호텔 ↔ 골프장 전 일정 단독 전용 차량 & 전담 기사',
  '1억원 상당 해외 여행자 보험',
  '매일 라운딩용 시원한 생수 & 쿨타월 제공'
];

const GOLF_EXCLUDED = [
  '왕복 국제선 항공권 (대행 발권 가능)',
  '캐디 팁 (18홀 1인 기준 약 $15~$20 / 30~40만동 현장 지불)',
  '클럽하우스 중식 및 개인 음료/주류 비용',
  '클럽 렌탈 및 골프화 대여비 (사전 요청 시 대여 가능)',
  '기타 개인 경비 및 매너팁'
];

// 에어비앤비 스타일 풀빌라 임대 전용 포함 & 불포함 프리셋
const VILLA_INCLUDED = [
  '럭셔리 프라이빗 독채 풀빌라 전박 숙박',
  '전용 프라이빗 인피니티 풀 무제한 단독 이용',
  '매일 호텔식 하우스키핑 & 룸 클리닝 서비스',
  '풀 키친 (주방 인덕션, 대형냉장고, 전자레인지, 조리도구 일체)',
  '초고속 무료 Wi-Fi 및 스마트 TV (넷플릭스/유튜브)',
  '웰컴 생수 & 열대과일 바구니 제공',
  '24시간 리조트 전문 보안 및 방범 관리'
];

const VILLA_EXCLUDED = [
  '개인 식자재 및 장보기 비용',
  '야외 바비큐(BBQ) 숯/그릴 세팅비 (사전 요청 시 세팅 제공)',
  '공항 픽업/샌딩 전용 차량 (옵션 추가 가능)',
  '개인 기호식품 및 룸서비스 추가 비용',
  '체크인 보증금 (체크아웃 시 파손 없을 시 100% 전액 반환)'
];

const PRESET_INCLUDED = FREE_TOUR_INCLUDED;
const PRESET_EXCLUDED = FREE_TOUR_EXCLUDED;

// 에어비앤비 스타일 풀빌라 편의시설 (Amenities)
const VILLA_AMENITIES = [
  '프라이빗 전용 수영장', '오션뷰 / 비치프론트', '풀 키친 (주방 조리시설)',
  '대형 냉장고 & 전자레인지', '야외 바비큐(BBQ) 시설', '세탁기 & 건조기',
  '초고속 무료 Wi-Fi', '스마트 TV (넷플릭스)', '최신 가라오케/노래방',
  '전용 사우나 / 자쿠지 욕조', '무료 조식 룸서비스', '전용 버틀러 서비스',
  '24시간 리조트 보안', '프라이빗 정원 & 테라스'
];

// 에어비앤비 하우스 룰 프리셋
const AIRBNB_HOUSE_RULES_PRESETS = [
  '실내 절대 금연 (야외 테라스 및 정원에서 흡연 가능)',
  '심야 정숙 시간 준수 (매너타임 22:00 ~ 08:00)',
  '파티 및 대규모 모임 시 사전 승인 필수',
  '반려동물 동반 불가',
  '야외 바비큐 이용 후 그릴 및 주변 기본 정리',
  '외출 시 수영장 조명 및 에어컨 전원 소등'
];

// 골프장 부대시설 프리셋
const GOLF_FACILITIES_PRESETS = [
  '18홀 챔피언십 코스', '36홀 코스', '54홀 코스', '드라이빙 레인지 (연습장)',
  '클럽하우스 락커룸 & 샤워실', '프로샵 (용품점)', '클럽하우스 VIP 레스토랑',
  'VIP 사우나 & 자쿠지', '카트 페어웨이 진입 가능', '그늘집 스낵바'
];

// 베트남 지역별 유명 명문 골프장 상세 프리셋 DB
const FAMOUS_GOLF_COURSES_DB = [
  {
    region: '중부',
    city: '다낭',
    name: '다낭 BRG 골프 리조트 (BRG Da Nang Golf)',
    designer: '그렉 노먼 (Greg Norman)',
    holes: 18,
    difficulty: '상급',
    grassType: '버뮤다 그래스 (Bermuda)',
    facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '프로샵 (용품점)', '클럽하우스 VIP 레스토랑', 'VIP 사우나 & 자쿠지'],
    description: '백상아리 그렉 노먼이 설계한 해변 듄스 링크스 코스로, 베트남 최고 명문 코스로 꼽힙니다.'
  },
  {
    region: '중부',
    city: '다낭',
    name: '몽고메리 링크스 CC (Montgomerie Links)',
    designer: '콜린 몽고메리 (Colin Montgomerie)',
    holes: 18,
    difficulty: '중상급',
    grassType: '패스팰럼 잔디 (Paspalum)',
    facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '클럽하우스 VIP 레스토랑'],
    description: '스코틀랜드 정통 링크스 스타일로 마블마운틴 오행산을 조망하며 라운딩을 즐길 수 있습니다.'
  },
  {
    region: '중부',
    city: '다낭',
    name: '바나힐스 골프클럽 (Ba Na Hills Golf Club)',
    designer: '루크 도널드 (Luke Donald)',
    holes: 18,
    difficulty: '상급',
    grassType: '벤트그래스 & 버뮤다',
    facilities: ['18홀 챔피언십 코스', '야간 라이트 조명 시설', '드라이빙 레인지 (연습장)', 'VIP 사우나 & 자쿠지'],
    description: '바나산 기슭 산악형 챔피언십 코스로, 시원한 산바람과 전 홀 나이트 라이트 시설이 완비되어 있습니다.'
  },
  {
    region: '중부',
    city: '호이안',
    name: '호이아나 쇼어스 골프클럽 (Hoiana Shores Golf Club)',
    designer: '로버트 트렌트 존스 Jr (Robert Trent Jones Jr.)',
    holes: 18,
    difficulty: '최상급',
    grassType: '제온 조이시아 (Zeon Zoysia)',
    facilities: ['18홀 챔피언십 링크스', '최고급 클럽하우스', '드라이빙 레인지', 'VIP 락커 & 다이닝'],
    description: '세계적인 설계 거장 로버트 트렌트 존스 주니어가 완성한 환상적인 해변 정통 링크스 코스입니다.'
  },
  {
    region: '중부',
    city: '호이안',
    name: '빈펄 골프 남호이안 (Vinpearl Golf Nam Hoi An)',
    designer: 'IMG 디자인 그룹',
    holes: 18,
    difficulty: '중상급',
    grassType: '플래티넘 패스팰럼',
    facilities: ['18홀 챔피언십 코스', '빈펄 리조트 연계', '드라이빙 레인지', '클럽하우스'],
    description: '평화로운 해안선과 자연 모래언덕의 벙커가 조화를 이루는 프리미엄 리조트형 골프장입니다.'
  },
  {
    region: '중부',
    city: '다낭',
    name: '라구나 랑코 골프클럽 (Laguna Golf Lang Co)',
    designer: '닉 팔도 경 (Sir Nick Faldo)',
    holes: 18,
    difficulty: '상급',
    grassType: '지온 조이시아 & 버뮤다',
    facilities: ['18홀 챔피언십 코스', '반얀트리 리조트 연계', '드라이빙 레인지', '프로샵'],
    description: '산과 바다, 계곡과 논밭을 넘나드는 닉 팔도의 시그니처 챔피언십 코스입니다.'
  },
  {
    region: '중부',
    city: '나트랑',
    name: '빈펄 골프 나트랑 (Vinpearl Golf Nha Trang)',
    designer: 'IMG 디자인 그룹',
    holes: 18,
    difficulty: '중상급',
    grassType: '시쇼어 패스팰럼',
    facilities: ['18홀 섬 챔피언십 코스', '스피드보트 전용 선착장', '클럽하우스 락커룸', 'VIP 다이닝'],
    description: '혼째 섬 전체를 감싸는 에메랄드빛 바다 뷰를 자랑하는 베트남 최초의 국제 표준 아일랜드 코스입니다.'
  },
  {
    region: '중부',
    city: '나트랑',
    name: 'KN 골프링크스 깜란 (KN Golf Links Cam Ranh)',
    designer: '그렉 노먼 (Greg Norman)',
    holes: 27,
    difficulty: '상급',
    grassType: '지온 조이시아 & 패스팰럼',
    facilities: ['27홀 챔피언십 코스', '오아시스 9홀', '더 링크스 18홀', '드라이빙 레인지'],
    description: '깜란 반도의 거대한 모래언덕과 바다를 배경으로 한 27홀 럭셔리 링크스 명문 골프장입니다.'
  },
  {
    region: '중부',
    city: '나트랑',
    name: '다이아몬드 베이 골프 (Diamond Bay Golf)',
    designer: '앤디 다이 (Andy Dye)',
    holes: 18,
    difficulty: '중급',
    grassType: '버뮤다 그래스',
    facilities: ['18홀 코스', '바다 드라이빙 레인지', '클럽하우스', '수영장 연계'],
    description: '바다를 향해 샷을 날리는 드라이빙 레인지와 천혜의 산악/바다 뷰가 어우러진 코스입니다.'
  },
  {
    region: '남부',
    city: '푸꾸옥',
    name: '빈펄 골프 푸꾸옥 (Vinpearl Golf Phu Quoc)',
    designer: 'IMG 디자인 그룹',
    holes: 18,
    difficulty: '중상급',
    grassType: '플래티넘 패스팰럼',
    facilities: ['18홀 열대 우림 코스', '빈원더스/사파리 연계', '드라이빙 레인지', '클럽하우스'],
    description: '푸꾸옥 국립공원 원시림과 해안선을 관통하는 친환경 열대 정글 챔피언십 골프장입니다.'
  },
  {
    region: '북부',
    city: '하노이',
    name: '스카이 레이크 리조트 & 골프클럽 (Sky Lake Resort & Golf)',
    designer: 'Bunkers Golf Design',
    holes: 36,
    difficulty: '상급',
    grassType: '패스팰럼 잔디',
    facilities: ['36홀 코스 (스카이 18홀 / 레이크 18홀)', '드라이빙 레인지', '5성급 클럽하우스'],
    description: '하노이 인근 최고의 명문으로, 거대한 호수와 자연 숲이 어우러진 한국 골퍼 선호도 1위 골프장입니다.'
  },
  {
    region: '북부',
    city: '하노이',
    name: '피닉스 골프 리조트 (Phoenix Golf Resort)',
    designer: '로널드 프림 & 송호 디자인',
    holes: 54,
    difficulty: '중상급',
    grassType: '버뮤다 그래스',
    facilities: ['54홀 초대형 골프장 (피닉스/드래곤/챔피언)', '클럽하우스', '사우나'],
    description: '육지의 하롱베이라 불리는 닌빈 기암괴석을 배경으로 조성된 베트남 최대 규모 54홀 골프장입니다.'
  },
  {
    region: '남부',
    city: '호치민',
    name: '트윈도브스 골프클럽 (Twin Doves Golf Club)',
    designer: 'P+Z 골프 디자인',
    holes: 27,
    difficulty: '상급',
    grassType: '플래티넘 패스팰럼',
    facilities: ['27홀 회원제 코스 (루나/스텔라/솔레이)', '야간 라이트', '드라이빙 레인지'],
    description: 'KLPGA 정규 투어가 개최되는 호치민 최고의 명문 국제 규격 27홀 챔피언십 골프장입니다.'
  },
  {
    region: '남부',
    city: '호치민',
    name: '탄손녓 골프코스 (Tan Son Nhat Golf Course)',
    designer: 'Nelson & Haworth Golf Course Architects',
    holes: 36,
    difficulty: '중상급',
    grassType: '패스팰럼 잔디',
    facilities: ['36홀 도심형 코스', '전 홀 야간 라이트 시설', '초대형 클럽하우스 & 컨벤션'],
    description: '호치민 공항 인근에 위치하여 접근성이 뛰어나며 야간 라운딩이 완비된 도심형 명문 코스입니다.'
  }
];

// 에어비앤비 스타일 풀빌라 단지 위치 및 구조 프리셋
const FAMOUS_VILLA_LOCATIONS_DB = [
  {
    title: '다낭 미케비치 비치프론트 4베드룸 독채 풀빌라',
    villaName: '다낭 미케비치 비치프론트 4베드룸 럭셔리 독채 풀빌라',
    structure: '지상 2층 독채 전체 + 전용 인피니티풀 + 넓은 거실 & 풀키친 다이닝룸',
    address: '베트남 다낭시 응우한선구 보응우옌잡 해안도로 프라이빗 리조트 단지',
    googleMapUrl: 'https://maps.google.com/?q=My+Khe+Beach+Da+Nang',
    bedrooms: 4,
    bathrooms: 4,
    beds: '킹베드 3개 + 퀸베드 1개 + 싱글베드 2개',
    areaSqm: 380,
    areaPyeong: 115,
    floors: 2,
    maxOccupancy: 12,
    standardOccupancy: 8
  },
  {
    title: '다낭 프리미어 빌리지 3베드룸 오션뷰 풀빌라',
    villaName: '다낭 프리미어 빌리지 3베드룸 가든 & 오션뷰 독채 빌라',
    structure: '지상 3층 럭셔리 독채 빌라 + 전용 가든 풀 + 루프탑 오션 테라스',
    address: '베트남 다낭시 응우한선구 미안 프리미어 빌리지 단지',
    googleMapUrl: 'https://maps.google.com/?q=Premier+Village+Danang+Resort',
    bedrooms: 3,
    bathrooms: 3,
    beds: '킹베드 2개 + 트윈 싱글베드 2개',
    areaSqm: 330,
    areaPyeong: 100,
    floors: 3,
    maxOccupancy: 8,
    standardOccupancy: 6
  },
  {
    title: '호이안 안방비치 코코넛 가든 3베드룸 풀빌라',
    villaName: '호이안 안방비치 코코넛 가든 3베드룸 프라이빗 풀빌라',
    structure: '단층 프라이빗 휴양 독채 + 전용 코코넛 가든 풀 + 야외 BBQ 키친',
    address: '베트남 꽝남성 호이안시 안방 해변가 빌라 단지',
    googleMapUrl: 'https://maps.google.com/?q=An+Bang+Beach+Hoi+An',
    bedrooms: 3,
    bathrooms: 3,
    beds: '킹베드 3개',
    areaSqm: 260,
    areaPyeong: 78,
    floors: 1,
    maxOccupancy: 8,
    standardOccupancy: 6
  },
  {
    title: '나트랑 깜란 프라이빗 오션 인피니티 4베드룸 풀빌라',
    villaName: '나트랑 깜란 프라이빗 오션 인피니티 4베드룸 풀빌라',
    structure: '지상 2층 모던 럭셔리 독채 + 바다 직망 인피니티풀 + 썬큰 가든',
    address: '베트남 카인호아성 깜란시 응우옌탓탄 해안대로 리조트 단지',
    googleMapUrl: 'https://maps.google.com/?q=Cam+Ranh+Resort+Nha+Trang',
    bedrooms: 4,
    bathrooms: 4,
    beds: '킹베드 3개 + 퀸베드 1개',
    areaSqm: 420,
    areaPyeong: 127,
    floors: 2,
    maxOccupancy: 12,
    standardOccupancy: 8
  },
  {
    title: '푸꾸옥 선셋타운 & 롱비치 파노라마 5베드룸 풀빌라',
    villaName: '푸꾸옥 선셋타운 파노라마 5베드룸 럭셔리 풀빌라',
    structure: '지상 3층 지중해풍 럭셔리 독채 + 프라이빗 루프탑 풀 + 풀오션뷰',
    address: '베트남 끼엔장성 푸꾸옥시 안토이 선셋타운 단지',
    googleMapUrl: 'https://maps.google.com/?q=Sunset+Town+Phu+Quoc',
    bedrooms: 5,
    bathrooms: 5,
    beds: '킹베드 4개 + 트윈베드 2개',
    areaSqm: 450,
    areaPyeong: 136,
    floors: 3,
    maxOccupancy: 14,
    standardOccupancy: 10
  }
];

// 도시별 대표 랜드마크 & 관광지 프리셋
const CITY_LANDMARK_PRESETS: Record<string, string[]> = {
  '다낭': ['바나힐 골든브릿지 손동상', '호이안 올드타운 유등 소원배', '미케비치 해안가 카페거리', '링응사 해수관음상', '오행산(마블마운틴)', '선짜 야시장 & 롯데마트 쇼핑', '한강 용다리 야경'],
  '호이안': ['유네스코 호이안 올드타운', '투본강 소원배 유등 띄우기', '안방 비치', '호이안 메모리즈 쇼', '바구니배(틴퉁) 코코넛숲'],
  '나트랑': ['포나가르 사원', '나트랑 대성당', '빈원더스 테마파크 & 워터파크', '롱선사 거대 와불상', '아이리조트 프리미엄 머드온천', '담시장 & 야시장 쇼핑'],
  '푸꾸옥': ['빈원더스 & 빈펄 사파리', '그랜드월드 수상 베니스 분수쇼', '혼똠섬 세계 최장 해상 케이블카', '선셋타운 키스브릿지', '즈엉동 야시장', '사오비치'],
  '하노이': ['하롱베이 럭셔리 데이크루즈', '호안끼엠 호수 & 구시가지 36거리', '하노이 기찻길 마을', '성요셉 성당 & 콩카페', '닌빈 짱안 유네스코 나룻배 투어', '사파 판시판 케이블카'],
  '하롱베이': ['하롱베이 럭셔리 1박 크루즈', '승솟 동굴 탐방', '티톱섬 전망대 & 해변', '항루온 카약/밤부보트'],
  '달랏': ['랑비앙산 지프 투어', '다딴라 폭포 루지', '달랏 기차역 & 린푸억 사원', '달랏 야시장 미식 탐방', '클레이 터널 진흙마을']
};

// 여행 테마 프리셋
const TRAVEL_THEMES_PRESETS = [
  '👪 3대 가족 힐링 & 노쇼핑 단독 투어',
  '✨ 로맨틱 허니문 & 커플 프라이빗 투어',
  '👵 부모님 효도 관광 (노쇼핑·노옵션·풀케어)',
  '🌊 익스트림 액티비티 & 힐링 스파 투어',
  '📸 인스타 인생샷 & 카페·미식 탐방 투어',
  '🏢 기업 인센티브 & 단체 단독 맞춤 투어'
];

export const AdminMode: React.FC<AdminModeProps> = ({
  products,
  inquiries,
  rates,
  onSaveProducts,
  onSaveInquiries,
  onExitAdmin,
  onLogoutAdmin,
  onPreviewProduct,
  onForceSync,
  isSyncing = false,
  initialTab = 'products',
}) => {
  // Navigation & Tabs: products | inquiries | analytics | guide | simple_page | cost_estimates
  const [adminTab, setAdminTab] = useState<'products' | 'inquiries' | 'analytics' | 'guide' | 'simple_page' | 'cost_estimates'>(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('전체');
  const [filterRegion, setFilterRegion] = useState<string>('전체');
  const [viewMode, setViewMode] = useState<'category' | 'region' | 'all'>('category');
  const [isManualSyncing, setIsManualSyncing] = useState(false);

  // Admin Password Change Modal State
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmNewPasswordInput, setConfirmNewPasswordInput] = useState('');
  const [passwordModalError, setPasswordModalError] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  
  // Product Editor Modal State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editorTab, setEditorTab] = useState<'basic' | 'pricing' | 'photos' | 'specs' | 'itinerary' | 'terms'>('basic');
  
  // Custom Tag Input inside Editor
  const [customTagInput, setCustomTagInput] = useState('');
  const [customPhotoUrlInput, setCustomPhotoUrlInput] = useState('');
  const [customIncludedInput, setCustomIncludedInput] = useState('');
  const [customExcludedInput, setCustomExcludedInput] = useState('');
  
  // Image Uploading & Drag/Drop
  const mainImageInputRef = useRef<HTMLInputElement>(null);
  const galleryImageInputRef = useRef<HTMLInputElement>(null);
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const [uploadProgressText, setUploadProgressText] = useState<string | null>(null);
  const [isPhotoDragOver, setIsPhotoDragOver] = useState(false);

  // Status Notification
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [saveNotificationType, setSaveNotificationType] = useState<'success' | 'error'>('success');

  const showNotification = (msg: string, type: 'success' | 'error' = 'success') => {
    setSaveNotificationType(type);
    setSaveSuccessMsg(msg);
    setTimeout(() => {
      setSaveSuccessMsg(null);
    }, type === 'error' ? 5500 : 3500);
  };

  // Quick Main Photo Changer Modal State (1-Click Change from Product List)
  const [quickPhotoProduct, setQuickPhotoProduct] = useState<Product | null>(null);
  const [isQuickPhotoSaving, setIsQuickPhotoSaving] = useState(false);
  const quickPhotoUploadRef = useRef<HTMLInputElement>(null);

  // Drag & Drop Mouse Reordering State
  const [draggedProductId, setDraggedProductId] = useState<string | null>(null);
  const [dragOverProductId, setDragOverProductId] = useState<string | null>(null);
  const [dragOverPosition, setDragOverPosition] = useState<'above' | 'below' | null>(null);
  const [, setIsReordering] = useState(false);

  // Quick Set Main Photo from any gallery image or new upload
  const handleQuickSetMainPhoto = async (targetProduct: Product, newImageUrl: string) => {
    if (!newImageUrl || !targetProduct) return;
    setIsQuickPhotoSaving(true);
    try {
      const nowIso = new Date().toISOString();
      const oldMain = targetProduct.imageUrl;
      const currentSubs = targetProduct.additionalImages || [];
      
      // Keep old main in additionalImages if it was different and not dummy
      const keepOld = oldMain && oldMain !== newImageUrl && !currentSubs.includes(oldMain) && !isSampleUrl(oldMain);
      const nextSubs = keepOld ? [oldMain, ...currentSubs] : currentSubs;
      // Filter out the new main from additionalImages
      const cleanedSubs = nextSubs.filter(img => img !== newImageUrl && Boolean(img));

      const updatedProduct: Product = {
        ...targetProduct,
        imageUrl: newImageUrl,
        additionalImages: cleanedSubs,
        updatedAt: nowIso
      };

      const updatedList = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
      await onSaveProducts(updatedList);
      try {
        await productService.updateProduct(updatedProduct.id, updatedProduct);
      } catch (pErr) {
        console.warn('Direct product update warning:', pErr);
      }
      
      // Update quickPhotoProduct if still open
      setQuickPhotoProduct(updatedProduct);
      showNotification(`👑 "${targetProduct.title}" 대표 사진이 즉시 변경 & 영구 저장되었습니다!`);
    } catch (err) {
      console.error('Quick set main photo failed:', err);
      showNotification('⚠️ 대표 사진 변경 중 오류가 발생했습니다.');
    } finally {
      setIsQuickPhotoSaving(false);
    }
  };

  // Quick upload from user device directly as new main photo
  const handleQuickUploadMainPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !quickPhotoProduct) return;
    
    setIsQuickPhotoSaving(true);
    try {
      setUploadProgressText('⚡ 대표 사진 최적화 중...');
      const opt = await optimizeImageFile(files[0], 1920, 1440, 0.85);
      setUploadProgressText('💾 대표 사진 서버 등록 중...');
      const finalUrls = await uploadImagesToServer([opt]);
      if (finalUrls.length > 0) {
        await handleQuickSetMainPhoto(quickPhotoProduct, finalUrls[0]);
      }
    } catch (err) {
      console.error('Quick upload main photo failed:', err);
      showNotification('⚠️ 사진 업로드 중 오류가 발생했습니다.');
    } finally {
      setIsQuickPhotoSaving(false);
      setUploadProgressText(null);
      if (e.target) e.target.value = '';
    }
  };

  // Promote any image to representative main image with instant auto-save to product catalog
  const handlePromoteToRepresentativePhoto = async (newUrl: string) => {
    if (!newUrl || !editingProduct) return;
    const nowIso = new Date().toISOString();
    const oldMain = editingProduct.imageUrl;
    const currentSubs = editingProduct.additionalImages || [];

    // Keep old main in additionalImages if it was different and not dummy
    const keepOld = oldMain && oldMain !== newUrl && !currentSubs.includes(oldMain) && !isSampleUrl(oldMain);
    const nextSubs = keepOld ? [oldMain, ...currentSubs] : currentSubs;
    const cleanedSubs = nextSubs.filter(img => img !== newUrl && Boolean(img));

    const updatedProduct: Product = {
      ...editingProduct,
      imageUrl: newUrl,
      additionalImages: cleanedSubs,
      updatedAt: nowIso
    };

    setEditingProduct(updatedProduct);

    // If product exists in catalog, immediately persist to storage and server!
    const exists = products.some(p => p.id === updatedProduct.id);
    if (exists) {
      const updatedList = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
      await onSaveProducts(updatedList);
      try {
        await productService.updateProduct(updatedProduct.id, updatedProduct);
      } catch (pErr) {
        console.warn('Direct product update warning:', pErr);
      }
      showNotification(`👑 "${updatedProduct.title}" 상품의 대표 사진이 즉시 변경 및 영구 저장되었습니다!`);
    } else {
      showNotification(`👑 대표 메인 사진으로 지정되었습니다.`);
    }
  };

  const handleManualSync = async () => {
    setIsManualSyncing(true);
    try {
      if (onForceSync) {
        await onForceSync();
      }
      showNotification('⚡ 최신 데이터가 성공적으로 새로고침되었습니다!');
    } catch (err) {
      showNotification('⚠️ 새로고침 중 오류가 발생했습니다.');
    } finally {
      setIsManualSyncing(false);
    }
  };

  // Filtered Products
  const filteredProducts = products.filter((prod) => {
    let matchCat = true;
    if (filterCategory === '자유여행' || filterCategory === '추천패키지') {
      matchCat = prod.category === '자유여행' || prod.category === '추천패키지';
    } else if (filterCategory !== '전체') {
      matchCat = prod.category === filterCategory;
    }
    const matchReg = filterRegion === '전체' || prod.region === filterRegion;
    const matchSearch = 
      !searchTerm ||
      prod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchCat && matchReg && matchSearch;
  });

  // Check if an image URL is a dummy test placeholder
  const isSampleUrl = (url: string | undefined): boolean => {
    if (!url) return true;
    return url === 'VILLA_PHOTO_DATA' || url === 'TEST_IMG';
  };

  // Open Editor for Creating New Product
  const handleCreateNewProduct = (category: Category = '추천패키지') => {
    const newId = `prod-${Date.now()}`;
    
    // Default values by category
    let defaultPriceKRW = 690000;
    let defaultDuration = '3박 5일';
    let defaultTags = ['#단독차량', '#한국어가이드'];
    let defaultIncluded = [...FREE_TOUR_INCLUDED];
    let defaultExcluded = [...FREE_TOUR_EXCLUDED];
    let defaultItinerary: ItineraryDay[] = [];
    let defaultVillaSpecs: VillaSpecs | undefined = undefined;
    let defaultGolfSpecs: GolfSpecs | undefined = undefined;
    let defaultHighlights: string[] = [];
    let defaultVehicleInfo = '16인승 최신형 리무진 단독 배차 (전 일정 유류비, 기사비, 톨비 일체 포함)';
    let defaultGuideInfo = '베트남 관광청 공인 라이선스 보유 한국어 전담 베테랑 가이드 풀케어';
    let defaultTheme = '가족 힐링 여행';

    if (category === '자유여행') {
      defaultPriceKRW = 0;
      defaultDuration = '3박 4일';
      defaultTags = ['#자유여행', '#단독차량렌트', '#한국어기사', '#맞춤일정', '#가족자유여행'];
      defaultIncluded = [...FREE_TOUR_INCLUDED];
      defaultExcluded = [...FREE_TOUR_EXCLUDED];
      defaultHighlights = ['다낭 미케비치', '호이안 올드타운 야경', '바나힐 골든브릿지', '링응사 영응사'];
      defaultVehicleInfo = '16인승 최신형 리무진 단독 배차 (1일 10시간 전담 기사 & 유류비 일체 포함)';
      defaultGuideInfo = '베트남 관광청 라이선스 보유 한국어 전담 가이드 동행 (자유 일정 맞춤 안내)';
      defaultTheme = '가족 힐링 자유여행';
      defaultItinerary = [
        {
          day: 1,
          title: '다낭 공항 도착 ➔ 전용차량 미팅 ➔ 호텔 체크인 & 미케비치 산책',
          description: '공항 도착 후 전담 기사 미팅. 전용 차량으로 숙소 이동 및 자유 휴식 후 미케비치 카페거리 탐방.',
          meal: '조식: 기내식 | 중식: 현지 쌀국수 | 석식: 자유식',
          hotel: '5성급 쉐라톤 다낭 또는 동급',
          vehicle: '16인승 단독 전용 차량',
          attractions: ['다낭 공항', '미케비치', '호텔 체크인']
        },
        {
          day: 2,
          title: '바나힐 국립공원 케이블카 & 골든브릿지 손동상 ➔ 야시장',
          description: '세계 최장 케이블카 탑승 후 테마파크 자유 관광 및 프랑스 마을 산책, 저녁 선짜 야시장 미식 탐방.',
          meal: '조식: 호텔식 | 중식: 바나힐 뷔페 | 석식: 칠리크랩 씨푸드',
          hotel: '5성급 쉐라톤 다낭',
          vehicle: '16인승 단독 전용 차량',
          attractions: ['바나힐', '골든브릿지', '선짜 야시장']
        },
        {
          day: 3,
          title: '호이안 유네스코 올드타운 ➔ 투본강 소원배 유등 띄우기',
          description: '유서 깊은 고도 호이안 탐방. 풍등이 가득한 전통 거리 산책 및 야간 소원배 탑승, 야시장 쇼핑.',
          meal: '조식: 호텔식 | 중식: 호이안 전통 반미/화이트로즈 | 석식: 특식 모닝글로리',
          hotel: '5성급 쉐라톤 다낭',
          vehicle: '16인승 단독 전용 차량',
          attractions: ['호이안 올드타운', '투본강 소원배', '풍등 거리']
        },
        {
          day: 4,
          title: '오행산 마블마운틴 ➔ 롯데마트 쇼핑 & 힐링 스파 ➔ 공항 샌딩',
          description: '체크아웃 후 오행산 동굴 탐방, 롯데마트 기념품 쇼핑 및 90분 VIP 아로마 스파 마사지 후 공항 샌딩.',
          meal: '조식: 호텔식 | 중식: 현지 미식 | 석식: 공항식',
          hotel: '기내박 또는 귀국',
          vehicle: '16인승 단독 전용 차량',
          attractions: ['오행산', '롯데마트', '프리미엄 스파']
        }
      ];
    } else if (category === '골프투어') {
      defaultPriceKRW = 890000;
      defaultDuration = '3박 4일';
      defaultTags = ['#골프투어', '#54홀라운딩', '#StayAndPlay', '#다낭명문골프', '#그린피포함', '#1인1캐디'];
      defaultIncluded = [...GOLF_INCLUDED];
      defaultExcluded = [...GOLF_EXCLUDED];
      defaultVehicleInfo = '공항 ↔ 호텔 ↔ 골프장 전 일정 VIP 단독 전용 리무진 & 전담 기사';
      defaultGuideInfo = '골프 전문 한국어 가이드 (티오프 체크인 및 라운딩 스케줄 전담 케어)';
      defaultTheme = '3박 4일 54홀 VIP Stay & Play';
      defaultGolfSpecs = {
        holes: 54,
        totalRounds: 3,
        stayAndPlayHotel: '5성급 쉐라톤 그랜드 다낭 리조트 (또는 빈펄 골프 리조트)',
        hotelRoomType: '디럭스 골프/오션뷰 룸 (2인 1실, 조식 포함)',
        distanceInfo: '호텔 ↔ 골프장 간 단독 전용차량 15~25분 소요',
        greenFeeIncluded: true,
        caddieFeeIncluded: true,
        cartIncluded: true,
        caddieTipInfo: '18홀 1인 기준 약 $15~$20 (30만~40만동 현장 지불)',
        golfCourseNames: ['다낭 BRG 골프 리조트 (18홀)', '몽고메리 링크스 CC (18홀)', '바나힐스 골프클럽 (18홀)'],
        courseDetails: [
          {
            name: '다낭 BRG 골프 리조트 (BRG Da Nang Golf)',
            designer: '그렉 노먼 (Greg Norman)',
            holes: 18,
            difficulty: '상급',
            grassType: '버뮤다 그래스 (Bermuda Grass)',
            facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '프로샵 (용품점)', '클럽하우스 VIP 레스토랑', 'VIP 사우나 & 자쿠지'],
            description: '세계적인 골퍼 그렉 노먼이 설계한 해변 링크스 코스로, 바닷바람과 듄스 모래언덕이 어우러진 베트남 최고 명문 골프장입니다.'
          },
          {
            name: '몽고메리 링크스 CC (Montgomerie Links)',
            designer: '콜린 몽고메리 (Colin Montgomerie)',
            holes: 18,
            difficulty: '중상급',
            grassType: '패스팰럼 잔디 (Paspalum)',
            facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '클럽하우스 VIP 레스토랑'],
            description: '유러피언 투어의 전설 콜린 몽고메리가 설계한 스코틀랜드 정통 링크스 스타일 코스로 마블 마운틴을 배경으로 환상적인 뷰를 선사합니다.'
          },
          {
            name: '바나힐스 골프클럽 (Ba Na Hills Golf Club)',
            designer: '루크 도널드 (Luke Donald)',
            holes: 18,
            difficulty: '상급',
            grassType: '벤트그래스 & 버뮤다',
            facilities: ['18홀 챔피언십 코스', '야간 라이트 조명 시설', '드라이빙 레인지 (연습장)', 'VIP 사우나 & 자쿠지'],
            description: '바나산 기슭에 위치하여 시원한 산바람과 전 홀 나이트 라이트 시설을 갖춘 아시아 최고급 산악형 명문 챔피언십 코스입니다.'
          }
        ]
      };
      defaultItinerary = [
        {
          day: 1,
          title: '다낭 공항 도착 ➔ VIP 전용차량 미팅 ➔ 5성 골프 리조트 체크인 & 휴식',
          description: '공항 도착 후 전담 기사 미팅. 전용 VIP 차량 탑승 후 골프 리조트 이동, 웰컴 드링크 및 체크인 후 클럽하우스 만찬.',
          meal: '조식: 기내식 | 중식: 현지식 | 석식: 리조트 특식 만찬',
          hotel: '5성급 쉐라톤 그랜드 다낭 리조트',
          vehicle: 'VIP 단독 전용 리무진',
          attractions: ['다낭 공항', '리조트 체크인', '환영 만찬']
        },
        {
          day: 2,
          title: '1차전: 다낭 BRG 골프클럽 18홀 라운딩 ➔ VIP 전신 마사지',
          description: '리조트 조식 후 골프장 이동. 오전 18홀 티오프 라운딩. 클럽하우스 중식 후 90분 피로회복 VIP 전신 마사지 및 해산물 디너.',
          meal: '조식: 호텔식 | 중식: 클럽하우스 | 석식: 특식 해산물 BBQ',
          hotel: '5성급 쉐라톤 그랜드 다낭 리조트',
          vehicle: 'VIP 단독 전용 리무진',
          attractions: ['BRG 골프클럽 (18홀)', 'VIP 전신 스파', '미케비치 씨푸드']
        },
        {
          day: 3,
          title: '2차전: 몽고메리 링크스 CC 18홀 라운딩 ➔ 호이안 야간 투어',
          description: '조식 후 몽고메리 링크스 18홀 라운딩. 라운딩 후 유네스코 고도 호이안 올드타운 이동하여 야경 감상 및 디너.',
          meal: '조식: 호텔식 | 중식: 클럽하우스 | 석식: 호이안 고급 베트남식',
          hotel: '5성급 쉐라톤 그랜드 다낭 리조트',
          vehicle: 'VIP 단독 전용 리무진',
          attractions: ['몽고메리 링크스 (18홀)', '호이안 올드타운', '소원배 유등']
        },
        {
          day: 4,
          title: '3차전: 바나힐스 GC 18홀 파이널 라운딩 ➔ 체크아웃 & 공항 샌딩',
          description: '체크아웃 후 바나힐스 18홀 마무리 라운딩. 샤워 및 환복 후 롯데마트 쇼핑 후 공항 샌딩.',
          meal: '조식: 호텔식 | 중식: 클럽하우스 | 석식: 한식 특식',
          hotel: '귀국 (기내박)',
          vehicle: 'VIP 단독 전용 리무진',
          attractions: ['바나힐스 GC (18홀)', '롯데마트 쇼핑', '공항 샌딩']
        }
      ];
    } else if (category === '풀빌라') {
      defaultPriceKRW = 590000;
      defaultDuration = '1박 기준 (2박부터 연박 가능)';
      defaultTags = ['#독채풀빌라', '#에어비앤비스타일', '#프라이빗인피니티풀', '#오션뷰', '#가족풀빌라', '#바비큐시설'];
      defaultIncluded = [...VILLA_INCLUDED];
      defaultExcluded = [...VILLA_EXCLUDED];
      defaultTheme = '럭셔리 프라이빗 풀빌라 힐링 휴양';
      defaultVillaSpecs = {
        villaName: '다낭 미케비치 4베드룸 럭셔리 프라이빗 비치프론트 풀빌라',
        structureDescription: '지상 2층 독채 전체 + 전용 인피니티풀 + 넓은 거실 & 풀키친 다이닝룸',
        bedrooms: 4,
        bathrooms: 4,
        beds: '킹베드 3개 + 퀸베드 1개 + 싱글베드 2개',
        maxOccupancy: 12,
        standardOccupancy: 8,
        privatePool: true,
        oceanView: true,
        areaSqm: 380,
        areaPyeong: 115,
        floors: 2,
        address: '베트남 다낭시 응우한선구 보응우옌잡 해안도로 프라이빗 리조트 단지',
        googleMapUrl: 'https://maps.google.com/?q=My+Khe+Beach+Da+Nang',
        airbnbUrl: '',
        amenities: [
          '프라이빗 전용 수영장', '오션뷰 / 비치프론트', '풀 키친 (주방 조리시설)',
          '대형 냉장고 & 전자레인지', '야외 바비큐(BBQ) 시설', '세탁기 & 건조기',
          '초고속 무료 Wi-Fi', '스마트 TV (넷플릭스)', '최신 가라오케/노래방',
          '전용 사우나 / 자쿠지 욕조', '무료 조식 룸서비스', '24시간 리조트 보안', '프라이빗 정원 & 테라스'
        ],
        checkInTime: '15:00',
        checkOutTime: '11:00',
        houseRules: [
          '실내 절대 금연 (야외 테라스 및 정원에서 흡연 가능)',
          '심야 정숙 시간 (매너타임 22:00 ~ 08:00 준수)',
          '파티 및 대규모 모임 시 사전 협의 필요',
          '반려동물 동반 불가'
        ],
        securityDeposit: '체크인 시 2,000,000₫ (약 10만원) 또는 $100 예치 (체크아웃 시 시설 확인 후 전액 반환)',
        cleaningFeeIncluded: true,
        breakfastIncluded: true,
        hostLanguage: '한국어, 영어, 베트남어 지원 (24시간 카카오톡 실시간 상담)'
      };
      defaultItinerary = [
        {
          day: 1,
          title: '한국 저녁 출발 ➔ 늦은 밤 도착 ➔ 24시 한국어 호스트 심야 셀프/대면 체크인 & 숙면',
          description: '인천/부산 저녁 항공편 출발 후 베트남 늦은 밤 도착. 단독 픽업 차량으로 풀빌라 이동 후 24시간 실시간 응대 호스트 안내에 따라 바로 입실하여 편안히 숙면을 취합니다.',
          meal: '기내식 또는 자유식',
          hotel: '독채 프라이빗 풀빌라 (1박)',
          vehicle: '전용 공항 픽업 차량',
          attractions: ['심야 픽업', '24시 풀빌라 체크인', '프라이빗 휴식']
        },
        {
          day: 2,
          title: '프라이빗 풀 수영 & 플로팅 조식 ➔ 미케비치 휴양 ➔ 야외 BBQ 풀파티',
          description: '전용 인피니티 풀에서 즐기는 여유로운 물놀이 및 미케비치 해변 산책. 저녁에는 야외 가든 테라스에서 가족/지인들과 프라이빗 바비큐 파티.',
          meal: '조식: 플로팅/빌라 조식 | 중식: 자유식 | 석식: 풀사이드 BBQ',
          hotel: '독채 프라이빗 풀빌라 (2박)',
          vehicle: '전용 이동 차량',
          attractions: ['인피니티 풀', '미케비치 해변', '프라이빗 BBQ']
        },
        {
          day: 3,
          title: '여유로운 휴양 & 호이안/바나힐 자유 투어 ➔ 노래방 & 자쿠지 스파 힐링',
          description: '빌라 내 거실, 노래방, 자쿠지에서 여유로운 휴식 또는 근교 명소 자유 관광 후 로컬 해산물 만찬.',
          meal: '조식: 빌라 조식 | 중식: 현지 미식 | 석식: 해산물 만찬',
          hotel: '독채 프라이빗 풀빌라 (3박)',
          vehicle: '전용 이동 차량',
          attractions: ['근교 자유관광', '전용 노래방 & 자쿠지', '해산물 만찬']
        },
        {
          day: 4,
          title: '모닝 수영 ➔ 11:00 체크아웃(전용차량 짐 보관) ➔ 시내 쇼핑 & 스파 ➔ 늦은 밤 공항 샌딩',
          description: '여유로운 오전 수영 후 11:00 체크아웃. 전용 차량에 짐을 싣고 시내 쇼핑·맛집 탐방 및 90분 VIP 스파(샤워 완비)를 즐긴 뒤 늦은 밤 공항으로 이동합니다.',
          meal: '조식: 빌라 조식 | 중·석식: 자유식 (맛집 추천)',
          hotel: '기내 1박 (기내 숙면)',
          vehicle: '전용 이동 차량',
          attractions: ['모닝 수영', '체크아웃 투어 & 스파', '심야 공항 샌딩']
        },
        {
          day: 5,
          title: '새벽/이른 아침 한국(인천/부산) 공항 도착 & 귀가',
          description: '기내 숙면 후 이른 아침 한국 공항 도착 및 수하물 수령 후 귀가.',
          meal: '기내식 또는 개별식',
          hotel: '투어 종료 (한국 도착)',
          vehicle: '항공편 이동',
          attractions: ['이른 아침 한국 도착']
        }
      ];
    } else {
      // 추천패키지
      defaultPriceKRW = 0;
      defaultDuration = '3박 5일 (기내 1박)';
      defaultTags = ['#추천패키지', '#가족여행', '#효도여행', '#노쇼핑', '#단독차량', '#한국어가이드', '#야간비행맞춤'];
      defaultIncluded = [...FREE_TOUR_INCLUDED];
      defaultExcluded = [...FREE_TOUR_EXCLUDED];
      defaultHighlights = ['다낭 바나힐 골든브릿지', '호이안 올드타운 유등', '미케비치', '5성급 호텔', '체크아웃 스파 & 심야 샌딩'];
      defaultItinerary = [
        {
          day: 1,
          title: '인천/부산 저녁 출발 ➔ 현지 공항 늦은 밤(심야) 도착 ➔ 가이드 미팅 ➔ 5성급 호텔 체크인',
          description: '저녁 항공편 출국 후 베트남 현지 공항 늦은 밤(21:30~01:00) 도착. 입국장 앞 전담 한국어 가이드 미팅 후 단독 전용 차량으로 호텔 이동하여 빠르게 체크인 및 숙면을 취합니다.',
          meal: '기내식 또는 개별식',
          hotel: '5성급 특급 호텔 (1박)',
          vehicle: '16인승 단독 전용 리무진',
          attractions: ['심야 공항 미팅', '5성급 호텔 체크인']
        },
        {
          day: 2,
          title: '바나힐 테마파크 & 골든브릿지 신의 손 ➔ 마사지 힐링',
          description: '호텔 조식 후 바나힐 케이블카 탑승. 골든브릿지 관람 및 테마파크 자유 관광 후 90분 피로회복 스파 마사지.',
          meal: '조식: 호텔식 | 중식: 바나힐 뷔페 | 석식: 고급 분짜 & 스테이크',
          hotel: '5성급 특급 호텔 (2박)',
          vehicle: '16인승 단독 전용 리무진',
          attractions: ['바나힐', '골든브릿지', '힐링 마사지']
        },
        {
          day: 3,
          title: '유네스코 고도 호이안 올드타운 ➔ 투본강 소원배 유등 체험',
          description: '호이안 고도 탐방, 전통 가옥 및 내원교 관람, 야간 투본강 소원배 탑승 및 야시장 자유 쇼핑.',
          meal: '조식: 호텔식 | 중식: 호이안 전통식 | 석식: 특식 모닝글로리',
          hotel: '5성급 특급 호텔 (3박)',
          vehicle: '16인승 단독 전용 리무진',
          attractions: ['호이안 올드타운', '내원교', '소원배 유등']
        },
        {
          day: 4,
          title: '12:00 체크아웃(전용 차량 짐 보관) ➔ 시내 관광 & 쇼핑 ➔ 90분 VIP 스파 ➔ 늦은 밤 공항 샌딩',
          description: '12:00 체크아웃 후 짐을 전용 차량에 안전하게 보관하고 핑크 대성당, 영응사, 롯데마트 쇼핑 진행. 해산물 만찬과 90분 VIP 스파(샤워 가능) 후 22:00경 공항으로 안전하게 샌딩합니다.',
          meal: '조식: 호텔식 | 중식: 현지 쌀국수 | 석식: 해산물 BBQ 만찬',
          hotel: '기내 1박 (기내 숙면)',
          vehicle: '16인승 단독 전용 리무진',
          attractions: ['다낭 대성당', '영응사', '롯데마트', '90분 VIP 스파']
        },
        {
          day: 5,
          title: '새벽/이른 아침 인천·부산 국제공항 도착 & 안락한 귀가',
          description: '밤새 기내 숙면 후 이른 아침(06:00~08:30) 한국 공항 도착 및 수하물 수령 후 귀가합니다.',
          meal: '기내식 또는 개별식',
          hotel: '투어 종료 (한국 도착)',
          vehicle: '항공편 이동',
          attractions: ['이른 아침 한국 도착']
        }
      ];
    }

    const defaultImg = getProductFallbackImage(category, '다낭');

    const initialProd: Product = {
      id: newId,
      title: '',
      subTitle: '',
      category: category,
      region: '중부',
      city: '다낭',
      priceKRW: defaultPriceKRW,
      priceVND: calculateVNDFromKRW(defaultPriceKRW, rates),
      duration: defaultDuration,
      imageUrl: defaultImg,
      additionalImages: [],
      rating: 5.0,
      reviewCount: 1,
      isPopular: true,
      isHotDeal: false,
      discountPercent: 0,
      departureCities: ['인천', '부산', '대구', '청주'],
      tags: defaultTags,
      description: '신짜오투어가 직접 기획하고 현지 직영 가이드가 전담 케어하는 베스트 맞춤 여행 상품입니다.',
      included: defaultIncluded,
      excluded: defaultExcluded,
      itinerary: defaultItinerary,
      villaSpecs: defaultVillaSpecs,
      golfSpecs: defaultGolfSpecs,
      highlights: defaultHighlights,
      vehicleInfo: defaultVehicleInfo,
      guideInfo: defaultGuideInfo,
      travelTheme: defaultTheme
    };

    setEditingProduct(initialProd);
    setEditorTab('basic');
    setIsEditorOpen(true);
  };

  // Load standard template from catalog for quick product creation
  const handleLoadTemplate = (category: Category, city?: City) => {
    // 1. Try to find a high quality seed product
    const match = ALL_COMPREHENSIVE_PRODUCTS.find(p => p.category === category && (!city || p.city === city)) 
      || ALL_COMPREHENSIVE_PRODUCTS.find(p => p.category === category)
      || products.find(p => p.category === category);

    if (match) {
      const cloned: Product = JSON.parse(JSON.stringify(match));
      cloned.id = `prod-${Date.now()}`;
      cloned.title = `[새등록] ${cloned.title}`;
      cloned.createdAt = new Date().toISOString();
      if (!cloned.imageUrl || isSampleUrl(cloned.imageUrl)) {
        cloned.imageUrl = getDisplayProductImage(cloned);
      }
      setEditingProduct(cloned);
      setEditorTab('basic');
      setIsEditorOpen(true);
      showNotification(`✨ ${category} 표준 템플릿이 에디터에 로드되었습니다! 수정 후 저장하세요.`);
    } else {
      handleCreateNewProduct(category);
    }
  };

  // Open Editor to Edit Existing Product
  const handleEditProduct = (product: Product) => {
    // Deep clone to prevent direct state mutation before saving
    const cloned: Product = JSON.parse(JSON.stringify(product));
    cloned.additionalImages = Array.isArray(cloned.additionalImages) ? cloned.additionalImages : [];
    cloned.tags = Array.isArray(cloned.tags) ? cloned.tags : [];
    cloned.included = Array.isArray(cloned.included) ? cloned.included : [];
    cloned.excluded = Array.isArray(cloned.excluded) ? cloned.excluded : [];
    cloned.itinerary = Array.isArray(cloned.itinerary) ? cloned.itinerary : [];
    cloned.highlights = Array.isArray(cloned.highlights) ? cloned.highlights : [];
    cloned.departureCities = Array.isArray(cloned.departureCities) ? cloned.departureCities : ['인천', '부산', '대구'];
    if (!cloned.imageUrl || cloned.imageUrl === 'VILLA_PHOTO_DATA' || cloned.imageUrl === 'TEST_IMG') {
      cloned.imageUrl = getDisplayProductImage(cloned);
    }
    setEditingProduct(cloned);
    setEditorTab('basic');
    setIsEditorOpen(true);
  };

  // 1-Click Duplicate Product
  const handleDuplicateProduct = (product: Product) => {
    const nowIso = new Date().toISOString();
    const cloned: Product = JSON.parse(JSON.stringify(product));
    cloned.id = `prod-${Date.now()}`;
    cloned.title = `[복사본] ${cloned.title}`;
    cloned.createdAt = nowIso;
    cloned.updatedAt = nowIso;
    
    const updated = [cloned, ...products];
    onSaveProducts(updated);
    showNotification(`✨ "${cloned.title}" 상품이 성공적으로 복제되었습니다!`);
  };

  // Delete Product
  const handleDeleteProduct = (productId: string, productTitle: string) => {
    if (window.confirm(`정말로 "${productTitle}" 상품을 삭제하시겠습니까?\n삭제 후 복구하려면 백업 데이터를 불러와야 합니다.`)) {
      const updated = products.filter(p => p.id !== productId);
      onSaveProducts(updated);
      showNotification(`🗑️ 상품이 삭제되었습니다.`);
    }
  };

  const [isSavingProduct, setIsSavingProduct] = useState(false);

  // Save Product Changes
  const handleSaveProductChanges = async () => {
    if (!editingProduct) return;
    if (!editingProduct.title.trim()) {
      alert('상품명을 입력해 주세요.');
      setEditorTab('basic');
      return;
    }

    setIsSavingProduct(true);
    try {
      // Ensure product has a valid display image and update timestamp
      const nowIso = new Date().toISOString();
      const currentMain = editingProduct.imageUrl?.trim() || '';
      
      // Determine the valid representative image with top priority to user selection
      let validMain = currentMain;
      if (!validMain || isSampleUrl(validMain)) {
        if (editingProduct.additionalImages && editingProduct.additionalImages.length > 0) {
          validMain = editingProduct.additionalImages[0];
        } else {
          validMain = getDisplayProductImage(editingProduct);
        }
      }

      // Ensure gallery images do not duplicate the valid main image
      const cleanedSubs = (editingProduct.additionalImages || []).filter(
        img => Boolean(img && !isSampleUrl(img) && img !== validMain)
      );

      const validatedProduct: Product = {
        ...editingProduct,
        imageUrl: validMain,
        additionalImages: cleanedSubs,
        updatedAt: nowIso
      };

      const exists = products.some(p => p.id === validatedProduct.id);
      let updated: Product[];
      if (exists) {
        updated = products.map(p => p.id === validatedProduct.id ? validatedProduct : p);
      } else {
        updated = [validatedProduct, ...products];
      }

      // 1. Direct API update first
      try {
        if (exists) {
          await productService.updateProduct(validatedProduct.id, validatedProduct);
        } else {
          await productService.createProduct(validatedProduct);
        }
      } catch (pErr) {
        console.warn('Direct product save warning:', pErr);
      }

      // 2. Global state & persistent client cache sync
      await onSaveProducts(updated);

      setIsEditorOpen(false);
      const savedTitle = validatedProduct.title;
      setEditingProduct(null);
      showNotification(`💾 "${savedTitle}" 상품과 사진이 영구 저장되었습니다!`);
    } catch (err) {
      console.error('Save error:', err);
      showNotification('⚠️ 저장 중 오류가 발생했습니다.');
    } finally {
      setIsSavingProduct(false);
    }
  };

  // Process and upload files helper
  const processAndUploadFiles = async (
    files: File[],
    targetType: 'main' | 'gallery' = 'gallery'
  ) => {
    if (!files || files.length === 0 || !editingProduct) return;

    setIsUploadingImages(true);
    setUploadProgressText(`⚡ 사진 ${files.length}장 고화질 압축 및 최적화 중...`);

    try {
      // 1. Client-side parallel compression & optimization
      const imageFiles = files.filter(f => !f.type || f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|svg|heic|heif|avif)$/i.test(f.name));
      if (imageFiles.length === 0) {
        showNotification('⚠️ 이미지 파일(JPG, PNG, WebP 등)만 선택해주세요.');
        return;
      }

      const optimizedResults = [];
      for (let i = 0; i < imageFiles.length; i++) {
        setUploadProgressText(`⚡ 이미지 최적화 중 (${i + 1}/${imageFiles.length})...`);
        const opt = await optimizeImageFile(imageFiles[i], 1920, 1440, 0.85);
        optimizedResults.push(opt);
      }

      setUploadProgressText('💾 이미지 저장 및 등록 중...');
      
      // 2. Upload to server or fallback smoothly to compressed data URL
      const finalUrls = await uploadImagesToServer(optimizedResults);

      if (finalUrls.length > 0) {
        if (targetType === 'main') {
          // Immediately set as representative photo and auto-save!
          await handlePromoteToRepresentativePhoto(finalUrls[0]);
          if (finalUrls.length > 1) {
            const extra = finalUrls.slice(1);
            setEditingProduct(prev => prev ? {
              ...prev,
              additionalImages: Array.from(new Set([...(prev.additionalImages || []), ...extra]))
            } : prev);
          }
        } else {
          // Target is gallery or bulk upload
          setEditingProduct(prev => {
            if (!prev) return prev;
            const currentSubs = prev.additionalImages || [];
            const currentMain = prev.imageUrl || '';
            const hasDummyMain = !currentMain || isSampleUrl(currentMain);
            
            // If current main image is empty, make the 1st uploaded photo the representative image!
            if (hasDummyMain && finalUrls.length > 0) {
              const newMain = finalUrls[0];
              const newSubs = finalUrls.slice(1);
              return {
                ...prev,
                imageUrl: newMain,
                additionalImages: Array.from(new Set([...currentSubs, ...newSubs]))
              };
            }

            return {
              ...prev,
              additionalImages: Array.from(new Set([...currentSubs, ...finalUrls]))
            };
          });

          showNotification(`📸 ${finalUrls.length}장의 사진이 추가되었습니다! 수정 완료 후 하단 [상품 저장 완료]를 눌러주세요.`);
        }
      }
    } catch (err) {
      console.error('Image upload failed:', err);
      showNotification('⚠️ 이미지 처리 중 문제가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsUploadingImages(false);
      setUploadProgressText(null);
      if (mainImageInputRef.current) mainImageInputRef.current.value = '';
      if (galleryImageInputRef.current) galleryImageInputRef.current.value = '';
    }
  };

  // Main Image (Single) Upload
  const handleMainImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    processAndUploadFiles(Array.from(files), 'main');
    e.target.value = '';
  };

  // Multi Image Gallery Upload
  const handleGalleryImagesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    processAndUploadFiles(Array.from(files), 'gallery');
    e.target.value = '';
  };

  // Drag & Drop Handler
  const handlePhotoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsPhotoDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processAndUploadFiles(Array.from(files), 'gallery');
    }
  };

  // Reorder Gallery Image
  const handleMoveGalleryImage = (index: number, direction: 'left' | 'right') => {
    setEditingProduct(prev => {
      if (!prev || !prev.additionalImages) return prev;
      const list = [...prev.additionalImages];
      const targetIndex = direction === 'left' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= list.length) return prev;
      
      const temp = list[index];
      list[index] = list[targetIndex];
      list[targetIndex] = temp;
      
      return { ...prev, additionalImages: list };
    });
  };

  // Export JSON Backup
  const handleExportJSON = () => {
    const dataStr = JSON.stringify(products, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `xinchao_tour_products_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('📦 전체 상품 데이터가 JSON 파일로 다운로드되었습니다.');
  };

  // Import JSON Backup
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target?.result as string);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (window.confirm(`총 ${parsed.length}개의 상품 데이터를 가져오시겠습니까? 기존 상품 목록이 교체됩니다.`)) {
            onSaveProducts(parsed);
            showNotification(`🎉 ${parsed.length}개의 상품 데이터를 성공적으로 복원했습니다!`);
          }
        } else {
          alert('올바른 상품 JSON 파일이 아닙니다.');
        }
      } catch (err) {
        alert('JSON 파일 해석에 실패했습니다.');
      }
    };
    reader.readAsText(file as Blob);
    e.target.value = '';
  };

  // Clean all sample/demo photos across all products
  const handleCleanAllSamplePhotos = async () => {
    if (window.confirm('모든 상품에서 외부 데모 샘플 사진을 일괄 삭제하시겠습니까?\n\n직접 업로드하거나 등록하신 사진과 상품 정보(가격, 일정, 스펙)는 100% 안전하게 유지됩니다.')) {
      try {
        const res = await fetch('/api/products/clean-sample-photos', {
          method: 'POST',
          headers: getAdminAuthHeaders()
        });
        if (res.ok) {
          const data = await res.json();
          if (data.products) {
            await onSaveProducts(data.products);
            showNotification('🧹 전체 상품의 데모 샘플 사진이 일괄 삭제되었습니다! (내 사진만 유지)');
            return;
          }
        }
      } catch (err) {
        console.warn('API clean failed, falling back to local:', err);
      }
      
      const cleaned = products.map(p => {
        const isMainSample = isSampleUrl(p.imageUrl);
        const cleanSubs = (p.additionalImages || []).filter(u => Boolean(u) && !isSampleUrl(u));
        let newMain = p.imageUrl || '';
        if (isMainSample) {
          newMain = cleanSubs.length > 0 ? cleanSubs[0] : '';
        }
        return {
          ...p,
          imageUrl: newMain,
          additionalImages: isMainSample && cleanSubs.length > 0 ? cleanSubs.slice(1) : cleanSubs
        };
      });
      await onSaveProducts(cleaned);
      showNotification('🧹 전체 상품의 데모 샘플 사진이 일괄 삭제되었습니다! (내 사진만 유지)');
    }
  };

  // Reset to Factory Default Seed Products
  const handleResetToFactory = () => {
    if (window.confirm('정말로 모든 상품을 초기 공장 출고 샘플 데이터로 복구하시겠습니까?\n현재 작업 중인 내용은 덮어씌워집니다.')) {
      fetch('/api/products/reset', {
        method: 'POST',
        headers: getAdminAuthHeaders()
      })
        .then(res => res.json())
        .then(data => {
          if (data.products) {
            onSaveProducts(data.products);
            showNotification('🔄 초기 샘플 데이터로 복구되었습니다.');
          }
        })
        .catch(() => {
          alert('초기화 요청 중 오류가 발생했습니다.');
        });
    }
  };

  // 1-Click: Force register 7 Northern Vietnam Tour Packages to database & Supabase
  const handleImportNorthTours = async () => {
    try {
      showNotification('⏳ 북부 7개 여행상품을 Supabase 및 데이터베이스에 등록 중입니다...');
      const prodMap = new Map<string, Product>();
      // Keep existing products
      products.forEach(p => prodMap.set(p.id, p));
      // Merge initial 7 northern tours
      INITIAL_PRODUCTS.forEach(p => {
        if (!prodMap.has(p.id)) {
          prodMap.set(p.id, p);
        }
      });
      const mergedList = Array.from(prodMap.values());
      await onSaveProducts(mergedList);
      await productService.syncAllProducts(mergedList);
      showNotification('✅ 북부 7개 여행상품 (하장, 까오방, 하롱베이, 닌빈, 사파)이 성공적으로 등록 & DB 업로드되었습니다!');
    } catch (e: any) {
      showNotification('⚠️ 북부 상품 등록 중 오류: ' + (e?.message || '잠시 후 다시 시도해주세요.'));
    }
  };

  // 1-Click: Unify 추천패키지 -> 자유여행
  const handleUnifyPackagesToFreeTravel = async () => {
    try {
      const packageCount = products.filter(p => p.category === '추천패키지').length;
      if (packageCount === 0) {
        showNotification('ℹ️ 이미 모든 여행 패키지가 자유여행 카테고리로 정리되어 있습니다.');
        return;
      }
      showNotification(`⏳ ${packageCount}개 패키지 상품을 '자유여행' 카테고리로 일괄 전환 및 DB 동기화 중...`);
      const updated = products.map(p => p.category === '추천패키지' ? { ...p, category: '자유여행' as Category } : p);
      await onSaveProducts(updated);
      await productService.syncAllProducts(updated);
      showNotification(`✅ ${packageCount}개 상품이 '자유여행' 카테고리로 통합되어 DB에 저장되었습니다!`);
    } catch (e: any) {
      showNotification('⚠️ 카테고리 통합 중 오류: ' + (e?.message || '다시 시도해주세요.'));
    }
  };

  // Update Inquiry Status
  const handleUpdateInquiryStatus = (inqId: string, newStatus: ConsultationRequest['status']) => {
    const updated = inquiries.map(i => i.id === inqId ? { ...i, status: newStatus } : i);
    onSaveInquiries(updated);
    // Sync to server
    fetch(`/api/inquiries/${inqId}`, {
      method: 'PUT',
      headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status: newStatus })
    }).catch(e => console.warn('Inquiry sync error:', e));
    showNotification('상담 처리 상태가 업데이트되었습니다.');
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isChangingPassword) return;
    setPasswordModalError('');
    if (newPasswordInput.length < 8) {
      setPasswordModalError('새 비밀번호는 최소 8자 이상으로 입력해 주세요.');
      return;
    }
    if (newPasswordInput !== confirmNewPasswordInput) {
      setPasswordModalError('새 비밀번호 확인이 일치하지 않습니다.');
      return;
    }
    setIsChangingPassword(true);
    const res = await changeAdminPassword(currentPasswordInput, newPasswordInput, confirmNewPasswordInput);
    setIsChangingPassword(false);
    if (res.success) {
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmNewPasswordInput('');
      setIsPasswordModalOpen(false);
      showNotification('🔐 관리자 비밀번호가 안전하게 변경되었습니다.');
    } else {
      setPasswordModalError(res.error || '비밀번호 변경에 실패했습니다.');
    }
  };

  const handleAdminLogout = async () => {
    if (onLogoutAdmin) {
      onLogoutAdmin();
    } else {
      await logoutAdmin();
      onExitAdmin();
    }
  };

  // Delete Inquiry
  const handleDeleteInquiry = (inqId: string) => {
    if (window.confirm('이 상담 문의 내역을 삭제하시겠습니까?')) {
      const updated = inquiries.filter(i => i.id !== inqId);
      onSaveInquiries(updated);
      showNotification('상담 문의 내역이 삭제되었습니다.');
    }
  };

  const pendingInquiriesCount = inquiries.filter(i => i.status === 'pending' || !i.status).length;

  // =========================================================================
  // Drag & Drop Mouse Reordering Handlers
  // =========================================================================
  const handleDragStart = (e: React.DragEvent, prodId: string) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', prodId);
    setDraggedProductId(prodId);
  };

  const handleDragOver = (e: React.DragEvent, prodId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (draggedProductId === prodId) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    const position = e.clientY < midY ? 'above' : 'below';

    if (dragOverProductId !== prodId || dragOverPosition !== position) {
      setDragOverProductId(prodId);
      setDragOverPosition(position);
    }
  };

  const handleDragLeave = (e: React.DragEvent, prodId: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX >= rect.right ||
      e.clientY < rect.top ||
      e.clientY >= rect.bottom
    ) {
      if (dragOverProductId === prodId) {
        setDragOverProductId(null);
        setDragOverPosition(null);
      }
    }
  };

  const handleDrop = async (e: React.DragEvent, targetProdId: string) => {
    e.preventDefault();
    const sourceProdId = e.dataTransfer.getData('text/plain') || draggedProductId;
    const position = dragOverPosition || 'below';
    setDraggedProductId(null);
    setDragOverProductId(null);
    setDragOverPosition(null);

    if (!sourceProdId || sourceProdId === targetProdId) return;

    const sourceIndex = products.findIndex(p => p.id === sourceProdId);
    const targetIndex = products.findIndex(p => p.id === targetProdId);
    if (sourceIndex === -1 || targetIndex === -1) return;

    setIsReordering(true);
    const updatedProducts = [...products];
    const [movedItem] = updatedProducts.splice(sourceIndex, 1);
    const newTargetIndex = updatedProducts.findIndex(p => p.id === targetProdId);
    if (newTargetIndex === -1) {
      setIsReordering(false);
      return;
    }

    const insertIndex = position === 'above' ? newTargetIndex : newTargetIndex + 1;
    updatedProducts.splice(insertIndex, 0, movedItem);

    try {
      await onSaveProducts(updatedProducts);
      productService.syncAllProducts(updatedProducts).catch(console.warn);
      showNotification(`✨ "${movedItem.title}" 순서가 성공적으로 변경 및 저장되었습니다!`);
    } catch (err) {
      console.error('Reorder error:', err);
      showNotification('⚠️ 순서 저장 중 오류가 발생했습니다.');
    } finally {
      setIsReordering(false);
    }
  };

  const handleDragEnd = () => {
    setDraggedProductId(null);
    setDragOverProductId(null);
    setDragOverPosition(null);
  };

  const handleStepMoveProduct = async (
    prodId: string, 
    direction: 'up' | 'down' | 'top', 
    contextList: Product[]
  ) => {
    const ctxIndex = contextList.findIndex(p => p.id === prodId);
    if (ctxIndex === -1) return;

    const sourceIndex = products.findIndex(p => p.id === prodId);
    if (sourceIndex === -1) return;

    const updatedProducts = [...products];
    const [movedItem] = updatedProducts.splice(sourceIndex, 1);

    if (direction === 'top') {
      if (contextList.length > 0 && contextList[0].id !== prodId) {
        const firstTargetIndex = updatedProducts.findIndex(p => p.id === contextList[0].id);
        if (firstTargetIndex !== -1) {
          updatedProducts.splice(firstTargetIndex, 0, movedItem);
        } else {
          updatedProducts.unshift(movedItem);
        }
      } else {
        updatedProducts.unshift(movedItem);
      }
    } else if (direction === 'up') {
      if (ctxIndex === 0) {
        showNotification(`ℹ️ "${movedItem.title}" 은(는) 이미 해당 목록의 맨 위에 위치해 있습니다.`);
        return;
      }
      const prevItem = contextList[ctxIndex - 1];
      const targetIndex = updatedProducts.findIndex(p => p.id === prevItem.id);
      if (targetIndex !== -1) {
        updatedProducts.splice(targetIndex, 0, movedItem);
      } else {
        updatedProducts.splice(Math.max(0, sourceIndex - 1), 0, movedItem);
      }
    } else if (direction === 'down') {
      if (ctxIndex === contextList.length - 1) {
        showNotification(`ℹ️ "${movedItem.title}" 은(는) 이미 해당 목록의 맨 아래에 위치해 있습니다.`);
        return;
      }
      const nextItem = contextList[ctxIndex + 1];
      const targetIndex = updatedProducts.findIndex(p => p.id === nextItem.id);
      if (targetIndex !== -1) {
        updatedProducts.splice(targetIndex + 1, 0, movedItem);
      } else {
        updatedProducts.splice(Math.min(updatedProducts.length, sourceIndex + 1), 0, movedItem);
      }
    }

    setIsReordering(true);
    try {
      await onSaveProducts(updatedProducts);
      productService.syncAllProducts(updatedProducts).catch(console.warn);
      showNotification(`✨ "${movedItem.title}" 순서가 변경 및 저장되었습니다!`);
    } catch (err) {
      console.error('Step move error:', err);
      showNotification('⚠️ 순서 변경 중 오류가 발생했습니다.');
    } finally {
      setIsReordering(false);
    }
  };

  // Reusable Product Row Card with Mouse Drag & Drop & Step Buttons
  const renderProductCard = (prod: Product, index: number, contextList: Product[]) => {
    const subPhotosCount = (prod.additionalImages?.length || 0) + (prod.imageUrl ? 1 : 0);
    const liveKRW = getCashBuyKRWPrice(prod, rates);
    const liveVND = prod.priceVND && prod.priceVND > 0 ? prod.priceVND : calculateVNDFromKRW(liveKRW, rates);
    const isDraggingThis = draggedProductId === prod.id;
    const isDragOverThis = dragOverProductId === prod.id;

    return (
      <div
        key={prod.id}
        id={`admin-product-item-${prod.id}`}
        draggable={true}
        onDragStart={(e) => handleDragStart(e, prod.id)}
        onDragEnd={handleDragEnd}
        onDragOver={(e) => handleDragOver(e, prod.id)}
        onDragLeave={(e) => handleDragLeave(e, prod.id)}
        onDrop={(e) => handleDrop(e, prod.id)}
        className={`p-4 sm:p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 relative group select-none ${
          isDraggingThis
            ? 'opacity-30 bg-amber-400/10 border-2 border-dashed border-amber-400'
            : 'hover:bg-slate-750/70'
        } ${
          isDragOverThis && dragOverPosition === 'above'
            ? 'border-t-4 border-t-amber-400 bg-amber-400/10 shadow-lg'
            : ''
        } ${
          isDragOverThis && dragOverPosition === 'below'
            ? 'border-b-4 border-b-amber-400 bg-amber-400/10 shadow-lg'
            : ''
        }`}
      >
        {/* Drop Placement Indicator */}
        {isDragOverThis && (
          <div className={`absolute ${dragOverPosition === 'above' ? 'top-1' : 'bottom-1'} left-1/2 -translate-x-1/2 z-20 bg-amber-400 text-slate-950 font-black text-[10px] px-3 py-0.5 rounded-full shadow-xl pointer-events-none flex items-center gap-1 border border-slate-950/20`}>
            <span>⬇️ 여기에 마우스 놓기 ({dragOverPosition === 'above' ? '이전으로' : '다음으로'} 이동)</span>
          </div>
        )}

        {/* Left: Drag Handle, Quick Step Move Buttons, Thumbnail & Info */}
        <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
          {/* Reordering Control Center: Distinct High-Visibility Drag Handle + Step Buttons */}
          <div className="flex flex-col items-center gap-1 shrink-0 p-1.5 rounded-2xl bg-amber-500/10 border-2 border-amber-400/40 shadow-md">
            {/* Prominent Drag Handle */}
            <div
              className="w-14 sm:w-16 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing transition-all select-none shadow-sm group/grip"
              title="마우스 왼쪽 버튼으로 꾹 누른 채 위/아래로 끌어다 놓으세요 (드래그 & 드롭)"
            >
              <div className="flex items-center gap-0.5">
                <GripVertical className="w-4 h-4 font-black" />
                <span className="text-[10px] font-black tracking-tighter">순서이동</span>
              </div>
              <span className="text-[11px] font-black text-slate-900 bg-amber-300/80 px-1.5 py-0.2 rounded mt-0.5 font-mono">
                #{index + 1}위
              </span>
            </div>

            {/* Clear Korean Step Buttons */}
            <div className="flex flex-col gap-1 w-full">
              <button
                type="button"
                onClick={() => handleStepMoveProduct(prod.id, 'top', contextList)}
                className="w-full py-0.5 px-1 rounded-md bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-amber-300 text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center gap-0.5 border border-slate-700 hover:border-amber-400"
                title="이 상품을 맨 처음(1등)으로 즉시 올리기"
              >
                <ChevronsUp className="w-2.5 h-2.5" />
                <span>맨위</span>
              </button>
              <div className="grid grid-cols-2 gap-0.5 w-full">
                <button
                  type="button"
                  onClick={() => handleStepMoveProduct(prod.id, 'up', contextList)}
                  className="py-1 px-1 rounded-md bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center border border-slate-700 hover:border-amber-400"
                  title="위로 1칸 올리기"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepMoveProduct(prod.id, 'down', contextList)}
                  className="py-1 px-1 rounded-md bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center border border-slate-700 hover:border-amber-400"
                  title="아래로 1칸 내리기"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Thumbnail & Quick Photo Replace */}
          <div className="flex flex-col items-center shrink-0">
            <div 
              onClick={() => setQuickPhotoProduct(prod)}
              className="w-18 h-18 sm:w-22 sm:h-22 rounded-2xl bg-slate-900 overflow-hidden shrink-0 border-2 border-slate-700 hover:border-amber-400 relative group flex items-center justify-center cursor-pointer shadow-md transition-all"
              title="클릭하여 대표 메인 사진 즉시 변경 및 갤러리 관리"
            >
              {getDisplayProductImage(prod) ? (
                <>
                  <img
                    src={getDisplayProductImage(prod)}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 p-1 text-center">
                    <Camera className="w-4 h-4 text-amber-300 drop-shadow" />
                    <span className="text-[9px] font-black text-amber-300 leading-tight">사진<br/>변경</span>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-slate-850 flex flex-col items-center justify-center text-slate-500 gap-1 p-2 text-center">
                  <ImageIcon className="w-5 h-5 text-slate-600" />
                  <span className="text-[10px] font-bold">사진 없음</span>
                </div>
              )}
              <span className="absolute bottom-1 right-1 bg-slate-950/80 text-[10px] text-white font-bold px-1.5 py-0.2 rounded-md backdrop-blur-xs">
                📸 {subPhotosCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setQuickPhotoProduct(prod)}
              className="mt-1 w-full text-[10px] font-black text-amber-400 hover:text-amber-300 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 rounded-lg py-0.5 px-1 flex items-center justify-center gap-0.5 cursor-pointer transition-colors"
            >
              <Camera className="w-2.5 h-2.5" />
              <span>사진교체</span>
            </button>
          </div>

          {/* Product Info */}
          <div className="space-y-1.5 min-w-0 flex-1">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className={`px-2 py-0.5 rounded-md font-black text-[11px] ${
                prod.category === '풀빌라' 
                  ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                  : prod.category === '골프투어'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                {prod.category}
              </span>

              <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded-md font-bold text-[11px]">
                {prod.region} · {prod.city}
              </span>

              <span className="bg-slate-700/60 text-slate-300 px-2 py-0.5 rounded-md font-bold text-[11px]">
                ⏱️ {prod.duration}
              </span>

              {isSampleUrl(prod.imageUrl) ? (
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.2 rounded font-bold text-[10px]">
                  ⚠️ 샘플 사진
                </span>
              ) : prod.imageUrl ? (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-bold text-[10px]">
                  ✅ 등록 사진 ({subPhotosCount}장)
                </span>
              ) : (
                <span className="bg-slate-700 text-slate-400 px-1.5 py-0.2 rounded font-medium text-[10px]">
                  📷 사진 미등록
                </span>
              )}

              {prod.isPopular && (
                <span className="bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded font-black text-[10px]">
                  👑 추천
                </span>
              )}
              {prod.isHotDeal && (
                <span className="bg-rose-500 text-white px-1.5 py-0.2 rounded font-black text-[10px]">
                  🔥 특가
                </span>
              )}
            </div>

            {/* Title */}
            <h4 className="font-black text-white text-sm sm:text-base truncate leading-snug">
              {prod.title}
            </h4>

            {/* Subtitle */}
            <p className="text-xs text-slate-400 truncate">
              {prod.subTitle || prod.description}
            </p>

            {/* Price & Specs */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <span className="font-black text-amber-400 font-mono text-sm">
                {liveKRW > 0 ? (
                  `₩${liveKRW.toLocaleString()}원`
                ) : (
                  <span className="text-amber-400 font-bold bg-amber-950/60 border border-amber-700/60 px-2 py-0.5 rounded text-xs">
                    가격 문의
                  </span>
                )}
              </span>
              {liveKRW > 0 && (
                <span className="text-slate-400 text-[11px]">
                  ({formatVND(liveVND)} · 매매기준율)
                </span>
              )}
              <span className="text-amber-400 flex items-center gap-0.5 text-[11px]">
                ★ {prod.rating || 4.9} ({prod.reviewCount || 0})
              </span>
            </div>
          </div>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0 border-t md:border-t-0 border-slate-700/60 pt-3 md:pt-0 justify-end">
          {/* Quick Step Reorder Buttons on the Right as well for effortless access */}
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
            <span className="text-[10px] font-bold text-amber-300 px-1 hidden sm:inline">순서:</span>
            <button
              type="button"
              onClick={() => handleStepMoveProduct(prod.id, 'top', contextList)}
              className="px-2 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400 text-amber-300 hover:text-slate-950 font-black text-xs transition-colors cursor-pointer"
              title="이 상품을 맨 처음(1위)으로 올리기"
            >
              🔝 맨위
            </button>
            <button
              type="button"
              onClick={() => handleStepMoveProduct(prod.id, 'up', contextList)}
              className="px-2 py-1 rounded-lg bg-slate-700 hover:bg-amber-400 text-slate-200 hover:text-slate-950 font-black text-xs transition-colors cursor-pointer"
              title="위로 1칸 올리기"
            >
              ▲ 위로
            </button>
            <button
              type="button"
              onClick={() => handleStepMoveProduct(prod.id, 'down', contextList)}
              className="px-2 py-1 rounded-lg bg-slate-700 hover:bg-amber-400 text-slate-200 hover:text-slate-950 font-black text-xs transition-colors cursor-pointer"
              title="아래로 1칸 내리기"
            >
              ▼ 아래로
            </button>
          </div>

          <button
            onClick={() => onPreviewProduct(prod)}
            className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-slate-700 hover:bg-slate-600 active:scale-95 text-slate-200 font-bold text-xs flex items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer"
            title="손님 화면에서 미리보기"
          >
            <Eye className="w-3.5 h-3.5 text-teal-400" />
            <span>미리보기</span>
          </button>

          <button
            onClick={() => handleDuplicateProduct(prod)}
            className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-slate-700 hover:bg-slate-600 active:scale-95 text-slate-200 font-bold text-xs flex items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer"
            title="상품 즉시 복제"
          >
            <Copy className="w-3.5 h-3.5 text-amber-400" />
            <span>복제</span>
          </button>

          <button
            onClick={() => handleEditProduct(prod)}
            className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs flex items-center gap-1 sm:gap-1.5 shadow-md transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>수정</span>
          </button>

          <button
            onClick={() => handleDeleteProduct(prod.id, prod.title)}
            className="p-1.5 sm:p-2 rounded-xl bg-slate-700/50 hover:bg-rose-600 active:scale-95 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="상품 삭제"
          >
            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-24">
      {/* Toast Notification */}
      {saveSuccessMsg && (
        <div
          className={`fixed bottom-6 right-6 z-[100] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border max-w-md ${
            saveNotificationType === 'error'
              ? 'bg-rose-600 border-rose-400/60'
              : 'bg-emerald-600 border-emerald-400/50 animate-bounce'
          }`}
        >
          {saveNotificationType === 'error' ? (
            <AlertTriangle className="w-5 h-5 text-white shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
          )}
          <span className="text-sm font-black leading-snug">{saveSuccessMsg}</span>
        </div>
      )}

      {/* Admin Top Sticky Navigation Bar */}
      <header className="bg-slate-950/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 shadow-xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h1 className="text-sm sm:text-lg font-black text-white tracking-tight truncate">
                  신짜오투어 관리자
                </h1>
                <span className="bg-amber-400/20 text-amber-300 text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-md border border-amber-400/30 shrink-0">
                  CMS
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 hidden sm:block">
                상품 추가·수정·삭제, 실시간 환율 연동, 카테고리별 특화 스펙 및 고객 예약 문의 통합 관리
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Refresh Data button */}
            <button
              onClick={handleManualSync}
              disabled={isManualSyncing || isSyncing}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-amber-300 font-bold text-xs sm:text-xs border border-amber-400/30 transition-all cursor-pointer disabled:opacity-50"
              title="최신 상품 데이터 즉시 새로고침"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isManualSyncing || isSyncing ? 'animate-spin text-amber-400' : ''}`} />
              <span>{isManualSyncing || isSyncing ? '새로고침 중...' : '데이터 새로고침'}</span>
            </button>

            {/* Change Admin Password button */}
            <button
              onClick={() => {
                setPasswordModalError('');
                setCurrentPasswordInput('');
                setNewPasswordInput('');
                setConfirmNewPasswordInput('');
                setIsPasswordModalOpen(true);
              }}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-all cursor-pointer"
              title="관리자 비밀번호 변경"
            >
              <Key className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">비밀번호 변경</span>
            </button>

            {/* View live store button */}
            <button
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
              <span>손님 화면</span>
            </button>

            {/* Admin Logout button */}
            <button
              onClick={handleAdminLogout}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-200 font-bold text-xs border border-rose-800/60 transition-all cursor-pointer"
              title="관리자 로그아웃"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">로그아웃</span>
            </button>
          </div>
        </div>

        {/* Tab switcher: Products vs Inquiries */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-2 sm:gap-3 border-t border-slate-800/80 pt-1.5 pb-1.5 sm:pt-2 sm:pb-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setAdminTab('products')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all cursor-pointer ${
              adminTab === 'products'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>여행 상품 관리 ({products.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('inquiries')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all cursor-pointer ${
              adminTab === 'inquiries'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>고객 맞춤 상담/견적 ({inquiries.length})</span>
            {pendingInquiriesCount > 0 && (
              <span className="bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full animate-pulse">
                {pendingInquiriesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setAdminTab('analytics')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all cursor-pointer ${
              adminTab === 'analytics'
                ? 'bg-teal-500 text-white shadow-md'
                : 'text-teal-400 hover:text-teal-200 hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>방문자 통계 분석 (실시간)</span>
            <span className="bg-emerald-400/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.2 rounded-md border border-emerald-400/30">
              LIVE
            </span>
          </button>

          <button
            onClick={() => setAdminTab('guide')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all cursor-pointer ${
              adminTab === 'guide'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-amber-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>📖 상품 등록 가이드 & 마법사</span>
            <span className="bg-amber-400/20 text-amber-300 text-[10px] font-black px-1.5 py-0.2 rounded-md border border-amber-400/30">
              추천
            </span>
          </button>

          <button
            onClick={() => setAdminTab('simple_page')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all cursor-pointer ${
              adminTab === 'simple_page'
                ? 'bg-emerald-500 text-white shadow-md ring-2 ring-emerald-400/40'
                : 'text-emerald-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span className="text-sm">📱</span>
            <span>심플페이지 단독 관리</span>
            <span className="bg-emerald-400/20 text-emerald-200 text-[10px] font-black px-1.5 py-0.2 rounded-md border border-emerald-400/30">
              독립보호
            </span>
          </button>

          <button
            onClick={() => setAdminTab('cost_estimates')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all cursor-pointer ${
              adminTab === 'cost_estimates'
                ? 'bg-rose-500 text-white shadow-md ring-2 ring-rose-400/40'
                : 'text-rose-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>항목별 원가 · 엑셀 이메일</span>
            <span className="bg-rose-400/20 text-rose-200 text-[10px] font-black px-1.5 py-0.2 rounded-md border border-rose-400/30">
              대외비
            </span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 space-y-4 sm:space-y-6">

        {/* Global Hidden File Inputs: always mounted so file selection works from any tab or product row */}
        <input
          ref={galleryImageInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleGalleryImagesUpload}
          className="hidden"
          disabled={isUploadingImages}
        />
        <input
          ref={mainImageInputRef}
          type="file"
          accept="image/*"
          onChange={handleMainImageFileUpload}
          className="hidden"
          disabled={isUploadingImages}
        />

        {/* =================================================================== */}
        {/* TAB 1: TRAVEL PRODUCTS MANAGEMENT                                   */}
        {/* =================================================================== */}
        {adminTab === 'products' && (
          <div className="space-y-5 sm:space-y-6">
            
            {/* Top Control Panel: Search, Category & Region Filter Tabs, View Modes */}
            <div className="bg-slate-800/90 border border-slate-700 p-4 sm:p-5 rounded-3xl shadow-xl space-y-4">
              
              {/* Row 1: Search & Quick Add & Backup Tools */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="상품명, 도시, 태그로 검색..."
                    className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-xl pl-9 pr-3 py-2.5 text-xs font-bold text-white placeholder-slate-500 focus:outline-hidden"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleImportNorthTours}
                    className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 active:scale-95 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-lg transition-all cursor-pointer shrink-0"
                    title="하장, 까오방, 하롱베이, 닌빈, 사파 7개 북부 투어 상품을 즉시 등록하고 Supabase에 업로드합니다."
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>⚡ 북부 7종 상품 즉시 등록/업로드</span>
                  </button>

                  <button
                    onClick={handleUnifyPackagesToFreeTravel}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-amber-300 hover:text-amber-200 font-bold text-xs border border-amber-500/30 flex items-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-sm"
                    title="기존 추천패키지 상품들을 '자유여행' 카테고리로 일괄 통합하여 DB에 저장합니다."
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>🔄 추천패키지 ➔ 자유여행 통합</span>
                  </button>

                  <button
                    onClick={() => setAdminTab('guide')}
                    className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 active:scale-95 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-lg transition-all cursor-pointer shrink-0"
                    title="초보자를 위한 카테고리별 상품 등록 가이드 및 원클릭 템플릿 마법사"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>📖 상품 등록 가이드</span>
                  </button>

                  <button
                    onClick={() => handleCreateNewProduct('자유여행')}
                    className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 active:scale-95 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-lg transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>+ 새 여행상품 등록</span>
                  </button>

                  <button
                    onClick={handleCleanAllSamplePhotos}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 hover:text-white font-bold text-xs border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-sm"
                    title="모든 상품에서 외부 Unsplash 샘플(데모) 사진을 일괄 삭제하고 내 사진만 유지합니다."
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                    <span>🧹 샘플 사진 일괄 삭제</span>
                  </button>

                  <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 p-1 rounded-xl">
                    <button
                      onClick={handleExportJSON}
                      className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="전체 상품 JSON 백업 다운로드"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <label 
                      className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="JSON 백업 파일 복원"
                    >
                      <Upload className="w-4 h-4" />
                      <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                    </label>
                    <button
                      onClick={handleResetToFactory}
                      className="p-1.5 rounded-lg hover:bg-rose-900/60 text-slate-400 hover:text-rose-200 transition-colors"
                      title="초기 샘플 데이터로 리셋"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 2: Category Filter Tabs (종류별 필터) */}
              <div className="space-y-1.5 pt-1 border-t border-slate-700/60">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-amber-300 flex items-center gap-1">
                    <span>🏷️ 종류(카테고리)별 구분:</span>
                  </span>
                  <span className="text-[10px] text-slate-400">클릭하여 특정 종류만 필터링</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: '전체', label: '전체 종류', count: products.length, icon: '🌟' },
                    { 
                      id: '자유여행', 
                      label: '자유여행 (패키지 포함)', 
                      count: products.filter(p => p.category === '자유여행' || p.category === '추천패키지').length, 
                      icon: '🏝️' 
                    },
                    { id: '풀빌라', label: '독채 풀빌라', count: products.filter(p => p.category === '풀빌라').length, icon: '🏰' },
                    { id: '골프투어', label: '골프투어', count: products.filter(p => p.category === '골프투어').length, icon: '⛳' },
                    ...(products.some(p => p.category === '추천패키지') ? [{
                      id: '추천패키지', 
                      label: '추천패키지', 
                      count: products.filter(p => p.category === '추천패키지').length, 
                      icon: '🎒' 
                    }] : [])
                  ].map(cat => {
                    const isSelected = filterCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setFilterCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
                            : 'bg-slate-900 hover:bg-slate-750 text-slate-300 border border-slate-700/80'
                        }`}
                      >
                        <span>{cat.icon} {cat.label}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                          isSelected ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-amber-300'
                        }`}>
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Region Filter Tabs (지역별 필터) */}
              <div className="space-y-1.5 pt-1 border-t border-slate-700/60">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-teal-300 flex items-center gap-1">
                    <span>🗺️ 지역(권역)별 구분:</span>
                  </span>
                  <span className="text-[10px] text-slate-400">클릭하여 특정 지역만 필터링</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: '전체', label: '전체 지역', count: products.length, desc: '베트남 전역' },
                    { id: '북부', label: '🏔️ 북부', count: products.filter(p => p.region === '북부').length, desc: '하노이·사파·하롱베이·하장' },
                    { id: '중부', label: '🌊 중부', count: products.filter(p => p.region === '중부').length, desc: '다낭·호이안·후에' },
                    { id: '남부', label: '🌴 남부', count: products.filter(p => p.region === '남부').length, desc: '나트랑·달랏·푸꾸옥·호치민·무이네' },
                  ].map(reg => {
                    const isSelected = filterRegion === reg.id;
                    return (
                      <button
                        key={reg.id}
                        onClick={() => setFilterRegion(reg.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-teal-500 text-white shadow-md scale-102'
                            : 'bg-slate-900 hover:bg-slate-750 text-slate-300 border border-slate-700/80'
                        }`}
                        title={reg.desc}
                      >
                        <span>{reg.label}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                          isSelected ? 'bg-black/25 text-white' : 'bg-slate-800 text-teal-300'
                        }`}>
                          {reg.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 4: View Mode Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-700/60">
                <div className="flex items-center gap-1.5 text-xs text-slate-300 font-bold">
                  <span>보기 방식 선택:</span>
                </div>
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-700 self-start sm:self-auto">
                  <button
                    onClick={() => setViewMode('category')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'category'
                        ? 'bg-amber-400 text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>🗂️ 종류별 묶어보기</span>
                  </button>
                  <button
                    onClick={() => setViewMode('region')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'region'
                        ? 'bg-teal-500 text-white shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>🗺️ 지역별 묶어보기</span>
                  </button>
                  <button
                    onClick={() => setViewMode('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'all'
                        ? 'bg-slate-700 text-white shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>📋 전체 목록</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Drag & Drop Reordering Instruction Banner */}
            <div className="bg-amber-500/10 border border-amber-400/30 rounded-2xl p-3 sm:p-4 mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0 shadow-inner">
                  <GripVertical className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong className="text-amber-300 font-black text-sm">마우스로 상품 순서 자유 이동 (드래그 & 드롭)</strong>
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                      실시간 자동 저장
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs mt-0.5 leading-relaxed">
                    각 상품 좌측의 <strong className="text-amber-300">손잡이(⠿)</strong>를 마우스로 잡고 위/아래로 끌어다 놓으세요. 또는 <strong className="text-white">[▲ 위로] [▼ 아래로] [🔝 맨위로]</strong> 버튼을 마우스로 클릭해 한 칸씩 정렬할 수 있습니다. 메인 고객 화면에 즉시 반영됩니다.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <span className="text-[11px] text-slate-400 font-mono bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700">
                  총 {products.length}개 상품 진열
                </span>
              </div>
            </div>

            {/* Render Products based on View Mode */}
            {filteredProducts.length === 0 ? (
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-700 text-slate-400 mx-auto flex items-center justify-center">
                  <Search className="w-7 h-7" />
                </div>
                <p className="text-slate-300 font-bold text-base">선택한 조건에 맞는 여행 상품이 없습니다.</p>
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => {
                      setFilterCategory('전체');
                      setFilterRegion('전체');
                      setSearchTerm('');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs cursor-pointer"
                  >
                    필터 전체 초기화
                  </button>
                  <button
                    onClick={() => handleCreateNewProduct(filterCategory !== '전체' ? filterCategory as Category : '추천패키지')}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    + 이 카테고리로 새 상품 등록
                  </button>
                </div>
              </div>
            ) : viewMode === 'category' ? (
              /* ============================================================= */
              /* VIEW MODE 1: CATEGORY GROUPED                                */
              <div className="space-y-6">
                {(['자유여행', '풀빌라', '골프투어'] as Category[]).map((cat) => {
                  const catProducts = filteredProducts.filter(p => {
                    if (cat === '자유여행') return p.category === '자유여행' || p.category === '추천패키지';
                    return p.category === cat;
                  });
                  if (filterCategory !== '전체' && filterCategory !== cat) {
                    if (filterCategory === '추천패키지' && cat === '자유여행') {
                      // show in free travel
                    } else {
                      return null;
                    }
                  }
                  if (catProducts.length === 0 && filterCategory === '전체' && !searchTerm) return null;

                  const catIcons: Record<Category, string> = {
                    '자유여행': '🏝️',
                    '풀빌라': '🏰',
                    '골프투어': '⛳',
                    '추천패키지': '🎒'
                  };

                  const catSubtitles: Record<Category, string> = {
                    '자유여행': '개별 맞춤 자유일정, 단독차량 & 프라이빗 데이투어',
                    '풀빌라': '독채 프라이빗 풀빌라, 가족 & 단체 단독 휴양',
                    '골프투어': '명문 54홀/36홀 골프장, VIP 전용 골프패키지',
                    '추천패키지': '전담 가이드 & 단독 차량 포함 프리미엄 맞춤 패키지'
                  };

                  return (
                    <div key={cat} className="bg-slate-800/80 border border-slate-700 rounded-3xl overflow-hidden shadow-xl">
                      {/* Category Group Header */}
                      <div className="px-5 py-4 bg-slate-850 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{catIcons[cat]}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-base sm:text-lg font-black text-white">
                                {cat} 상품
                              </h3>
                              <span className="text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full">
                                {catProducts.length}개 상품
                              </span>
                            </div>
                            <p className="text-xs text-slate-400">
                              {catSubtitles[cat]}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleCreateNewProduct(cat)}
                          className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>+ {cat} 상품 추가</span>
                        </button>
                      </div>

                      {/* Products inside this category */}
                      {catProducts.length === 0 ? (
                        <div className="p-6 text-center text-slate-400 text-xs font-medium">
                          해당 조건에 맞는 {cat} 상품이 없습니다.
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-700/60">
                          {catProducts.map((prod, idx) => renderProductCard(prod, idx, catProducts))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : viewMode === 'region' ? (
              /* ============================================================= */
              /* VIEW MODE 2: REGION GROUPED                                  */
              /* ============================================================= */
              <div className="space-y-6">
                {(['북부', '중부', '남부'] as Region[]).map((reg) => {
                  const regProducts = filteredProducts.filter(p => p.region === reg);
                  if (filterRegion !== '전체' && filterRegion !== reg) return null;
                  if (regProducts.length === 0 && filterRegion === '전체' && !searchTerm) return null;

                  const regIcons: Record<string, string> = {
                    '전체': '🌟',
                    '북부': '🏔️',
                    '중부': '🌊',
                    '남부': '🌴'
                  };

                  const regCities: Record<string, string[]> = {
                    '전체': ['다낭', '하노이', '푸꾸옥', '나트랑', '달랏'],
                    '북부': ['하노이', '사파', '하롱베이', '하장', '닌빈'],
                    '중부': ['다낭', '호이안', '후에', '꾸이년', '퐁냐/광빈'],
                    '남부': ['나트랑', '달랏', '호치민', '푸꾸옥', '무이네']
                  };

                  return (
                    <div key={reg} className="bg-slate-800/80 border border-slate-700 rounded-3xl overflow-hidden shadow-xl">
                      {/* Region Group Header */}
                      <div className="px-5 py-4 bg-slate-850 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{regIcons[reg]}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-base sm:text-lg font-black text-white">
                                {reg} 권역 상품
                              </h3>
                              <span className="text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded-full">
                                {regProducts.length}개 상품
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {regCities[reg].map(city => (
                                <span key={city} className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded">
                                  {city}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            const newProd = handleCreateNewProduct('추천패키지');
                            // Region defaults to this region
                            setEditingProduct(prev => prev ? { ...prev, region: reg, city: regCities[reg][0] as City } : prev);
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 active:scale-95 text-white font-black text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>+ {reg} 상품 추가</span>
                        </button>
                      </div>

                      {/* Products inside this region */}
                      {regProducts.length === 0 ? (
                        <div className="p-6 text-center text-slate-400 text-xs font-medium">
                          해당 조건에 맞는 {reg} 상품이 없습니다.
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-700/60">
                          {regProducts.map((prod, idx) => renderProductCard(prod, idx, regProducts))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* ============================================================= */
              /* VIEW MODE 3: ALL PRODUCTS FLAT LIST                          */
              /* ============================================================= */
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
                <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
                  <h3 className="font-black text-white text-base flex items-center gap-2">
                    <span>전체 상품 목록</span>
                    <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                      {filteredProducts.length}개 표시 중
                    </span>
                  </h3>
                  <span className="text-xs text-slate-400">
                    마우스로 순서를 바꾸거나 수정, 복제, 삭제하세요
                  </span>
                </div>

                <div className="divide-y divide-slate-700/60">
                  {filteredProducts.map((prod, idx) => renderProductCard(prod, idx, filteredProducts))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 2: INQUIRIES & CONSULTATIONS (CRM)                              */}
        {/* =================================================================== */}
        {adminTab === 'inquiries' && (
          <div className="space-y-6">
            <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-3xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-lg text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-amber-400" />
                  <span>고객 맞춤 상담 및 견적 신청 접수 내역</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  고객들이 남긴 상담 요청을 실시간으로 확인하고 진행 상태(대기/상담중/확정/완료)를 관리하세요.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={COMPANY_PHONE_TEL}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>고객 센터 {COMPANY_PHONE}</span>
                </a>
              </div>
            </div>

            {inquiries.length === 0 ? (
              <div className="bg-slate-800/60 border border-slate-700 p-12 text-center rounded-3xl space-y-3">
                <CheckCircle2 className="w-12 h-12 text-slate-500 mx-auto" />
                <h4 className="text-slate-300 font-bold text-base">접수된 상담 문의가 없습니다.</h4>
                <p className="text-xs text-slate-500">손님들이 견적 신청을 남기면 이곳에 자동으로 실시간 등록됩니다.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {inquiries.map((inq) => {
                  const statusColors = {
                    pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
                    in_progress: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
                    confirmed: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
                    completed: 'bg-slate-600 text-slate-200 border-slate-500',
                    cancelled: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
                  };

                  const statusLabels = {
                    pending: '⏳ 접수 대기',
                    in_progress: '📞 상담 진행중',
                    confirmed: '✅ 예약 확정',
                    completed: '🎉 여행 완료',
                    cancelled: '❌ 취소됨',
                  };

                  return (
                    <div
                      key={inq.id}
                      className="bg-slate-800 border border-slate-700 p-5 rounded-3xl shadow-lg space-y-4 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-black text-white text-base">
                            {inq.userName} 님
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-black border ${statusColors[inq.status || 'pending']}`}>
                            {statusLabels[inq.status || 'pending']}
                          </span>
                          <span className="text-xs text-slate-400">
                            {new Date(inq.createdAt).toLocaleString('ko-KR')}
                          </span>
                        </div>

                        {/* Status Change Selector */}
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-slate-400 font-bold">상태 변경:</label>
                          <select
                            value={inq.status || 'pending'}
                            onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value as any)}
                            className="bg-slate-900 border border-slate-600 text-xs font-bold text-white rounded-xl px-2.5 py-1.5 focus:outline-hidden"
                          >
                            <option value="pending">⏳ 접수 대기</option>
                            <option value="in_progress">📞 상담 진행중</option>
                            <option value="confirmed">✅ 예약 확정</option>
                            <option value="completed">🎉 여행 완료</option>
                            <option value="cancelled">❌ 취소</option>
                          </select>

                          <button
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="p-1.5 rounded-lg bg-slate-700 hover:bg-rose-600 text-slate-400 hover:text-white transition-colors"
                            title="문의 내역 삭제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Contact Info & Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-900/80 p-4 rounded-2xl border border-slate-700/60">
                        <div>
                          <span className="text-slate-400 block font-medium">연락처</span>
                          <a href={`tel:${inq.userPhone}`} className="text-amber-300 font-black hover:underline text-sm flex items-center gap-1 mt-0.5">
                            <Phone className="w-3.5 h-3.5" />
                            {inq.userPhone}
                          </a>
                        </div>

                        <div>
                          <span className="text-slate-400 block font-medium">카카오톡 ID</span>
                          <span className="text-white font-bold block mt-0.5">
                            {inq.kakaoId || '미입력'}
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-400 block font-medium">여행 희망 일정 / 인원</span>
                          <span className="text-white font-bold block mt-0.5">
                            📅 {inq.startDate || '미정'} | 👥 성인 {inq.travelerCount?.adult || 2}명 / 아동 {inq.travelerCount?.child || 0}명
                          </span>
                        </div>
                      </div>

                      {/* Product or Preferences */}
                      {(inq.productTitle || inq.regionPreference || inq.categoryPreference) && (
                        <div className="text-xs text-slate-300 bg-slate-750 px-4 py-2.5 rounded-xl border border-slate-700">
                          <strong className="text-teal-400">관심 여행 상품/지역: </strong>
                          {inq.productTitle || `${inq.regionPreference || ''} ${inq.categoryPreference || ''}`}
                        </div>
                      )}

                      {/* User Message */}
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-400">고객 요청 사항:</span>
                        <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-700 text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                          {inq.message || '상담 요청 사항이 없습니다.'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 3: VISITOR & TRAFFIC ANALYTICS (실시간 방문자 통계)             */}
        {/* =================================================================== */}
        {adminTab === 'analytics' && (
          <AdminVisitorAnalytics onNotify={showNotification} />
        )}

        {/* =================================================================== */}
        {/* TAB 4: PRODUCT REGISTRATION GUIDE & TEMPLATE WIZARD                 */}
        {/* =================================================================== */}
        {adminTab === 'guide' && (
          <AdminProductGuide
            onLoadTemplate={handleLoadTemplate}
          />
        )}

        {/* =================================================================== */}
        {/* TAB 5: SIMPLE LANDING PAGE INDEPENDENT PRODUCT MANAGEMENT          */}
        {/* =================================================================== */}
        {adminTab === 'simple_page' && (
          <SimplePageManagerTab
            masterProducts={products}
            rates={rates}
            onNotify={showNotification}
            onPreviewProduct={onPreviewProduct}
          />
        )}

        {/* =================================================================== */}
        {/* TAB 6: CONFIDENTIAL ITEMIZED PRICING + EXCEL + GMAIL EXPORT         */}
        {/* =================================================================== */}
        {adminTab === 'cost_estimates' && (
          <AdminCostEstimateTab
            products={products}
            rates={rates}
            onNotify={showNotification}
          />
        )}
      </main>

      {/* =================================================================== */}
      {/* FULL PRODUCT EDITOR MODAL / DRAWER                                 */}
      {/* =================================================================== */}
      {isEditorOpen && editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md overflow-y-auto flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-slate-900 border-t sm:border border-slate-700 rounded-t-3xl sm:rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col h-[96vh] sm:h-auto sm:max-h-[94vh] animate-scaleUp">
            
            {/* Modal Header */}
            <div className="bg-slate-950 px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0">
                  <Edit3 className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-lg font-black text-white truncate">
                    {editingProduct.title ? `[수정] ${editingProduct.title}` : '✨ 새 여행 상품 등록'}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 hidden sm:block">
                    카테고리별 특화 스펙과 실시간 환율을 설정하여 손님들이 한눈에 볼 수 있도록 구성하세요.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={handleSaveProductChanges}
                  className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>저장</span>
                </button>
                <button
                  onClick={() => setIsEditorOpen(false)}
                  className="p-1.5 sm:p-2 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Editor Tab Navigation */}
            <div className="bg-slate-950/90 px-3 sm:px-6 py-2 border-b border-slate-800 overflow-x-auto scrollbar-none flex items-center gap-1.5 sm:gap-2 shrink-0">
              {[
                { id: 'basic', label: '1. 기본정보', icon: <Info className="w-3.5 h-3.5" /> },
                { id: 'pricing', label: '2. 가격&환율', icon: <DollarSign className="w-3.5 h-3.5" /> },
                { id: 'photos', label: '3. 사진&갤러리', icon: <ImageIcon className="w-3.5 h-3.5" /> },
                { 
                  id: 'specs', 
                  label: editingProduct.category === '풀빌라' 
                    ? '4. 🏰 에어비앤비 풀빌라스펙' 
                    : editingProduct.category === '골프투어' 
                    ? '4. ⛳ Stay&Play 골프스펙' 
                    : '4. 🧭 여행사 맞춤구성 (관광/차량/가이드)', 
                  icon: <Home className="w-3.5 h-3.5" /> 
                },
                { id: 'itinerary', label: '5. 여행일정표', icon: <Calendar className="w-3.5 h-3.5" /> },
                { id: 'terms', label: '6. 포함/불포함', icon: <FileText className="w-3.5 h-3.5" /> },
              ].map((tab) => {
                const isActive = editorTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setEditorTab(tab.id as any)}
                    className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1 sm:gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-md'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-6 flex-1 text-xs sm:text-sm">

              {/* ============================================================= */}
              {/* TAB 1: BASIC INFO                                             */}
              {/* ============================================================= */}
              {editorTab === 'basic' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Complete Main Representative Photo Management Card */}
                  <div className="bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-950 p-4 sm:p-5 rounded-3xl border-2 border-amber-400/60 shadow-xl space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0">
                          <Star className="w-4 h-4 fill-slate-950" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                            <span>👑 메인 대표 사진 설정</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                              메인 화면 노출
                            </span>
                          </h4>
                          <p className="text-xs text-slate-400">
                            고객이 메인 화면 및 검색 결과에서 가장 먼저 보게 되는 대표 사진입니다.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => mainImageInputRef.current?.click()}
                          disabled={isUploadingImages}
                          className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-md transition-all disabled:opacity-50"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>📸 내 기기에서 사진 파일 업로드</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditorTab('photos')}
                          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-all"
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
                          <span>전체 갤러리 관리 ({(editingProduct.additionalImages || []).length + (editingProduct.imageUrl ? 1 : 0)}장)</span>
                        </button>
                      </div>
                    </div>

                    {/* Preview + URL Input */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-slate-950/70 p-3.5 rounded-2xl border border-slate-800">
                      {/* Left: Thumbnail Preview */}
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border-2 border-amber-400/40 shadow-inner group">
                        {editingProduct.imageUrl ? (
                          <>
                            <img
                              src={editingProduct.imageUrl}
                              alt="대표 사진 미리보기"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                              <button
                                type="button"
                                onClick={() => mainImageInputRef.current?.click()}
                                className="px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
                              >
                                <RefreshCw className="w-3 h-3" /> 파일 교체
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-1 p-2 text-center">
                            <ImageIcon className="w-6 h-6 text-slate-600" />
                            <span className="text-[11px] font-bold">대표 사진 없음</span>
                          </div>
                        )}
                      </div>

                      {/* Right: URL Input & Actions */}
                      <div className="md:col-span-3 space-y-2">
                        <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                          <span>🔗 대표 사진 URL 직접 입력 / 붙여넣기</span>
                          {editingProduct.imageUrl && (
                            <span className="text-[11px] text-emerald-400 font-medium">✓ 실시간 적용 중</span>
                          )}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editingProduct.imageUrl || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditingProduct(prev => prev ? { ...prev, imageUrl: val } : prev);
                            }}
                            placeholder="이미지 링크를 직접 입력하거나 붙여넣기 (예: /images/... 또는 https://...)"
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
                          />
                          {editingProduct.imageUrl && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProduct(prev => prev ? { ...prev, imageUrl: '' } : prev);
                              }}
                              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-300 text-xs font-bold border border-slate-700 transition-colors"
                              title="대표 사진 초기화"
                            >
                              삭제
                            </button>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400">
                          💡 PC나 스마트폰의 사진 파일을 직접 올리거나, 인터넷 웹 사진 링크를 복사하여 붙여넣으면 즉시 대표 사진으로 등록됩니다.
                        </p>
                      </div>
                    </div>

                    {/* Existing Gallery Photos Quick Promote */}
                    {(editingProduct.additionalImages || []).filter(Boolean).length > 0 && (
                      <div className="space-y-2 pt-1 border-t border-slate-800/80">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                            <span>📁 등록된 갤러리 사진 중 대표 사진으로 지정:</span>
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-slate-400 hidden sm:inline">원하는 사진을 클릭하면 대표 사진으로 바뀝니다</span>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProduct(prev => prev ? { ...prev, additionalImages: [] } : prev);
                                showNotification('🧹 이 상품의 갤러리 사진이 모두 비워졌습니다. 실제 사진만 올려주세요.');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-800 text-rose-300 hover:text-white text-[11px] font-bold border border-rose-500/40 flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>갤러리 전체 비우기</span>
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(editingProduct.additionalImages || []).filter(Boolean).map((subImg, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => {
                                setEditingProduct(prev => {
                                  if (!prev) return prev;
                                  const old = prev.imageUrl;
                                  const restSubs = (prev.additionalImages || []).filter((_, i) => i !== sIdx);
                                  const nextSubs = old && old !== subImg ? [old, ...restSubs] : restSubs;
                                  return {
                                    ...prev,
                                    imageUrl: subImg,
                                    additionalImages: nextSubs
                                  };
                                });
                                showNotification('👑 선택한 갤러리 사진이 대표 사진으로 지정되었습니다!');
                              }}
                              className="relative w-16 h-12 rounded-lg overflow-hidden border border-slate-700 hover:border-amber-400 group cursor-pointer shadow-sm shrink-0"
                              title="이 사진을 대표 사진으로 지정"
                            >
                              <img src={subImg} alt={`갤러리 ${sIdx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] text-white font-bold">
                                대표로
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Visual Category Selector */}
                  <div className="space-y-2">
                    <label className="font-bold text-slate-200 block text-xs sm:text-sm">
                      🏷️ 1. 상품 종류 (카테고리) 선택 *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: '자유여행', label: '자유여행', icon: '🏝️', desc: '단독차량 & 자유일정' },
                        { id: '풀빌라', label: '독채 풀빌라', icon: '🏰', desc: '프라이빗 풀 & 휴양' },
                        { id: '골프투어', label: '골프투어', icon: '⛳', desc: '54홀 명문 코스 & 라운딩' },
                        { id: '추천패키지', label: '추천패키지', icon: '🎒', desc: '전담가이드 풀케어' },
                      ].map(cat => {
                        const isSelected = editingProduct.category === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              const newCat = cat.id as Category;
                              setEditingProduct(prev => {
                                if (!prev) return prev;
                                const updated = { ...prev, category: newCat };
                                if (newCat === '풀빌라' && !updated.villaSpecs) {
                                  updated.villaSpecs = {
                                    bedrooms: 3,
                                    bathrooms: 3,
                                    maxOccupancy: 8,
                                    standardOccupancy: 6,
                                    privatePool: true,
                                    oceanView: true,
                                    areaSqm: 280,
                                    amenities: ['프라이빗 전용 수영장', '오션뷰 / 비치프론트', '풀 키친']
                                  };
                                } else if (newCat === '골프투어' && !updated.golfSpecs) {
                                  updated.golfSpecs = {
                                    holes: 54,
                                    greenFeeIncluded: true,
                                    caddieFeeIncluded: true,
                                    cartIncluded: true,
                                    golfCourseNames: ['다낭 BRG 골프클럽']
                                  };
                                }
                                return updated;
                              });
                            }}
                            className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? 'bg-amber-400/20 border-amber-400 text-amber-200 ring-2 ring-amber-400/40'
                                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-600'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xl">{cat.icon}</span>
                              {isSelected && <span className="text-xs bg-amber-400 text-slate-950 font-black px-1.5 py-0.2 rounded-md">선택됨</span>}
                            </div>
                            <div>
                              <span className="font-black block text-xs sm:text-sm text-white">{cat.label}</span>
                              <span className="text-[11px] text-slate-400 line-clamp-1">{cat.desc}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Visual Region & City Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                    {/* Region */}
                    <div className="space-y-2">
                      <label className="font-bold text-teal-300 block text-xs">
                        🗺️ 2. 여행 권역 (지역) 선택 *
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: '북부', label: '🏔️ 북부', desc: '하노이/사파' },
                          { id: '중부', label: '🌊 중부', desc: '다낭/호이안' },
                          { id: '남부', label: '🌴 남부', desc: '푸꾸옥/달랏' },
                        ].map(reg => {
                          const isSelected = editingProduct.region === reg.id;
                          return (
                            <button
                              key={reg.id}
                              type="button"
                              onClick={() => {
                                const newReg = reg.id as Region;
                                let defCity: City = '다낭';
                                if (newReg === '북부') defCity = '하노이';
                                if (newReg === '남부') defCity = '푸꾸옥';
                                setEditingProduct(prev => prev ? { ...prev, region: newReg, city: defCity } : prev);
                              }}
                              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-teal-500/20 border-teal-400 text-teal-200 ring-1 ring-teal-400'
                                  : 'bg-slate-900 border-slate-750 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <span className="font-black block text-xs text-white">{reg.label}</span>
                              <span className="text-[10px] text-slate-400 block">{reg.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* City */}
                    <div className="space-y-2">
                      <label className="font-bold text-teal-300 block text-xs">
                        🏙️ 3. 대표 도시 선택 *
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {(editingProduct.region === '중부' ? ['다낭', '호이안', '후에', '꾸이년', '퐁냐/광빈'] :
                          editingProduct.region === '북부' ? ['하노이', '하롱베이', '사파', '닌빈'] :
                          ['나트랑', '달랏', '호치민', '푸꾸옥', '무이네']
                        ).map((cityName) => {
                          const isSelected = editingProduct.city === cityName;
                          return (
                            <button
                              key={cityName}
                              type="button"
                              onClick={() => setEditingProduct(prev => prev ? { ...prev, city: cityName as City } : prev)}
                              className={`px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-750'
                              }`}
                            >
                              {cityName}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                    {/* Duration */}
                    <div className="space-y-1.5">
                      <label className="font-bold text-slate-300 block">여행 기간 (예: 3박 5일) *</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editingProduct.duration}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, duration: e.target.value } : prev)}
                          placeholder="3박 5일"
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 font-bold text-white focus:outline-hidden focus:border-amber-400"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {['3박 5일', '4박 6일', '3박 4일', '4박 5일', '당일 투어'].map((dur) => (
                          <button
                            key={dur}
                            type="button"
                            onClick={() => setEditingProduct(prev => prev ? { ...prev, duration: dur } : prev)}
                            className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:text-white"
                          >
                            {dur}
                          </button>
                        ))}
                      </div>
                    </div>

                  {/* Product Title */}
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-300 block">
                      상품명 (고객에게 가장 크게 노출되는 타이틀) *
                    </label>
                    <input
                      type="text"
                      value={editingProduct.title}
                      onChange={(e) => setEditingProduct(prev => prev ? { ...prev, title: e.target.value } : prev)}
                      placeholder="예: [다낭/호이안] 바나힐 골든브릿지 & 미케비치 럭셔리 힐링 3박 5일"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 font-black text-white text-base focus:outline-hidden focus:border-amber-400"
                    />
                  </div>

                  {/* Subtitle */}
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-300 block">
                      부제목 / 한 줄 핵심 요약
                    </label>
                    <input
                      type="text"
                      value={editingProduct.subTitle}
                      onChange={(e) => setEditingProduct(prev => prev ? { ...prev, subTitle: e.target.value } : prev)}
                      placeholder="예: 5성급 오션뷰 리조트 숙박 + 단독 전용차량 + 한국어 가이드 올인클루시브"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 font-medium text-slate-200 focus:outline-hidden focus:border-amber-400"
                    />
                  </div>

                  {/* Badges & Rating */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                    <span className="font-bold text-slate-300 block">노출 배지 및 평점 설정</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label className="flex items-center gap-2.5 cursor-pointer bg-slate-900 p-3 rounded-xl border border-slate-800">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProduct.isPopular)}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, isPopular: e.target.checked } : prev)}
                          className="w-4 h-4 rounded text-amber-400 focus:ring-0"
                        />
                        <span className="font-bold text-white">👑 베스트 인기 상품</span>
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer bg-slate-900 p-3 rounded-xl border border-slate-800">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProduct.isHotDeal)}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, isHotDeal: e.target.checked } : prev)}
                          className="w-4 h-4 rounded text-rose-500 focus:ring-0"
                        />
                        <span className="font-bold text-white">🔥 초특가 핫딜 상품</span>
                      </label>

                      <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
                        <span className="font-bold text-slate-300">할인율 (%):</span>
                        <input
                          type="number"
                          min="0"
                          max="80"
                          value={editingProduct.discountPercent || 0}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, discountPercent: Number(e.target.value) } : prev)}
                          className="w-16 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-center font-bold text-amber-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="text-slate-400 block mb-1">고객 평점 (★)</label>
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="5"
                          value={editingProduct.rating || 4.9}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, rating: Number(e.target.value) } : prev)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-amber-400 font-bold"
                        />
                      </div>

                      <div>
                        <label className="text-slate-400 block mb-1">누적 리뷰 수</label>
                        <input
                          type="number"
                          value={editingProduct.reviewCount || 0}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, reviewCount: Number(e.target.value) } : prev)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <label className="font-bold text-slate-300 block">해시태그 설정</label>
                    <div className="flex flex-wrap gap-1.5 pb-2">
                      {(editingProduct.tags || []).map((t, idx) => (
                        <span key={idx} className="bg-teal-900/60 text-teal-300 border border-teal-700 px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1">
                          <span>{t}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? {
                                ...prev,
                                tags: prev.tags.filter((_, i) => i !== idx)
                              } : prev);
                            }}
                            className="hover:text-rose-400"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customTagInput}
                        onChange={(e) => setCustomTagInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            if (customTagInput.trim()) {
                              const tag = customTagInput.startsWith('#') ? customTagInput.trim() : `#${customTagInput.trim()}`;
                              setEditingProduct(prev => prev ? { ...prev, tags: [...prev.tags, tag] } : prev);
                              setCustomTagInput('');
                            }
                          }
                        }}
                        placeholder="태그 직접 입력 후 Enter..."
                        className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-hidden w-64"
                      />
                    </div>

                    <div className="flex flex-wrap gap-1 pt-1">
                      <span className="text-[11px] text-slate-500 font-bold self-center">추천 태그 클릭 추가:</span>
                      {POPULAR_TAGS.map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          onClick={() => {
                            if (!editingProduct.tags.includes(pt)) {
                              setEditingProduct(prev => prev ? { ...prev, tags: [...prev.tags, pt] } : prev);
                            }
                          }}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                        >
                          +{pt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 2: PRICING & EXCHANGE RATE                                */}
              {/* ============================================================= */}
              {editorTab === 'pricing' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <h4 className="font-black text-white text-base">실시간 환율 연동 상품 가격 책정</h4>
                        <p className="text-xs text-slate-400">한국 원화(KRW)를 입력하면 실시간 환율로 베트남 동(VND)이 자동 계산됩니다.</p>
                      </div>
                      <span className="text-xs text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800">
                        1,000원 ≒ 약 {Math.round((1000 / (rates.KRW || 1350)) * (rates.VND || 25200)).toLocaleString()} ₫
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-bold text-slate-300 block">
                          기본 상품 가격 (한국 원화 KRW) *
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="10000"
                            value={editingProduct.priceKRW || 0}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              const autoVND = calculateVNDFromKRW(val, rates);
                              setEditingProduct(prev => prev ? { ...prev, priceKRW: val, priceVND: autoVND } : prev);
                            }}
                            className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-2xl px-4 py-3.5 text-lg font-black text-white focus:outline-hidden pr-12"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                            원
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {[390000, 590000, 790000, 990000, 1290000, 1590000].map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => {
                                const autoVND = calculateVNDFromKRW(p, rates);
                                setEditingProduct(prev => prev ? { ...prev, priceKRW: p, priceVND: autoVND } : prev);
                              }}
                              className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                            >
                              ₩{(p / 10000).toLocaleString()}만원
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="font-bold text-slate-300 block">
                          환산된 베트남 동 가격 (VND)
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="100000"
                            value={editingProduct.priceVND || calculateVNDFromKRW(editingProduct.priceKRW || 0, rates)}
                            onChange={(e) => {
                              const vVal = Number(e.target.value);
                              const autoKRW = calculateKRWFromVND(vVal, rates);
                              setEditingProduct(prev => prev ? { ...prev, priceVND: vVal, priceKRW: autoKRW } : prev);
                            }}
                            className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-2xl px-4 py-3.5 text-lg font-black text-amber-400 focus:outline-hidden pr-12 font-mono"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                            ₫ (동)
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          표시 가격: 약 {formatVND(editingProduct.priceVND || calculateVNDFromKRW(editingProduct.priceKRW || 0, rates))}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 3: PHOTOS & GALLERY                                       */}
              {/* ============================================================= */}
              {editorTab === 'photos' && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* 1. Main Representative Thumbnail Preview Banner */}
                  <div className="bg-slate-950 p-5 sm:p-6 rounded-3xl border-2 border-amber-400/80 shadow-xl space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                          <h3 className="text-sm sm:text-base font-black text-white">
                            👑 상품 대표 메인 썸네일 (메인 화면 & 카드에 노출되는 사진)
                          </h3>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          고객이 메인 화면 및 검색 결과에서 가장 먼저 보게 되는 대표 사진입니다.
                        </p>
                      </div>

                      {editingProduct.imageUrl && isSampleUrl(editingProduct.imageUrl) ? (
                        <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full text-xs font-black inline-flex items-center gap-1.5 w-fit">
                          <span>⚠️ 샘플 사진 적용됨 (내 사진으로 교체 권장)</span>
                        </span>
                      ) : editingProduct.imageUrl ? (
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-xs font-black inline-flex items-center gap-1.5 w-fit">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>내 사진 등록 완료</span>
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full text-xs font-black inline-flex items-center gap-1.5 w-fit">
                          <span>❗ 대표 사진 미등록</span>
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                      {/* Main Image Box */}
                      <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 md:col-span-1 shadow-inner group">
                        {editingProduct.imageUrl ? (
                          <>
                            <img
                              src={editingProduct.imageUrl}
                              alt="대표 사진"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                              <button
                                type="button"
                                onClick={() => mainImageInputRef.current?.click()}
                                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1 cursor-pointer"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                                <span>대표 사진 교체</span>
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-2 p-4 text-center">
                            <ImageIcon className="w-8 h-8 text-slate-600" />
                            <span className="text-xs font-bold">대표 사진 없음</span>
                          </div>
                        )}
                      </div>

                      {/* Main Image Actions & Cleaners */}
                      <div className="md:col-span-2 space-y-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => mainImageInputRef.current?.click()}
                            disabled={isUploadingImages}
                            className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs shadow-lg shadow-amber-900/30 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                          >
                            <Star className="w-4 h-4 fill-slate-950" />
                            <span>📸 내 기기에서 대표 사진 등록/교체</span>
                          </button>

                          {/* Clean Sample Photos Button */}
                          {(isSampleUrl(editingProduct.imageUrl) || (editingProduct.additionalImages || []).some(u => isSampleUrl(u))) && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProduct(prev => {
                                  if (!prev) return prev;
                                  const realSubs = (prev.additionalImages || []).filter(u => !isSampleUrl(u));
                                  let newMain = prev.imageUrl;
                                  if (isSampleUrl(newMain)) {
                                    newMain = realSubs.length > 0 ? realSubs[0] : '';
                                  }
                                  const finalSubs = isSampleUrl(prev.imageUrl) && realSubs.length > 0
                                    ? realSubs.slice(1)
                                    : realSubs;
                                  return {
                                    ...prev,
                                    imageUrl: newMain,
                                    additionalImages: finalSubs
                                  };
                                });
                                showNotification('🧹 샘플 사진이 모두 정리되었습니다!');
                              }}
                              className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                              <span>기존 샘플 사진 모두 지우기</span>
                            </button>
                          )}
                        </div>

                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          💡 <strong>꿀팁:</strong> 아래 사진 목록에서 원하는 사진의 <strong className="text-amber-300">[⭐ 대표로 지정]</strong> 버튼을 누르면 언제든지 대표 메인 썸네일로 즉시 변경됩니다.
                        </p>
                      </div>
                    </div>

                    {/* Direct URL input and High-res Presets */}
                    <div className="pt-3 border-t border-slate-800 space-y-3">
                      <div>
                        <label className="text-xs font-bold text-slate-300 flex items-center justify-between mb-1">
                          <span>🔗 대표 사진 URL 직접 입력 / 붙여넣기</span>
                          {editingProduct.imageUrl && (
                            <span className="text-[11px] text-emerald-400 font-medium">✓ 실시간 적용 중</span>
                          )}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editingProduct.imageUrl || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditingProduct(prev => prev ? { ...prev, imageUrl: val } : prev);
                            }}
                            placeholder="대표 사진 URL 직접 입력 (예: /images/... 또는 https://...)"
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
                          />
                          {editingProduct.imageUrl && (
                            <button
                              type="button"
                              onClick={() => setEditingProduct(prev => prev ? { ...prev, imageUrl: '' } : prev)}
                              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-300 text-xs font-bold border border-slate-700 transition-colors"
                            >
                              삭제
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 2. Drag & Drop & Upload Zone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsPhotoDragOver(true);
                    }}
                    onDragLeave={() => setIsPhotoDragOver(false)}
                    onDrop={handlePhotoDrop}
                    className={`relative rounded-3xl border-2 border-dashed p-6 sm:p-8 text-center transition-all ${
                      isPhotoDragOver
                        ? 'border-amber-400 bg-amber-500/10 scale-[1.01]'
                        : 'border-slate-700 bg-slate-950/90 hover:border-teal-500/80 hover:bg-slate-950'
                    }`}
                  >
                    <div className="max-w-xl mx-auto space-y-4">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                        {isUploadingImages ? (
                          <Loader2 className="w-7 h-7 animate-spin text-amber-400" />
                        ) : (
                          <Upload className="w-7 h-7" />
                        )}
                      </div>

                      <div>
                        <h4 className="text-base font-black text-white">
                          내 컴퓨터 및 스마트폰 사진 업로드
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          기기에 있는 사진을 <strong>선택하거나 끌어다 놓으세요.</strong><br />
                          <span className="text-teal-400 font-bold text-[11px]">✨ 자동 고화질 압축 및 최적화가 적용되어 초고속으로 등록 및 저장됩니다. (JPG, PNG, WebP 지원)</span>
                        </p>
                      </div>

                      {/* Upload Action Buttons */}
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => galleryImageInputRef.current?.click()}
                          disabled={isUploadingImages}
                          className="px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 active:scale-95 text-white font-black text-xs sm:text-sm shadow-lg shadow-teal-900/30 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                        >
                          <FolderOpen className="w-4 h-4" />
                          <span>📁 갤러리 & 사진 추가 (여러 장 한꺼번에 선택 가능)</span>
                        </button>
                      </div>

                      {/* Loading Progress Feedback */}
                      {isUploadingImages && uploadProgressText && (
                        <div className="mt-4 p-3 bg-amber-400/10 border border-amber-400/30 rounded-2xl flex items-center justify-center gap-2.5 animate-pulse">
                          <Loader2 className="w-4 h-4 animate-spin text-amber-400 shrink-0" />
                          <span className="text-xs font-bold text-amber-300">
                            {uploadProgressText}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 2. Registered Photos List & Gallery Arrangement */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-bold text-slate-200 text-sm flex items-center gap-2">
                        <span>현재 등록된 사진 목록</span>
                        <span className="text-xs bg-slate-800 text-amber-400 px-2.5 py-0.5 rounded-full font-black border border-slate-700">
                          총 {(editingProduct.additionalImages?.length || 0) + (editingProduct.imageUrl ? 1 : 0)}장
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500 hidden sm:inline">
                          마우스 오버 시 대표 사진 지정, 순서 이동, 삭제가 가능합니다.
                        </span>
                        {(editingProduct.additionalImages?.length || 0) > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? { ...prev, additionalImages: [] } : prev);
                              showNotification('🧹 추가 갤러리 사진이 모두 삭제되었습니다. 실제 사진만 올려주세요.');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-800 text-rose-300 hover:text-white text-[11px] font-bold border border-rose-500/40 flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>추가 갤러리 전체 삭제</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                      {/* Main Thumbnail Card */}
                      {editingProduct.imageUrl && (
                        <div className="relative rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-400 aspect-video group shadow-lg">
                          <img 
                            src={editingProduct.imageUrl} 
                            alt="대표 메인 사진" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                          />
                          <div className="absolute top-2 left-2 bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                            <Star className="w-3 h-3 fill-slate-950" />
                            <span>대표 메인</span>
                          </div>
                          
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 p-2">
                            <button
                              type="button"
                              onClick={() => mainImageInputRef.current?.click()}
                              className="px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-black flex items-center gap-1 cursor-pointer"
                              title="대표 사진 변경"
                            >
                              <RefreshCw className="w-3 h-3" />
                              <span>사진 교체</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProduct(prev => {
                                  if (!prev) return prev;
                                  const subs = prev.additionalImages || [];
                                  const newMain = subs.length > 0 ? subs[0] : '';
                                  return {
                                    ...prev,
                                    imageUrl: newMain,
                                    additionalImages: subs.slice(1)
                                  };
                                });
                              }}
                              className="p-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
                              title="대표 사진 삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Additional Gallery Photos */}
                      {(editingProduct.additionalImages || []).map((url, sIdx) => (
                        <div key={sIdx} className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-700 hover:border-slate-500 aspect-video group shadow-md">
                          <img 
                            src={url} 
                            alt={`갤러리 사진 ${sIdx + 1}`} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                          />
                          <span className="absolute bottom-1.5 right-1.5 bg-black/70 text-slate-300 text-[10px] font-bold px-1.5 py-0.5 rounded pointer-events-none">
                            #{sIdx + 1}
                          </span>

                          {/* Quick Set as Main Badge (Always clearly visible and clickable) */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePromoteToRepresentativePhoto(url);
                            }}
                            className="absolute bottom-1.5 left-1.5 bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-lg shadow-md border border-amber-300 flex items-center gap-1 transition-all cursor-pointer z-10"
                            title="이 사진을 대표 사진으로 즉시 지정 & 저장"
                          >
                            <Star className="w-3 h-3 fill-slate-950" />
                            <span>대표로 지정</span>
                          </button>

                          <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                            {/* Top action row */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                {sIdx > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => handleMoveGalleryImage(sIdx, 'left')}
                                    className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                                    title="앞으로 이동"
                                  >
                                    <ArrowLeft className="w-3 h-3" />
                                  </button>
                                )}
                                {sIdx < (editingProduct.additionalImages?.length || 0) - 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleMoveGalleryImage(sIdx, 'right')}
                                    className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                                    title="뒤로 이동"
                                  >
                                    <ArrowLeft className="w-3 h-3 rotate-180" />
                                  </button>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    additionalImages: (prev.additionalImages || []).filter((_, i) => i !== sIdx)
                                  } : prev);
                                }}
                                className="p-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
                                title="사진 삭제"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Bottom action: Promote to Main */}
                            <button
                              type="button"
                              onClick={() => handlePromoteToRepresentativePhoto(url)}
                              className="w-full py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer transition-colors"
                            >
                              <Star className="w-3 h-3 fill-slate-950" />
                              <span>대표로 지정</span>
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Quick Add Card at the end */}
                      <button
                        type="button"
                        onClick={() => galleryImageInputRef.current?.click()}
                        className="rounded-2xl border border-dashed border-slate-700 hover:border-teal-400 bg-slate-950/60 hover:bg-teal-950/30 aspect-video flex flex-col items-center justify-center gap-1.5 text-slate-400 hover:text-teal-300 transition-all cursor-pointer group"
                      >
                        <Plus className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        <span className="text-[11px] font-bold">+ 사진 추가</span>
                      </button>
                    </div>
                  </div>

                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 4: CATEGORY-SPECIFIC SPECS (VILLA / GOLF / GENERAL)       */}
              {/* ============================================================= */}
              {editorTab === 'specs' && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* ========================================================= */}
                  {/* 4-A: IF VILLA CATEGORY (AIRBNB STYLE)                     */}
                  {/* ========================================================= */}
                  {editingProduct.category === '풀빌라' && (
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-teal-950/60 to-slate-950 border-2 border-teal-500/50 p-5 sm:p-6 rounded-3xl space-y-6 shadow-xl">
                        
                        {/* Header Banner */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-teal-800/60 pb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏰</span>
                              <h4 className="font-black text-teal-300 text-lg">
                                에어비앤비(Airbnb) 스타일 프리미엄 풀빌라 스펙
                              </h4>
                            </div>
                            <p className="text-xs text-slate-300 mt-1">
                              객실 구조, 침실/욕실/침대 구성, 전용 면적 및 에어비앤비 하우스 룰을 상세히 기재하세요.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? {
                                ...prev,
                                duration: '1박 기준 (2박부터 연박 가능)',
                                villaSpecs: {
                                  villaName: prev.title || '다낭 미케비치 4베드룸 럭셔리 프라이빗 비치프론트 풀빌라',
                                  structureDescription: '지상 2층 독채 전체 + 전용 인피니티풀 + 넓은 거실 & 풀키친 다이닝룸',
                                  bedrooms: 4,
                                  bathrooms: 4,
                                  beds: '킹베드 3개 + 퀸베드 1개 + 싱글베드 2개',
                                  maxOccupancy: 12,
                                  standardOccupancy: 8,
                                  privatePool: true,
                                  oceanView: true,
                                  areaSqm: 380,
                                  areaPyeong: 115,
                                  floors: 2,
                                  address: '베트남 다낭시 응우한선구 보응우옌잡 해안도로 프라이빗 리조트 단지',
                                  googleMapUrl: 'https://maps.google.com/?q=My+Khe+Beach+Da+Nang',
                                  airbnbUrl: '',
                                  amenities: [
                                    '프라이빗 전용 수영장', '오션뷰 / 비치프론트', '풀 키친 (주방 조리시설)',
                                    '대형 냉장고 & 전자레인지', '야외 바비큐(BBQ) 시설', '세탁기 & 건조기',
                                    '초고속 무료 Wi-Fi', '스마트 TV (넷플릭스)', '최신 가라오케/노래방',
                                    '전용 사우나 / 자쿠지 욕조', '무료 조식 룸서비스', '24시간 리조트 보안', '프라이빗 정원 & 테라스'
                                  ],
                                  checkInTime: '15:00',
                                  checkOutTime: '11:00',
                                  houseRules: [
                                    '실내 절대 금연 (야외 테라스 및 정원에서 흡연 가능)',
                                    '심야 정숙 시간 (매너타임 22:00 ~ 08:00 준수)',
                                    '파티 및 대규모 모임 시 사전 협의 필요',
                                    '반려동물 동반 불가'
                                  ],
                                  securityDeposit: '체크인 시 2,000,000₫ (약 10만원) 또는 $100 예치 (체크아웃 시 시설 확인 후 전액 반환)',
                                  cleaningFeeIncluded: true,
                                  breakfastIncluded: true,
                                  hostLanguage: '한국어, 영어, 베트남어 지원 (24시간 카카오톡 실시간 상담)'
                                }
                              } : prev);
                              showNotification('✨ 에어비앤비 풀빌라 표준 스펙이 자동 입력되었습니다.');
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-md self-start sm:self-auto"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>풀빌라 표준양식 자동완성</span>
                          </button>
                        </div>

                        {/* Fast Villa Location & Structure Preset Picker */}
                        <div className="bg-slate-950 p-3.5 rounded-2xl border border-teal-900/60 space-y-2">
                          <span className="text-[11px] font-black text-teal-300 block">
                            ⚡ 베트남 인기 독채 풀빌라 단지 1-클릭 적용 (구조·면적·침실 자동입력):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {FAMOUS_VILLA_LOCATIONS_DB.map((vPreset, vIdx) => (
                              <button
                                key={vIdx}
                                type="button"
                                onClick={() => {
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    title: prev.title || vPreset.title,
                                    villaSpecs: {
                                      ...(prev.villaSpecs || { privatePool: true }),
                                      villaName: vPreset.villaName,
                                      structureDescription: vPreset.structure,
                                      address: vPreset.address,
                                      googleMapUrl: vPreset.googleMapUrl,
                                      bedrooms: vPreset.bedrooms,
                                      bathrooms: vPreset.bathrooms,
                                      beds: vPreset.beds,
                                      areaSqm: vPreset.areaSqm,
                                      areaPyeong: vPreset.areaPyeong,
                                      floors: vPreset.floors,
                                      maxOccupancy: vPreset.maxOccupancy,
                                      standardOccupancy: vPreset.standardOccupancy
                                    }
                                  } : prev);
                                  showNotification(`🏰 '${vPreset.villaName}' 스펙이 적용되었습니다.`);
                                }}
                                className="px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-teal-900/40 text-slate-300 hover:text-teal-200 border border-slate-750 hover:border-teal-500/50 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                              >
                                <span>🏰</span>
                                <span>{vPreset.villaName.split(' ')[0]} {vPreset.villaName.split(' ')[1]} ({vPreset.bedrooms}룸·{vPreset.areaPyeong}평)</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Villa Name & Structure */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="font-bold text-slate-200 block mb-1">
                              빌라 정식 명칭 (Villa Name)
                            </label>
                            <input
                              type="text"
                              value={editingProduct.villaSpecs?.villaName || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8, privatePool: true }), villaName: v }
                                } : prev);
                              }}
                              placeholder="예: 다낭 미케비치 4베드룸 비치프론트 독채 풀빌라"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-bold"
                            />
                          </div>

                          <div>
                            <label className="font-bold text-slate-200 block mb-1">
                              빌라 독채 구조 요약
                            </label>
                            <input
                              type="text"
                              value={editingProduct.villaSpecs?.structureDescription || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8, privatePool: true }), structureDescription: v }
                                } : prev);
                              }}
                              placeholder="예: 2층 단독 독채 + 인피니티풀 + 거실 + 풀키친 다이닝"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white"
                            />
                          </div>
                        </div>

                        {/* Rooms & Occupancy Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                            <label className="text-xs font-bold text-teal-300 block mb-1">침실 수 (Bedrooms)</label>
                            <input
                              type="number"
                              min="1"
                              max="15"
                              value={editingProduct.villaSpecs?.bedrooms || 3}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { maxOccupancy: 8, privatePool: true }), bedrooms: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-black text-center"
                            />
                          </div>

                          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                            <label className="text-xs font-bold text-teal-300 block mb-1">전용 욕실 수 (Baths)</label>
                            <input
                              type="number"
                              min="1"
                              max="15"
                              value={editingProduct.villaSpecs?.bathrooms || 3}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, privatePool: true }), bathrooms: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-black text-center"
                            />
                          </div>

                          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                            <label className="text-xs font-bold text-teal-300 block mb-1">최대 투숙 인원</label>
                            <input
                              type="number"
                              min="1"
                              max="30"
                              value={editingProduct.villaSpecs?.maxOccupancy || 8}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, privatePool: true }), maxOccupancy: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-black text-center"
                            />
                          </div>

                          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                            <label className="text-xs font-bold text-teal-300 block mb-1">기준 투숙 인원</label>
                            <input
                              type="number"
                              min="1"
                              max="30"
                              value={editingProduct.villaSpecs?.standardOccupancy || 6}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, privatePool: true }), standardOccupancy: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-black text-center"
                            />
                          </div>
                        </div>

                        {/* Area, Floors, Bed details */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="font-bold text-slate-300 block mb-1">
                              빌라 전용 면적 (㎡) ➔ 평수 자동환산
                            </label>
                            <div className="relative">
                              <input
                                type="number"
                                value={editingProduct.villaSpecs?.areaSqm || 280}
                                onChange={(e) => {
                                  const sqm = Number(e.target.value);
                                  const pyeong = Math.round(sqm * 0.3025);
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    villaSpecs: { 
                                      ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8, privatePool: true }), 
                                      areaSqm: sqm,
                                      areaPyeong: pyeong 
                                    }
                                  } : prev);
                                }}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-bold pr-16"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-teal-400">
                                ≒ {editingProduct.villaSpecs?.areaPyeong || Math.round((editingProduct.villaSpecs?.areaSqm || 280) * 0.3025)}평
                              </span>
                            </div>
                          </div>

                          <div>
                            <label className="font-bold text-slate-300 block mb-1">건물 층수 (Floors)</label>
                            <input
                              type="number"
                              min="1"
                              max="5"
                              value={editingProduct.villaSpecs?.floors || 2}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8, privatePool: true }), floors: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-bold"
                            />
                          </div>

                          <div>
                            <label className="font-bold text-slate-300 block mb-1">침대 상세 구성</label>
                            <input
                              type="text"
                              value={editingProduct.villaSpecs?.beds || '킹베드 3개 + 퀸베드 1개'}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8, privatePool: true }), beds: v }
                                } : prev);
                              }}
                              placeholder="예: 킹 3개 + 퀸 1개 + 싱글 2개"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-bold"
                            />
                          </div>
                        </div>

                        {/* Pool & Oceanview & Breakfast Toggles */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <label className="flex items-center gap-2.5 bg-slate-900 p-3 rounded-xl border border-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(editingProduct.villaSpecs?.privatePool ?? true)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), privatePool: checked }
                                } : prev);
                              }}
                              className="w-4 h-4 rounded text-teal-500"
                            />
                            <span className="font-bold text-white text-xs">🏊 프라이빗 전용 수영장</span>
                          </label>

                          <label className="flex items-center gap-2.5 bg-slate-900 p-3 rounded-xl border border-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(editingProduct.villaSpecs?.oceanView ?? true)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), oceanView: checked }
                                } : prev);
                              }}
                              className="w-4 h-4 rounded text-teal-500"
                            />
                            <span className="font-bold text-white text-xs">🌊 오션뷰 / 해변 인접</span>
                          </label>

                          <label className="flex items-center gap-2.5 bg-slate-900 p-3 rounded-xl border border-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(editingProduct.villaSpecs?.breakfastIncluded ?? true)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), breakfastIncluded: checked }
                                } : prev);
                              }}
                              className="w-4 h-4 rounded text-teal-500"
                            />
                            <span className="font-bold text-white text-xs">🍳 무료 조식 룸서비스</span>
                          </label>
                        </div>

                        {/* Location & External Links */}
                        <div className="space-y-3 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
                          <h5 className="font-black text-slate-200 text-xs">📍 풀빌라 현지 위치 및 지도 링크</h5>
                          
                          <div>
                            <label className="text-[11px] font-bold text-slate-400 block mb-1">상세 현지 주소</label>
                            <input
                              type="text"
                              value={editingProduct.villaSpecs?.address || editingProduct.address || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  address: v,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), address: v }
                                } : prev);
                              }}
                              placeholder="예: 베트남 다낭시 응우한선구 보응우옌잡 해안도로 프라이빗 리조트 단지"
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-400 block mb-1">구글 지도 (Google Maps) URL</label>
                              <input
                                type="text"
                                value={editingProduct.villaSpecs?.googleMapUrl || editingProduct.googleMapUrl || ''}
                                onChange={(e) => {
                                  const v = e.target.value;
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    googleMapUrl: v,
                                    villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), googleMapUrl: v }
                                  } : prev);
                                }}
                                placeholder="https://maps.google.com/..."
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                              />
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-slate-400 block mb-1">에어비앤비 (Airbnb) 참고 링크</label>
                              <input
                                type="text"
                                value={editingProduct.villaSpecs?.airbnbUrl || editingProduct.airbnbUrl || ''}
                                onChange={(e) => {
                                  const v = e.target.value;
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    airbnbUrl: v,
                                    villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), airbnbUrl: v }
                                  } : prev);
                                }}
                                placeholder="https://airbnb.co.kr/rooms/..."
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Airbnb Amenities Selection */}
                        <div className="space-y-2.5">
                          <span className="font-bold text-slate-200 block text-xs">
                            🛋️ 에어비앤비 시그니처 편의시설 (Amenities) 체크
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                            {VILLA_AMENITIES.map((am) => {
                              const isChecked = (editingProduct.villaSpecs?.amenities || []).includes(am);
                              return (
                                <label key={am} className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                                  isChecked ? 'bg-teal-950/60 border-teal-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                                }`}>
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={(e) => {
                                      const cur = editingProduct.villaSpecs?.amenities || [];
                                      const next = e.target.checked ? [...cur, am] : cur.filter(x => x !== am);
                                      setEditingProduct(prev => prev ? {
                                        ...prev,
                                        villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), amenities: next }
                                      } : prev);
                                    }}
                                    className="w-3.5 h-3.5 rounded text-teal-500"
                                  />
                                  <span className="text-[11px] font-bold">{am}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        {/* Airbnb House Rules & Check-in Details */}
                        <div className="space-y-3 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
                          <h5 className="font-black text-slate-200 text-xs">📋 에어비앤비 하우스 룰 & 숙박 규정</h5>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-400 block mb-1">체크인 / 체크아웃 시간</label>
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={editingProduct.villaSpecs?.checkInTime || '15:00'}
                                  onChange={(e) => {
                                    const v = e.target.value;
                                    setEditingProduct(prev => prev ? {
                                      ...prev,
                                      villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), checkInTime: v }
                                    } : prev);
                                  }}
                                  placeholder="체크인: 15:00"
                                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-bold text-center"
                                />
                                <span className="text-slate-500 font-bold">~</span>
                                <input
                                  type="text"
                                  value={editingProduct.villaSpecs?.checkOutTime || '11:00'}
                                  onChange={(e) => {
                                    const v = e.target.value;
                                    setEditingProduct(prev => prev ? {
                                      ...prev,
                                      villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), checkOutTime: v }
                                    } : prev);
                                  }}
                                  placeholder="체크아웃: 11:00"
                                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-bold text-center"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-slate-400 block mb-1">보증금 (Deposit) 규정</label>
                              <input
                                type="text"
                                value={editingProduct.villaSpecs?.securityDeposit || '체크인 시 2,000,000₫ 또는 $100 예치 (퇴실 시 반환)'}
                                onChange={(e) => {
                                  const v = e.target.value;
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), securityDeposit: v }
                                  } : prev);
                                }}
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-slate-400 block mb-1">호스트 지원 언어 & 실시간 케어</label>
                            <input
                              type="text"
                              value={editingProduct.villaSpecs?.hostLanguage || '한국어, 영어, 베트남어 지원 (24시간 카카오톡 실시간 응대)'}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  villaSpecs: { ...(prev.villaSpecs || { bedrooms: 3, maxOccupancy: 8 }), hostLanguage: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* ========================================================= */}
                  {/* 4-B: IF GOLF CATEGORY (STAY & PLAY + COURSE CARDS)        */}
                  {/* ========================================================= */}
                  {editingProduct.category === '골프투어' && (
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-emerald-950/60 to-slate-950 border-2 border-emerald-500/50 p-5 sm:p-6 rounded-3xl space-y-6 shadow-xl">
                        
                        {/* Header Banner */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-800/60 pb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">⛳</span>
                              <h4 className="font-black text-emerald-300 text-lg">
                                3박 4일 Stay & Play 골프투어 스펙 및 명문 코스 정보
                              </h4>
                            </div>
                            <p className="text-xs text-slate-300 mt-1">
                              Stay & Play 연계 호텔, 총 라운딩 홀 수, 그린피/캐디/카트 포함 여부 및 도시별 골프장 상세 카드를 설정하세요.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? {
                                ...prev,
                                duration: '3박 4일',
                                golfSpecs: {
                                  holes: 54,
                                  totalRounds: 3,
                                  stayAndPlayHotel: '5성급 쉐라톤 그랜드 다낭 리조트 (또는 빈펄 골프 리조트)',
                                  hotelRoomType: '디럭스 골프/오션뷰 룸 (2인 1실, 조식 포함)',
                                  distanceInfo: '호텔 ↔ 골프장 간 단독 전용차량 15~25분 소요',
                                  greenFeeIncluded: true,
                                  caddieFeeIncluded: true,
                                  cartIncluded: true,
                                  caddieTipInfo: '18홀 1인 기준 약 $15~$20 (30만~40만동 현장 지불)',
                                  golfCourseNames: ['다낭 BRG 골프 리조트 (18홀)', '몽고메리 링크스 CC (18홀)', '바나힐스 골프클럽 (18홀)'],
                                  courseDetails: [
                                    {
                                      name: '다낭 BRG 골프 리조트 (BRG Da Nang Golf)',
                                      designer: '그렉 노먼 (Greg Norman)',
                                      holes: 18,
                                      difficulty: '상급',
                                      grassType: '버뮤다 그래스 (Bermuda Grass)',
                                      facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '프로샵 (용품점)', '클럽하우스 VIP 레스토랑', 'VIP 사우나 & 자쿠지'],
                                      description: '세계적인 골퍼 그렉 노먼이 설계한 해변 링크스 코스로, 바닷바람과 듄스 모래언덕이 어우러진 베트남 최고 명문 골프장입니다.'
                                    },
                                    {
                                      name: '몽고메리 링크스 CC (Montgomerie Links)',
                                      designer: '콜린 몽고메리 (Colin Montgomerie)',
                                      holes: 18,
                                      difficulty: '중상급',
                                      grassType: '패스팰럼 잔디 (Paspalum)',
                                      facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '클럽하우스 VIP 레스토랑'],
                                      description: '유러피언 투어의 전설 콜린 몽고메리가 설계한 스코틀랜드 정통 링크스 스타일 코스로 마블 마운틴을 배경으로 환상적인 뷰를 선사합니다.'
                                    },
                                    {
                                      name: '바나힐스 골프클럽 (Ba Na Hills Golf Club)',
                                      designer: '루크 도널드 (Luke Donald)',
                                      holes: 18,
                                      difficulty: '상급',
                                      grassType: '벤트그래스 & 버뮤다',
                                      facilities: ['18홀 챔피언십 코스', '야간 라이트 조명 시설', '드라이빙 레인지 (연습장)', 'VIP 사우나 & 자쿠지'],
                                      description: '바나산 기슭에 위치하여 시원한 산바람과 전 홀 나이트 라이트 시설을 갖춘 아시아 최고급 산악형 명문 챔피언십 코스입니다.'
                                    }
                                  ]
                                }
                              } : prev);
                              showNotification('⛳ 3박 4일 54홀 Stay & Play 표준 스펙이 자동 입력되었습니다.');
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-md self-start sm:self-auto"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Stay & Play 표준양식 자동완성</span>
                          </button>
                        </div>

                        {/* Stay & Play Hotel Details */}
                        <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 space-y-4">
                          <h5 className="font-black text-emerald-300 text-xs flex items-center gap-1.5">
                            <Home className="w-4 h-4" />
                            <span>Stay & Play 연계 호텔 / 골프 리조트 정보</span>
                          </h5>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                                숙박 호텔 / 리조트 명 *
                              </label>
                              <input
                                type="text"
                                value={editingProduct.golfSpecs?.stayAndPlayHotel || ''}
                                onChange={(e) => {
                                  const v = e.target.value;
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    golfSpecs: { ...(prev.golfSpecs || { holes: 54, greenFeeIncluded: true }), stayAndPlayHotel: v }
                                  } : prev);
                                }}
                                placeholder="예: 5성급 쉐라톤 그랜드 다낭 리조트 (또는 빈펄 골프 리조트)"
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-bold"
                              />
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                                객실 타입 및 조식 포함 여부
                              </label>
                              <input
                                type="text"
                                value={editingProduct.golfSpecs?.hotelRoomType || ''}
                                onChange={(e) => {
                                  const v = e.target.value;
                                  setEditingProduct(prev => prev ? {
                                    ...prev,
                                    golfSpecs: { ...(prev.golfSpecs || { holes: 54, greenFeeIncluded: true }), hotelRoomType: v }
                                  } : prev);
                                }}
                                placeholder="예: 디럭스 골프/오션뷰 룸 (2인 1실, 조식 뷔페 포함)"
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-slate-300 block mb-1">
                              호텔 ↔ 골프장 간 이동 거리 및 소요 시간
                            </label>
                            <input
                              type="text"
                              value={editingProduct.golfSpecs?.distanceInfo || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { holes: 54, greenFeeIncluded: true }), distanceInfo: v }
                                } : prev);
                              }}
                              placeholder="예: 호텔에서 골프장까지 단독 전용 차량으로 15~20분 소요 (전 일정 전담 기사 대기)"
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>
                        </div>

                        {/* Rounding & Fees Specs */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                            <label className="text-xs font-bold text-emerald-300 block mb-1">총 라운딩 홀 수</label>
                            <input
                              type="number"
                              step="18"
                              value={editingProduct.golfSpecs?.holes || 54}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { greenFeeIncluded: true }), holes: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-black text-center"
                            />
                          </div>

                          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                            <label className="text-xs font-bold text-emerald-300 block mb-1">총 라운딩 일수 (회)</label>
                            <input
                              type="number"
                              min="1"
                              max="10"
                              value={editingProduct.golfSpecs?.totalRounds || 3}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { holes: 54, greenFeeIncluded: true }), totalRounds: v }
                                } : prev);
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-black text-center"
                            />
                          </div>

                          <label className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-2xl border border-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(editingProduct.golfSpecs?.greenFeeIncluded ?? true)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), greenFeeIncluded: checked }
                                } : prev);
                              }}
                              className="w-4 h-4 rounded text-emerald-500"
                            />
                            <span className="font-bold text-white text-xs">⛳ 그린피 100% 포함</span>
                          </label>

                          <label className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-2xl border border-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(editingProduct.golfSpecs?.caddieFeeIncluded ?? true)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), caddieFeeIncluded: checked }
                                } : prev);
                              }}
                              className="w-4 h-4 rounded text-emerald-500"
                            />
                            <span className="font-bold text-white text-xs">🏌️ 1인 1캐디피 포함</span>
                          </label>
                        </div>

                        {/* Caddie Tip & Cart info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="flex items-center gap-2 bg-slate-900 p-3 rounded-xl border border-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(editingProduct.golfSpecs?.cartIncluded ?? true)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), cartIncluded: checked }
                                } : prev);
                              }}
                              className="w-4 h-4 rounded text-emerald-500"
                            />
                            <span className="font-bold text-white text-xs">🚗 전동 카트비 (2인 1카트) 포함</span>
                          </label>

                          <div>
                            <input
                              type="text"
                              value={editingProduct.golfSpecs?.caddieTipInfo || '18홀 1인 기준 약 $15~$20 (30만~40만동 현장 지불)'}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), caddieTipInfo: v }
                                } : prev);
                              }}
                              placeholder="캐디팁 안내: 18홀 $15~$20"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>
                        </div>

                        {/* Golf Courses Details List (Cards) */}
                        <div className="space-y-4 bg-slate-900/50 p-4 sm:p-5 rounded-2xl border border-slate-800">
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="font-black text-emerald-300 text-sm">
                                🏌️‍♂️ 방문 명문 골프장 상세 코스 정보 등록 ({editingProduct.golfSpecs?.courseDetails?.length || 0}개)
                              </h5>
                              <p className="text-xs text-slate-400">
                                각 골프장의 디자이너, 코스 난이도, 잔디 종류 및 상세 설명을 기재하세요.
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const cur = editingProduct.golfSpecs?.courseDetails || [];
                                const newCourse: GolfCourseDetail = {
                                  name: `${editingProduct.city} 신규 명문 골프클럽`,
                                  designer: '유명 코스 디자이너',
                                  holes: 18,
                                  difficulty: '중상급',
                                  grassType: '버뮤다 그래스',
                                  facilities: ['18홀 챔피언십 코스', '드라이빙 레인지 (연습장)', '클럽하우스 락커룸 & 샤워실', '프로샵 (용품점)'],
                                  description: '국제 규격의 프리미엄 챔피언십 골프 코스입니다.'
                                };
                                setEditingProduct(prev => prev ? {
                                  ...prev,
                                  golfSpecs: {
                                    ...(prev.golfSpecs || { holes: 54, greenFeeIncluded: true }),
                                    courseDetails: [...cur, newCourse],
                                    golfCourseNames: [...(prev.golfSpecs?.golfCourseNames || []), newCourse.name]
                                  }
                                } : prev);
                              }}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>+ 골프장 추가</span>
                            </button>
                          </div>

                          {/* Fast Famous Golf Course Presets Picker */}
                          <div className="bg-slate-950 p-3.5 rounded-2xl border border-emerald-900/60 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-black text-emerald-300">
                                ⚡ 베트남 유명 명문 골프장 1-클릭 추가 (디자이너·홀수·잔디·난이도 자동입력):
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                              {FAMOUS_GOLF_COURSES_DB.map((presetCourse, pIdx) => (
                                <button
                                  key={pIdx}
                                  type="button"
                                  onClick={() => {
                                    const cur = editingProduct.golfSpecs?.courseDetails || [];
                                    const exists = cur.some(c => c.name.includes(presetCourse.name) || presetCourse.name.includes(c.name));
                                    if (exists) {
                                      showNotification(`ℹ️ '${presetCourse.name}' 코스가 이미 포함되어 있습니다.`);
                                      return;
                                    }
                                    const updatedCourseDetails = [...cur, {
                                      name: presetCourse.name,
                                      designer: presetCourse.designer,
                                      holes: presetCourse.holes,
                                      difficulty: presetCourse.difficulty,
                                      grassType: presetCourse.grassType,
                                      facilities: [...presetCourse.facilities],
                                      description: presetCourse.description
                                    }];
                                    const updatedNames = updatedCourseDetails.map(c => c.name);
                                    const totalHoles = updatedCourseDetails.reduce((acc, c) => acc + (c.holes || 18), 0);
                                    setEditingProduct(prev => prev ? {
                                      ...prev,
                                      golfSpecs: {
                                        ...(prev.golfSpecs || { greenFeeIncluded: true }),
                                        holes: totalHoles > 0 ? totalHoles : 54,
                                        totalRounds: updatedCourseDetails.length,
                                        courseDetails: updatedCourseDetails,
                                        golfCourseNames: updatedNames
                                      }
                                    } : prev);
                                    showNotification(`⛳ '${presetCourse.name}' 상세 코스가 추가되었습니다.`);
                                  }}
                                  className="px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-emerald-900/40 text-slate-300 hover:text-emerald-200 border border-slate-750 hover:border-emerald-500/50 text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                >
                                  <span className="text-emerald-400 font-mono text-[10px]">[{presetCourse.city}]</span>
                                  <span>{presetCourse.name.split('(')[0].trim()}</span>
                                  <span className="text-[10px] text-emerald-400 font-bold">+{presetCourse.holes}H</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Courses Cards */}
                          <div className="space-y-4">
                            {(editingProduct.golfSpecs?.courseDetails || []).map((course, cIdx) => (
                              <div key={cIdx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                                  <span className="font-black text-emerald-400 text-xs">
                                    ⛳ 골프장 #{cIdx + 1}
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      const filtered = (editingProduct.golfSpecs?.courseDetails || []).filter((_, i) => i !== cIdx);
                                      setEditingProduct(prev => prev ? {
                                        ...prev,
                                        golfSpecs: {
                                          ...(prev.golfSpecs || { holes: 54 }),
                                          courseDetails: filtered,
                                          golfCourseNames: filtered.map(c => c.name)
                                        }
                                      } : prev);
                                    }}
                                    className="text-rose-400 hover:text-rose-300 text-xs font-bold"
                                  >
                                    골프장 삭제
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <div className="sm:col-span-2">
                                    <label className="text-[10px] font-bold text-slate-400 block mb-0.5">골프장 명칭</label>
                                    <input
                                      type="text"
                                      value={course.name}
                                      onChange={(e) => {
                                        const v = e.target.value;
                                        setEditingProduct(prev => {
                                          if (!prev) return prev;
                                          const list = [...(prev.golfSpecs?.courseDetails || [])];
                                          list[cIdx] = { ...list[cIdx], name: v };
                                          return {
                                            ...prev,
                                            golfSpecs: {
                                              ...(prev.golfSpecs || { holes: 54 }),
                                              courseDetails: list,
                                              golfCourseNames: list.map(c => c.name)
                                            }
                                          };
                                        });
                                      }}
                                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-bold text-xs"
                                    />
                                  </div>

                                  <div>
                                    <label className="text-[10px] font-bold text-slate-400 block mb-0.5">코스 설계자 (Designer)</label>
                                    <input
                                      type="text"
                                      value={course.designer || ''}
                                      onChange={(e) => {
                                        const v = e.target.value;
                                        setEditingProduct(prev => {
                                          if (!prev) return prev;
                                          const list = [...(prev.golfSpecs?.courseDetails || [])];
                                          list[cIdx] = { ...list[cIdx], designer: v };
                                          return { ...prev, golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), courseDetails: list } };
                                        });
                                      }}
                                      placeholder="예: 그렉 노먼"
                                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs"
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <div>
                                    <label className="text-[10px] font-bold text-slate-400 block mb-0.5">홀 수 (Holes)</label>
                                    <input
                                      type="number"
                                      value={course.holes || 18}
                                      onChange={(e) => {
                                        const v = Number(e.target.value);
                                        setEditingProduct(prev => {
                                          if (!prev) return prev;
                                          const list = [...(prev.golfSpecs?.courseDetails || [])];
                                          list[cIdx] = { ...list[cIdx], holes: v };
                                          return { ...prev, golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), courseDetails: list } };
                                        });
                                      }}
                                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs"
                                    />
                                  </div>

                                  <div>
                                    <label className="text-[10px] font-bold text-slate-400 block mb-0.5">코스 난이도</label>
                                    <select
                                      value={course.difficulty || '중상급'}
                                      onChange={(e) => {
                                        const v = e.target.value;
                                        setEditingProduct(prev => {
                                          if (!prev) return prev;
                                          const list = [...(prev.golfSpecs?.courseDetails || [])];
                                          list[cIdx] = { ...list[cIdx], difficulty: v };
                                          return { ...prev, golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), courseDetails: list } };
                                        });
                                      }}
                                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs"
                                    >
                                      <option value="최상급">최상급 (토너먼트 코스)</option>
                                      <option value="상급">상급</option>
                                      <option value="중상급">중상급</option>
                                      <option value="중급">중급</option>
                                      <option value="초중급">초중급</option>
                                    </select>
                                  </div>

                                  <div>
                                    <label className="text-[10px] font-bold text-slate-400 block mb-0.5">잔디 종류</label>
                                    <input
                                      type="text"
                                      value={course.grassType || ''}
                                      onChange={(e) => {
                                        const v = e.target.value;
                                        setEditingProduct(prev => {
                                          if (!prev) return prev;
                                          const list = [...(prev.golfSpecs?.courseDetails || [])];
                                          list[cIdx] = { ...list[cIdx], grassType: v };
                                          return { ...prev, golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), courseDetails: list } };
                                        });
                                      }}
                                      placeholder="버뮤다 / 패스팰럼"
                                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="text-[10px] font-bold text-slate-400 block mb-0.5">골프장 특징 및 코스 소개</label>
                                  <textarea
                                    rows={2}
                                    value={course.description || ''}
                                    onChange={(e) => {
                                      const v = e.target.value;
                                      setEditingProduct(prev => {
                                        if (!prev) return prev;
                                        const list = [...(prev.golfSpecs?.courseDetails || [])];
                                        list[cIdx] = { ...list[cIdx], description: v };
                                        return { ...prev, golfSpecs: { ...(prev.golfSpecs || { holes: 54 }), courseDetails: list } };
                                      });
                                    }}
                                    placeholder="해안가 링크스 코스로 듄스 모래언덕과 바닷바람이 어우러진 코스..."
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white text-xs"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* ========================================================= */}
                  {/* 4-C: IF FREE TRAVEL / PACKAGE (AGENCY TAILORED SPECS)     */}
                  {/* ========================================================= */}
                  {editingProduct.category !== '풀빌라' && editingProduct.category !== '골프투어' && (
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border-2 border-amber-500/40 p-5 sm:p-6 rounded-3xl space-y-6 shadow-xl">
                        
                        {/* Header Banner */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-800/40 pb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🧭</span>
                              <h4 className="font-black text-amber-300 text-lg">
                                {editingProduct.category} 여행사 맞춤 기획 스펙
                              </h4>
                            </div>
                            <p className="text-xs text-slate-300 mt-1">
                              여행 테마, 단독 전용 차량 스펙, 한국어 전담 가이드 및 핵심 관광지 하이라이트를 기재하세요.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? {
                                ...prev,
                                travelTheme: '가족 힐링 & 노쇼핑 단독 투어',
                                vehicleInfo: '16인승 최신형 리무진 단독 배차 (전 일정 유류비, 기사비, 톨비 일체 포함)',
                                guideInfo: '베트남 관광청 라이선스 보유 한국어 전담 베테랑 가이드 풀케어',
                                highlights: ['다낭 바나힐 골든브릿지 손동상', '호이안 올드타운 유등 소원배', '미케비치 해안가 카페거리', '5성급 특급 호텔 숙박']
                              } : prev);
                              showNotification('✨ 여행사 맞춤 표준 스펙이 자동 입력되었습니다.');
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-md self-start sm:self-auto"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>여행사 표준양식 자동완성</span>
                          </button>
                        </div>

                        {/* Theme & Vehicle Details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="font-bold text-slate-200 block mb-1">
                              🎯 여행 테마 (Theme)
                            </label>
                            <input
                              type="text"
                              value={editingProduct.travelTheme || ''}
                              onChange={(e) => setEditingProduct(prev => prev ? { ...prev, travelTheme: e.target.value } : prev)}
                              placeholder="예: 3대 가족 힐링 여행 / 노쇼핑·노옵션 / 럭셔리 효도 관광"
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-bold"
                            />
                            {/* Fast Theme Chips */}
                            <div className="flex flex-wrap gap-1 pt-1">
                              {TRAVEL_THEMES_PRESETS.map((th, tIdx) => (
                                <button
                                  key={tIdx}
                                  type="button"
                                  onClick={() => setEditingProduct(prev => prev ? { ...prev, travelTheme: th } : prev)}
                                  className="px-2 py-0.5 rounded-lg bg-slate-900 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 border border-slate-800 text-[10px] font-bold transition-colors cursor-pointer"
                                >
                                  {th}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="font-bold text-slate-200 block mb-1">
                              🚐 단독 전용 차량 스펙
                            </label>
                            <input
                              type="text"
                              value={editingProduct.vehicleInfo || ''}
                              onChange={(e) => setEditingProduct(prev => prev ? { ...prev, vehicleInfo: e.target.value } : prev)}
                              placeholder="예: 16인승 최신형 리무진 단독 배차 (유류비, 기사비 일체 포함)"
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white"
                            />
                          </div>
                        </div>

                        {/* Guide Info */}
                        <div>
                          <label className="font-bold text-slate-200 block mb-1">
                            🎙️ 한국어 전문 가이드 안내
                          </label>
                          <input
                            type="text"
                            value={editingProduct.guideInfo || ''}
                            onChange={(e) => setEditingProduct(prev => prev ? { ...prev, guideInfo: e.target.value } : prev)}
                            placeholder="예: 베트남 관광청 라이선스 한국어 전담 가이드 전 일정 풀케어"
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white"
                          />
                        </div>

                        {/* Highlights List */}
                        <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                          <div className="flex items-center justify-between">
                            <label className="font-bold text-amber-300 block text-xs">
                              🌟 핵심 랜드마크 & 관광지 하이라이트
                            </label>
                            <span className="text-[10px] text-slate-400">
                              도시별 추천 랜드마크를 클릭하면 바로 추가됩니다
                            </span>
                          </div>

                          {/* Fast Landmark Chips based on Current City */}
                          <div className="flex flex-wrap gap-1 pb-1">
                            {(CITY_LANDMARK_PRESETS[editingProduct.city] || CITY_LANDMARK_PRESETS['다낭'] || []).map((landmark, lIdx) => {
                              const isAdded = (editingProduct.highlights || []).includes(landmark);
                              return (
                                <button
                                  key={lIdx}
                                  type="button"
                                  onClick={() => {
                                    setEditingProduct(prev => {
                                      if (!prev) return prev;
                                      const cur = prev.highlights || [];
                                      const next = isAdded ? cur.filter(h => h !== landmark) : [...cur, landmark];
                                      return { ...prev, highlights: next };
                                    });
                                  }}
                                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                                    isAdded
                                      ? 'bg-amber-400 text-slate-950 font-black'
                                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-750'
                                  }`}
                                >
                                  <span>+ {landmark}</span>
                                  {isAdded && <span>✓</span>}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {(editingProduct.highlights || []).map((hl, hIdx) => (
                              <span key={hIdx} className="bg-slate-900 border border-slate-750 text-slate-200 px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5">
                                <span>📍 {hl}</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingProduct(prev => prev ? {
                                      ...prev,
                                      highlights: (prev.highlights || []).filter((_, i) => i !== hIdx)
                                    } : prev);
                                  }}
                                  className="text-slate-500 hover:text-rose-400 cursor-pointer"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>

                          <div className="flex gap-2 pt-2">
                            <input
                              type="text"
                              id="custom-highlight-input"
                              placeholder="관광지 이름 직접 입력 (예: 바나힐 골든브릿지, 호이안 올드타운) 후 Enter..."
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  const target = e.currentTarget;
                                  if (target.value.trim()) {
                                    setEditingProduct(prev => prev ? {
                                      ...prev,
                                      highlights: [...(prev.highlights || []), target.value.trim()]
                                    } : prev);
                                    target.value = '';
                                  }
                                }
                              }}
                              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 5: ITINERARY (DAY 1 ~ N)                                   */}
              {/* ============================================================= */}
              {editorTab === 'itinerary' && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Top Bar with Category Fast Presets */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                    <div>
                      <h4 className="font-black text-white text-base">일자별 상세 여행 일정표</h4>
                      <p className="text-xs text-slate-400">1일차부터 마지막 날까지 손님들이 경험할 일정과 식사, 호텔을 입력하세요.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {editingProduct.category === '골프투어' && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(prev => prev ? {
                              ...prev,
                              duration: '3박 4일',
                              itinerary: [
                                {
                                  day: 1,
                                  title: '다낭 공항 도착 ➔ VIP 전용차량 미팅 ➔ 5성 골프 리조트 체크인 & 휴식',
                                  description: '공항 도착 후 전담 기사 미팅. 전용 VIP 차량 탑승 후 골프 리조트 이동, 웰컴 드링크 및 체크인 후 클럽하우스 만찬.',
                                  meal: '조식: 기내식 | 중식: 현지식 | 석식: 리조트 특식 만찬',
                                  hotel: '5성급 쉐라톤 그랜드 다낭 리조트',
                                  vehicle: 'VIP 단독 전용 리무진',
                                  attractions: ['다낭 공항', '리조트 체크인', '환영 만찬']
                                },
                                {
                                  day: 2,
                                  title: '1차전: 다낭 BRG 골프클럽 18홀 라운딩 ➔ VIP 전신 마사지',
                                  description: '리조트 조식 후 골프장 이동. 오전 18홀 티오프 라운딩. 클럽하우스 중식 후 90분 피로회복 VIP 전신 마사지 및 해산물 디너.',
                                  meal: '조식: 호텔식 | 중식: 클럽하우스 | 석식: 특식 해산물 BBQ',
                                  hotel: '5성급 쉐라톤 그랜드 다낭 리조트',
                                  vehicle: 'VIP 단독 전용 리무진',
                                  attractions: ['BRG 골프클럽 (18홀)', 'VIP 전신 스파', '미케비치 씨푸드']
                                },
                                {
                                  day: 3,
                                  title: '2차전: 몽고메리 링크스 CC 18홀 라운딩 ➔ 호이안 야간 투어',
                                  description: '조식 후 몽고메리 링크스 18홀 라운딩. 라운딩 후 유네스코 고도 호이안 올드타운 이동하여 야경 감상 및 디너.',
                                  meal: '조식: 호텔식 | 중식: 클럽하우스 | 석식: 호이안 고급 베트남식',
                                  hotel: '5성급 쉐라톤 그랜드 다낭 리조트',
                                  vehicle: 'VIP 단독 전용 리무진',
                                  attractions: ['몽고메리 링크스 (18홀)', '호이안 올드타운', '소원배 유등']
                                },
                                {
                                  day: 4,
                                  title: '3차전: 바나힐스 GC 18홀 파이널 라운딩 ➔ 체크아웃 & 공항 샌딩',
                                  description: '체크아웃 후 바나힐스 18홀 마무리 라운딩. 샤워 및 환복 후 롯데마트 쇼핑 후 공항 샌딩.',
                                  meal: '조식: 호텔식 | 중식: 클럽하우스 | 석식: 한식 특식',
                                  hotel: '귀국 (기내박)',
                                  vehicle: 'VIP 단독 전용 리무진',
                                  attractions: ['바나힐스 GC (18홀)', '롯데마트 쇼핑', '공항 샌딩']
                                }
                              ]
                            } : prev);
                            showNotification('⛳ 골프 Stay & Play 3박 4일 54홀 일정이 불러와졌습니다.');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>3박 4일 54홀 골프일정 채우기</span>
                        </button>
                      )}

                      {editingProduct.category === '풀빌라' && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(prev => prev ? {
                              ...prev,
                              itinerary: [
                                {
                                  day: 1,
                                  title: '풀빌라 프라이빗 체크인 ➔ 웰컴 티 & 프라이빗 풀 수영 ➔ 야외 바비큐 파티',
                                  description: '체크인 후 전용 인피니티 풀에서 여유로운 수영 및 힐링. 저녁에는 야외 가든 테라스에서 가족/지인들과 프라이빗 BBQ 파티.',
                                  meal: '조식: - | 중식: 웰컴 과일 | 석식: 풀사이드 BBQ',
                                  hotel: '독채 프라이빗 풀빌라',
                                  vehicle: '전용 이동 차량',
                                  attractions: ['풀빌라 체크인', '인피니티 풀', '프라이빗 BBQ']
                                },
                                {
                                  day: 2,
                                  title: '플로팅 조식 ➔ 미케비치 해변 산책 ➔ 노래방 & 자쿠지 스파 힐링',
                                  description: '물 위에서 즐기는 인스타 감성 플로팅 조식. 해변 산책 후 빌라 내 노래방 음향 시설 및 자쿠지 사우나 힐링.',
                                  meal: '조식: 플로팅 조식 룸서비스 | 중식: 자유식 | 석식: 해산물 만찬',
                                  hotel: '독채 프라이빗 풀빌라',
                                  vehicle: '전용 이동 차량',
                                  attractions: ['플로팅 조식', '미케비치 해변', '전용 노래방 & 자쿠지']
                                },
                                {
                                  day: 3,
                                  title: '여유로운 모닝 커피 ➔ 체크아웃 ➔ 전용 차량 이동',
                                  description: '모닝 수영 및 커피 타임 후 11:00 체크아웃. 공항 또는 다음 여행지로 편안하게 이동.',
                                  meal: '조식: 빌라 조식 | 중식: 현지 미식 | 석식: -',
                                  hotel: '체크아웃',
                                  vehicle: '전용 이동 차량',
                                  attractions: ['모닝 수영', '체크아웃', '공항 이동']
                                }
                              ]
                            } : prev);
                            showNotification('🏰 풀빌라 힐링 휴양 일정이 불러와졌습니다.');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-teal-700/80 hover:bg-teal-600 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>풀빌라 힐링일정 채우기</span>
                        </button>
                      )}

                      {editingProduct.category !== '풀빌라' && editingProduct.category !== '골프투어' && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(prev => prev ? {
                              ...prev,
                              itinerary: [
                                {
                                  day: 1,
                                  title: '다낭 공항 도착 ➔ 전용차량 미팅 ➔ 호텔 체크인 & 미케비치 산책',
                                  description: '공항 도착 후 전담 기사 미팅. 전용 차량으로 숙소 이동 및 자유 휴식 후 미케비치 카페거리 탐방.',
                                  meal: '조식: 기내식 | 중식: 현지 쌀국수 | 석식: 자유식',
                                  hotel: '5성급 쉐라톤 다낭 또는 동급',
                                  vehicle: '16인승 단독 전용 차량',
                                  attractions: ['다낭 공항', '미케비치', '호텔 체크인']
                                },
                                {
                                  day: 2,
                                  title: '바나힐 국립공원 케이블카 & 골든브릿지 손동상 ➔ 야시장',
                                  description: '세계 최장 케이블카 탑승 후 테마파크 자유 관광 및 프랑스 마을 산책, 저녁 선짜 야시장 미식 탐방.',
                                  meal: '조식: 호텔식 | 중식: 바나힐 뷔페 | 석식: 칠리크랩 씨푸드',
                                  hotel: '5성급 쉐라톤 다낭',
                                  vehicle: '16인승 단독 전용 차량',
                                  attractions: ['바나힐', '골든브릿지', '선짜 야시장']
                                },
                                {
                                  day: 3,
                                  title: '호이안 유네스코 올드타운 ➔ 투본강 소원배 유등 띄우기',
                                  description: '유서 깊은 고도 호이안 탐방. 풍등이 가득한 전통 거리 산책 및 야간 소원배 탑승, 야시장 쇼핑.',
                                  meal: '조식: 호텔식 | 중식: 호이안 전통 반미/화이트로즈 | 석식: 특식 모닝글로리',
                                  hotel: '5성급 쉐라톤 다낭',
                                  vehicle: '16인승 단독 전용 차량',
                                  attractions: ['호이안 올드타운', '투본강 소원배', '풍등 거리']
                                },
                                {
                                  day: 4,
                                  title: '오행산 마블마운틴 ➔ 롯데마트 쇼핑 & 힐링 스파 ➔ 공항 샌딩',
                                  description: '체크아웃 후 오행산 동굴 탐방, 롯데마트 기념품 쇼핑 및 90분 VIP 아로마 스파 마사지 후 공항 샌딩.',
                                  meal: '조식: 호텔식 | 중식: 현지 미식 | 석식: 공항식',
                                  hotel: '기내박 또는 귀국',
                                  vehicle: '16인승 단독 전용 차량',
                                  attractions: ['오행산', '롯데마트', '프리미엄 스파']
                                }
                              ]
                            } : prev);
                            showNotification('🏝️ 자유여행 대표 일정이 불러와졌습니다.');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>추천 대표일정 채우기</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          const cur = editingProduct.itinerary || [];
                          const nextDay = cur.length + 1;
                          const newDay: ItineraryDay = {
                            day: nextDay,
                            title: `${nextDay}일차 대표 일정 타이틀`,
                            description: '상세 관광 일정 및 활동 내용을 입력하세요.',
                            meal: '조식: 호텔식 | 중식: 현지식 | 석식: 특식',
                            hotel: '5성급 특급 호텔',
                            vehicle: '단독 전용 차량'
                          };
                          setEditingProduct(prev => prev ? { ...prev, itinerary: [...cur, newDay] } : prev);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ 다음 일차 추가</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {(editingProduct.itinerary || []).map((dayItem, dIdx) => (
                      <div key={dIdx} className="bg-slate-950 p-5 rounded-3xl border border-slate-800 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <span className="font-black text-amber-400 bg-amber-400/10 px-3 py-1 rounded-xl text-xs border border-amber-400/20">
                            {dayItem.day}일차 일정
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              const filtered = (editingProduct.itinerary || []).filter((_, i) => i !== dIdx);
                              const reIndexed = filtered.map((item, i) => ({ ...item, day: i + 1 }));
                              setEditingProduct(prev => prev ? { ...prev, itinerary: reIndexed } : prev);
                            }}
                            className="text-rose-400 hover:text-rose-300 text-xs font-bold cursor-pointer"
                          >
                            일정 삭제
                          </button>
                        </div>

                        {/* Title */}
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-slate-400">일정 제목 (동선 요약)</label>
                          <input
                            type="text"
                            value={dayItem.title}
                            onChange={(e) => {
                              const v = e.target.value;
                              setEditingProduct(prev => {
                                if (!prev) return prev;
                                const updated = [...(prev.itinerary || [])];
                                updated[dIdx] = { ...updated[dIdx], title: v };
                                return { ...prev, itinerary: updated };
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold text-xs"
                          />
                        </div>

                        {/* Description */}
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-slate-400">상세 동선 및 활동 설명</label>
                          <textarea
                            rows={3}
                            value={dayItem.description}
                            onChange={(e) => {
                              const v = e.target.value;
                              setEditingProduct(prev => {
                                if (!prev) return prev;
                                const updated = [...(prev.itinerary || [])];
                                updated[dIdx] = { ...updated[dIdx], description: v };
                                return { ...prev, itinerary: updated };
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white text-xs leading-relaxed"
                          />
                        </div>

                        {/* Meal, Hotel & Vehicle */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                          <div>
                            <label className="text-[11px] font-bold text-slate-400">식사 정보 (조/중/석식)</label>
                            <input
                              type="text"
                              value={dayItem.meal || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => {
                                  if (!prev) return prev;
                                  const updated = [...(prev.itinerary || [])];
                                  updated[dIdx] = { ...updated[dIdx], meal: v };
                                  return { ...prev, itinerary: updated };
                                });
                              }}
                              placeholder="조식: 호텔식 | 중식: 현지식 | 석식: 특식"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-slate-400">숙소 호텔/풀빌라 명</label>
                            <input
                              type="text"
                              value={dayItem.hotel || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => {
                                  if (!prev) return prev;
                                  const updated = [...(prev.itinerary || [])];
                                  updated[dIdx] = { ...updated[dIdx], hotel: v };
                                  return { ...prev, itinerary: updated };
                                });
                              }}
                              placeholder="5성급 쉐라톤 다낭 리조트"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-slate-400">이동 차량 수단</label>
                            <input
                              type="text"
                              value={dayItem.vehicle || ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                setEditingProduct(prev => {
                                  if (!prev) return prev;
                                  const updated = [...(prev.itinerary || [])];
                                  updated[dIdx] = { ...updated[dIdx], vehicle: v };
                                  return { ...prev, itinerary: updated };
                                });
                              }}
                              placeholder="16인승 단독 전용 리무진"
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 6: INCLUDED / EXCLUDED & DESCRIPTION                      */}
              {/* ============================================================= */}
              {editorTab === 'terms' && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Category-Specific Included / Excluded Fast Loader */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-black text-white text-xs">✨ 표준 포함 / 불포함 1클릭 불러오기</h4>
                      <p className="text-[11px] text-slate-400">현재 상품 종류에 최적화된 포함/불포함 항목을 자동으로 채웁니다.</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(prev => prev ? {
                            ...prev,
                            included: [...FREE_TOUR_INCLUDED],
                            excluded: [...FREE_TOUR_EXCLUDED]
                          } : prev);
                          showNotification('🏝️ 자유여행/패키지 표준 포함·불포함 항목이 적용되었습니다.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black hover:bg-amber-500 hover:text-slate-950 cursor-pointer"
                      >
                        🏝️ 자유여행 표준 불러오기
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(prev => prev ? {
                            ...prev,
                            included: [...GOLF_INCLUDED],
                            excluded: [...GOLF_EXCLUDED]
                          } : prev);
                          showNotification('⛳ 골프투어 Stay & Play 표준 포함·불포함 항목이 적용되었습니다.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black hover:bg-emerald-500 hover:text-white cursor-pointer"
                      >
                        ⛳ 골프투어 표준 불러오기
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(prev => prev ? {
                            ...prev,
                            included: [...VILLA_INCLUDED],
                            excluded: [...VILLA_EXCLUDED]
                          } : prev);
                          showNotification('🏰 풀빌라 에어비앤비 표준 포함·불포함 항목이 적용되었습니다.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-black hover:bg-teal-500 hover:text-white cursor-pointer"
                      >
                        🏰 풀빌라 표준 불러오기
                      </button>
                    </div>
                  </div>

                  {/* Included Items */}
                  <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-emerald-400 text-sm flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>포함 사항 (Included)</span>
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {(editingProduct.included || []).map((inc, iIdx) => (
                        <div key={iIdx} className="flex items-center gap-2">
                          <span className="text-emerald-400 font-bold">•</span>
                          <input
                            type="text"
                            value={inc}
                            onChange={(e) => {
                              const v = e.target.value;
                              setEditingProduct(prev => {
                                if (!prev) return prev;
                                const updated = [...(prev.included || [])];
                                updated[iIdx] = v;
                                return { ...prev, included: updated };
                              });
                            }}
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? {
                                ...prev,
                                included: (prev.included || []).filter((_, i) => i !== iIdx)
                              } : prev);
                            }}
                            className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={customIncludedInput}
                        onChange={(e) => setCustomIncludedInput(e.target.value)}
                        placeholder="포함 항목 직접 추가..."
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (customIncludedInput.trim()) {
                            setEditingProduct(prev => prev ? {
                              ...prev,
                              included: [...(prev.included || []), customIncludedInput.trim()]
                            } : prev);
                            setCustomIncludedInput('');
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                      >
                        추가
                      </button>
                    </div>
                  </div>

                  {/* Excluded Items */}
                  <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-rose-400 text-sm flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" />
                        <span>불포함 사항 (Excluded)</span>
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {(editingProduct.excluded || []).map((exc, eIdx) => (
                        <div key={eIdx} className="flex items-center gap-2">
                          <span className="text-rose-400 font-bold">•</span>
                          <input
                            type="text"
                            value={exc}
                            onChange={(e) => {
                              const v = e.target.value;
                              setEditingProduct(prev => {
                                if (!prev) return prev;
                                const updated = [...(prev.excluded || [])];
                                updated[eIdx] = v;
                                return { ...prev, excluded: updated };
                              });
                            }}
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(prev => prev ? {
                                ...prev,
                                excluded: (prev.excluded || []).filter((_, i) => i !== eIdx)
                              } : prev);
                            }}
                            className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={customExcludedInput}
                        onChange={(e) => setCustomExcludedInput(e.target.value)}
                        placeholder="불포함 항목 직접 추가..."
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (customExcludedInput.trim()) {
                            setEditingProduct(prev => prev ? {
                              ...prev,
                              excluded: [...(prev.excluded || []), customExcludedInput.trim()]
                            } : prev);
                            setCustomExcludedInput('');
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer"
                      >
                        추가
                      </button>
                    </div>
                  </div>

                  {/* Full Description */}
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-300 block">
                      상품 상세 소개 및 스토리텔링
                    </label>
                    <textarea
                      rows={5}
                      value={editingProduct.description}
                      onChange={(e) => setEditingProduct(prev => prev ? { ...prev, description: e.target.value } : prev)}
                      placeholder="상품의 특별한 매력과 장점을 자유롭게 작성하세요..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-2xl p-4 text-white text-xs sm:text-sm leading-relaxed"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Action Footer */}
            <div className="bg-slate-950 px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <span className="text-[11px] sm:text-xs text-slate-400 hidden sm:inline">
                💡 저장을 누르면 손님 화면에 즉시 반영되며 서버와 브라우저에 영구 저장됩니다.
              </span>

              <div className="flex items-center justify-end gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleSaveProductChanges}
                  disabled={isSavingProduct || isUploadingImages}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {isSavingProduct ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>저장 중...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>상품 저장 완료</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* QUICK MAIN PHOTO SELECTOR & UPLOAD MODAL (1-Click Change from List)     */}
      {/* ========================================================================= */}
      {quickPhotoProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border-2 border-amber-400/80 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-scaleUp">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0 shadow">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-white text-base truncate flex items-center gap-2">
                    <span>👑 대표 메인 사진 즉시 교체</span>
                    <span className="text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/30">
                      총 {(quickPhotoProduct.additionalImages?.length || 0) + (quickPhotoProduct.imageUrl ? 1 : 0)}장
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 truncate">
                    상품: <span className="text-slate-200 font-bold">{quickPhotoProduct.title}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setQuickPhotoProduct(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
              
              {/* Top Banner: Instructions & Direct Upload */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <div>
                  <h4 className="font-black text-amber-300 text-sm flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>원하는 사진을 클릭하면 1초 만에 대표 사진으로 교체 & 저장됩니다!</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    기기에 있는 새로운 사진을 즉시 올려서 대표 사진으로 지정할 수도 있습니다.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    type="file"
                    ref={quickPhotoUploadRef}
                    onChange={handleQuickUploadMainPhoto}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => quickPhotoUploadRef.current?.click()}
                    disabled={isQuickPhotoSaving}
                    className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-xs flex items-center gap-2 shadow-lg cursor-pointer transition-all disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4" />
                    <span>📁 내 기기에서 새 대표 사진 올리기</span>
                  </button>
                </div>
              </div>

              {isQuickPhotoSaving && (
                <div className="p-3 bg-amber-400/10 border border-amber-400/40 rounded-2xl flex items-center justify-center gap-2 animate-pulse">
                  <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                  <span className="text-xs font-black text-amber-300">
                    {uploadProgressText || '대표 사진을 교체하고 영구 저장하는 중입니다...'}
                  </span>
                </div>
              )}

              {/* Photos Grid */}
              <div className="space-y-3">
                <span className="font-bold text-slate-300 block text-xs">
                  📸 아래 등록된 사진 목록에서 대표 사진으로 사용할 사진을 클릭하세요:
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {/* Current Main Photo */}
                  {quickPhotoProduct.imageUrl && (
                    <div className="relative rounded-2xl overflow-hidden bg-slate-950 border-3 border-amber-400 aspect-video shadow-xl ring-2 ring-amber-400/30">
                      <img
                        src={quickPhotoProduct.imageUrl}
                        alt="현재 대표 사진"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow flex items-center gap-1">
                        <Star className="w-3 h-3 fill-slate-950" />
                        <span>👑 현재 대표 사진</span>
                      </div>
                      <div className="absolute bottom-2 inset-x-2 bg-slate-950/90 text-amber-300 text-[11px] font-black py-1 px-2 rounded-lg text-center backdrop-blur-xs border border-amber-400/30">
                        ✓ 메인에 노출 중
                      </div>
                    </div>
                  )}

                  {/* Registered Additional Images */}
                  {(quickPhotoProduct.additionalImages || []).map((imgUrl, idx) => {
                    const isSelected = quickPhotoProduct.imageUrl === imgUrl;
                    if (isSelected) return null;

                    return (
                      <div
                        key={idx}
                        onClick={() => handleQuickSetMainPhoto(quickPhotoProduct, imgUrl)}
                        className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-700 hover:border-amber-400 aspect-video group cursor-pointer shadow-md transition-all hover:scale-[1.02]"
                      >
                        <img
                          src={imgUrl}
                          alt={`사진 ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <span className="absolute top-2 right-2 bg-black/70 text-slate-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                          #{idx + 1}
                        </span>

                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2 text-center">
                          <button
                            type="button"
                            disabled={isQuickPhotoSaving}
                            className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1 shadow-lg cursor-pointer"
                          >
                            <Star className="w-3.5 h-3.5 fill-slate-950" />
                            <span>대표 사진으로 지정</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-950 px-5 py-3 border-t border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-xs text-slate-400">
                선택한 즉시 화면과 데이터베이스에 저장됩니다.
              </span>
              <button
                type="button"
                onClick={() => setQuickPhotoProduct(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                닫기
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Admin Password Change Modal (mounted outside sticky header so fixed overlay is never clipped) */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl text-slate-100 my-auto">
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">관리자 비밀번호 변경</h3>
                  <p className="text-[11px] text-slate-400">새로운 비밀번호로 변경하면 이전 로그인 세션이 만료됩니다</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPasswordModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!canChangeAdminPasswordInApp() ? (
              <div className="p-6 space-y-4 text-xs text-slate-300 leading-relaxed">
                <p>
                  현재 관리자 비밀번호는 서버 환경변수(<strong>ADMIN_PASSWORD</strong>)로 보호되고 있습니다.
                </p>
                <p className="text-slate-400">
                  비밀번호를 변경하려면 호스팅 환경(Cloudflare Workers Secrets 또는 서버 설정)의 <code className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">ADMIN_PASSWORD</code> 값을 수정해 주세요.
                </p>
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer"
                >
                  닫기
                </button>
              </div>
            ) : (
              <form onSubmit={handleChangePasswordSubmit} autoComplete="off" className="p-6 space-y-3.5">
                <div className="space-y-1">
                  <label htmlFor="admin-change-current-pw" className="text-xs font-bold text-slate-300 block">현재 비밀번호</label>
                  <input
                    id="admin-change-current-pw"
                    type="password"
                    required
                    autoComplete="off"
                    value={currentPasswordInput}
                    onChange={(e) => {
                      setCurrentPasswordInput(e.target.value);
                      setPasswordModalError('');
                    }}
                    placeholder="현재 관리자 비밀번호 입력"
                    className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="admin-change-new-pw" className="text-xs font-bold text-slate-300 block">새 비밀번호 (8자 이상)</label>
                  <input
                    id="admin-change-new-pw"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="off"
                    value={newPasswordInput}
                    onChange={(e) => {
                      setNewPasswordInput(e.target.value);
                      setPasswordModalError('');
                    }}
                    placeholder="영문·숫자·특수문자 조합 8자 이상"
                    className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="admin-change-confirm-pw" className="text-xs font-bold text-slate-300 block">새 비밀번호 확인</label>
                  <input
                    id="admin-change-confirm-pw"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="off"
                    value={confirmNewPasswordInput}
                    onChange={(e) => {
                      setConfirmNewPasswordInput(e.target.value);
                      setPasswordModalError('');
                    }}
                    placeholder="새 비밀번호를 한 번 더 입력"
                    className={`w-full bg-slate-950 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-hidden ${
                      confirmNewPasswordInput.length > 0 && newPasswordInput === confirmNewPasswordInput
                        ? 'border-emerald-500 focus:border-emerald-400'
                        : confirmNewPasswordInput.length > 0
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-slate-700 focus:border-amber-400'
                    }`}
                  />
                  {confirmNewPasswordInput.length > 0 && newPasswordInput === confirmNewPasswordInput && (
                    <p className="text-[11px] font-bold text-emerald-400">비밀번호가 일치합니다.</p>
                  )}
                  {confirmNewPasswordInput.length > 0 && newPasswordInput !== confirmNewPasswordInput && (
                    <p className="text-[11px] font-bold text-rose-400">새 비밀번호 확인이 일치하지 않습니다.</p>
                  )}
                </div>
                {passwordModalError && (
                  <p className="text-xs font-bold text-rose-400">{passwordModalError}</p>
                )}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPasswordModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    disabled={isChangingPassword}
                    className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    {isChangingPassword ? '변경 중...' : '비밀번호 변경'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

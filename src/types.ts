export type Region = '전체' | '북부' | '중부' | '남부';

export type City =
  | '전체'
  // 북부
  | '하노이'
  | '사파'
  | '하롱베이'
  | '닌빈'
  | '하장'
  | '까오방'
  // 중부
  | '다낭'
  | '호이안'
  | '후에'
  | '꾸이년'
  | '퐁냐/광빈'
  | '나트랑'
  // 남부
  | '호치민'
  | '푸꾸옥'
  | '달랏'
  | '무이네'
  | '붕따우';

export type Category = '풀빌라' | '골프투어' | '추천패키지' | '자유여행';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meal?: string;
  hotel?: string;
  vehicle?: string;
  attractions?: string[];
}

export interface GolfCourseDetail {
  name: string;
  designer?: string;
  holes: number;
  description: string;
  difficulty?: string;
  location?: string;
  grassType?: string;
  facilities?: string[];
  websiteUrl?: string;
  officialWebsiteUrl?: string;
}

export interface VillaSpecs {
  villaName?: string;
  structureDescription?: string;
  bedrooms: number;
  bathrooms?: number;
  beds?: number | string;
  maxOccupancy: number;
  standardOccupancy?: number;
  privatePool: boolean;
  oceanView: boolean;
  areaSqm?: number;
  areaPyeong?: number;
  floors?: number;
  address?: string;
  googleMapUrl?: string;
  airbnbUrl?: string;
  amenities?: string[];
  features?: string[];
  checkInTime?: string;
  checkOutTime?: string;
  houseRules?: string[];
  securityDeposit?: string;
  cleaningFeeIncluded?: boolean;
  breakfastIncluded?: boolean;
  hostLanguage?: string;
}

export interface GolfSpecs {
  holes: number;
  totalRounds?: number;
  stayAndPlayHotel?: string;
  hotelRoomType?: string;
  distanceInfo?: string;
  greenFeeIncluded: boolean;
  caddieFeeIncluded: boolean;
  cartIncluded?: boolean;
  caddieTipInfo?: string;
  golfCourseNames: string[];
  courseDetails?: GolfCourseDetail[];
  websiteUrl?: string;
  officialWebsiteUrl?: string;
}

export interface CostBreakdownItem {
  category: string;
  dayOrScope: string;
  itemName: string;
  basis: string;
  unitPriceVND: number;
  unitPriceKRW: number;
  quantityOrShare: string;
  perPersonVND: number;
  perPersonKRW: number;
  note?: string;
}

export interface CostBreakdownGroupTier {
  paxLabel: string;
  vehicleType: string;
  perPersonVND: number;
  perPersonKRW: number;
  note: string;
}

export interface TourCostBreakdown {
  baseCondition: string;
  exchangeRateBasis: number; // KRW per 100 VND base rate (e.g. 5.14)
  totalPerPersonVND: number;
  totalPerPersonKRW: number;
  excelFileName: string;
  items: CostBreakdownItem[];
  groupTiers?: CostBreakdownGroupTier[];
}

export interface Product {
  id: string;
  title: string;
  subTitle: string;
  category: Category;
  region: Region;
  city: City;
  priceKRW: number;
  priceVND?: number;
  duration: string;
  imageUrl: string;
  additionalImages?: string[];
  galleryImages?: string[];
  rating: number;
  reviewCount: number;
  isPopular?: boolean;
  isHotDeal?: boolean;
  discountPercent?: number;
  departureCities: string[];
  tags: string[];
  description: string;
  included: string[];
  excluded: string[];
  itinerary?: ItineraryDay[];
  villaSpecs?: VillaSpecs;
  golfSpecs?: GolfSpecs;
  highlights?: string[];
  vehicleInfo?: string;
  guideInfo?: string;
  travelTheme?: string;
  address?: string;
  googleMapUrl?: string;
  airbnbUrl?: string;
  websiteUrl?: string;
  officialWebsiteUrl?: string;
  externalBookingUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConsultationRequest {
  id: string;
  userName: string;
  userPhone: string;
  kakaoId?: string;
  productId?: string;
  productTitle?: string;
  regionPreference?: string;
  categoryPreference?: string;
  startDate?: string;
  travelerCount: {
    adult: number;
    child: number;
  };
  message: string;
  status: 'pending' | 'in_progress' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface TravelQuizAnswers {
  companion: string;
  style: Category | '상관없음';
  region: Region | '상관없음';
  duration: string;
  budgetPerPerson: number;
}

export type VisitorAction = 'page_view' | 'kakao_click' | 'phone_click' | 'inquiry_submit' | 'product_view' | 'tab_change';

export interface VisitorLog {
  id: string;
  timestamp: string;
  date: string;
  hour: number;
  page: string;
  action: VisitorAction;
  productId?: string;
  productTitle?: string;
  device: 'mobile' | 'desktop' | 'tablet';
  browser: string;
  os: string;
  referrer: string;
  sessionId: string;
  ip?: string;
}

export interface DailyVisitorStat {
  date: string;
  uv: number;
  pv: number;
  kakaoClicks: number;
  phoneClicks: number;
  inquiries: number;
}

export interface AnalyticsSummary {
  todayUV: number;
  todayPV: number;
  yesterdayUV: number;
  yesterdayPV: number;
  thisMonthUV: number;
  totalUV: number;
  totalPV: number;
  totalKakaoClicks: number;
  totalPhoneClicks: number;
  totalInquiries: number;
  dailyStats: DailyVisitorStat[];
  hourlyDistribution: number[];
  deviceBreakdown: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  referrerBreakdown: Record<string, number>;
  popularPages: { page: string; views: number }[];
  popularProducts: { productId: string; title: string; views: number }[];
  recentLogs: VisitorLog[];
}

export interface FlightInfo {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode?: string;
  type: 'arrival' | 'departure';
  airportCode: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  scheduledTime: string;
  estimatedTime?: string;
  status: '정상' | '도착' | '지연' | '탑승중' | '출발' | '결항';
  statusEn: string;
  terminal?: string;
  gate?: string;
  carousel?: string;
  aircraft?: string;
  isKoreaRoute: boolean;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface LiveFlightResponse {
  success: boolean;
  sourceMode?: 'live' | 'schedule';
  notice?: string;
  airportCode: string;
  airportNameKo: string;
  airportNameEn: string;
  city: string;
  type: 'arrival' | 'departure';
  updatedAt: string;
  advisory?: string;
  searchQueries?: string[];
  groundingSources?: GroundingSource[];
  flights: FlightInfo[];
}

import React from 'react';
import { Product } from '../types';
import { Star, MapPin, Calendar, CheckCircle2, ArrowRight, MessageCircle, Send, ShieldCheck, Users, Waves, Sparkles, Globe, ExternalLink } from 'lucide-react';
import { ExchangeRates, getCashBuyKRWPrice } from '../lib/exchangeRate';
import { getKakaoDirectLink, handleOpenKakaoTalkDirect } from '../constants';
import { getDisplayProductImage, getProductFallbackImage } from '../lib/imageFallback';
import { resolveGolfOfficialWebsite, getGolfWebsiteDomain } from '../lib/golfWebsites';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  exchangeRates?: ExchangeRates;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  exchangeRates,
}) => {
  const displaySubtitle = product.subTitle || product.description || '';
  const subImages = product.additionalImages || [];
  const subImagesCount = subImages.filter(Boolean).length;
  const cardImageUrl = getDisplayProductImage(product);
  const fallbackUrl = getProductFallbackImage(product.category, product.city);

  // Real-time calculated KRW strictly using base exchange rate (매매기준율) from VND
  const displayKRW = getCashBuyKRWPrice(product, exchangeRates);

  const hasKoreanGuide = product.included?.some(i => i.includes('한국어')) || product.tags?.some(t => t.includes('한국어'));
  const isStayAndPlay =
    product.category === '골프투어' &&
    (Boolean(product.golfSpecs?.stayAndPlayHotel) || product.travelTheme === '스테이 앤 플레이');
  const golfOfficialUrl =
    product.category === '골프투어' ? resolveGolfOfficialWebsite(product) : undefined;
  const golfCourseCount = product.golfSpecs?.courseDetails?.length || product.golfSpecs?.golfCourseNames?.length || 1;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Image Container with Badges */}
      <div 
        className="relative aspect-[16/10] overflow-hidden bg-slate-900 cursor-pointer" 
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={cardImageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (target.src !== fallbackUrl) {
              target.src = fallbackUrl;
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-70 pointer-events-none" />

        {/* Region & City Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-xs font-bold border border-white/20">
          <MapPin className="w-3 h-3 text-emerald-400" />
          <span>{product.region}</span>
          <span className="text-slate-400">•</span>
          <span className="text-emerald-300">{product.city}</span>
        </div>

        {/* Category & Status Sticker */}
        <div className="absolute top-3 right-3 flex flex-wrap items-center justify-end gap-1">
          {product.city === '다낭' && product.category === '풀빌라' && (
            <span className="bg-teal-600 text-white font-black text-[10px] px-2 py-0.5 rounded shadow-sm border border-teal-300/40">
              💎 대표 직영 풀빌라
            </span>
          )}
          {product.isHotDeal && (
            <span className="bg-rose-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded shadow-sm animate-pulse">
              🔥 초특가
            </span>
          )}
          {product.isPopular && (
            <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded shadow-sm">
              👑 베스트
            </span>
          )}
          {isStayAndPlay && (
            <span className="bg-slate-950/90 backdrop-blur-md text-amber-300 font-extrabold text-[10px] px-2 py-0.5 rounded border border-amber-300/40">
              Stay &amp; Play
            </span>
          )}
          <span className="bg-emerald-700/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {product.category}
          </span>
        </div>

        {/* Korean Guide Badge if applicable */}
        {hasKoreanGuide && (
          <div className="absolute bottom-3 left-3 bg-emerald-600/95 backdrop-blur-md text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
            <ShieldCheck className="w-3 h-3 text-emerald-200" />
            <span>한국어 전담 가이드</span>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-md text-slate-900 text-xs font-bold px-2 py-0.5 rounded-md shadow-xs">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{(product.rating || 5.0).toFixed(1)}</span>
          <span className="text-[10px] text-slate-500">({product.reviewCount || 12})</span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {product.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100"
                >
                  #{tag.replace(/^#/, '')}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 
            onClick={() => onSelectProduct(product)}
            className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2 cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Subtitle */}
          {displaySubtitle && (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {displaySubtitle}
            </p>
          )}

          {/* Villa Specific Spec Badges */}
          {product.villaSpecs && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-teal-800 font-semibold bg-teal-50/70 p-2 rounded-xl border border-teal-100">
              <span className="flex items-center gap-1">
                🏰 객실 {product.villaSpecs.bedrooms}실
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                최대 {product.villaSpecs.maxOccupancy}인
              </span>
              {product.villaSpecs.privatePool && (
                <>
                  <span>•</span>
                  <span className="text-emerald-700 flex items-center gap-1">
                    <Waves className="w-3 h-3" />
                    단독 풀장
                  </span>
                </>
              )}
            </div>
          )}

          {/* Golf Specific Spec Summary */}
          {product.golfSpecs && (
            <div className="space-y-1.5 pt-1 text-[11px] font-semibold bg-emerald-50/70 text-emerald-950 p-2.5 rounded-xl border border-emerald-200/70">
              {isStayAndPlay && product.golfSpecs.stayAndPlayHotel ? (
                <>
                  <div className="truncate font-bold text-slate-900">
                    🏨 {product.golfSpecs.stayAndPlayHotel}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-emerald-800">
                    <span>⛳ {product.golfSpecs.holes}홀 라운딩</span>
                    <span className="text-emerald-300">•</span>
                    <span>그린피·캐디·카트 포함</span>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-slate-900">⛳ {product.golfSpecs.holes}홀 올인</span>
                  <span className="text-emerald-300">•</span>
                  <span className="text-emerald-800">1인1캐디 + 2인1카트</span>
                </div>
              )}
              {golfOfficialUrl && (
                <a
                  href={golfOfficialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-teal-800 hover:text-teal-950 bg-white hover:bg-teal-50 border border-emerald-200/90 px-2 py-0.5 rounded-md transition-colors w-fit max-w-full"
                  title={`${getGolfWebsiteDomain(golfOfficialUrl)} 공식 홈페이지 새 창으로 열기`}
                >
                  <Globe className="w-3 h-3 text-teal-600 shrink-0" />
                  <span className="truncate">
                    {golfCourseCount > 1 ? '대표 골프장 공식 홈페이지' : '골프장 공식 홈페이지'}
                  </span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60 shrink-0" />
                </a>
              )}
            </div>
          )}

          {/* Included preview */}
          {product.included && product.included.length > 0 && !product.villaSpecs && !product.golfSpecs && (
            <div className="space-y-1 pt-1">
              {product.included.slice(0, 2).map((inc, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{inc}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pricing & 2 Main Action Buttons: [자세히 보기] & [예약문의] */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <div className="text-xs text-slate-400 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{product.duration}</span>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-500 font-medium">
                {product.category === '풀빌라'
                  ? '1박 기준 · 매매기준율'
                  : isStayAndPlay
                    ? '스테이&플레이 1인 · 매매기준율'
                    : product.category === '골프투어'
                      ? '18홀 올인 1인 · 매매기준율'
                      : '1인 예상 경비 · 매매기준율'}
              </div>
              <div className="text-lg font-black text-slate-900 tabular-nums">
                {displayKRW > 0 ? (
                  <>
                    <span className="text-emerald-700">{displayKRW.toLocaleString()}</span>
                    <span className="text-xs font-bold ml-0.5 text-slate-700">원</span>
                  </>
                ) : (
                  <div className="flex items-center justify-end">
                    <span className="text-sm font-black text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md shadow-2xs">
                      가격 문의
                    </span>
                  </div>
                )}
              </div>
              {displayKRW <= 0 && (
                <div className="text-[10px] text-slate-500 font-medium">
                  맞춤 일정 및 견적 상담 문의
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={getKakaoDirectLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenKakaoTalkDirect}
              className="w-full py-2.5 rounded-xl bg-[#FEE500] hover:bg-[#FDD800] text-[#191919] font-extrabold text-xs flex items-center justify-center gap-1 shadow-xs transition-transform active:scale-95 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>카톡 1:1 상담</span>
            </a>
            <button
              onClick={() => onSelectProduct(product)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-1 shadow-xs transition-transform active:scale-95 cursor-pointer"
            >
              <span>자세히 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

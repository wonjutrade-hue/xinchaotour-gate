import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { 
  X, 
  MapPin, 
  Calendar, 
  Star, 
  Check, 
  XCircle, 
  Clock, 
  Utensils, 
  Hotel, 
  MessageCircle, 
  ShieldCheck, 
  Share2,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Maximize2,
  Grid,
  Layers,
  Camera,
  Phone,
  CheckCircle2,
  Users,
  Award,
  ThumbsUp,
  Copy,
  Link2,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { ExchangeRates, calculateKRWFromVND } from '../lib/exchangeRate';
import { COMPANY_INFO } from '../data/companyInfo';
import { DEFAULT_KAKAO_LINK, handleOpenKakaoTalkDirect } from '../constants';
import { getProductFallbackImage, getDestinationPhotoPool } from '../lib/imageFallback';
import { downloadTourEstimateExcel } from '../lib/tourEstimateExcel';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenConsultation: (prod?: Product) => void;
  exchangeRates?: ExchangeRates;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenConsultation,
  exchangeRates
}) => {
  if (!product) return null;

  const [activeTab, setActiveTab] = useState<'itinerary' | 'inclusion' | 'terms'>('itinerary');
  const [currentImgIndex, setCurrentImgIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxMode, setLightboxMode] = useState<'slide' | 'grid'>('slide');
  const [copyFeedback, setCopyFeedback] = useState<boolean>(false);

  // Scroll to top on opening product
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const detailContainer = document.getElementById('product-detail-fullpage');
    if (detailContainer) {
      detailContainer.scrollTop = 0;
    }
  }, [product.id]);

  // Back button and ESC listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLightboxOpen) {
        if (e.key === 'Escape') setIsLightboxOpen(false);
      } else {
        if (e.key === 'Escape') onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, onClose]);

  const subImages = product.additionalImages || (product as any).galleryImages || (product as any).images || [];
  const rawImages = [product.imageUrl, ...subImages].filter((img): img is string => Boolean(img && img.trim().length > 0 && img !== 'VILLA_PHOTO_DATA'));
  const fallbackImg = getProductFallbackImage(product.category, product.city);
  let allImages = rawImages.length > 0 ? Array.from(new Set(rawImages)) : [fallbackImg];
  if (allImages.length < 6) {
    const pool = getDestinationPhotoPool(product.category, product.city);
    allImages = Array.from(new Set([...allImages, ...pool]));
  }

  const validIndex = currentImgIndex >= 0 && currentImgIndex < allImages.length ? currentImgIndex : 0;
  const currentPhoto = allImages[validIndex] || fallbackImg;

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    if (!target.dataset.fallbackApplied) {
      target.dataset.fallbackApplied = 'true';
      target.src = fallbackImg;
    }
  };

  const handleOpenPhotoTour = (startIndex: number = 0, mode: 'slide' | 'grid' = 'slide') => {
    setCurrentImgIndex(startIndex);
    setLightboxMode(mode);
    setIsLightboxOpen(true);
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (allImages.length <= 1) return;
    setCurrentImgIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (allImages.length <= 1) return;
    setCurrentImgIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 3000);
    } catch (err) {
      console.warn('Clipboard copy error:', err);
    }
  };

  const displaySubtitle = product.subTitle || (product as any).subtitle || '';

  // Real-time calculated KRW (auto-converts from VND if only VND was entered in Admin)
  let displayKRW = product.priceKRW || 0;
  if (displayKRW <= 0 && product.priceVND && product.priceVND > 0) {
    displayKRW = exchangeRates
      ? calculateKRWFromVND(product.priceVND, exchangeRates)
      : Math.round(product.priceVND / 18.817);
  }

  return (
    <div 
      id="product-detail-fullpage"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-50 min-h-screen text-slate-900 flex flex-col animate-fadeIn"
    >
      {/* Floating Toast when URL is copied */}
      {copyFeedback && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border-2 border-emerald-400 flex items-center gap-2.5 text-xs sm:text-sm font-black animate-bounce max-w-[90vw]">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>상품 주소(URL)가 복사되었습니다! 카카오톡이나 문자에 바로 붙여넣기(Ctrl+V) 하세요.</span>
        </div>
      )}

      {/* 1. Top Sticky Fullscreen Navigation Header */}
      <header className="bg-slate-950 text-white sticky top-0 z-40 shadow-xl border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: Back to List Button & Breadcrumb */}
          <div className="flex items-center gap-3 overflow-hidden">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-teal-600 active:scale-95 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-sm shrink-0"
              title="상품 목록으로 돌아가기 (ESC)"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>목록으로</span>
            </button>

            <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 truncate">
              <span>홈</span>
              <span>/</span>
              <span className="text-teal-400 font-bold">{product.region} ({product.city})</span>
              <span>/</span>
              <span className="bg-teal-900/80 text-teal-200 px-2 py-0.5 rounded text-[11px] font-black">{product.category}</span>
              <span>/</span>
              <span className="text-slate-300 font-medium truncate max-w-[240px]">{product.title}</span>
            </div>
          </div>

          {/* Right: Quick Action Buttons & Close */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer shadow-md ${
                copyFeedback
                  ? 'bg-emerald-400 text-slate-950 scale-105 ring-2 ring-emerald-300'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950 hover:scale-102 active:scale-95'
              }`}
              title="고객에게 전송할 이 상품의 상세 인터넷 주소(URL) 링크 복사"
            >
              {copyFeedback ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copyFeedback ? '주소 복사됨!' : '주소 복사'}</span>
            </button>

            <a
              href={DEFAULT_KAKAO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenKakaoTalkDirect}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-amber-200 text-xs font-black transition-all cursor-pointer shadow-md"
              title="카카오톡 1:1 상담 바로가기"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-amber-300" />
              <span>카톡 상담</span>
            </a>

            <button
              onClick={() => onOpenConsultation(product)}
              className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-black transition-all cursor-pointer shadow-md"
            >
              <span>1:1 견적 신청</span>
            </button>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
              title="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Full-Page Content Container */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 pb-32 lg:pb-16">
        {/* Title Header Section */}
        <section className="space-y-3 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-teal-600 text-white text-xs font-black px-3 py-1 rounded-lg">
              {product.category}
            </span>
            <span className="text-xs text-teal-800 font-bold bg-teal-50 border border-teal-200 px-3 py-1 rounded-lg flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              {product.region} 권역 · {product.city}
            </span>
            {product.duration && (
              <span className="flex items-center gap-1 text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg text-xs font-bold">
                <Calendar className="w-3.5 h-3.5 text-teal-600" />
                <span>여행 기간: {product.duration}</span>
              </span>
            )}
            <div className="flex items-center gap-1 bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-lg text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{(product.rating || 5.0).toFixed(1)}점</span>
              <span className="text-slate-500">({product.reviewCount || 10}개 후기)</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight tracking-tight">
            {product.title}
          </h1>

          {displaySubtitle && (
            <p className="text-sm sm:text-base font-semibold text-teal-900 bg-teal-50/80 p-3.5 rounded-2xl border border-teal-100">
              ✨ {displaySubtitle}
            </p>
          )}

          {/* Tags & Location */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            {product.tags && product.tags.map((tag, idx) => (
              <span key={idx} className="bg-slate-100 text-teal-900 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200">
                #{tag}
              </span>
            ))}
          </div>

          {product.address && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl text-xs text-slate-800 font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="font-bold text-slate-500 shrink-0">상세 위치:</span>
                <span className="font-bold text-slate-800">{product.address}</span>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(product.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:ml-auto text-teal-700 hover:text-teal-900 font-black underline text-xs shrink-0 flex items-center gap-1"
              >
                <span>구글 지도에서 위치 보기</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {product.externalBookingUrl && (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-4 py-3 rounded-2xl text-xs text-rose-900 font-medium">
              <ExternalLink className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="font-bold shrink-0">외부 원본 링크:</span>
              <a
                href={product.externalBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-700 hover:text-rose-900 font-bold underline truncate"
              >
                {product.externalBookingUrl} ↗
              </a>
            </div>
          )}

          {/* Customer Send Direct URL Banner */}
          <div className="mt-4 p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 font-black shadow-xs">
                <Link2 className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-slate-900">고객 전송용 상품 인터넷 주소 (URL)</span>
                  <span className="bg-amber-200 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full">
                    상단 브라우저 주소창과 동일
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-mono truncate select-all mt-1 bg-white px-3 py-1.5 rounded-xl border border-amber-200 shadow-2xs">
                  {typeof window !== 'undefined' ? window.location.href : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md active:scale-95 ${
                copyFeedback
                  ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950 hover:scale-102'
              }`}
              title="클릭 시 고객 전송용 상세 주소가 클립보드에 복사됩니다"
            >
              {copyFeedback ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copyFeedback ? '주소 복사완료! (Ctrl+V)' : '주소 복사하기'}</span>
            </button>
          </div>
        </section>

        {/* Photo Showcase Gallery Section */}
        <section className="space-y-3">
          {allImages.length >= 5 ? (
            /* Airbnb Signature 5-Photo Showcase Grid */
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[340px] sm:h-[460px]">
                {/* Big Hero Photo (Left - 2 Cols) */}
                <div
                  onClick={() => handleOpenPhotoTour(0, 'slide')}
                  className="md:col-span-2 h-full relative overflow-hidden cursor-pointer group/hero bg-slate-900"
                >
                  <img
                    src={allImages[0]}
                    alt={`${product.title} - 1`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/hero:scale-105"
                    onError={handleImgError}
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover/hero:bg-transparent transition-colors" />
                  <div className="absolute top-4 left-4 bg-slate-900/80 text-white text-xs font-black px-3 py-1.5 rounded-xl backdrop-blur-xs flex items-center gap-1.5 shadow-sm">
                    <span>👑 대표 사진</span>
                  </div>
                </div>

                {/* Secondary 4 Photos (Right 2 Cols - 2x2 Grid) */}
                <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
                  {allImages.slice(1, 5).map((img, idx) => (
                    <div
                      key={`hero-grid-${idx}`}
                      onClick={() => handleOpenPhotoTour(idx + 1, 'slide')}
                      className="relative h-full overflow-hidden cursor-pointer group/sub bg-slate-800"
                    >
                      <img
                        src={img}
                        alt={`${product.title} - ${idx + 2}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/sub:scale-105"
                        onError={handleImgError}
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover/sub:bg-transparent transition-colors" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating "Show All X Photos" Button */}
              <button
                type="button"
                onClick={() => handleOpenPhotoTour(0, 'grid')}
                className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-slate-900 hover:text-teal-700 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black shadow-2xl backdrop-blur-md transition-all flex items-center gap-2 border border-slate-200 hover:scale-105 active:scale-95 cursor-pointer z-10"
              >
                <Grid className="w-4 h-4 text-teal-600" />
                <span>전체 사진 {allImages.length}장 모아보기</span>
              </button>
            </div>
          ) : allImages.length === 0 ? (
            <div className="aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 border border-slate-700 p-8 flex flex-col items-center justify-center text-center relative shadow-inner">
              <div className="w-16 h-16 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center mb-3 border border-teal-500/30">
                <Camera className="w-8 h-8" />
              </div>
              <h4 className="text-white font-black text-lg mb-1">{product.title}</h4>
              <p className="text-teal-300 text-xs font-bold mb-3">{product.region} {product.city} · {product.category} 맞춤 여행</p>
            </div>
          ) : (
            /* High-Impact Frame for 1~4 Photos */
            <div className="aspect-[16/10] sm:aspect-[21/9] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 relative group shadow-md">
              <img
                src={currentPhoto}
                alt={product.title}
                className="w-full h-full object-cover cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
                onClick={() => handleOpenPhotoTour(validIndex, 'slide')}
                onError={handleImgError}
              />

              <div 
                onClick={() => handleOpenPhotoTour(validIndex, 'slide')}
                className="absolute top-4 right-4 bg-slate-900/80 hover:bg-teal-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer shadow-md z-10"
              >
                <Maximize2 className="w-4 h-4" />
                <span>크게 보기</span>
              </div>

              {allImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-teal-500 text-white flex items-center justify-center backdrop-blur-md transition-all shadow-xl hover:scale-110 active:scale-95 z-20"
                    title="이전 사진 보기"
                  >
                    <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-teal-500 text-white flex items-center justify-center backdrop-blur-md transition-all shadow-xl hover:scale-110 active:scale-95 z-20"
                    title="다음 사진 보기"
                  >
                    <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                  </button>
                </>
              )}

              {allImages.length > 1 && (
                <div className="absolute bottom-4 left-4 bg-slate-900/85 backdrop-blur-md text-white px-3.5 py-1.5 rounded-xl text-xs font-black shadow-md flex items-center gap-1.5 border border-white/10">
                  <span className="text-amber-400 font-bold">📷 사진</span>
                  <span>{validIndex + 1} / {allImages.length}</span>
                </div>
              )}

              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleOpenPhotoTour(0, 'grid')}
                  className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-slate-900 px-4 py-2 rounded-2xl text-xs font-black shadow-md backdrop-blur-md transition-all flex items-center gap-1.5 border border-slate-200"
                >
                  <Grid className="w-4 h-4 text-teal-600" />
                  <span>전체 사진 보기</span>
                </button>
              )}
            </div>
          )}

          {/* Thumbnail Navigation Row */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-none">
              {allImages.map((img, idx) => {
                const isActive = validIndex === idx;
                return (
                  <button
                    key={`thumb-strip-${idx}`}
                    onClick={() => setCurrentImgIndex(idx)}
                    className={`relative w-24 h-16 rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? 'border-teal-600 ring-3 ring-teal-500/30 scale-105 shadow-md'
                        : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-400'
                    }`}
                  >
                    <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" onError={handleImgError} />
                    {isActive && (
                      <div className="absolute inset-0 bg-teal-500/10 pointer-events-none" />
                    )}
                    <span className="absolute bottom-1 right-1 text-[9px] font-black text-white bg-slate-900/80 px-1.5 py-0.5 rounded">
                      #{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* 2-Column Responsive Layout (Main Details vs Sticky Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Main Content Details (8 Columns) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. Special Villa Specs (Airbnb Style) */}
            {product.villaSpecs && (
              <div className="bg-gradient-to-br from-teal-50 to-emerald-50/50 border-2 border-teal-200/80 p-6 sm:p-7 rounded-3xl space-y-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-teal-200/60 pb-3">
                  <h3 className="font-black text-teal-950 text-base sm:text-lg flex items-center gap-2">
                    <span className="text-xl">🏰</span>
                    <span>에어비앤비 스타일 독채 풀빌라 상세 스펙</span>
                  </h3>
                  {product.villaSpecs.areaSqm && (
                    <span className="bg-teal-700 text-white font-black text-xs px-3 py-1 rounded-xl shadow-xs">
                      {product.villaSpecs.areaSqm}㎡ {product.villaSpecs.areaPyeong ? `(약 ${product.villaSpecs.areaPyeong}평)` : ''}
                    </span>
                  )}
                </div>

                {product.villaSpecs.structureDescription && (
                  <p className="text-xs sm:text-sm font-bold text-teal-900 bg-white/80 p-3.5 rounded-2xl border border-teal-100">
                    🏛️ <strong>구조:</strong> {product.villaSpecs.structureDescription}
                  </p>
                )}

                {/* Key Villa Badges Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-teal-900">
                  <div className="bg-white p-3.5 rounded-2xl border border-teal-100 shadow-xs">
                    <span className="block text-[11px] text-slate-500 mb-0.5">침실 / 욕실</span>
                    <span className="font-black text-slate-900 text-sm">
                      {product.villaSpecs.bedrooms}룸 · {product.villaSpecs.bathrooms || product.villaSpecs.bedrooms}욕실
                    </span>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-teal-100 shadow-xs">
                    <span className="block text-[11px] text-slate-500 mb-0.5">수영장 타입</span>
                    <span className="font-black text-slate-900 text-sm">{product.villaSpecs.privatePool ? '전용 단독 풀' : '공용 풀'}</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-teal-100 shadow-xs">
                    <span className="block text-[11px] text-slate-500 mb-0.5">조망 (뷰)</span>
                    <span className="font-black text-slate-900 text-sm">{product.villaSpecs.oceanView ? '파노라마 오션뷰' : '가든뷰'}</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-teal-100 shadow-xs">
                    <span className="block text-[11px] text-slate-500 mb-0.5">투숙 인원</span>
                    <span className="font-black text-slate-900 text-sm">
                      기준 {product.villaSpecs.standardOccupancy || product.villaSpecs.bedrooms * 2}인 / 최대 {product.villaSpecs.maxOccupancy}인
                    </span>
                  </div>
                </div>

                {/* Beds & Check-in / Check-out Times */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {product.villaSpecs.beds && (
                    <div className="bg-white p-3.5 rounded-2xl border border-teal-100">
                      <span className="text-[11px] font-bold text-slate-500 block mb-0.5">🛏️ 침대 구성</span>
                      <span className="font-bold text-slate-900">{product.villaSpecs.beds}</span>
                    </div>
                  )}

                  {(product.villaSpecs.checkInTime || product.villaSpecs.checkOutTime) && (
                    <div className="bg-white p-3.5 rounded-2xl border border-teal-100">
                      <span className="text-[11px] font-bold text-slate-500 block mb-0.5">⏰ 체크인 / 체크아웃</span>
                      <span className="font-bold text-slate-900">
                        입실 {product.villaSpecs.checkInTime || '15:00'} ~ 퇴실 {product.villaSpecs.checkOutTime || '11:00'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Villa Amenities */}
                {product.villaSpecs.amenities && product.villaSpecs.amenities.length > 0 && (
                  <div className="pt-2">
                    <span className="text-xs font-black text-teal-950 block mb-2">🛋️ 에어비앤비 시그니처 편의시설:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.villaSpecs.amenities.map((amenity, idx) => (
                        <span key={idx} className="bg-white text-teal-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-teal-200 shadow-2xs">
                          ✓ {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* House Rules & Host Language */}
                {(product.villaSpecs.houseRules || product.villaSpecs.securityDeposit || product.villaSpecs.hostLanguage) && (
                  <div className="bg-white/90 p-4 rounded-2xl border border-teal-100 space-y-2 text-xs text-slate-700">
                    {product.villaSpecs.securityDeposit && (
                      <p><strong>💵 보증금(Deposit):</strong> {product.villaSpecs.securityDeposit}</p>
                    )}
                    {product.villaSpecs.hostLanguage && (
                      <p><strong>🌐 호스트 지원:</strong> {product.villaSpecs.hostLanguage}</p>
                    )}
                    {product.villaSpecs.houseRules && product.villaSpecs.houseRules.length > 0 && (
                      <div className="pt-1">
                        <span className="font-bold text-slate-900 block mb-1">📋 숙박 하우스 룰:</span>
                        <ul className="list-disc list-inside space-y-0.5 text-slate-600 pl-1">
                          {product.villaSpecs.houseRules.map((rule, rIdx) => (
                            <li key={rIdx}>{rule}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 2. Special Golf Specs (Stay & Play) */}
            {product.golfSpecs && (
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border-2 border-emerald-200/80 p-6 sm:p-7 rounded-3xl space-y-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-emerald-200/60 pb-3">
                  <h3 className="font-black text-emerald-950 text-base sm:text-lg flex items-center gap-2">
                    <span className="text-xl">⛳</span>
                    <span>
                      {product.golfSpecs.stayAndPlayHotel
                        ? `${product.duration || 'Stay & Play'} 골프 패키지 구성 (${product.golfSpecs.holes}홀)`
                        : `명문 골프장 라운딩 구성 (${product.golfSpecs.holes}홀)`}
                    </span>
                  </h3>
                  <span className="bg-emerald-700 text-white font-black text-xs px-3 py-1 rounded-xl shadow-xs">
                    총 {product.golfSpecs.totalRounds || Math.round(product.golfSpecs.holes / 18)}회 라운딩
                  </span>
                </div>

                {/* Stay & Play Hotel Info */}
                {product.golfSpecs.stayAndPlayHotel && (
                  <div className="bg-white p-4 rounded-2xl border border-emerald-100 space-y-1.5 text-xs text-emerald-950 shadow-xs">
                    <div className="flex items-center gap-2 font-black text-sm text-slate-900">
                      <Hotel className="w-4 h-4 text-emerald-600" />
                      <span>연계 골프 리조트 / 호텔: {product.golfSpecs.stayAndPlayHotel}</span>
                    </div>
                    {product.golfSpecs.hotelRoomType && (
                      <p className="text-slate-600 font-medium pl-6">• 객실: {product.golfSpecs.hotelRoomType}</p>
                    )}
                    {product.golfSpecs.distanceInfo && (
                      <p className="text-slate-600 font-medium pl-6">• 이동: {product.golfSpecs.distanceInfo}</p>
                    )}
                  </div>
                )}

                {/* Inclusion Features Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="bg-white p-3 rounded-2xl border border-emerald-100 text-center font-bold text-emerald-900">
                    ⛳ 그린피 {product.golfSpecs.greenFeeIncluded ? '100% 전액 포함' : '별도'}
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-emerald-100 text-center font-bold text-emerald-900">
                    🏌️ 1인 1캐디피 {product.golfSpecs.caddieFeeIncluded ? '전액 포함' : '별도'}
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-emerald-100 text-center font-bold text-emerald-900">
                    🚗 전동 카트 {product.golfSpecs.cartIncluded ? '2인 1카트 포함' : '별도'}
                  </div>
                </div>

                {product.golfSpecs.caddieTipInfo && (
                  <p className="text-xs text-slate-600 bg-white/80 p-3 rounded-xl border border-emerald-100">
                    💡 <strong>캐디 팁 안내:</strong> {product.golfSpecs.caddieTipInfo}
                  </p>
                )}

                {/* Course Details Cards */}
                {product.golfSpecs.courseDetails && product.golfSpecs.courseDetails.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-black text-emerald-950 block">🏌️‍♂️ 방문 명문 골프장 상세 코스 소개:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {product.golfSpecs.courseDetails.map((course, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-2xl border border-emerald-100 text-xs space-y-2 shadow-xs">
                          <div className="flex items-center justify-between font-bold text-slate-900">
                            <span className="font-black text-sm text-emerald-950">{course.name}</span>
                            <span className="text-[11px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-lg">{course.holes}홀</span>
                          </div>
                          <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
                            {course.designer && <span className="bg-slate-100 px-2 py-0.5 rounded">디자이너: {course.designer}</span>}
                            {course.difficulty && <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">난이도: {course.difficulty}</span>}
                            {course.grassType && <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">잔디: {course.grassType}</span>}
                          </div>
                          {course.description && (
                            <p className="text-xs text-slate-600 leading-relaxed pt-1">{course.description}</p>
                          )}
                          {course.facilities && course.facilities.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {course.facilities.map((fac, fIdx) => (
                                <span key={fIdx} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                                  ✓ {fac}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Special Agency Specs (Theme, Vehicle, Guide, Highlights) */}
            {(product.travelTheme || product.vehicleInfo || product.guideInfo || (product.highlights && product.highlights.length > 0)) && (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50/40 border-2 border-amber-200/80 p-6 sm:p-7 rounded-3xl space-y-4 shadow-xs">
                <h3 className="font-black text-amber-950 text-base sm:text-lg flex items-center gap-2 border-b border-amber-200/60 pb-3">
                  <span className="text-xl">🧭</span>
                  <span>XinChaoTour 여행사 단독 맞춤 서비스 구성</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {product.travelTheme && (
                    <div className="bg-white p-3.5 rounded-2xl border border-amber-100 shadow-2xs">
                      <span className="text-[11px] font-bold text-slate-500 block mb-0.5">🎯 여행 테마</span>
                      <span className="font-black text-slate-900 text-sm">{product.travelTheme}</span>
                    </div>
                  )}

                  {product.vehicleInfo && (
                    <div className="bg-white p-3.5 rounded-2xl border border-amber-100 shadow-2xs">
                      <span className="text-[11px] font-bold text-slate-500 block mb-0.5">🚐 단독 전용 차량</span>
                      <span className="font-bold text-slate-900">{product.vehicleInfo}</span>
                    </div>
                  )}

                  {product.guideInfo && (
                    <div className="bg-white p-3.5 rounded-2xl border border-amber-100 shadow-2xs sm:col-span-2">
                      <span className="text-[11px] font-bold text-slate-500 block mb-0.5">🎙️ 가이드 서비스</span>
                      <span className="font-bold text-slate-900">{product.guideInfo}</span>
                    </div>
                  )}
                </div>

                {product.highlights && product.highlights.length > 0 && (
                  <div className="pt-2">
                    <span className="text-xs font-black text-amber-950 block mb-2">🌟 핵심 관광지 하이라이트:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.highlights.map((hl, idx) => (
                        <span key={idx} className="bg-white text-amber-900 text-xs font-bold px-3 py-1.5 rounded-xl border border-amber-200 shadow-2xs">
                          📍 {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. Itemized Expected Cost Breakdown & Excel Estimate Download */}
            {product.costBreakdown && (
              <section className="bg-white border-2 border-emerald-200 p-6 sm:p-8 rounded-3xl space-y-5 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
                      <h3 className="font-black text-slate-900 text-base sm:text-lg">
                        항목별 예상 가격 산출 내역 (엑셀 견적서)
                      </h3>
                    </div>
                    <p className="text-xs font-semibold text-slate-500">
                      {product.costBreakdown.baseCondition} · 환산 기준: 100 VND ≈ {product.costBreakdown.exchangeRateBasis.toFixed(2)}원
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadTourEstimateExcel(product, product.costBreakdown!)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-xs transition-all cursor-pointer shrink-0 active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>엑셀(.xlsx) 견적서 다운로드</span>
                  </button>
                </div>

                {/* Category Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {Array.from(new Set(product.costBreakdown.items.map(i => i.category))).map((cat) => {
                    const catKrw = product.costBreakdown!.items
                      .filter(i => i.category === cat)
                      .reduce((sum, i) => sum + i.perPersonKRW, 0);
                    return (
                      <div key={cat} className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-3">
                        <div className="text-[11px] font-bold text-emerald-800">{cat}</div>
                        <div className="text-sm font-black text-slate-900 tabular-nums mt-0.5">
                          {catKrw.toLocaleString('ko-KR')}원
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Itemized Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-bold">
                        <th className="py-2.5 px-3 whitespace-nowrap">구분</th>
                        <th className="py-2.5 px-3 whitespace-nowrap">일정</th>
                        <th className="py-2.5 px-3">세부 항목 및 산출 근거</th>
                        <th className="py-2.5 px-3 whitespace-nowrap">적용</th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">1인(VND)</th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">1인 예상가(KRW)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {product.costBreakdown.items.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="py-2.5 px-3 font-bold text-emerald-800 whitespace-nowrap">{item.category}</td>
                          <td className="py-2.5 px-3 text-slate-500 font-medium whitespace-nowrap">{item.dayOrScope}</td>
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-slate-900">{item.itemName}</div>
                            <div className="text-[11px] text-slate-500">{item.basis}</div>
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 font-medium whitespace-nowrap">{item.quantityOrShare}</td>
                          <td className="py-2.5 px-3 text-right text-slate-500 tabular-nums whitespace-nowrap">
                            {item.perPersonVND.toLocaleString('ko-KR')}₫
                          </td>
                          <td className="py-2.5 px-3 text-right font-black text-slate-900 tabular-nums whitespace-nowrap">
                            {item.perPersonKRW.toLocaleString('ko-KR')}원
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-emerald-50 border-t-2 border-emerald-200 font-black text-slate-900">
                        <td colSpan={4} className="py-3 px-3 text-sm">
                          성인 1인 총 예상 합계 (4인 출발 · 2인 1실 기준)
                        </td>
                        <td className="py-3 px-3 text-right text-emerald-900 tabular-nums whitespace-nowrap">
                          {product.costBreakdown.totalPerPersonVND.toLocaleString('ko-KR')}₫
                        </td>
                        <td className="py-3 px-3 text-right text-base text-emerald-800 tabular-nums whitespace-nowrap">
                          {product.costBreakdown.totalPerPersonKRW.toLocaleString('ko-KR')}원
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Group Tier Comparison */}
                {product.costBreakdown.groupTiers && product.costBreakdown.groupTiers.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-800">
                      출발 인원별 1인 예상 가격 비교 (단독 차량·가이드·보트 분담 반영)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {product.costBreakdown.groupTiers.map((tier, idx) => (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-2xl border ${
                            tier.perPersonKRW === product.costBreakdown!.totalPerPersonKRW
                              ? 'bg-emerald-50 border-emerald-400'
                              : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="text-[11px] font-bold text-slate-600">{tier.paxLabel}</div>
                          <div className="text-base font-black text-slate-900 tabular-nums mt-0.5">
                            {tier.perPersonKRW.toLocaleString('ko-KR')}원
                          </div>
                          <div className="text-[11px] font-semibold text-emerald-800 mt-0.5">{tier.vehicleType}</div>
                          <div className="text-[10px] text-slate-500 mt-1">{tier.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Detailed Description Section (상세 소개문) */}
            {product.description && (
              <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-4 shadow-xs">
                <h3 className="font-black text-slate-900 text-base sm:text-lg flex items-center gap-2 border-b pb-3 border-slate-100">
                  <Sparkles className="w-5 h-5 text-teal-600" />
                  <span>📖 여행 상세 안내 및 소개</span>
                </h3>
                <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed font-medium">
                  {product.description}
                </div>
              </div>
            )}

            {/* Interactive Tabs (일정표 / 포함사항 & 불포함 / 약관 및 유의사항) */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
              <div className="border-b border-slate-200 bg-slate-50/70 p-2 flex flex-wrap sm:flex-nowrap items-center gap-2 text-xs sm:text-sm font-black">
                <button
                  onClick={() => setActiveTab('itinerary')}
                  className={`flex-1 py-3 px-3 sm:px-4 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
                    activeTab === 'itinerary'
                      ? 'bg-teal-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>일정표 ({product.itinerary.length}일)</span>
                </button>
                <button
                  onClick={() => setActiveTab('inclusion')}
                  className={`flex-1 py-3 px-3 sm:px-4 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
                    activeTab === 'inclusion'
                      ? 'bg-teal-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>포함 / 불포함</span>
                </button>
                <button
                  onClick={() => setActiveTab('terms')}
                  className={`flex-1 py-3 px-3 sm:px-4 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
                    activeTab === 'terms'
                      ? 'bg-teal-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>약관 및 주의사항</span>
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {/* Tab 1: Itinerary */}
                {activeTab === 'itinerary' && (
                  <div className="space-y-6">
                    {product.itinerary.map((item) => (
                      <div key={item.day} className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/90 space-y-3 relative pl-6">
                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-teal-600 rounded-l-2xl" />
                        <div className="flex items-center gap-3">
                          <span className="bg-teal-700 text-white font-black text-xs px-3 py-1 rounded-xl shadow-xs">
                            {item.day}일차
                          </span>
                          <h4 className="font-black text-slate-900 text-base">{item.title}</h4>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                          {item.description}
                        </p>

                        <div className="pt-3 flex flex-wrap gap-3 text-xs text-slate-600 border-t border-slate-200">
                          {item.meal && (
                            <span className="flex items-center gap-1.5 text-slate-800 font-bold bg-white px-3 py-1 rounded-lg border border-slate-200">
                              <Utensils className="w-4 h-4 text-amber-600" />
                              식사: {item.meal}
                            </span>
                          )}
                          {item.hotel && (
                            <span className="flex items-center gap-1.5 text-slate-800 font-bold bg-white px-3 py-1 rounded-lg border border-slate-200">
                              <Hotel className="w-4 h-4 text-teal-600" />
                              숙소: {item.hotel}
                            </span>
                          )}
                          {item.vehicle && (
                            <span className="flex items-center gap-1.5 text-slate-800 font-bold bg-white px-3 py-1 rounded-lg border border-slate-200">
                              <span>🚐 차량: {item.vehicle}</span>
                            </span>
                          )}
                          {item.attractions && item.attractions.length > 0 && (
                            <span className="flex items-center gap-1 text-teal-900 font-bold bg-teal-50 px-3 py-1 rounded-lg border border-teal-200">
                              <span>📍 {item.attractions.join(' · ')}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 2: Inclusion / Exclusion */}
                {activeTab === 'inclusion' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Included */}
                    <div className="bg-emerald-50/70 p-6 rounded-3xl border border-emerald-200 space-y-4">
                      <h4 className="font-black text-emerald-950 text-base flex items-center gap-2">
                        <Check className="w-5 h-5 text-emerald-600" />
                        <span>포함 사항 (기본 제공)</span>
                      </h4>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-900 font-medium">
                        {product.included.map((inc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">✓</span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Excluded */}
                    <div className="bg-rose-50/70 p-6 rounded-3xl border border-rose-200 space-y-4">
                      <h4 className="font-black text-rose-950 text-base flex items-center gap-2">
                        <XCircle className="w-5 h-5 text-rose-600" />
                        <span>불포함 사항</span>
                      </h4>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-rose-900 font-medium">
                        {product.excluded.map((exc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-rose-500 font-bold">✗</span>
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Tab 3: Terms & Cautions (약관 및 주의사항) */}
                {activeTab === 'terms' && (
                  <div className="space-y-6 text-xs sm:text-sm text-slate-700">
                    {/* 1. Special Cancellation & Refund Policy */}
                    <div className="bg-amber-50/70 p-6 rounded-3xl border border-amber-200 space-y-3">
                      <h4 className="font-black text-amber-950 text-base flex items-center gap-2">
                        <span>📜 신짜오투어 단독 자유여행 취소 및 환불 규정 (특별약관)</span>
                      </h4>
                      <p className="text-xs text-amber-900 font-medium leading-relaxed">
                        본 상품은 고객 맞춤 단독 전용 차량 및 전담 가이드, 5성급 리조트 사전 확약 예약으로 진행되므로 표준약관 외에 아래의 <strong>특별 취소 규정</strong>이 적용됩니다.
                      </p>
                      <div className="overflow-x-auto pt-2">
                        <table className="w-full text-xs text-left border-collapse bg-white rounded-xl overflow-hidden border border-amber-200">
                          <thead>
                            <tr className="bg-amber-100/70 text-amber-950 font-black">
                              <th className="p-2.5 border-b border-amber-200">취소 통보 시점</th>
                              <th className="p-2.5 border-b border-amber-200">취소 수수료 및 환불 기준</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-amber-100 font-medium">
                            <tr>
                              <td className="p-2.5 text-slate-700">여행 출발일 30일 전 취소 시</td>
                              <td className="p-2.5 font-bold text-teal-700">계약금 전액 100% 환불 (수수료 없음)</td>
                            </tr>
                            <tr>
                              <td className="p-2.5 text-slate-700">여행 출발일 20 ~ 29일 전 취소 시</td>
                              <td className="p-2.5 text-amber-800">총 상품가의 10% 공제 후 환불</td>
                            </tr>
                            <tr>
                              <td className="p-2.5 text-slate-700">여행 출발일 10 ~ 19일 전 취소 시</td>
                              <td className="p-2.5 text-amber-800">총 상품가의 20% 공제 후 환불</td>
                            </tr>
                            <tr>
                              <td className="p-2.5 text-slate-700">여행 출발일 8 ~ 9일 전 취소 시</td>
                              <td className="p-2.5 text-rose-700 font-bold">총 상품가의 30% 공제 후 환불</td>
                            </tr>
                            <tr>
                              <td className="p-2.5 text-slate-700">여행 출발일 1 ~ 7일 전 취소 시</td>
                              <td className="p-2.5 text-rose-700 font-bold">총 상품가의 50% 공제 후 환불</td>
                            </tr>
                            <tr>
                              <td className="p-2.5 text-slate-700">여행 당일 취소 또는 No-Show</td>
                              <td className="p-2.5 text-rose-800 font-black">총 상품가의 100% (환불 불가)</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* 2. Passport & Visa Requirements */}
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                      <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
                        <span>✈️ 여권 및 베트남 입국 규정 안내</span>
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-600 font-medium pl-1">
                        <li className="flex items-start gap-2">
                          <span className="text-teal-600 font-bold">1.</span>
                          <span><strong>여권 유효기간:</strong> 베트남 입국일 기준 <strong>최소 6개월 이상</strong> 반드시 남아 있어야 합니다.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-600 font-bold">2.</span>
                          <span><strong>무비자 입국:</strong> 대한민국 여권 소지자는 관광 목적 시 <strong>최대 45일간 무비자 입국</strong>이 가능합니다.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-600 font-bold">3.</span>
                          <span><strong>미성년자 입국 주의사항:</strong> 만 14세 미만 소아가 부모 미동반(친척, 인솔자 동반) 입국 시 <strong>부모동의서 영문 공증본 및 가족관계증명서</strong>가 필수 지참되어야 합니다.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-600 font-bold">4.</span>
                          <span><strong>여권 훼손 주의:</strong> 여권 사증란의 낙서, 오염, 찢김 등이 있을 경우 입국이 거부될 수 있으므로 출발 전 반드시 확인해주세요.</span>
                        </li>
                      </ul>
                    </div>

                    {/* 3. Danang Private Tour Features & Manners */}
                    <div className="bg-teal-50/60 p-6 rounded-3xl border border-teal-200 space-y-3">
                      <h4 className="font-black text-teal-950 text-base flex items-center gap-2">
                        <span>🌟 100% 단독 프라이빗 투어 이용 안내</span>
                      </h4>
                      <ul className="space-y-2 text-xs text-teal-950 font-medium pl-1">
                        <li className="flex items-start gap-2">
                          <span className="text-teal-700 font-bold">•</span>
                          <span><strong>NO 강제 쇼핑 / NO 강제 옵션:</strong> 신짜오투어는 강제 쇼핑센터 방문 0건 원칙을 지키며, 손님이 원하시는 경우에만 현지 마트나 전통시장에 방문합니다.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-700 font-bold">•</span>
                          <span><strong>자유로운 일정 변경:</strong> 당일 날씨나 일행분들의 컨디션에 따라 가이드와 상의하여 일정 순서나 식사 장소를 유연하게 조율하실 수 있습니다.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-700 font-bold">•</span>
                          <span><strong>매너팁 가이드:</strong> 가이드 및 기사 매너팁은 자율이며, 전담 서비스에 만족하셨을 경우 팀당 1일 $10~$20 선에서 감사의 마음으로 전달하시면 됩니다.</span>
                        </li>
                      </ul>
                    </div>

                    {/* 4. Preparation & Safety Rules */}
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                      <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
                        <span>🧳 현지 여행 준비물 및 안전 수칙</span>
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-600 font-medium pl-1">
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold">•</span>
                          <span><strong>복장:</strong> 바나힐 정상은 해발 1,487m로 다낭 시내보다 3~5도 서늘할 수 있으니 <strong>얇은 바람막이나 가디건</strong>을 챙겨주세요.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold">•</span>
                          <span><strong>사원 에티켓:</strong> 손짜 린응사(영흥사) 등 종교 사원 방문 시 무릎 위 반바지나 민소매 탑은 입장이 제한될 수 있으니 단정한 복장을 권장합니다.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold">•</span>
                          <span><strong>상비약 및 보험:</strong> 개인 상비약(소화제, 지사제, 모기기피제 등)을 지참해 주시고, 분실 방지를 위해 귀중품 관리에 유의해주세요.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Trust & Guarantee Banner */}
            <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white p-6 sm:p-8 rounded-3xl space-y-4 shadow-lg">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>XinChao Tour 안심 케어 시스템</span>
              </div>
              <h4 className="text-lg sm:text-xl font-black">
                100% 한국어 전문 가이드 & 단독 VIP 전용 차량 결합
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-300">
                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                  <span className="font-black text-white block mb-1">🚗 전 일정 단독 차량</span>
                  <span>모르는 사람과의 합승 없는 우리 일행만의 프라이빗 이동</span>
                </div>
                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                  <span className="font-black text-white block mb-1">💬 24시간 실시간 케어</span>
                  <span>카카오톡을 통해 여행 중 발생할 수 있는 긴급 문의 실시간 해결</span>
                </div>
                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                  <span className="font-black text-white block mb-1">🚫 의무 쇼핑 0건</span>
                  <span>원치 않는 강제 쇼핑센터 방문 없는 온전한 힐링 보장</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Booking & Price Card (4 Columns) */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="bg-white rounded-3xl p-6 border-2 border-teal-600/30 shadow-xl space-y-5">
              {/* Header Price Info */}
              <div className="border-b border-slate-100 pb-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold">
                    {product.category === '골프투어' ? '성인 1인 기준 (베트남동 원화 환산)' : '성인 1인 기준 견적'}
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-md">
                    실시간 환율 적용
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-800 flex flex-wrap items-baseline gap-2 tabular-nums">
                  {displayKRW > 0 ? (
                    <span>{displayKRW.toLocaleString('ko-KR')} <span className="text-lg font-bold">원~</span></span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-amber-700 font-black">가격 문의</span>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-md">
                        상담 후 맞춤 견적 안내
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-xs font-bold text-slate-600">
                  {displayKRW > 0 ? (
                    <span>
                      {product.category === '골프투어'
                        ? '(베트남 현지 VND 공식 요금의 한국 원화 환산가 · 주말/성수기 변동 가능)'
                        : product.costBreakdown
                          ? `(${product.costBreakdown.baseCondition})`
                          : '(원화 확정 기준 · 인원 및 옵션에 따라 맞춤 견적 가능)'}
                    </span>
                  ) : (
                    <span>(일정 및 인원에 따른 맞춤 견적 상담 가능)</span>
                  )}
                </p>
              </div>

              {product.costBreakdown && (
                <button
                  type="button"
                  onClick={() => downloadTourEstimateExcel(product, product.costBreakdown!)}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-black text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                  <span>항목별 예상가격 엑셀(.xlsx) 받기</span>
                </button>
              )}

              {/* Trip Specs Summary */}
              <div className="space-y-2 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="font-medium">권역 및 도시</span>
                  <span className="font-bold text-slate-900">{product.region} · {product.city}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">여행 기간</span>
                  <span className="font-bold text-slate-900">{product.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">여행 형태</span>
                  <span className="font-bold text-slate-900">{product.category} (단독 프라이빗)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">예약 상태</span>
                  <span className="font-black text-teal-700">예약 상담 가능</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={DEFAULT_KAKAO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenKakaoTalkDirect}
                  className="w-full py-3.5 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-98 text-slate-950 font-black text-sm shadow-lg shadow-amber-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  title="클릭 시 바로 카카오톡 실시간 상담 연결"
                >
                  <MessageCircle className="w-5 h-5 fill-slate-950" />
                  <span>카카오톡 1:1 바로 상담</span>
                </a>

                <button
                  onClick={() => onOpenConsultation(product)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-teal-600 hover:bg-teal-500 active:scale-98 text-white font-black text-sm shadow-lg shadow-teal-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>📝 1:1 맞춤 견적서 신청</span>
                </button>

                {product.externalBookingUrl && (
                  <a
                    href={product.externalBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>외부 원본 페이지 보기</span>
                  </a>
                )}
              </div>

              {/* Direct Phone Call Link */}
              <div className="pt-2 border-t border-slate-100 text-center">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-xs text-slate-500 hover:text-slate-900 font-bold inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-600" />
                  <span>전화 상담: <strong>{COMPANY_INFO.phone}</strong></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 3. Mobile Fixed Bottom Booking Bar (for small/mobile screens) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 px-4 flex items-center justify-between gap-3 shadow-2xl">
        <div>
          <span className="text-[10px] text-slate-500 block font-bold">1인 기준 견적</span>
          <span className="text-base sm:text-lg font-black text-emerald-800">
            {displayKRW > 0 ? `${displayKRW.toLocaleString('ko-KR')}원~` : '가격 문의'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={DEFAULT_KAKAO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenKakaoTalkDirect}
            className="px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md flex items-center gap-1.5 active:scale-95 cursor-pointer"
            title="카카오톡 1:1 바로 상담"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>카톡상담</span>
          </a>

          <button
            onClick={() => onOpenConsultation(product)}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-xs shadow-md shadow-teal-600/20 active:scale-95"
          >
            <span>견적 신청</span>
          </button>
        </div>
      </div>

      {/* 4. Fullscreen Photo Tour Lightbox (Dual Mode: Slide & Grid Wall) */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-60 bg-slate-950/98 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-6 animate-fadeIn select-none">
          {/* Header Bar */}
          <div className="w-full max-w-6xl flex flex-wrap items-center justify-between text-white pb-3 border-b border-slate-800 gap-3">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="bg-teal-600 text-white text-xs font-black px-2.5 py-1 rounded-lg shrink-0">
                {product.category}
              </span>
              <span className="text-sm font-bold truncate text-slate-200">
                {product.title}
              </span>
            </div>

            {/* View Mode Toggle: Slide vs Grid */}
            <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setLightboxMode('slide')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  lightboxMode === 'slide' 
                    ? 'bg-teal-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>슬라이드 뷰</span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxMode('grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  lightboxMode === 'grid' 
                    ? 'bg-teal-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>전체 모아보기 ({allImages.length}장)</span>
              </button>
            </div>

            {/* Counter & Close */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs bg-slate-900 text-amber-300 font-bold px-3 py-1.5 rounded-xl border border-slate-800">
                📷 {validIndex + 1} / {allImages.length}
              </span>
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-rose-600 text-white flex items-center justify-center transition-colors cursor-pointer border border-slate-800"
                title="닫기 (ESC)"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Mode 1: Slide View Mode */}
          {lightboxMode === 'slide' && (
            <>
              <div className="relative w-full max-w-6xl my-auto flex items-center justify-center max-h-[75vh]">
                <img
                  src={currentPhoto}
                  alt={`${product.title} - ${validIndex + 1}`}
                  className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl border border-slate-800 transition-all duration-200"
                  onError={handleImgError}
                />

                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-900/90 hover:bg-teal-500 text-white flex items-center justify-center transition-all shadow-2xl hover:scale-110 active:scale-95 cursor-pointer z-20 border border-white/10"
                      title="이전 사진 (←)"
                    >
                      <ChevronLeft className="w-8 h-8 stroke-[2.5]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-900/90 hover:bg-teal-500 text-white flex items-center justify-center transition-all shadow-2xl hover:scale-110 active:scale-95 cursor-pointer z-20 border border-white/10"
                      title="다음 사진 (→)"
                    >
                      <ChevronRight className="w-8 h-8 stroke-[2.5]" />
                    </button>
                  </>
                )}
              </div>

              {/* Slide Thumbnails Scrubber */}
              {allImages.length > 1 && (
                <div className="w-full max-w-6xl flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
                  {allImages.map((img, idx) => (
                    <button
                      key={`lb-thumb-${idx}`}
                      onClick={() => setCurrentImgIndex(idx)}
                      className={`relative w-16 h-12 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        validIndex === idx 
                          ? 'border-teal-500 ring-2 ring-teal-500/40 scale-105 opacity-100' 
                          : 'border-slate-800 opacity-40 hover:opacity-90'
                      }`}
                    >
                      <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" onError={handleImgError} />
                      <span className="absolute bottom-0.5 right-1 text-[8px] font-black text-white bg-slate-900/80 px-1 rounded">
                        #{idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Mode 2: Airbnb Photo Wall Grid Mode */}
          {lightboxMode === 'grid' && (
            <div className="w-full max-w-6xl flex-1 overflow-y-auto my-4 p-2 sm:p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {allImages.map((img, idx) => (
                  <div
                    key={`wall-photo-${idx}`}
                    onClick={() => {
                      setCurrentImgIndex(idx);
                      setLightboxMode('slide');
                    }}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 border border-slate-800 group cursor-pointer hover:border-teal-500 transition-all hover:scale-[1.03]"
                  >
                    <img
                      src={img}
                      alt={`photo-${idx}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={handleImgError}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    <div className="absolute top-1.5 left-1.5 bg-slate-900/85 text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
                      {idx === 0 ? '👑 대표 커버' : `#${idx + 1}`}
                    </div>
                    <div className="absolute bottom-1.5 right-1.5 opacity-0 group-hover:opacity-100 bg-teal-600 text-white text-[10px] font-bold px-2 py-0.5 rounded transition-opacity">
                      클릭하여 크게 보기
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

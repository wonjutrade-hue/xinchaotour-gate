import * as XLSX from 'xlsx';
import type { CostBreakdownItem, Product, TourCostBreakdown } from '../types';
import {
  CENTRAL_GRAND_TOUR_BREAKDOWN,
  CENTRAL_GRAND_TOUR_ID
} from '../data/centralGrandTourPricing';
import { ALL_TOUR_COST_BREAKDOWNS } from '../data/allTourCostBreakdowns';
import { buildTourEstimateWorkbook } from './tourEstimateExcel';
import {
  DEFAULT_CASH_BUY_KRW_PER_100_VND,
  ExchangeRates,
  getCashBuyKRWPrice,
  getRatePer100VND
} from './exchangeRate';

function parseDurationDays(duration?: string): { nights: number; days: number } {
  if (!duration) return { nights: 3, days: 4 };
  const match = duration.match(/(\d+)\s*박\s*(\d+)\s*일/);
  if (match) {
    return {
      nights: Math.max(1, Number(match[1]) || 3),
      days: Math.max(2, Number(match[2]) || 4)
    };
  }
  const singleDay = duration.match(/(\d+)\s*일/);
  if (singleDay) {
    const d = Math.max(1, Number(singleDay[1]) || 1);
    return { nights: Math.max(0, d - 1), days: d };
  }
  return { nights: 3, days: 4 };
}

function roundToThousand(n: number): number {
  return Math.round(n / 1000) * 1000;
}

function safeFileSlug(title: string, fallbackId: string): string {
  const cleaned = title
    .replace(/[\[\]()/\\:*?"<>|]/g, ' ')
    .replace(/\s+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  return cleaned || fallbackId;
}

function buildProportionalItems(
  product: Product,
  totalKRW: number,
  rateBasis: number
): CostBreakdownItem[] {
  const { nights, days } = parseDurationDays(product.duration);

  const templates: Array<{
    category: string;
    dayOrScope: string;
    itemName: string;
    basis: string;
    quantityOrShare: string;
    weight: number;
    note: string;
  }> =
    product.category === '골프투어'
      ? [
          {
            category: '그린피',
            dayOrScope: `라운딩 전 일정`,
            itemName: `${product.city} 명문 골프장 그린피`,
            basis: '티오프 예약 확정 단가 반영',
            quantityOrShare: '1인 기준',
            weight: 0.42,
            note: '주중/주말 평균 기준'
          },
          {
            category: '캐디/카트',
            dayOrScope: '라운딩 전 일정',
            itemName: '1인 1캐디피 + 전동 카트비 (2인 1카트)',
            basis: '골프장 공식 카트·캐디 규정',
            quantityOrShare: '1인 부담분',
            weight: 0.16,
            note: '캐디팁(현장 지불) 별도'
          },
          {
            category: '숙박비',
            dayOrScope: `${Math.max(nights, 1)}박 (2인 1실)`,
            itemName: '골프 리조트 또는 5성급 호텔 숙박 (조식 포함)',
            basis: '2인 1실 기준 1인 숙박료',
            quantityOrShare: `${Math.max(nights, 1)}박 ÷ 2인`,
            weight: 0.22,
            note: '싱글룸 사용 시 추가'
          },
          {
            category: '전용차량',
            dayOrScope: '전 일정',
            itemName: '공항 ↔ 호텔 ↔ 골프장 단독 리무진 차량·기사',
            basis: '4인 동반 출발 차량 분담 기준',
            quantityOrShare: `${days}일 ÷ 4인`,
            weight: 0.12,
            note: '유류·톨게이트·주차 포함'
          },
          {
            category: '수배·운영',
            dayOrScope: '전체 일정',
            itemName: '티타임 부킹·현지 케어·여행자보험·운영비',
            basis: '실시간 부킹 및 비즈 케어',
            quantityOrShare: '1인 적용',
            weight: 0.08,
            note: '한국어 상담 지원 포함'
          }
        ]
      : product.category === '풀빌라'
        ? [
            {
              category: '빌라임대',
              dayOrScope: `${Math.max(nights, 1)}박 기준`,
              itemName: `${product.title} 프라이빗 독채 기본 임대료`,
              basis: '호스트·리조트 공식 직계약 요금',
              quantityOrShare: `${Math.max(nights, 1)}박 전체`,
              weight: 0.78,
              note: '전용 수영장 무제한 이용'
            },
            {
              category: '관리·청소',
              dayOrScope: '매일 1회',
              itemName: '하우스키핑·린넨 교체·수영장 수질 관리',
              basis: '체크인~체크아웃 관리비',
              quantityOrShare: '1식 포함',
              weight: 0.1,
              note: '공과금 포함'
            },
            {
              category: '컨시어지',
              dayOrScope: '전 기간',
              itemName: '체크인 버틀러 안내·보안·한국어 비상 응대',
              basis: '24시간 현지 매니저 배정',
              quantityOrShare: '1식 포함',
              weight: 0.07,
              note: 'BBQ/차량 옵션 별도'
            },
            {
              category: '운영수수료',
              dayOrScope: '예약 건당',
              itemName: '현지 세금 및 신짜오투어 예약 보증 수수료',
              basis: '안전 결제 및 확정 보증',
              quantityOrShare: '1식 적용',
              weight: 0.05,
              note: '체크인 보증금 별도'
            }
          ]
        : [
            {
              category: '숙박비',
              dayOrScope: `${Math.max(nights, 1)}박 (2인 1실)`,
              itemName: `${product.city} 4~5성급 호텔 (조식 포함)`,
              basis: '2인 1실 기준 1인 부담 숙박료',
              quantityOrShare: `${Math.max(nights, 1)}박 ÷ 2인`,
              weight: 0.28,
              note: '시즌·등급에 따라 변동 가능'
            },
            {
              category: '전용차량',
              dayOrScope: `${days}일 전 일정`,
              itemName: '전용 에어컨 리무진 차량·전속 기사 (유류 포함)',
              basis: '4인 출발 기준 1인 차량 분담금',
              quantityOrShare: `${days}일 ÷ 4인`,
              weight: 0.2,
              note: '공항 픽업·샌딩 포함'
            },
            {
              category: '가이드비',
              dayOrScope: `${days}일 전 일정`,
              itemName: '신짜오투어 전담 한국어 가이드 진행비',
              basis: '4인 출발 기준 가이드 일비 분담',
              quantityOrShare: `${days}일 ÷ 4인`,
              weight: 0.15,
              note: '가이드·기사 매너팁 별도'
            },
            {
              category: '입장료·액티비티',
              dayOrScope: '핵심 일정',
              itemName: '일정표 내 주요 관광지 입장권·보트/케이블카',
              basis: '현지 공식 입장료 합산',
              quantityOrShare: '1인 전액',
              weight: 0.19,
              note: '선택 관광 제외'
            },
            {
              category: '식사비',
              dayOrScope: '특식 포함',
              itemName: '일정표상 포함 식사 (로컬 특식·만찬)',
              basis: '식당 확정 메뉴 기준',
              quantityOrShare: '1인 식대',
              weight: 0.11,
              note: '주류·개인 음료 별도'
            },
            {
              category: '운영·수배',
              dayOrScope: '전 일정',
              itemName: '생수·물티슈·여행자보험·현지 수배 운영비',
              basis: '운영 및 현지 케어 비용',
              quantityOrShare: '1인 적용',
              weight: 0.07,
              note: 'VAT·항공권 불포함'
            }
          ];

  let remainingKRW = totalKRW;
  return templates.map((tpl, idx) => {
    const isLast = idx === templates.length - 1;
    const itemKRW = isLast ? Math.max(0, remainingKRW) : roundToThousand(totalKRW * tpl.weight);
    remainingKRW -= itemKRW;
    const itemVND = Math.round((itemKRW / rateBasis) * 100);
    return {
      category: tpl.category,
      dayOrScope: tpl.dayOrScope,
      itemName: tpl.itemName,
      basis: tpl.basis,
      unitPriceVND: itemVND,
      unitPriceKRW: itemKRW,
      quantityOrShare: tpl.quantityOrShare,
      perPersonVND: itemVND,
      perPersonKRW: itemKRW,
      note: tpl.note
    };
  });
}

function repriceBreakdownForCashBuyRate(
  preset: TourCostBreakdown,
  rateBasis: number
): TourCostBreakdown {
  const recalculatedItems = preset.items.map((item) => {
    const unitKRW = Math.round(((item.unitPriceVND / 100) * rateBasis) / 100) * 100;
    const perPersonKRW = Math.round(((item.perPersonVND / 100) * rateBasis) / 100) * 100;
    return {
      ...item,
      unitPriceKRW: unitKRW,
      perPersonKRW
    };
  });

  const totalVND =
    preset.totalPerPersonVND > 0
      ? preset.totalPerPersonVND
      : recalculatedItems.reduce((sum, i) => sum + i.perPersonVND, 0);
  const totalKRW = roundToThousand((totalVND / 100) * rateBasis);

  // Align last item rounding difference so itemized sum matches totalKRW cleanly
  if (recalculatedItems.length > 0) {
    const itemsSum = recalculatedItems.reduce((sum, i) => sum + i.perPersonKRW, 0);
    const diff = totalKRW - itemsSum;
    if (diff !== 0) {
      const last = recalculatedItems[recalculatedItems.length - 1];
      recalculatedItems[recalculatedItems.length - 1] = {
        ...last,
        perPersonKRW: Math.max(0, last.perPersonKRW + diff)
      };
    }
  }

  const groupTiers = preset.groupTiers?.map((tier) => ({
    ...tier,
    perPersonKRW: roundToThousand((tier.perPersonVND / 100) * rateBasis)
  }));

  return {
    ...preset,
    exchangeRateBasis: rateBasis,
    totalPerPersonVND: totalVND,
    totalPerPersonKRW: totalKRW,
    items: recalculatedItems,
    groupTiers
  };
}

export function getConfidentialBreakdownForProduct(
  product: Product,
  rates?: ExchangeRates
): {
  breakdown: TourCostBreakdown;
  isExactPreset: boolean;
} {
  const rateBasis = rates ? getRatePer100VND(rates) : DEFAULT_CASH_BUY_KRW_PER_100_VND;

  if (ALL_TOUR_COST_BREAKDOWNS[product.id]) {
    return {
      breakdown: repriceBreakdownForCashBuyRate(ALL_TOUR_COST_BREAKDOWNS[product.id], rateBasis),
      isExactPreset: true
    };
  }
  if (product.id === CENTRAL_GRAND_TOUR_ID) {
    return {
      breakdown: repriceBreakdownForCashBuyRate(CENTRAL_GRAND_TOUR_BREAKDOWN, rateBasis),
      isExactPreset: true
    };
  }

  const fallbackKRW =
    product.category === '풀빌라'
      ? 950000
      : product.category === '골프투어'
        ? 850000
        : 650000;

  const liveKRW = getCashBuyKRWPrice(product, rates);
  const targetKRW = liveKRW > 0 ? liveKRW : fallbackKRW;

  const targetVND =
    product.priceVND && product.priceVND > 0
      ? product.priceVND
      : Math.round((targetKRW / rateBasis) * 100);

  const items = buildProportionalItems(product, targetKRW, rateBasis);
  const baseCondition =
    liveKRW > 0
      ? `현찰 살 때 기준가 ${targetKRW.toLocaleString()}원 (${targetVND.toLocaleString()} VND) 내부 원가 산출서`
      : `가격문의 상품 기준 내부 참고용 예상 산출서 (기준가 ${targetKRW.toLocaleString()}원 추정)`;

  return {
    isExactPreset: false,
    breakdown: {
      baseCondition,
      exchangeRateBasis: rateBasis,
      totalPerPersonVND: targetVND,
      totalPerPersonKRW: targetKRW,
      excelFileName: `신차오투어_${safeFileSlug(product.title, product.id)}_항목별_예상가격표.xlsx`,
      items,
      groupTiers:
        product.category === '풀빌라'
          ? undefined
          : [
              {
                paxLabel: '2인 단독 출발',
                vehicleType: '4인승 SUV/세단',
                perPersonVND: Math.round(targetVND * 1.24),
                perPersonKRW: roundToThousand((Math.round(targetVND * 1.24) / 100) * rateBasis),
                note: '차량·가이드 2인 분담 기준'
              },
              {
                paxLabel: '4인 단독 출발 (기본)',
                vehicleType: '7~9인승 리무진',
                perPersonVND: targetVND,
                perPersonKRW: targetKRW,
                note: '표준 기준 단가'
              },
              {
                paxLabel: '6인 이상 단체',
                vehicleType: '16인승 전용 차량',
                perPersonVND: Math.round(targetVND * 0.89),
                perPersonKRW: roundToThousand((Math.round(targetVND * 0.89) / 100) * rateBasis),
                note: '차량·가이드비 절감 반영'
              }
            ]
    }
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildTourEstimateEmailContent(
  product: Product,
  breakdown: TourCostBreakdown,
  rates?: ExchangeRates
): { subject: string; textBody: string; htmlBody: string } {
  const subject = `[신차오투어 관리자 대외비] ${product.title} 항목별 예상가격표 및 엑셀 파일`;
  const displayedKRW = getCashBuyKRWPrice(product, rates);

  const catTotals = new Map<string, { krw: number; vnd: number }>();
  breakdown.items.forEach((item) => {
    const prev = catTotals.get(item.category) || { krw: 0, vnd: 0 };
    catTotals.set(item.category, {
      krw: prev.krw + item.perPersonKRW,
      vnd: prev.vnd + item.perPersonVND
    });
  });

  const textLines = [
    '신차오투어 (XinChaoTour) 관리자 전용 항목별 예상 가격 산출서 (대외비)',
    '============================================================',
    `상품명: ${product.title}`,
    `상품 ID: ${product.id}`,
    `카테고리/지역: ${product.category} / ${product.region} (${product.city})`,
    `홈페이지 표시 전체가 (현찰 살 때 기준): ${displayedKRW > 0 ? `${displayedKRW.toLocaleString()}원` : '가격 문의'}`,
    `산출 기준: ${breakdown.baseCondition}`,
    `적용 환율 (현찰 살 때): 100 VND ≈ ${breakdown.exchangeRateBasis.toFixed(2)} KRW`,
    `1인 총 예상가 합계: ${breakdown.totalPerPersonKRW.toLocaleString()}원 (${breakdown.totalPerPersonVND.toLocaleString()} VND)`,
    '',
    '[항목별 세부 내역]',
    ...breakdown.items.map(
      (i, idx) =>
        `${idx + 1}. [${i.category}] ${i.itemName} (${i.dayOrScope}) -> ${i.perPersonKRW.toLocaleString()}원 (${i.perPersonVND.toLocaleString()} VND) | ${i.basis}`
    ),
    '',
    `첨부 엑셀 파일: ${breakdown.excelFileName}`,
    '※ 본 문서는 관리자 내부 검토용 대외비 자료입니다.'
  ];

  const itemsHtmlRows = breakdown.items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:700;">${escapeHtml(item.category)}</td>
        <td style="padding:8px;border:1px solid #cbd5e1;">${escapeHtml(item.dayOrScope)}</td>
        <td style="padding:8px;border:1px solid #cbd5e1;font-weight:600;">${escapeHtml(item.itemName)}<br/><span style="color:#64748b;font-size:12px;">${escapeHtml(item.basis)}${item.note ? ` · ${escapeHtml(item.note)}` : ''}</span></td>
        <td style="padding:8px;border:1px solid #cbd5e1;text-align:right;white-space:nowrap;">${item.perPersonVND.toLocaleString()} VND</td>
        <td style="padding:8px;border:1px solid #cbd5e1;text-align:right;font-weight:700;color:#0f766e;white-space:nowrap;">${item.perPersonKRW.toLocaleString()}원</td>
      </tr>`
    )
    .join('');

  const catSummaryRows = Array.from(catTotals.entries())
    .map(
      ([cat, vals]) => `
      <tr>
        <td style="padding:6px 10px;border:1px solid #cbd5e1;font-weight:700;">${escapeHtml(cat)}</td>
        <td style="padding:6px 10px;border:1px solid #cbd5e1;text-align:right;">${vals.vnd.toLocaleString()} VND</td>
        <td style="padding:6px 10px;border:1px solid #cbd5e1;text-align:right;font-weight:700;">${vals.krw.toLocaleString()}원</td>
      </tr>`
    )
    .join('');

  const htmlBody = `
    <div style="font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;max-width:860px;margin:0 auto;color:#0f172a;line-height:1.5;">
      <div style="background:#0f172a;color:#ffffff;padding:20px 24px;border-radius:12px 12px 0 0;">
        <div style="font-size:12px;color:#fbbf24;font-weight:700;margin-bottom:4px;">신차오투어 관리자 전용 대외비 (손님 비공개)</div>
        <h2 style="margin:0;font-size:18px;">${escapeHtml(product.title)}</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#cbd5e1;">${escapeHtml(breakdown.baseCondition)} · 환율 기준: 100 VND ≈ ${breakdown.exchangeRateBasis.toFixed(2)} KRW</p>
      </div>
      <div style="border:1px solid #cbd5e1;border-top:none;padding:20px 24px;border-radius:0 0 12px 12px;background:#ffffff;">
        <div style="background:#ecfdf5;border:1px solid #6ee7b7;padding:12px 16px;border-radius:8px;margin-bottom:18px;">
          <strong>총 합계 예상가 (홈페이지 표시 전체 가격):</strong>
          <span style="font-size:18px;font-weight:800;color:#047857;margin-left:8px;">${breakdown.totalPerPersonKRW.toLocaleString()}원</span>
          <span style="color:#065f46;font-size:13px;margin-left:8px;">(${breakdown.totalPerPersonVND.toLocaleString()} VND)</span>
        </div>

        <h3 style="font-size:15px;margin:0 0 8px;">1. 항목별 세부 예상 가격</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px;">
          <thead>
            <tr style="background:#1e293b;color:#ffffff;">
              <th style="padding:8px;border:1px solid #334155;text-align:left;">구분</th>
              <th style="padding:8px;border:1px solid #334155;text-align:left;">일정</th>
              <th style="padding:8px;border:1px solid #334155;text-align:left;">세부 항목 및 산출 근거</th>
              <th style="padding:8px;border:1px solid #334155;text-align:right;">예상 (VND)</th>
              <th style="padding:8px;border:1px solid #334155;text-align:right;">예상 (원화)</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtmlRows}
            <tr style="background:#fef3c7;font-weight:800;">
              <td colspan="3" style="padding:10px;border:1px solid #cbd5e1;">합계 (총 예상 가격)</td>
              <td style="padding:10px;border:1px solid #cbd5e1;text-align:right;">${breakdown.totalPerPersonVND.toLocaleString()} VND</td>
              <td style="padding:10px;border:1px solid #cbd5e1;text-align:right;color:#b45309;">${breakdown.totalPerPersonKRW.toLocaleString()}원</td>
            </tr>
          </tbody>
        </table>

        <h3 style="font-size:15px;margin:0 0 8px;">2. 카테고리별 소계</h3>
        <table style="width:100%;max-width:460px;border-collapse:collapse;font-size:13px;margin-bottom:18px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="padding:6px 10px;border:1px solid #cbd5e1;text-align:left;">구분</th>
              <th style="padding:6px 10px;border:1px solid #cbd5e1;text-align:right;">소계 (VND)</th>
              <th style="padding:6px 10px;border:1px solid #cbd5e1;text-align:right;">소계 (원화)</th>
            </tr>
          </thead>
          <tbody>${catSummaryRows}</tbody>
        </table>

        <p style="font-size:12px;color:#475569;margin:14px 0 0;">
          📎 첨부된 엑셀 파일(<strong>${escapeHtml(breakdown.excelFileName)}</strong>)에는 자동 SUM 수식 시트, 인원별 단가표, 상세 일정표가 포함되어 있습니다.
        </p>
      </div>
    </div>
  `;

  return {
    subject,
    textBody: textLines.join('\n'),
    htmlBody
  };
}

export function buildAllProductsWorkbookBase64(
  products: Product[],
  rates?: ExchangeRates
): {
  base64: string;
  fileName: string;
  summaryRowsCount: number;
} {
  const rateBasis = rates ? getRatePer100VND(rates) : DEFAULT_CASH_BUY_KRW_PER_100_VND;
  const wb = XLSX.utils.book_new();
  const summarySheet: Array<Array<string | number>> = [
    ['신차오투어 전체 여행상품 항목별 예상 원가/가격 요약표 (관리자 대외비 · 현찰 살 때 환율 기준)'],
    ['생성 일시', new Date().toLocaleString('ko-KR'), '적용 환율 (현찰 살 때)', `100 VND ≈ ${rateBasis.toFixed(2)} KRW`],
    [],
    ['상품 ID', '카테고리', '지역', '도시', '상품명', '홈페이지 표시가격 (원)', '내부 산출 기준가 (원)', '내부 산출 (VND)', '산출 근거 구분']
  ];

  const itemizedSheet: Array<Array<string | number>> = [
    ['신차오투어 전체 상품 항목별 세부 내역 (현찰 살 때 환율 기준)'],
    [],
    ['상품명', '카테고리', '도시', '항목 구분', '적용 일정', '세부 항목명', '산출 근거', '예상 (VND)', '예상 (KRW)', '비고']
  ];

  products.forEach((product) => {
    const { breakdown, isExactPreset } = getConfidentialBreakdownForProduct(product, rates);
    const liveDisplayKRW = getCashBuyKRWPrice(product, rates);
    summarySheet.push([
      product.id,
      product.category,
      product.region,
      product.city,
      product.title,
      liveDisplayKRW > 0 ? liveDisplayKRW : '가격 문의',
      breakdown.totalPerPersonKRW,
      breakdown.totalPerPersonVND,
      isExactPreset ? `정밀 산출표(${breakdown.items.length}항목)` : '카테고리 표준 산출'
    ]);

    breakdown.items.forEach((item) => {
      itemizedSheet.push([
        product.title,
        product.category,
        product.city,
        item.category,
        item.dayOrScope,
        item.itemName,
        item.basis,
        item.perPersonVND,
        item.perPersonKRW,
        item.note || ''
      ]);
    });
  });

  const wsSummary = XLSX.utils.aoa_to_sheet(summarySheet);
  wsSummary['!cols'] = [
    { wch: 36 },
    { wch: 12 },
    { wch: 10 },
    { wch: 12 },
    { wch: 46 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 },
    { wch: 22 }
  ];
  XLSX.utils.book_append_sheet(wb, wsSummary, '1_전체상품_가격요약');

  const wsItemized = XLSX.utils.aoa_to_sheet(itemizedSheet);
  wsItemized['!cols'] = [
    { wch: 42 },
    { wch: 12 },
    { wch: 12 },
    { wch: 14 },
    { wch: 16 },
    { wch: 36 },
    { wch: 30 },
    { wch: 16 },
    { wch: 16 },
    { wch: 26 }
  ];
  XLSX.utils.book_append_sheet(wb, wsItemized, '2_전상품_항목별내역');

  // Include exact Central Grand Tour sheet as Sheet 3 if present
  const centralProduct = products.find((p) => p.id === CENTRAL_GRAND_TOUR_ID);
  if (centralProduct) {
    const centralBreakdown = repriceBreakdownForCashBuyRate(CENTRAL_GRAND_TOUR_BREAKDOWN, rateBasis);
    const centralWb = buildTourEstimateWorkbook(centralProduct, centralBreakdown);
    const firstSheetName = centralWb.SheetNames[0];
    if (firstSheetName && centralWb.Sheets[firstSheetName]) {
      XLSX.utils.book_append_sheet(
        wb,
        centralWb.Sheets[firstSheetName],
        '3_중부그랜드5일_정밀산출'
      );
    }
  }

  const fileName = `신차오투어_전상품_항목별_예상가격표_${new Date().toISOString().slice(0, 10)}.xlsx`;
  const base64 = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' }) as string;
  return { base64, fileName, summaryRowsCount: products.length };
}

export function downloadAllProductsWorkbook(products: Product[], rates?: ExchangeRates): string {
  const { base64, fileName } = buildAllProductsWorkbookBase64(products, rates);
  const wb = XLSX.read(base64, { type: 'base64' });
  XLSX.writeFile(wb, fileName);
  return fileName;
}

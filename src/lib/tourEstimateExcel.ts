import * as XLSX from 'xlsx';
import type { Product, TourCostBreakdown } from '../types';

export function buildTourEstimateWorkbook(
  product: Product,
  breakdown: TourCostBreakdown
): XLSX.WorkBook {
  const wb = XLSX.utils.book_new();
  const rate = breakdown.exchangeRateBasis || 5.85;

  // ========================================================================
  // Sheet 1: 1_항목별_예상가격표 (Itemized Cost Table with Live SUM Formulas)
  // ========================================================================
  const sheet1Rows: Array<Array<string | number | { f: string }>> = [
    ['신차오투어 (XinChaoTour) · 항목별 예상 견적 산출서 (엑셀)'],
    ['상품명', product.title],
    ['상품 ID', product.id, '', '여행 기간', product.duration || '4박 5일'],
    ['산출 기준', breakdown.baseCondition, '', '적용 환율', `100 VND ≈ ${rate.toFixed(2)} KRW`],
    [],
    [
      '구분',
      '적용 일정',
      '세부 항목명',
      '산출 근거',
      '기준 단가 (VND)',
      '기준 단가 (KRW)',
      '인원/회수 적용',
      '1인 부담 (VND)',
      '1인 예상가 (KRW)',
      '비고'
    ]
  ];

  const firstItemExcelRow = 7; // 1-indexed Excel row where items start
  breakdown.items.forEach((item) => {
    sheet1Rows.push([
      item.category,
      item.dayOrScope,
      item.itemName,
      item.basis,
      item.unitPriceVND,
      item.unitPriceKRW,
      item.quantityOrShare,
      item.perPersonVND,
      item.perPersonKRW,
      item.note || ''
    ]);
  });

  const lastItemExcelRow = firstItemExcelRow + breakdown.items.length - 1;
  sheet1Rows.push([
    '합계',
    '4박 5일 전체',
    '성인 1인 총 예상 상품가 (4인 출발 · 2인 1실 기준)',
    '항목별 전액 합산',
    '',
    '',
    '1인 기준',
    { f: `SUM(H${firstItemExcelRow}:H${lastItemExcelRow})` },
    { f: `SUM(I${firstItemExcelRow}:I${lastItemExcelRow})` },
    '홈페이지 표시 예상 가격 기준'
  ]);

  // Category sub-summary block below main table
  sheet1Rows.push([]);
  sheet1Rows.push(['[카테고리별 요약]']);
  sheet1Rows.push(['구분', '1인 합계 (VND)', '1인 합계 (KRW)', '구성 비중 (%)']);

  const categoryOrder = Array.from(new Set(breakdown.items.map((i) => i.category)));
  const summaryStartRow = lastItemExcelRow + 5;
  const totalExcelRow = lastItemExcelRow + 1;

  categoryOrder.forEach((cat, idx) => {
    const curRow = summaryStartRow + idx;
    sheet1Rows.push([
      cat,
      { f: `SUMIF(A${firstItemExcelRow}:A${lastItemExcelRow},A${curRow},H${firstItemExcelRow}:H${lastItemExcelRow})` },
      { f: `SUMIF(A${firstItemExcelRow}:A${lastItemExcelRow},A${curRow},I${firstItemExcelRow}:I${lastItemExcelRow})` },
      { f: `ROUND(C${curRow}/I${totalExcelRow}*100,1)` }
    ]);
  });

  const ws1 = XLSX.utils.aoa_to_sheet(sheet1Rows);
  ws1['!cols'] = [
    { wch: 13 }, // A: 구분
    { wch: 15 }, // B: 적용 일정
    { wch: 38 }, // C: 세부 항목명
    { wch: 34 }, // D: 산출 근거
    { wch: 16 }, // E: 기준 단가 VND
    { wch: 15 }, // F: 기준 단가 KRW
    { wch: 15 }, // G: 적용
    { wch: 16 }, // H: 1인 VND
    { wch: 16 }, // I: 1인 KRW
    { wch: 32 }  // J: 비고
  ];

  // Apply number formats for VND & KRW columns
  for (let r = firstItemExcelRow; r <= lastItemExcelRow + 1; r++) {
    ['E', 'F', 'H', 'I'].forEach((col) => {
      const cell = ws1[`${col}${r}`];
      if (cell && (typeof cell.v === 'number' || cell.f)) {
        cell.z = '#,##0';
      }
    });
  }
  for (let r = summaryStartRow; r < summaryStartRow + categoryOrder.length; r++) {
    ['B', 'C'].forEach((col) => {
      const cell = ws1[`${col}${r}`];
      if (cell) cell.z = '#,##0';
    });
    const pctCell = ws1[`D${r}`];
    if (pctCell) pctCell.z = '0.0"%"';
  }
  XLSX.utils.book_append_sheet(wb, ws1, '1_항목별_예상가격표');

  // ========================================================================
  // Sheet 2: 2_인원별_단가비교 (Group Size Comparison)
  // ========================================================================
  if (breakdown.groupTiers && breakdown.groupTiers.length > 0) {
    const sheet2Rows: Array<Array<string | number>> = [
      ['신차오투어 · 출발 인원별 1인 예상 가격 비교표'],
      ['상품명', product.title],
      ['기준 환율', `100 VND ≈ ${rate.toFixed(2)} KRW`],
      [],
      ['출발 인원 구분', '배차 차량', '1인 예상가 (VND)', '1인 예상가 (KRW)', '포함 조건 및 비고']
    ];
    breakdown.groupTiers.forEach((tier) => {
      sheet2Rows.push([
        tier.paxLabel,
        tier.vehicleType,
        tier.perPersonVND,
        tier.perPersonKRW,
        tier.note
      ]);
    });
    sheet2Rows.push([]);
    sheet2Rows.push(['※ 불포함 사항: 국제선 왕복 항공권, 개인 경비, 가이드/기사 매너팁, 주류/음료, 선택 관광, 부가세(VAT)']);

    const ws2 = XLSX.utils.aoa_to_sheet(sheet2Rows);
    ws2['!cols'] = [
      { wch: 26 },
      { wch: 20 },
      { wch: 18 },
      { wch: 18 },
      { wch: 42 }
    ];
    for (let r = 6; r < 6 + breakdown.groupTiers.length; r++) {
      ['C', 'D'].forEach((col) => {
        const cell = ws2[`${col}${r}`];
        if (cell) cell.z = '#,##0';
      });
    }
    XLSX.utils.book_append_sheet(wb, ws2, '2_인원별_단가비교');
  }

  // ========================================================================
  // Sheet 3: 3_일정표_및_포함내역 (5-Day Itinerary)
  // ========================================================================
  const sheet3Rows: Array<Array<string | number>> = [
    ['신차오투어 · 4박 5일 중부 그랜드 투어 상세 일정'],
    ['상품명', product.title],
    [],
    ['일차', '주요 일정', '세부 동선 안내', '포함 식사', '숙박']
  ];
  (product.itinerary || []).forEach((day) => {
    sheet3Rows.push([
      `${day.day}일차`,
      day.title,
      day.description,
      day.meal || '',
      day.hotel || ''
    ]);
  });
  const ws3 = XLSX.utils.aoa_to_sheet(sheet3Rows);
  ws3['!cols'] = [
    { wch: 10 },
    { wch: 42 },
    { wch: 62 },
    { wch: 36 },
    { wch: 24 }
  ];
  XLSX.utils.book_append_sheet(wb, ws3, '3_일정표_상세');

  return wb;
}

export function downloadTourEstimateExcel(product: Product, breakdown: TourCostBreakdown): void {
  const wb = buildTourEstimateWorkbook(product, breakdown);
  const fileName = breakdown.excelFileName || `${product.id}_estimate.xlsx`;
  XLSX.writeFile(wb, fileName);
}

export function buildTourEstimateExcelBase64(
  product: Product,
  breakdown: TourCostBreakdown
): { base64: string; fileName: string } {
  const wb = buildTourEstimateWorkbook(product, breakdown);
  const fileName = breakdown.excelFileName || `${product.id}_estimate.xlsx`;
  const base64 = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' }) as string;
  return { base64, fileName };
}

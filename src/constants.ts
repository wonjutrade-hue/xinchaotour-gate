import React from 'react';
import { trackVisitorEvent } from './lib/analytics';

export const COMPANY_PHONE = '010-5365-6019';
export const COMPANY_PHONE_TEL = 'tel:010-5365-6019';
export const DEFAULT_KAKAO_LINK = 'https://open.kakao.com/o/soRor6wi';
export const DEFAULT_KAKAO_CHANNEL = 'https://pf.kakao.com/_xincaotour';
export const KAKAO_ID = 'wonjutrade';

export const getKakaoDirectLink = (): string => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('kakao_direct_link');
    if (saved && saved.trim().startsWith('http')) {
      // If old default is cached, migrate to new 1:1 chat link
      if (saved.includes('sxeekUBi') || saved.includes('s7OOoshf')) {
        localStorage.setItem('kakao_direct_link', DEFAULT_KAKAO_LINK);
        return DEFAULT_KAKAO_LINK;
      }
      return saved.trim();
    }
  }
  return DEFAULT_KAKAO_LINK;
};

export const setKakaoDirectLink = (url: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('kakao_direct_link', url.trim());
  }
};

export const handleOpenKakaoTalkDirect = (e?: React.MouseEvent | React.TouchEvent | any) => {
  if (e && typeof e.stopPropagation === 'function') {
    e.stopPropagation();
  }

  trackVisitorEvent('kakao_click', '카카오톡 실시간 1:1 상담');
  const targetUrl = getKakaoDirectLink() || DEFAULT_KAKAO_LINK;

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // If clicked on an <a> tag already pointing to the Kakao link in a new tab, let native link navigation proceed
  const currentTarget = e?.currentTarget;
  if (
    currentTarget &&
    currentTarget.tagName === 'A' &&
    currentTarget.getAttribute('href') === targetUrl &&
    currentTarget.getAttribute('target') === '_blank'
  ) {
    return;
  }

  if (e && typeof e.preventDefault === 'function') {
    e.preventDefault();
  }

  const link = document.createElement('a');
  link.href = targetUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};






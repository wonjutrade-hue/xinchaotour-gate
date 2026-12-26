// Vietnam Major Golf Courses Official Website Directory & Resolvers

export interface GolfWebsiteInfo {
  name: string;
  nameEn: string;
  url: string;
  domain: string;
}

export const GOLF_OFFICIAL_WEBSITES: Record<string, GolfWebsiteInfo> = {
  // 1. 북부 (Northern Vietnam)
  'skylake': {
    name: '스카이레이크 리조트 & 골프 클럽',
    nameEn: 'Sky Lake Resort & Golf Club',
    url: 'https://skylakegolfclub.vn/',
    domain: 'skylakegolfclub.vn'
  },
  'kings-island': {
    name: 'BRG 킹스 아일랜드 골프 리조트',
    nameEn: 'BRG Kings Island Golf Resort',
    url: 'http://brgkingsislandgolf.vn/',
    domain: 'brgkingsislandgolf.vn'
  },
  'chilinh': {
    name: '치린 스타 골프 & 컨트리 클럽',
    nameEn: 'Chi Linh Star Golf & Country Club',
    url: 'https://chilinhgolf.com/',
    domain: 'chilinhgolf.com'
  },
  'trangan': {
    name: '짱안 골프 & 컨트리 클럽',
    nameEn: 'Trang An Golf & Country Club',
    url: 'https://trangangolf.com/',
    domain: 'trangangolf.com'
  },
  'flc-halong': {
    name: 'FLC 하롱베이 골프 클럽',
    nameEn: 'FLC Halong Bay Golf Club',
    url: 'https://flchalong.com.vn/',
    domain: 'flchalong.com.vn'
  },
  'legend-hill': {
    name: 'BRG 레전드 힐 컨트리 클럽',
    nameEn: 'BRG Legend Hill Country Club',
    url: 'https://brggolf.vn/legend-hill/',
    domain: 'brggolf.vn'
  },

  // 2. 중부 (Central Vietnam)
  'banahills': {
    name: '바나힐 골프 클럽',
    nameEn: 'Ba Na Hills Golf Club',
    url: 'https://banahillsgolf.com/',
    domain: 'banahillsgolf.com'
  },
  'brg-danang': {
    name: '레전드 다낭 골프 리조트 (구 BRG 다낭)',
    nameEn: 'Legend Danang Golf Resort',
    url: 'https://dananggolfclub.com/',
    domain: 'dananggolfclub.com'
  },
  'montgomerie': {
    name: '몽고메리 링크스 베트남',
    nameEn: 'Montgomerie Links Golf Club',
    url: 'https://montgomerielinks.com/',
    domain: 'montgomerielinks.com'
  },
  'hoiana-shores': {
    name: '호이아나 쇼어스 골프 클럽',
    nameEn: 'Hoiana Shores Golf Club',
    url: 'https://hoiana.com/golf/',
    domain: 'hoiana.com/golf'
  },
  'laguna-langco': {
    name: '라구나 랑코 골프 클럽',
    nameEn: 'Laguna Lang Co Golf Club',
    url: 'https://www.lagunalangco.com/en/golf/',
    domain: 'lagunalangco.com'
  },
  'vinpearl-nam-hoi-an': {
    name: '빈펄 골프 남호이안',
    nameEn: 'Vinpearl Golf Nam Hoi An',
    url: 'https://vinpearl.com/en/vinpearl-golf-nam-hoi-an',
    domain: 'vinpearl.com'
  },

  // 3. 남부 (Southern Vietnam)
  'bluffs-hotram': {
    name: '더 블러프스 그랜드 호짬',
    nameEn: 'The Bluffs Grand Ho Tram',
    url: 'https://thebluffshotram.com/',
    domain: 'thebluffshotram.com'
  },
  'tansonnhat': {
    name: '떤선녓 골프 코스',
    nameEn: 'Tan Son Nhat Golf Course',
    url: 'https://tansonnhatgolf.vn/',
    domain: 'tansonnhatgolf.vn'
  },
  'longthanh': {
    name: '롱탄 골프 클럽',
    nameEn: 'Long Thanh Golf Club',
    url: 'https://longthanhgolfresort.com/',
    domain: 'longthanhgolfresort.com'
  },
  'vinpearl-phuquoc': {
    name: '빈펄 골프 푸꾸옥',
    nameEn: 'Vinpearl Golf Phu Quoc',
    url: 'https://vinpearl.com/en/vinpearl-golf-phu-quoc',
    domain: 'vinpearl.com'
  },
  'dalat-palace': {
    name: '달랏 팰리스 골프 클럽',
    nameEn: 'Dalat Palace Golf Club',
    url: 'https://dalatpalacegolf.vn/',
    domain: 'dalatpalacegolf.vn'
  }
};

/**
 * Resolve official website URL by product ID or Title or Course Name
 */
export function resolveGolfOfficialWebsite(
  productOrIdOrName?: {
    id?: string;
    title?: string;
    officialWebsiteUrl?: string;
    websiteUrl?: string;
    golfSpecs?: {
      officialWebsiteUrl?: string;
      websiteUrl?: string;
      golfCourseNames?: string[];
      courseDetails?: { name?: string; officialWebsiteUrl?: string; websiteUrl?: string }[];
    };
  } | string | null
): string | undefined {
  if (!productOrIdOrName) return undefined;

  // 1. Direct explicit property
  if (typeof productOrIdOrName === 'object') {
    if (productOrIdOrName.officialWebsiteUrl) return productOrIdOrName.officialWebsiteUrl;
    if (productOrIdOrName.websiteUrl) return productOrIdOrName.websiteUrl;
    if (productOrIdOrName.golfSpecs?.officialWebsiteUrl) return productOrIdOrName.golfSpecs.officialWebsiteUrl;
    if (productOrIdOrName.golfSpecs?.websiteUrl) return productOrIdOrName.golfSpecs.websiteUrl;
  }

  // 2. Resolve via keyword matching (including course names/details for multi-course Stay & Play combos)
  const searchStr = (
    typeof productOrIdOrName === 'string'
      ? productOrIdOrName
      : [
          productOrIdOrName.id || '',
          productOrIdOrName.title || '',
          ...(productOrIdOrName.golfSpecs?.golfCourseNames || []),
          ...(productOrIdOrName.golfSpecs?.courseDetails?.map(c => c.name || '') || [])
        ].join(' ')
  ).toLowerCase();

  if (searchStr.includes('hanoi-3n54') || searchStr.includes('combo1') || searchStr.includes('combo 1')) {
    return GOLF_OFFICIAL_WEBSITES['skylake'].url;
  }
  if (searchStr.includes('muongthanh-combo2') || searchStr.includes('combo2') || searchStr.includes('combo 2')) {
    return GOLF_OFFICIAL_WEBSITES['montgomerie'].url;
  }

  if (searchStr.includes('bana') || searchStr.includes('바나힐')) {
    return GOLF_OFFICIAL_WEBSITES['banahills'].url;
  }
  if (searchStr.includes('skylake') || searchStr.includes('sky lake') || searchStr.includes('스카이레이크')) {
    return GOLF_OFFICIAL_WEBSITES['skylake'].url;
  }
  if (searchStr.includes('kings-island') || searchStr.includes('king\'s island') || searchStr.includes('kings island') || searchStr.includes('킹스')) {
    return GOLF_OFFICIAL_WEBSITES['kings-island'].url;
  }
  if (searchStr.includes('chilinh') || searchStr.includes('chi linh') || searchStr.includes('치린')) {
    return GOLF_OFFICIAL_WEBSITES['chilinh'].url;
  }
  if (searchStr.includes('trangan') || searchStr.includes('trang an') || searchStr.includes('짱안')) {
    return GOLF_OFFICIAL_WEBSITES['trangan'].url;
  }
  if (searchStr.includes('flc') || searchStr.includes('하롱베이')) {
    return GOLF_OFFICIAL_WEBSITES['flc-halong'].url;
  }
  if (searchStr.includes('montgomerie') || searchStr.includes('몽고메리')) {
    return GOLF_OFFICIAL_WEBSITES['montgomerie'].url;
  }
  if (searchStr.includes('hoiana') || searchStr.includes('호이아나')) {
    return GOLF_OFFICIAL_WEBSITES['hoiana-shores'].url;
  }
  if (searchStr.includes('laguna') || searchStr.includes('라구나')) {
    return GOLF_OFFICIAL_WEBSITES['laguna-langco'].url;
  }
  if (searchStr.includes('brg-danang') || searchStr.includes('legend danang') || searchStr.includes('레전드 다낭') || searchStr.includes('brg 다낭')) {
    return GOLF_OFFICIAL_WEBSITES['brg-danang'].url;
  }
  if (searchStr.includes('legend-hill') || searchStr.includes('legend hill') || searchStr.includes('레전드힐') || searchStr.includes('레전드 힐')) {
    return GOLF_OFFICIAL_WEBSITES['legend-hill'].url;
  }
  if (
    searchStr.includes('nam hoi an') ||
    searchStr.includes('nam-hoi-an') ||
    searchStr.includes('nam hội an') ||
    searchStr.includes('hội an') ||
    searchStr.includes('남호이안')
  ) {
    return GOLF_OFFICIAL_WEBSITES['vinpearl-nam-hoi-an'].url;
  }
  if (searchStr.includes('bluffs') || searchStr.includes('호짬') || searchStr.includes('블러프스')) {
    return GOLF_OFFICIAL_WEBSITES['bluffs-hotram'].url;
  }
  if (searchStr.includes('tansonnhat') || searchStr.includes('tan son nhat') || searchStr.includes('떤선녓')) {
    return GOLF_OFFICIAL_WEBSITES['tansonnhat'].url;
  }
  if (searchStr.includes('longthanh') || searchStr.includes('long thanh') || searchStr.includes('롱탄')) {
    return GOLF_OFFICIAL_WEBSITES['longthanh'].url;
  }
  if (searchStr.includes('phuquoc') || searchStr.includes('phu quoc') || searchStr.includes('푸꾸옥')) {
    return GOLF_OFFICIAL_WEBSITES['vinpearl-phuquoc'].url;
  }
  if (searchStr.includes('dalat') || searchStr.includes('da lat') || searchStr.includes('달랏')) {
    return GOLF_OFFICIAL_WEBSITES['dalat-palace'].url;
  }

  return undefined;
}

/**
 * Get domain display text (e.g. "banahillsgolf.com")
 */
export function getGolfWebsiteDomain(url?: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  }
}

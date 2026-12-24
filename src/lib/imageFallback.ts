/**
 * Clean image helper - Uses verified authentic Vietnam photography in /public/images/
 */
export const DEFAULT_TRAVEL_FALLBACK = "/images/danang_golden_bridge.jpg";

export const MASTER_UNIQUE_PRODUCT_IMAGES: Record<string, string> = {
  // 1. PRIVATE POOL VILLAS
  "prod-danang-villa-cysea-5bed": "https://a0.muscache.com/im/pictures/hosting/Hosting-1234407839831467877/original/d39f92f1-316d-4fd4-9014-21899e528396.jpeg",
  "prod-danang-villa-marble-6bed": "https://a0.muscache.com/im/pictures/hosting/Hosting-1596807485988738548/original/446c4cf5-db2f-4473-898b-e81124186cbc.jpeg",
  "prod-danang-villa-pearl-10bed": "https://a0.muscache.com/im/pictures/hosting/Hosting-1470661871888779964/original/ef25966e-087b-45bb-95ff-a510b9267b3b.jpeg",
  "prod-danang-villa-napoli-12bed": "https://a0.muscache.com/im/pictures/hosting/Hosting-1622142057449951853/original/baf84951-c9a1-44e8-8ff4-759f41e41414.jpeg",
  "prod-1787849206215": "/images/villa_danang_mykhe_6bed.jpg",

  // 2. NORTHERN VIETNAM TOURS
  "prod-north-vntravel-hagiang-babe-5d4n": "/images/bangioc.jpg",
  "prod-north-vntravel-hagiang-nhoque-4d3n": "/images/ha_giang_mapileng_1787098378307.jpg",
  "prod-north-vntravel-halong-cruise-4d3n": "/images/halong_cruise.jpg",
  "prod-north-vntravel-trangan-halong-3d2n": "/images/ninhbinh_trangan.jpg",
  "prod-north-vntravel-hanoi-trangan-halong-4d3n": "/images/ninhbinh_hangmua.jpg",
  "prod-north-vntravel-hanoi-halong-sapa-6d5n": "/images/sapa_fansipan.jpg",
  "prod-north-vntravel-hanoi-halong-sapa-5d4n": "/images/sapa_fansipan_clouds.jpg",
  "prod-hanoi-halong-pkg-01": "/images/hanoi_the_huc.jpg",
  "prod-hanoi-halong-pkg-02": "/images/halong_emerald_cruise_1787097807698.jpg",
  "prod-free-hanoi-halong-ninbinh-3n5d": "/images/hanoi_lake_view.jpg",

  // 3. CENTRAL VIETNAM TOURS (DANANG / HOI AN / HUE / PHONG NHA / QUY NHON / PHU YEN)
  "prod-central-vntravel-danang-bana-hoian-4d3n": "/images/danang_golden_bridge.jpg",
  "prod-central-vntravel-danang-hue-phongnha-4d3n": "/images/phong_nha_river.jpg",
  "prod-central-vntravel-danang-marblemountain-bana-hoian-phongnha-4d3n": "/images/danang_marble_mountains.jpg",
  "prod-central-vntravel-central-grand-tour-5d4n": "/images/banahills_clouds.jpg",
  "prod-central-vntravel-quynhon-phuyen-4d3n": "/images/quynhon_eogio.jpg",
  "prod-central-vntravel-quynhon-martial-3d2n": "/images/quynhon_beach.jpg",
  "prod-central-vntravel-danang-cu-lao-cham-3d2n": "/images/coral_reef_fish.jpg",
  "prod-central-vntravel-hue-heritage-royal-3d2n": "/images/hue_imperial_citadel.jpg",
  "prod-central-신짜오투어-01-danang-bana-hoian-3n5d": "/images/danang_golden_bridge_1786255489649.jpg",
  "prod-central-신짜오투어-02-danang-cu-lao-cham-3n5d": "/images/my_khe_beach_1786255505556.jpg",
  "prod-central-신짜오투어-03-danang-hoian-hue-3n5d": "/images/hue_imperial_citadel_1788400737935.jpg",
  "prod-central-신짜오투어-04-danang-nui-than-tai-3n5d": "/images/nui_than_tai_park.jpg",
  "prod-central-신짜오투어-05-danang-cu-lao-cham-4n6d": "/images/hoian_lantern_night_1787097792559.jpg",
  "prod-central-신짜오투어-06-danang-hoian-hue-4n6d": "/images/danang_city_dragon_1788400718422.jpg",
  "prod-central-신짜오투어-07-danang-nui-than-tai-4n6d": "/images/mykhe_beach.jpg",
  "prod-central-신짜오투어-08-danang-hue-phongnha-4n6d": "/images/phong_nha_cave.jpg",
  "prod-free-danang-hoian-3n5d": "/images/hoian_lantern.jpg",
  "prod-free-danang-hoian-hue-4n6d": "/images/danang_city_dragon.jpg",

  // 4. SOUTHERN & HIGHLAND TOURS (NHA TRANG / PHAN RANG / DA LAT / HO CHI MINH / MUI NE / PHU QUOC)
  "prod-south-vntravel-phuquoc-grandworld-4islands-3d2n": "/images/phuquoc_grand_world.jpg",
  "prod-south-vntravel-phuquoc-grandworld-honthom-safari-4d3n": "/images/hon_thom_aerial.jpg",
  "prod-south-vntravel-phuquoc-sunset-sanato-healing-3d2n": "/images/phuquoc_sunset.jpg",
  "prod-free-nhatrang-dalat-3n5d": "/images/nhatrang_bay.jpg",
  "prod-free-nhatrang-phanrang-dalat-4n6d": "/images/phanrang_desert_jeep.jpg",
  "prod-free-hochiminh-muine-3n5d": "/images/muine_sand.jpg",
  "prod-free-phuquoc-3n5d": "/images/phuquoc_kem_beach.jpg",
  "prod-nhatrang-dalat-vip-3n5d": "/images/dalat.jpg",

  // 5. GOLF COURSES & STAY-AND-PLAY PACKAGES
  "golf-north-skylake": "/images/golf_north_hanoi_lake.jpg",
  "golf-north-kings-island": "/images/vietnam_golf_resort.jpg",
  "golf-north-chilinh": "/images/golf_north_hanoi_lake.jpg",
  "golf-north-trangan": "/images/golf_pine_lake.jpg",
  "golf-north-flc-halong": "/images/golf_north_halong_bay.jpg",
  "golf-central-banahills": "/images/golf_central_bana_hills.jpg",
  "golf-central-brg-danang": "/images/golf_central_danang_links.jpg",
  "golf-central-montgomerie": "/images/vietnam_golf_resort_1787099191979.jpg",
  "golf-central-hoiana-shores": "/images/golf_hoiana_shores.jpg",
  "golf-central-laguna-langco": "/images/vietnam_golf_resort_1787099191979.jpg",
  "golf-south-bluffs-hotram": "/images/golf_south_hotram_bluffs.jpg",
  "golf-south-tansonnhat": "/images/vietnam_golf_resort.jpg",
  "golf-south-longthanh": "/images/golf_north_hanoi_lake.jpg",
  "golf-south-vinpearl-phuquoc": "/images/vietnam_golf_resort_1787099191979.jpg",
  "golf-south-dalat-palace": "/images/golf_dalat_palace_real.jpg",
  "golf-sp-north-flc-halong": "/images/golf_north_halong_bay.jpg",
  "golf-sp-north-skylake": "/images/golf_stay_play_resort.jpg",
  "golf-sp-north-hanoi-3n54": "/images/golf_north_hanoi_lake.jpg",
  "golf-sp-north-wyndham-combo1": "/images/golf_stay_play_resort.jpg",
  "golf-sp-central-laguna": "/images/golf_stay_play_resort.jpg",
  "golf-sp-central-hoiana": "/images/golf_hoiana_shores.jpg",
  "golf-sp-central-danang-3n54": "/images/golf_central_danang_links.jpg",
  "golf-sp-central-muongthanh-combo2": "/images/golf_central_bana_hills.jpg",
  "golf-sp-south-hotram": "/images/golf_south_hotram_bluffs.jpg",
  "golf-sp-south-phuquoc": "/images/vietnam_golf_resort.jpg",
  "golf-sp-south-dalat": "/images/golf_pine_lake.jpg"
};

export function isLegacyOrMismatchedUrl(url?: string, category?: string): boolean {
  if (!url || typeof url !== 'string') return true;
  const trimmed = url.trim();
  if (!trimmed || trimmed === 'VILLA_PHOTO_DATA' || trimmed === 'TEST_IMG') return true;
  if (trimmed.includes('images.unsplash.com')) return true;
  if (category === '골프투어') {
    if (
      trimmed.includes('ninhbinh_trangan') ||
      trimmed.includes('dalat_spring_lake')
    ) {
      return true;
    }
  }
  return false;
}

export function getProductFallbackImage(category?: string, city?: string): string {
  // 1. POOL VILLA MUST ALWAYS HAVE REAL POOL VILLA PHOTO
  if (category === '풀빌라') {
    if (city?.includes('다낭')) return '/images/villa_danang_mykhe_6bed.jpg';
    if (city?.includes('도심') || city?.includes('시티') || city?.includes('대저택')) return '/images/vietnam_city_villa.jpg';
    return '/images/vietnam_beach_villa.jpg';
  }

  // 2. GOLF TOUR MUST ALWAYS HAVE REAL GOLF PHOTO
  if (category === '골프투어') {
    if (city?.includes('호이안')) return '/images/golf_hoiana_shores.jpg';
    if (city?.includes('달랏')) return '/images/golf_dalat_palace_real.jpg';
    if (city?.includes('하롱')) return '/images/golf_north_halong_bay.jpg';
    if (city?.includes('다낭')) return '/images/golf_central_danang_links.jpg';
    return '/images/vietnam_golf_resort.jpg';
  }

  // 3. City-specific scenic spots for tours
  if (city) {
    if (city.includes('꾸이년') || city.includes('푸옌')) return '/images/quynhon_eogio.jpg';
    if (city.includes('퐁냐')) return '/images/phong_nha_river.jpg';
    if (city.includes('나트랑')) return '/images/nhatrang_bay.jpg';
    if (city.includes('달랏')) return '/images/dalat.jpg';
    if (city.includes('다낭')) return '/images/danang_golden_bridge.jpg';
    if (city.includes('호이안')) return '/images/hoian_lantern.jpg';
    if (city.includes('푸꾸옥')) return '/images/phuquoc_grand_world.jpg';
    if (city.includes('사파')) return '/images/sapa_fansipan_clouds.jpg';
    if (city.includes('하장')) return '/images/hagiang.jpg';
    if (city.includes('하노이')) return '/images/hanoi_lake_view.jpg';
    if (city.includes('하롱')) return '/images/halong_cruise.jpg';
    if (city.includes('닌빈')) return '/images/ninhbinh_hangmua.jpg';
    if (city.includes('무이네')) return '/images/muine_sand.jpg';
    if (city.includes('후에')) return '/images/hue_imperial_citadel.jpg';
    if (city.includes('판랑')) return '/images/phanrang_desert_jeep.jpg';
    if (city.includes('호치민')) return '/images/saigon_post_office.jpg';
  }
  return DEFAULT_TRAVEL_FALLBACK;
}

export function getDisplayProductImage(product?: { id?: string; imageUrl?: string; additionalImages?: string[]; category?: string; city?: string; title?: string; subTitle?: string } | null): string {
  if (!product) return DEFAULT_TRAVEL_FALLBACK;

  // 1. Clean custom user-uploaded or verified imageUrl takes top priority!
  if (!isLegacyOrMismatchedUrl(product.imageUrl, product.category)) {
    return product.imageUrl!.trim();
  }

  // 2. Fallback to DIRECT PRODUCT ID verified mapping if available
  const id = product.id || '';
  if (id && MASTER_UNIQUE_PRODUCT_IMAGES[id]) {
    return MASTER_UNIQUE_PRODUCT_IMAGES[id];
  }

  // 3. Check valid additional gallery images
  if (Array.isArray(product.additionalImages)) {
    const firstValid = product.additionalImages.find(
      img => !isLegacyOrMismatchedUrl(img, product.category)
    );
    if (firstValid) return firstValid.trim();
  }

  // 4. City & Category scenic spots fallback
  return getProductFallbackImage(product.category, product.city);
}

export function getDestinationPhotoPool(category?: string, city?: string): string[] {
  if (category === '풀빌라') {
    return [
      '/images/villa_danang_mykhe_6bed.jpg',
      '/images/vietnam_beach_villa.jpg',
      '/images/vietnam_city_villa.jpg',
      '/images/vietnam_beach_villa_1787099211528.jpg',
      '/images/vietnam_city_villa_1787099231914.jpg',
      '/images/mykhe_beach.jpg',
      '/images/golf_stay_play_resort.jpg'
    ];
  }

  if (category === '골프투어') {
    return [
      '/images/golf_central_danang_links.jpg',
      '/images/golf_central_bana_hills.jpg',
      '/images/golf_hoiana_shores.jpg',
      '/images/golf_north_hanoi_lake.jpg',
      '/images/golf_north_halong_bay.jpg',
      '/images/golf_south_hotram_bluffs.jpg',
      '/images/golf_dalat_palace_real.jpg',
      '/images/golf_pine_lake.jpg',
      '/images/vietnam_golf_resort.jpg',
      '/images/golf_stay_play_resort.jpg'
    ];
  }

  const c = city || '';
  if (c.includes('꾸이년') || c.includes('푸옌')) {
    return [
      '/images/quynhon_eogio.jpg',
      '/images/quynhon_beach.jpg',
      '/images/phuyen_ganhdadia.jpg',
      '/images/coral_reef_fish.jpg',
      '/images/mykhe_beach.jpg'
    ];
  }

  if (c.includes('다낭') || c.includes('호이안')) {
    return [
      '/images/danang_golden_bridge.jpg',
      '/images/banahills_clouds.jpg',
      '/images/hoian_lantern.jpg',
      '/images/hoian_lantern_night_1787097792559.jpg',
      '/images/danang_marble_mountains.jpg',
      '/images/coral_reef_fish.jpg',
      '/images/nui_than_tai_park.jpg',
      '/images/danang_city_dragon.jpg',
      '/images/mykhe_beach.jpg'
    ];
  }

  if (c.includes('후에') || c.includes('광빈') || c.includes('퐁냐')) {
    return [
      '/images/hue_imperial_citadel.jpg',
      '/images/hue_imperial_citadel_1788400737935.jpg',
      '/images/phong_nha_river.jpg',
      '/images/phong_nha_cave.jpg',
      '/images/danang_marble_mountains.jpg',
      '/images/banahills_clouds.jpg'
    ];
  }

  if (c.includes('나트랑') || c.includes('판랑')) {
    return [
      '/images/nhatrang_bay.jpg',
      '/images/nhatrang_ocean_bay_1787097818318.jpg',
      '/images/phanrang_desert_jeep.jpg',
      '/images/phanrang_desert_jeep_1788400701381.jpg',
      '/images/coral_reef_fish.jpg'
    ];
  }

  if (c.includes('달랏')) {
    return [
      '/images/dalat.jpg',
      '/images/dalat_flower_garden.jpg',
      '/images/dalat_flower_garden_1788400752600.jpg',
      '/images/dalat_spring_lake_1787099173538.jpg',
      '/images/nhatrang_bay.jpg'
    ];
  }

  if (c.includes('하노이') || c.includes('하롱') || c.includes('닌빈')) {
    return [
      '/images/hanoi_lake_view.jpg',
      '/images/hanoi_the_huc.jpg',
      '/images/halong_cruise.jpg',
      '/images/halong_emerald_cruise_1787097807698.jpg',
      '/images/ninhbinh_hangmua.jpg',
      '/images/ninhbinh_panorama.jpg',
      '/images/ninhbinh_trangan.jpg'
    ];
  }

  if (c.includes('사파') || c.includes('하장')) {
    return [
      '/images/sapa_fansipan.jpg',
      '/images/sapa_fansipan_clouds.jpg',
      '/images/sapa_fansipan_terraces_1786458401102.jpg',
      '/images/hagiang.jpg',
      '/images/ha_giang_mapileng_1787098378307.jpg',
      '/images/bangioc.jpg',
      '/images/cao_bang_bangioc_1787098400108.jpg'
    ];
  }

  if (c.includes('호치민') || c.includes('무이네')) {
    return [
      '/images/saigon_post_office.jpg',
      '/images/saigon_skyline_day.jpg',
      '/images/muine_sand.jpg',
      '/images/muine_sand_dunes_1787098437757.jpg',
      '/images/mekong_river_boat.jpg'
    ];
  }

  if (c.includes('푸꾸옥')) {
    return [
      '/images/phuquoc_grand_world.jpg',
      '/images/phuquoc_grand_world_night.jpg',
      '/images/hon_thom_aerial.jpg',
      '/images/phuquoc_kem_beach.jpg',
      '/images/phuquoc_sunset.jpg',
      '/images/phuquoc_sunset_beach.jpg',
      '/images/phuquoc_sunset_cablecar_1787098424693.jpg'
    ];
  }

  return [
    '/images/danang_golden_bridge.jpg',
    '/images/hoian_lantern.jpg',
    '/images/halong_cruise.jpg',
    '/images/phuquoc_grand_world.jpg',
    '/images/sapa_fansipan_clouds.jpg',
    '/images/hanoi_lake_view.jpg',
    '/images/nhatrang_bay.jpg'
  ];
}

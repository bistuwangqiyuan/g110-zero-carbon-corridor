/**
 * 站点摄影与示意图元数据
 * 摄影：Lorem Picsum（picsum.photos）固定 ID，仅作氛围与版式示意，非本项目现场实景。
 * 矢量：本站自绘示意 SVG，与可研工程图无替代关系。
 *
 * @see /media-credits/
 */

export type SitePhoto = {
  src: string;
  alt: string;
  /** 简短说明（页内可见） */
  caption: string;
  picsumId: number;
  width: number;
  height: number;
};

export type SiteIllustration = {
  src: string;
  alt: string;
};

export const heroAtmosphere: SitePhoto = {
  src: '/images/hero-atmosphere.jpg',
  alt: '山地与云层景观氛围示意，非 G110 走廊现场摄影',
  caption: '氛围摄影示意 · 非项目现场',
  picsumId: 1018,
  width: 2400,
  height: 1350,
};

/** 首页「走廊与能源」拼贴 */
export const homeMosaicPhotos: SitePhoto[] = [
  {
    src: '/images/corridor-landscape.jpg',
    alt: '开阔地貌与道路远景氛围示意',
    caption: '地貌远景',
    picsumId: 1025,
    width: 1920,
    height: 1080,
  },
  {
    src: '/images/infrastructure-wide.jpg',
    alt: '工业与基础设施远景氛围示意',
    caption: '基础设施',
    picsumId: 1062,
    width: 1920,
    height: 1080,
  },
  {
    src: '/images/energy-night.jpg',
    alt: '夜间城市灯光与能源消费意象氛围示意',
    caption: '夜间负荷',
    picsumId: 1073,
    width: 1920,
    height: 1080,
  },
  {
    src: '/images/green-ambient.jpg',
    alt: '森林与生态景观氛围示意，对应 ESG 与生态章节',
    caption: '生态意象',
    picsumId: 10,
    width: 1920,
    height: 1080,
  },
];

export const aboutBanner: SitePhoto = {
  src: '/images/road-ambient.jpg',
  alt: '公路透视与交通走廊氛围示意',
  caption: '交通走廊意象',
  picsumId: 163,
  width: 1920,
  height: 1080,
};

export const corridorBanner: SitePhoto = {
  src: '/images/corridor-landscape.jpg',
  alt: '走廊沿线地貌远景氛围示意',
  caption: '走廊地貌',
  picsumId: 1025,
  width: 1920,
  height: 1080,
};

export const resourcesBanner: SitePhoto = {
  src: '/images/wind-ambient.jpg',
  alt: '开阔天空与风场意象氛围示意',
  caption: '风光资源意象',
  picsumId: 118,
  width: 1920,
  height: 1080,
};

export const gridBanner: SitePhoto = {
  src: '/images/urban-grid.jpg',
  alt: '城市与电网负荷侧意象氛围示意',
  caption: '负荷侧与消纳',
  picsumId: 1074,
  width: 1920,
  height: 1080,
};

export const economicsBanner: SitePhoto = {
  src: '/images/tech-ambient.jpg',
  alt: '技术与数据意象氛围示意',
  caption: '投资测算与数字化',
  picsumId: 180,
  width: 1920,
  height: 1080,
};

export const esgBanner: SitePhoto = {
  src: '/images/green-ambient.jpg',
  alt: '森林与生态景观氛围示意，对应 ESG 与生物多样性章节',
  caption: '生态与 ESG',
  picsumId: 10,
  width: 1920,
  height: 1080,
};

/** 子系统详情页顶部摄影映射（与可研子系统一一对应，素材为示意） */
export const subsystemHeroPhoto: Record<
  'solar' | 'wind' | 'storage' | 'charging' | 'lighting' | 'grid-tie',
  SitePhoto
> = {
  solar: {
    src: '/images/solar-ambient.jpg',
    alt: '阳光与户外场地氛围示意，对应光伏子系统',
    caption: '光伏意象',
    picsumId: 158,
    width: 1920,
    height: 1080,
  },
  wind: {
    src: '/images/wind-ambient.jpg',
    alt: '开阔天空与风场氛围示意，对应风电子系统',
    caption: '风电意象',
    picsumId: 118,
    width: 1920,
    height: 1080,
  },
  storage: {
    src: '/images/tech-ambient.jpg',
    alt: '技术设备与机柜意象氛围示意，对应构网型储能',
    caption: '储能/电力电子意象',
    picsumId: 180,
    width: 1920,
    height: 1080,
  },
  charging: {
    src: '/images/energy-night.jpg',
    alt: '夜间能源与交通负荷意象氛围示意，对应充换电',
    caption: '充换电负荷侧',
    picsumId: 1073,
    width: 1920,
    height: 1080,
  },
  lighting: {
    src: '/images/urban-grid.jpg',
    alt: '城市道路与照明负荷意象氛围示意，对应智慧灯杆',
    caption: '道路照明与智慧城市',
    picsumId: 1074,
    width: 1920,
    height: 1080,
  },
  'grid-tie': {
    src: '/images/infrastructure-wide.jpg',
    alt: '电网与大型基础设施远景氛围示意，对应升压并网',
    caption: '并网与输电走廊',
    picsumId: 1062,
    width: 1920,
    height: 1080,
  },
};

export const subsystemIllustration: Record<
  'solar' | 'wind' | 'storage' | 'charging' | 'lighting' | 'grid-tie',
  SiteIllustration
> = {
  solar: { src: '/images/illus-solar.svg', alt: '光伏阵列与道路边坡一体化示意图（示意）' },
  wind: { src: '/images/illus-wind.svg', alt: '风电与走廊纵剖面关系示意图（示意）' },
  storage: { src: '/images/illus-storage.svg', alt: '储能系统与电网接口示意图（示意）' },
  charging: { src: '/images/illus-charging.svg', alt: '路侧充换电设施布局示意图（示意）' },
  lighting: { src: '/images/illus-lighting.svg', alt: '智慧灯杆与路域感知示意图（示意）' },
  'grid-tie': { src: '/images/illus-grid.svg', alt: '升压站与集电线路示意图（示意）' },
};

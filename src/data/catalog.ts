export interface LookPiece {
  id: string;
  category: 'SAREE' | 'BLOUSE' | 'CHOKER' | 'JHUMKAS' | 'BANGLES' | 'OTTIYANAM';
  name: string;
  price: number;
  image: string;
}

export interface StyledLook {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  modelImage: string;
  editorialImage: string;
  cardColor: string;
  cardTitleLine1: string;
  cardTitleLine2: string;
  titleColor: string;
  sareePrice: number;
  pieces: LookPiece[];
}

export interface RackItem {
  id: string;
  name: string;
  category: 'saree' | 'blouse';
  tags: ('Silk Sarees' | 'Silk Blouses' | 'Zari & Brocade' | 'Bridal Edit')[];
  price: number;
  frontImage: string;
  backImage: string;
  fabric: string;
  color: string;
  sizes: number[];
  inStock: string;
}

export interface MoodArch {
  id: string;
  label: string;
  image: string;
  description: string;
  targetSection: string;
}

export interface MuseReel {
  id: string;
  reelNo: string;
  fabric: string;
  title: string;
  location: string;
  videoUrl?: string;
  youtubeId?: string;
  caption: string;
  linkedSareeId: string;
}

export interface BridalSaree {
  id: string;
  name: string;
  fabricNote: string;
  price: number;
  originalPrice?: number;
  discountTag?: string;
  image: string;
}

export const HERO_TICKER_ITEMS = [
  { tag: 'THE LOOMS', text: 'Handwoven in Kanchipuram, one saree at a time' },
  { tag: 'TRY THE LOOK', text: 'Six Kanjivaram looks, styled head to toe' },
  { tag: 'PURE ZARI', text: 'Silver-core zari woven into every temple border' },
  { tag: 'THE RACK', text: 'Browse the full rail of silks & embroidered blouses' },
  { tag: 'BRIDAL', text: 'Heirloom bridal silks for the day that matters' },
];

export const SIX_MOODS: MoodArch[] = [
  {
    id: 'wedding-edit',
    label: 'WEDDING EDIT',
    image: `${import.meta.env.BASE_URL}assets/models/m1.png`,
    description: 'Ivory korvai weaves bordered with crimson & gold temple zari.',
    targetSection: '#bridal',
  },
  {
    id: 'kanchipuram-icons',
    label: 'KANCHIPURAM ICONS',
    image: `${import.meta.env.BASE_URL}assets/models/m3.png`,
    description: 'Deep emerald and temple-gold classics woven on three-shuttle looms.',
    targetSection: '#pick-a-silk',
  },
  {
    id: 'banarasi-heirlooms',
    label: 'BANARASI HEIRLOOMS',
    image: `${import.meta.env.BASE_URL}assets/models/m6.png`,
    description: 'Midnight indigo and rani silk brocades crafted for twilight celebrations.',
    targetSection: '#try-the-look',
  },
  {
    id: 'festive-radiance',
    label: 'FESTIVE RADIANCE',
    image: `${import.meta.env.BASE_URL}assets/models/m4.png`,
    description: 'Luminous rani magenta silks with antique gold floral jaal.',
    targetSection: '#the-rack',
  },
  {
    id: 'zari-signatures',
    label: 'ZARI SIGNATURES',
    image: `${import.meta.env.BASE_URL}assets/models/m2.png`,
    description: 'Intricate hand-finished borders and custom dori-tie silk blouses.',
    targetSection: '#the-rack',
  },
  {
    id: 'bridal-elan',
    label: 'BRIDAL ÉLAN',
    image: `${import.meta.env.BASE_URL}assets/models/m5.png`,
    description: 'Turmeric manjal and sacred forest-green drapes for the muhurtham.',
    targetSection: '#bridal',
  },
];

export const STYLED_LOOKS: StyledLook[] = [
  {
    id: 's1',
    index: 1,
    title: 'Royal Plum Floral',
    subtitle: 'Deep Jamun Kanjivaram with Antique Zari',
    modelImage: `${import.meta.env.BASE_URL}assets/s1/s1.png`,
    editorialImage: `${import.meta.env.BASE_URL}assets/models/m4.png`,
    cardColor: '#5B1E6E',
    cardTitleLine1: 'JAMUN',
    cardTitleLine2: 'ZARI SILK',
    titleColor: '#F9F3EE',
    sareePrice: 29800,
    pieces: [
      {
        id: 's1-saree',
        category: 'SAREE',
        name: 'Royal Jamun Kanjivaram with Floral Zari',
        price: 29800,
        image: `${import.meta.env.BASE_URL}assets/s1/s1.1.png`,
      },
      {
        id: 's1-blouse',
        category: 'BLOUSE',
        name: 'Plum Pure Silk Zari-Sleeve Blouse',
        price: 4200,
        image: `${import.meta.env.BASE_URL}assets/s1/s1.2.png`,
      },
      {
        id: 's1-choker',
        category: 'CHOKER',
        name: 'Ruby Kemp Temple Choker with Pearls',
        price: 9600,
        image: `${import.meta.env.BASE_URL}assets/s1/s1.3.png`,
      },
      {
        id: 's1-jhumkas',
        category: 'JHUMKAS',
        name: 'Kemp Dome Jhumkas with Pearl Drops',
        price: 4800,
        image: `${import.meta.env.BASE_URL}assets/s1/s1.4.png`,
      },
      {
        id: 's1-ottiyanam',
        category: 'OTTIYANAM',
        name: 'Floral Ruby Temple Ottiyanam',
        price: 14500,
        image: `${import.meta.env.BASE_URL}assets/s1/s1.6.png`,
      },
      {
        id: 's1-bangles',
        category: 'BANGLES',
        name: 'Jamun Lac & Nakshi Gold Bangle Stack',
        price: 3900,
        image: `${import.meta.env.BASE_URL}assets/s1/s1.5.png`,
      },
    ],
  },
  {
    id: 's2',
    index: 2,
    title: 'Ivory Crimson',
    subtitle: 'Ivory Kanjivaram with Crimson Zari Pallu',
    modelImage: `${import.meta.env.BASE_URL}assets/s2/s2.png`,
    editorialImage: `${import.meta.env.BASE_URL}assets/models/m1.png`,
    cardColor: '#8C1524',
    cardTitleLine1: 'IVORY',
    cardTitleLine2: 'KORVAI',
    titleColor: '#FFF7EF',
    sareePrice: 32000,
    pieces: [
      {
        id: 's2-saree',
        category: 'SAREE',
        name: 'Ivory Kanjivaram with Crimson Floral Border',
        price: 32000,
        image: `${import.meta.env.BASE_URL}assets/s2/s2.1.png`,
      },
      {
        id: 's2-blouse',
        category: 'BLOUSE',
        name: 'Crimson Silk Dori-Tie Zari Blouse',
        price: 4400,
        image: `${import.meta.env.BASE_URL}assets/s2/s2.2.png`,
      },
      {
        id: 's2-choker',
        category: 'CHOKER',
        name: 'Antique Temple Kemp Necklace',
        price: 9400,
        image: `${import.meta.env.BASE_URL}assets/s2/s2.3.png`,
      },
      {
        id: 's2-jhumkas',
        category: 'JHUMKAS',
        name: 'Classic Nakshi Gold Jhumkas',
        price: 4600,
        image: `${import.meta.env.BASE_URL}assets/s2/s2.4.png`,
      },
      {
        id: 's2-ottiyanam',
        category: 'OTTIYANAM',
        name: 'Heritage Ruby-Emerald Ottiyanam',
        price: 15000,
        image: `${import.meta.env.BASE_URL}assets/s2/s2.6.png`,
      },
      {
        id: 's2-bangles',
        category: 'BANGLES',
        name: 'Crimson Silk & Gold Bangle Stack',
        price: 3800,
        image: `${import.meta.env.BASE_URL}assets/s2/s2.5.png`,
      },
    ],
  },
  {
    id: 's3',
    index: 3,
    title: 'Midnight Indigo',
    subtitle: 'Neelam Blue Tissue Brocade & Polki Set',
    modelImage: `${import.meta.env.BASE_URL}assets/s3/s3.png`,
    editorialImage: `${import.meta.env.BASE_URL}assets/models/m2.png`,
    cardColor: '#1B2A59',
    cardTitleLine1: 'NEELAM',
    cardTitleLine2: 'BROCADE',
    titleColor: '#F5E6C8',
    sareePrice: 36500,
    pieces: [
      {
        id: 's3-saree',
        category: 'SAREE',
        name: 'Midnight Indigo Gold-Butti Kanjivaram',
        price: 36500,
        image: `${import.meta.env.BASE_URL}assets/s3/s3.1.png`,
      },
      {
        id: 's3-blouse',
        category: 'BLOUSE',
        name: 'Indigo Zardosi Vine Neckline Blouse',
        price: 5200,
        image: `${import.meta.env.BASE_URL}assets/s3/s3.2.png`,
      },
      {
        id: 's3-choker',
        category: 'CHOKER',
        name: 'Uncut Polki & Emerald Pearl Choker',
        price: 11800,
        image: `${import.meta.env.BASE_URL}assets/s3/s3.3.png`,
      },
      {
        id: 's3-jhumkas',
        category: 'JHUMKAS',
        name: 'Polki Floral Stud Jhumkas',
        price: 5400,
        image: `${import.meta.env.BASE_URL}assets/s3/s3.4.png`,
      },
      {
        id: 's3-bangles',
        category: 'BANGLES',
        name: 'Midnight Enamel & Polki Kada Stack',
        price: 4500,
        image: `${import.meta.env.BASE_URL}assets/s3/s3.5.png`,
      },
    ],
  },
  {
    id: 's4',
    index: 4,
    title: 'Emerald Temple',
    subtitle: 'Pachai Pattu Silk with Heavy Gold Pallu',
    modelImage: `${import.meta.env.BASE_URL}assets/s4/s4.png`,
    editorialImage: `${import.meta.env.BASE_URL}assets/models/m3.png`,
    cardColor: '#14533C',
    cardTitleLine1: 'PACHAI',
    cardTitleLine2: 'PATTU',
    titleColor: '#F7F1E1',
    sareePrice: 34200,
    pieces: [
      {
        id: 's4-saree',
        category: 'SAREE',
        name: 'Emerald Green Temple Zari Kanjivaram',
        price: 34200,
        image: `${import.meta.env.BASE_URL}assets/s4/s4.1.png`,
      },
      {
        id: 's4-blouse',
        category: 'BLOUSE',
        name: 'Emerald Hand-Embroidered Dori Blouse',
        price: 5800,
        image: `${import.meta.env.BASE_URL}assets/s4/s4.2.png`,
      },
      {
        id: 's4-choker',
        category: 'CHOKER',
        name: 'Lakshmi Gold Temple Choker',
        price: 10200,
        image: `${import.meta.env.BASE_URL}assets/s4/s4.3.png`,
      },
      {
        id: 's4-jhumkas',
        category: 'JHUMKAS',
        name: 'Antique Temple Bell Jhumkas',
        price: 4900,
        image: `${import.meta.env.BASE_URL}assets/s4/s4.4.png`,
      },
      {
        id: 's4-ottiyanam',
        category: 'OTTIYANAM',
        name: 'Emerald Stone Carved Ottiyanam',
        price: 15200,
        image: `${import.meta.env.BASE_URL}assets/s4/s4.6.png`,
      },
      {
        id: 's4-bangles',
        category: 'BANGLES',
        name: 'Pachai Glass & Gold Bangle Stack',
        price: 3600,
        image: `${import.meta.env.BASE_URL}assets/s4/s4.5.png`,
      },
    ],
  },
  {
    id: 's5',
    index: 5,
    title: 'Kanchi Rani',
    subtitle: 'Rani Magenta Kanjivaram with Gold Buttis',
    modelImage: `${import.meta.env.BASE_URL}assets/s5/s5.png`,
    editorialImage: `${import.meta.env.BASE_URL}assets/models/m4.png`,
    cardColor: '#C6184C',
    cardTitleLine1: 'KANCHI',
    cardTitleLine2: 'RANI',
    titleColor: '#FFFFFF',
    sareePrice: 32400,
    pieces: [
      {
        id: 's5-saree',
        category: 'SAREE',
        name: 'Kanchi Rani Magenta Pure Zari Saree',
        price: 32400,
        image: `${import.meta.env.BASE_URL}assets/s5/s5.1.png`,
      },
      {
        id: 's5-blouse',
        category: 'BLOUSE',
        name: 'Rani Silk Square-Neck Zari Blouse',
        price: 3900,
        image: `${import.meta.env.BASE_URL}assets/s5/s5.2.png`,
      },
      {
        id: 's5-choker',
        category: 'CHOKER',
        name: 'Kundan & Ruby Drop Bridal Choker',
        price: 10800,
        image: `${import.meta.env.BASE_URL}assets/s5/s5.3.png`,
      },
      {
        id: 's5-jhumkas',
        category: 'JHUMKAS',
        name: 'Meenakari & Pearl Drop Jhumkas',
        price: 4400,
        image: `${import.meta.env.BASE_URL}assets/s5/s5.4.png`,
      },
      {
        id: 's5-ottiyanam',
        category: 'OTTIYANAM',
        name: 'Kanchi Bridal Gold Ottiyanam',
        price: 14800,
        image: `${import.meta.env.BASE_URL}assets/s5/s5.6.png`,
      },
      {
        id: 's5-bangles',
        category: 'BANGLES',
        name: 'Rani Pink & Gold Kada Stack',
        price: 3800,
        image: `${import.meta.env.BASE_URL}assets/s5/s5.5.png`,
      },
    ],
  },
  {
    id: 's6',
    index: 6,
    title: 'Manjal Kalyanam',
    subtitle: 'Turmeric Gold Silk with Forest Border',
    modelImage: `${import.meta.env.BASE_URL}assets/s6/s6.png`,
    editorialImage: `${import.meta.env.BASE_URL}assets/models/m5.png`,
    cardColor: '#E5A919',
    cardTitleLine1: 'MANJAL',
    cardTitleLine2: 'GOLD',
    titleColor: '#1E160E',
    sareePrice: 28900,
    pieces: [
      {
        id: 's6-saree',
        category: 'SAREE',
        name: 'Manjal Kalyanam Pattu with Forest Border',
        price: 28900,
        image: `${import.meta.env.BASE_URL}assets/s6/s6.1.png`,
      },
      {
        id: 's6-blouse',
        category: 'BLOUSE',
        name: 'Forest Green Zardosi Dori-Back Blouse',
        price: 5600,
        image: `${import.meta.env.BASE_URL}assets/s6/s6.2.png`,
      },
      {
        id: 's6-choker',
        category: 'CHOKER',
        name: 'Temple Mango-Mala Gold Choker',
        price: 9800,
        image: `${import.meta.env.BASE_URL}assets/s6/s6.3.png`,
      },
      {
        id: 's6-jhumkas',
        category: 'JHUMKAS',
        name: 'Matte Gold Peacock Jhumkas',
        price: 4500,
        image: `${import.meta.env.BASE_URL}assets/s6/s6.4.png`,
      },
      {
        id: 's6-ottiyanam',
        category: 'OTTIYANAM',
        name: 'Muhurtham Coin & Ruby Ottiyanam',
        price: 15500,
        image: `${import.meta.env.BASE_URL}assets/s6/s6.6.png`,
      },
      {
        id: 's6-bangles',
        category: 'BANGLES',
        name: 'Forest Green & Gold Bridal Stack',
        price: 3700,
        image: `${import.meta.env.BASE_URL}assets/s6/s6.5.png`,
      },
    ],
  },
];

export const RACK_ITEMS: RackItem[] = [
  {
    id: 'rack-s1',
    name: 'KALA MANDIR ROYAL JAMUN BROCADE',
    category: 'saree',
    tags: ['Silk Sarees', 'Zari & Brocade'],
    price: 29800,
    frontImage: `${import.meta.env.BASE_URL}assets/s1/s1.1.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s1/s1.png`,
    fabric: 'Pure Mulberry Kanjivaram Silk · 2G Gold Zari',
    color: 'Deep Jamun Plum',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Available at Kanchipuram & Chennai Flagships',
  },
  {
    id: 'rack-s2',
    name: 'KALA MANDIR IVORY KORVAI PATTU',
    category: 'saree',
    tags: ['Silk Sarees', 'Bridal Edit'],
    price: 32000,
    frontImage: `${import.meta.env.BASE_URL}assets/s2/s2.1.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s2/s2.png`,
    fabric: 'Three-Shuttle Korvai Silk · Crimson Zari Pallu',
    color: 'Temple Ivory & Crimson',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Ready to ship · 3 pieces left',
  },
  {
    id: 'rack-s3',
    name: 'KALA MANDIR NEELAM TEMPLE BROCADE',
    category: 'saree',
    tags: ['Silk Sarees', 'Zari & Brocade'],
    price: 36500,
    frontImage: `${import.meta.env.BASE_URL}assets/s3/s3.1.png`,
    backImage: `${import.meta.env.BASE_URL}assets/models/m2.png`,
    fabric: 'Handloom Indigo Silk · Antique Zari Butti',
    color: 'Midnight Indigo',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Available online & Chennai Mylapore',
  },
  {
    id: 'rack-s4',
    name: 'KALA MANDIR PACHAI TEMPLE ZARI',
    category: 'saree',
    tags: ['Silk Sarees', 'Zari & Brocade', 'Bridal Edit'],
    price: 34200,
    frontImage: `${import.meta.env.BASE_URL}assets/s4/s4.1.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s4/s4.png`,
    fabric: 'Pure Kanjivaram · Heavy Floral Zari Border',
    color: 'Sacred Emerald',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Ready to ship · Worldwide dispatch',
  },
  {
    id: 'rack-s5',
    name: 'KALA MANDIR KANCHI RANI SILK',
    category: 'saree',
    tags: ['Silk Sarees', 'Bridal Edit'],
    price: 32400,
    frontImage: `${import.meta.env.BASE_URL}assets/s5/s5.1.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s5/s5.png`,
    fabric: 'Handwoven Silk · Classic Gold Rudraksha Border',
    color: 'Kanchi Rani Magenta',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Available at all Kala Mandir ateliers',
  },
  {
    id: 'rack-s6',
    name: 'KALA MANDIR MANJAL KALYANAM PATTU',
    category: 'saree',
    tags: ['Silk Sarees', 'Zari & Brocade', 'Bridal Edit'],
    price: 28900,
    frontImage: `${import.meta.env.BASE_URL}assets/s6/s6.1.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s6/s6.png`,
    fabric: 'Muhurtham Turmeric Silk · Korvai Green Border',
    color: 'Manjal Gold & Forest',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Ready to ship · Bridal Priority',
  },
  {
    id: 'rack-b1',
    name: 'KALA MANDIR JAMUN ZARI BLOUSE',
    category: 'blouse',
    tags: ['Silk Blouses'],
    price: 4200,
    frontImage: `${import.meta.env.BASE_URL}assets/s1/s1.2.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s1/s1.png`,
    fabric: 'Pure Kanchipuram Silk · Elbow Sleeve Zari',
    color: 'Deep Jamun',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Made to measure in 48 hours',
  },
  {
    id: 'rack-b2',
    name: 'KALA MANDIR CRIMSON DORI BLOUSE',
    category: 'blouse',
    tags: ['Silk Blouses'],
    price: 4400,
    frontImage: `${import.meta.env.BASE_URL}assets/s2/s2.2.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s2/s2.png`,
    fabric: 'Raw Silk · Gold Tassel Tie Back',
    color: 'Sindoor Crimson',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'In stock across sizes 34–42',
  },
  {
    id: 'rack-b3',
    name: 'KALA MANDIR INDIGO VINE BLOUSE',
    category: 'blouse',
    tags: ['Silk Blouses', 'Zari & Brocade'],
    price: 5200,
    frontImage: `${import.meta.env.BASE_URL}assets/s3/s3.2.png`,
    backImage: `${import.meta.env.BASE_URL}assets/models/m2.png`,
    fabric: 'Hand-Embroidered Zardosi & Silk',
    color: 'Midnight Indigo',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Available at Chennai & Bengaluru',
  },
  {
    id: 'rack-b4',
    name: 'KALA MANDIR EMERALD ZARDOSI BLOUSE',
    category: 'blouse',
    tags: ['Silk Blouses', 'Bridal Edit'],
    price: 5800,
    frontImage: `${import.meta.env.BASE_URL}assets/s4/s4.2.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s4/s4.png`,
    fabric: 'Artisanal Hand-Embroidered Silk · Dori Tie',
    color: 'Temple Emerald',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Limited Atelier Edition',
  },
  {
    id: 'rack-b5',
    name: 'KALA MANDIR RANI RAW SILK BLOUSE',
    category: 'blouse',
    tags: ['Silk Blouses'],
    price: 3900,
    frontImage: `${import.meta.env.BASE_URL}assets/s5/s5.2.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s5/s5.png`,
    fabric: 'Pure Raw Silk · Square Neck Zari Cuff',
    color: 'Rani Magenta',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Ready to ship today',
  },
  {
    id: 'rack-b6',
    name: 'KALA MANDIR FOREST BRIDAL BLOUSE',
    category: 'blouse',
    tags: ['Silk Blouses', 'Bridal Edit'],
    price: 5600,
    frontImage: `${import.meta.env.BASE_URL}assets/s6/s6.2.png`,
    backImage: `${import.meta.env.BASE_URL}assets/s6/s6.png`,
    fabric: 'Hand-Embroidered Forest Silk · Gold Bell Tassels',
    color: 'Forest Green',
    sizes: [34, 36, 38, 40, 42],
    inStock: 'Available in sizes 34–42',
  },
];

export const MUSE_FILM_LEFT_PHOTOS = [
  `${import.meta.env.BASE_URL}assets/models/m1.png`,
  `${import.meta.env.BASE_URL}assets/models/m3.png`,
  `${import.meta.env.BASE_URL}assets/models/m5.png`,
  `${import.meta.env.BASE_URL}assets/models/m7.png`,
];

export const MUSE_FILM_RIGHT_PHOTOS = [
  `${import.meta.env.BASE_URL}assets/models/m2.png`,
  `${import.meta.env.BASE_URL}assets/models/m4.png`,
  `${import.meta.env.BASE_URL}assets/models/m6.png`,
  `${import.meta.env.BASE_URL}assets/models/m8.png`,
];

export const MUSE_REELS: MuseReel[] = [
  {
    id: 'reel-1',
    reelNo: 'REEL 01',
    fabric: 'KANCHIPURAM SILK',
    title: 'Temple Courtyard',
    location: 'Kanchipuram Atelier',
    videoUrl: `${import.meta.env.BASE_URL}assets/videos/reel-1.mp4`,
    caption: 'Handwoven Kanjivaram drape catching warm heritage light across the zari border.',
    linkedSareeId: 'rack-s1',
  },
  {
    id: 'reel-2',
    reelNo: 'REEL 02',
    fabric: 'PURE ZARI PATTU',
    title: 'Golden Pallu Flow',
    location: 'Heritage Loom House',
    videoUrl: `${import.meta.env.BASE_URL}assets/videos/reel-2.mp4`,
    caption: 'Fluid pleat movement showcasing three-shuttle korvai borders in motion.',
    linkedSareeId: 'rack-s2',
  },
  {
    id: 'reel-3',
    reelNo: 'REEL 03',
    fabric: 'KALA MANDIR · YOUTUBE',
    title: 'Kalamandir Sarees',
    location: 'Weavers Price Showcase',
    youtubeId: 'qg-dy2OD6Jg',
    caption: 'Featured Kala Mandir saree showcase directly from YouTube.',
    linkedSareeId: 'rack-s3',
  },
  {
    id: 'reel-4',
    reelNo: 'REEL 04',
    fabric: 'BRIDAL KANJIVARAM',
    title: 'Muhurtham Grace',
    location: "The Bride's Chamber",
    videoUrl: `${import.meta.env.BASE_URL}assets/videos/reel-4.mp4`,
    caption: 'Ceremonial silk styled with temple gold jewelry for the wedding morning.',
    linkedSareeId: 'rack-s4',
  },
  {
    id: 'reel-5',
    reelNo: 'REEL 05',
    fabric: 'TISSUE SILK',
    title: 'Festive Radiance',
    location: 'Mylapore Verandah',
    videoUrl: `${import.meta.env.BASE_URL}assets/videos/reel-5.mp4`,
    caption: 'Luminous silk pleats drifting effortlessly through sunlit stone arches.',
    linkedSareeId: 'rack-s5',
  },
  {
    id: 'reel-6',
    reelNo: 'REEL 06',
    fabric: 'HEIRLOOM WEAVE',
    title: 'Swarna Heritage',
    location: 'Sannadhi Street, Kanchi',
    videoUrl: `${import.meta.env.BASE_URL}assets/videos/reel-6.mp4`,
    caption: 'Timeless handloom craftsmanship worn with quiet regal poise.',
    linkedSareeId: 'rack-s6',
  },
];

export const BRIDAL_COLLECTION: BridalSaree[] = [
  {
    id: 'bridal-1',
    name: 'Ivory Temple Korvai',
    fabricNote: 'Pattu · Crimson-gold zari pallu',
    price: 29440,
    originalPrice: 32000,
    discountTag: '-8%',
    image: `${import.meta.env.BASE_URL}assets/models/m1.png`,
  },
  {
    id: 'bridal-2',
    name: 'Neelam Bridal Brocade',
    fabricNote: 'Tissue Silk · Midnight antique pallu',
    price: 36500,
    image: `${import.meta.env.BASE_URL}assets/models/m2.png`,
  },
  {
    id: 'bridal-3',
    name: 'Pachai Varam Kanjivaram',
    fabricNote: 'Three-shuttle · Temple border gold',
    price: 30780,
    originalPrice: 34200,
    discountTag: '-10%',
    image: `${import.meta.env.BASE_URL}assets/models/m3.png`,
  },
  {
    id: 'bridal-4',
    name: 'Manjal Kalyanam Pattu',
    fabricNote: 'Pattu · Forest-gold pallu',
    price: 28900,
    image: `${import.meta.env.BASE_URL}assets/models/m5.png`,
  },
  {
    id: 'bridal-5',
    name: 'Rani Muhurtham Silk',
    fabricNote: 'Pure Mulberry · Floral jaal pallu',
    price: 28512,
    originalPrice: 32400,
    discountTag: '-12%',
    image: `${import.meta.env.BASE_URL}assets/models/m4.png`,
  },
  {
    id: 'bridal-6',
    name: 'Twin Atelier Heirlooms',
    fabricNote: 'Banarasi & Kanjivaram · Gold tissue',
    price: 38400,
    image: `${import.meta.env.BASE_URL}assets/models/m6.png`,
  },
  {
    id: 'bridal-7',
    name: 'Swarna Amber Tissue',
    fabricNote: 'Kora Tissue · Heavy zari border',
    price: 35200,
    image: `${import.meta.env.BASE_URL}assets/models/m9.png`,
  },
];

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

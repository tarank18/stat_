export type FilterCategory = 'ALL' | 'NOTEBOOKS' | 'PENS' | 'PLANNERS' | 'ACCESSORIES';

export type CollectionMoodId = 'study-edit' | 'journal-plan' | 'desk-aesthetics';

export interface ProductVariant {
  name: string;
  swatchHex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductMediaItem {
  type: 'photo' | 'sticker-studio' | 'washi-studio';
  src?: string;
  alt: string;
  caption: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  filterGroup: Exclude<FilterCategory, 'ALL'>;
  collections: CollectionMoodId[];
  price: string;
  numericPrice: number;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  media: ProductMediaItem[];
}

export const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'NOTEBOOKS', label: 'Notebooks' },
  { id: 'PENS', label: 'Pens' },
  { id: 'PLANNERS', label: 'Planners' },
  { id: 'ACCESSORIES', label: 'Accessories' },
];

export const COLLECTION_MOODS: {
  id: CollectionMoodId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  bgClass: string;
  accentBgClass: string;
  imageSrc: string;
  imageAlt: string;
}[] = [
  {
    id: 'study-edit',
    index: '01',
    title: 'The Study Edit',
    subtitle: 'Notebooks, pens and highlighters',
    description:
      'Calming ink tones and smooth-glide pages built for late-night revision, tidy margin notes, and colour-coded chapters.',
    bgClass: 'bg-[#DDF1EC]',
    accentBgClass: 'bg-[#BDE5DF]',
    imageSrc: '/src/assets/images/product_highlighters_1797325605487.jpg',
    imageAlt: 'Pastel teal, lavender, rose, and buttercream study highlighters arranged on white linen',
  },
  {
    id: 'journal-plan',
    index: '02',
    title: 'Journal & Plan',
    subtitle: 'Planners, journals and sticky notes',
    description:
      'Lay-flat spreads and velvety cream paper that turn morning planning rituals and quiet reflections into something you look forward to.',
    bgClass: 'bg-[#EAE4F7]',
    accentBgClass: 'bg-[#DCD2F4]',
    imageSrc: '/src/assets/images/product_weekly_planner_1797325605891.jpg',
    imageAlt: 'Open pastel lavender and white weekly planner with a pastel teal gel pen',
  },
  {
    id: 'desk-aesthetics',
    index: '03',
    title: 'Desk Aesthetics',
    subtitle: 'Desk accessories, stickers and washi tapes',
    description:
      'Tactile vinyl decals, gingham washi strips, and pastel paper accents to personalise every laptop lid, pen cup, and journal margin.',
    bgClass: 'bg-[#F5D9E7]/75',
    accentBgClass: 'bg-[#F5D9E7]',
    imageSrc: '/src/assets/images/hero_stationery_flatlay_1797325602707.jpg',
    imageAlt: 'Pastel stationery flat lay with patterned washi tapes, flower stickers, and pastel notebooks',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'the-daily-journal',
    name: 'THE DAILY JOURNAL',
    category: 'Notebooks',
    filterGroup: 'NOTEBOOKS',
    collections: ['study-edit', 'journal-plan'],
    price: '₹299',
    numericPrice: 299,
    tag: 'Bestseller',
    shortDescription:
      'A beautiful everyday journal for your thoughts, plans and big ideas.',
    fullDescription:
      'Bound in a soft-touch linen hardcover with delicate blind-debossed florals and a satin tassel ribbon bookmark. Crafted with thick 100 GSM bleed-resistant cream pages that open completely flat for effortless writing and sketching.',
    variants: [
      { name: 'Pastel Lavender', swatchHex: '#DCD2F4' },
      { name: 'Mint Teal', swatchHex: '#BDE5DF' },
      { name: 'Blush Pink', swatchHex: '#F5D9E7' },
      { name: 'Cloud Ivory', swatchHex: '#F7F5FA' },
    ],
    specs: [
      { label: 'Size', value: 'A5 · 148 × 210 mm' },
      { label: 'Pages', value: '192 Dotted & Ruled Hybrid' },
      { label: 'Paper Weight', value: '100 GSM Archival Cream' },
      { label: 'Binding', value: '180° Lay-Flat Smyth Sewn' },
    ],
    media: [
      {
        type: 'photo',
        src: '/src/assets/images/product_daily_journal_1797325603410.jpg',
        alt: 'Pastel lavender hardcover Daily Journal notebook with ribbon bookmark',
        caption: 'Studio Front View · Pastel Lavender',
      },
      {
        type: 'photo',
        src: '/src/assets/images/lifestyle_study_desk_1797325605600.jpg',
        alt: 'Daily Journal lying open on sunlit study desk',
        caption: 'In Use · Lay-Flat Open Spread',
      },
      {
        type: 'photo',
        src: '/src/assets/images/hero_stationery_flatlay_1797325602707.jpg',
        alt: 'Lavender and pastel teal journals styled in flat-lay',
        caption: 'Colour Pairing · Lavender & Mint Teal',
      },
    ],
  },
  {
    id: 'dreamy-gel-pen-set',
    name: 'DREAMY GEL PEN SET',
    category: 'Pens',
    filterGroup: 'PENS',
    collections: ['study-edit'],
    price: '₹199',
    numericPrice: 199,
    tag: 'Desk Essential',
    shortDescription:
      'Smooth-writing pastel gel pens for notes, doodles and creative ideas.',
    fullDescription:
      'A curated pack of six 0.5mm fine-point gel pens housed in velvety matte pastel barrels. Engineered with quick-dry Japanese-style gel ink so your left-hand sweeps and crisp headings never smudge.',
    variants: [
      { name: 'Pastel Six-Pack (Black Ink)', swatchHex: '#DCD2F4' },
      { name: 'Lavender & Teal Ink Set', swatchHex: '#BDE5DF' },
      { name: 'Blush & Espresso Ink Set', swatchHex: '#F5D9E7' },
    ],
    specs: [
      { label: 'Set Count', value: '6 Matte Barrel Gel Pens' },
      { label: 'Tip Size', value: '0.5 mm Needle Fine Point' },
      { label: 'Ink Formula', value: 'Quick-Dry Low-Smudge Gel' },
      { label: 'Grip', value: 'Soft Matte Ergonomic Barrel' },
    ],
    media: [
      {
        type: 'photo',
        src: '/src/assets/images/product_gel_pens_1797325606521.jpg',
        alt: 'Six pastel gel pens in lavender, teal, blush pink, and cream',
        caption: 'Complete 6-Piece Pastel Barrel Set',
      },
      {
        type: 'photo',
        src: '/src/assets/images/hero_stationery_flatlay_1797325602707.jpg',
        alt: 'Pastel gel pens paired with notebooks on linen desk',
        caption: 'Desk Flat-Lay Pairing',
      },
    ],
  },
  {
    id: 'study-buddy-highlighters',
    name: 'STUDY BUDDY HIGHLIGHTERS',
    category: 'Highlighters',
    filterGroup: 'PENS',
    collections: ['study-edit'],
    price: '₹249',
    numericPrice: 249,
    tag: 'Study Favourite',
    shortDescription:
      'Soft-toned highlighters to make every page organised and colourful.',
    fullDescription:
      'Say goodbye to harsh neon glare. Our four mild pastel highlighters feature dual chisel-and-fine tips that glide softly over printed text and gel ink without bleeding through standard notebook pages.',
    variants: [
      { name: 'Mild Pastel Quartet', swatchHex: '#BDE5DF' },
      { name: 'Dreamy Lavender & Mint', swatchHex: '#DCD2F4' },
      { name: 'Soft Peach & Rose', swatchHex: '#F5D9E7' },
    ],
    specs: [
      { label: 'Pack Size', value: '4 Dual-Tip Highlighters' },
      { label: 'Tip Design', value: '4 mm Chisel + 1 mm Fine Bullet' },
      { label: 'Ink Tone', value: 'Eye-Friendly Mild Pastel' },
      { label: 'Paper Safety', value: 'Water-Based Non-Bleed' },
    ],
    media: [
      {
        type: 'photo',
        src: '/src/assets/images/product_highlighters_1797325605487.jpg',
        alt: 'Four pastel highlighters in mint teal, lavender, dusty rose, and buttercream',
        caption: 'Mild Pastel Quartet · Dual Tip',
      },
      {
        type: 'photo',
        src: '/src/assets/images/lifestyle_study_desk_1797325605600.jpg',
        alt: 'Highlighters stored in speckled ceramic pen cup on sunlit desk',
        caption: 'Everyday Desk Companion',
      },
    ],
  },
  {
    id: 'little-things-sticker-pack',
    name: 'LITTLE THINGS STICKER PACK',
    category: 'Stickers',
    filterGroup: 'ACCESSORIES',
    collections: ['desk-aesthetics', 'journal-plan'],
    price: '₹149',
    numericPrice: 149,
    tag: 'Cute Alert',
    shortDescription:
      'Cute decorative stickers for journals, planners and laptops.',
    fullDescription:
      'Four die-cut illustrated sheets packed with tiny tulips, pressed wildflowers, dreamy clouds, matcha cups, and hand-lettered reminders. Printed on matte waterproof vinyl that peels cleanly without tearing.',
    variants: [
      { name: 'Botanical & Sparkle Pack', swatchHex: '#F5D9E7' },
      { name: 'Cozy Desk & Coffee Pack', swatchHex: '#EAE4F7' },
      { name: 'Planner Icons & Dates', swatchHex: '#DDF1EC' },
    ],
    specs: [
      { label: 'Contents', value: '4 Die-Cut Sheets (64+ Stickers)' },
      { label: 'Material', value: 'Matte Waterproof Vinyl' },
      { label: 'Finish', value: 'Kiss-Cut Easy Peel Border' },
      { label: 'Ideal For', value: 'Journals, Phone Cases & Laptops' },
    ],
    media: [
      {
        type: 'sticker-studio',
        alt: 'Pastel die-cut floral, cloud, coffee cup, and sparkle sticker sheets',
        caption: 'Illustrated Die-Cut Sticker Sheets',
      },
      {
        type: 'photo',
        src: '/src/assets/images/hero_stationery_flatlay_1797325602707.jpg',
        alt: 'Floral sticker sheets arranged with notebooks and washi tape',
        caption: 'Styled Beside The Daily Journal',
      },
    ],
  },
  {
    id: 'the-weekly-planner',
    name: 'THE WEEKLY PLANNER',
    category: 'Planners',
    filterGroup: 'PLANNERS',
    collections: ['journal-plan'],
    price: '₹349',
    numericPrice: 349,
    tag: 'Get Organised',
    shortDescription:
      'Plan your week, organise your goals and make every day count.',
    fullDescription:
      'An undated 52-week lay-flat planner designed around spacious Monday-to-Sunday spreads, habit check-ins, weekly priorities, and gentle reflection prompts—start any week of the year with zero wasted pages.',
    variants: [
      { name: 'Lavender & Pure White', swatchHex: '#EAE4F7' },
      { name: 'Mint Teal & Cream', swatchHex: '#DDF1EC' },
      { name: 'Blush Rose & Ivory', swatchHex: '#F5D9E7' },
    ],
    specs: [
      { label: 'Format', value: 'Undated 52-Week Spread' },
      { label: 'Dimensions', value: 'B5 · 176 × 250 mm' },
      { label: 'Paper Weight', value: '120 GSM Thick Smooth White' },
      { label: 'Extras', value: 'Weekly Goals & To-Do Checklist' },
    ],
    media: [
      {
        type: 'photo',
        src: '/src/assets/images/product_weekly_planner_1797325605891.jpg',
        alt: 'Open Weekly Planner showing Monday to Sunday spread and pastel teal pen',
        caption: 'Clean Monday–Sunday Spread',
      },
      {
        type: 'photo',
        src: '/src/assets/images/lifestyle_study_desk_1797325605600.jpg',
        alt: 'Weekly planner styled on sunlit morning desk',
        caption: 'Morning Desk Routine',
      },
    ],
  },
  {
    id: 'washi-tape-party',
    name: 'WASHI TAPE PARTY',
    category: 'Accessories',
    filterGroup: 'ACCESSORIES',
    collections: ['desk-aesthetics'],
    price: '₹179',
    numericPrice: 179,
    tag: 'Creative Pick',
    shortDescription:
      'Decorative pastel washi tapes for journals, crafts and creative projects.',
    fullDescription:
      'Six coordinated rolls of translucent Japanese-style rice paper tape featuring lavender gingham, pressed meadow florals, mint grid lines, and subtle gold foil accents. Tears neatly by hand and repositions cleanly.',
    variants: [
      { name: 'Pastel Gingham & Floral (6 Rolls)', swatchHex: '#DCD2F4' },
      { name: 'Mint Grid & Botanical (6 Rolls)', swatchHex: '#BDE5DF' },
      { name: 'Blush & Gold Foil Mix (6 Rolls)', swatchHex: '#F5D9E7' },
    ],
    specs: [
      { label: 'Set Includes', value: '6 Coordinated Washi Rolls' },
      { label: 'Widths', value: '15 mm (×4) & 10 mm (×2)' },
      { label: 'Length', value: '5 Metres Per Roll' },
      { label: 'Material', value: 'Repositionable Rice Paper' },
    ],
    media: [
      {
        type: 'washi-studio',
        alt: 'Six pastel patterned washi tape rolls in lavender, mint teal, and blush pink',
        caption: '6-Roll Pastel Washi Collection',
      },
      {
        type: 'photo',
        src: '/src/assets/images/hero_stationery_flatlay_1797325602707.jpg',
        alt: 'Pastel patterned washi tape rolls in flat-lay setup',
        caption: 'Flat-Lay Texture & Scale',
      },
    ],
  },
];

import { Author, Book, BookCategory, CategoryInfo, SortOption } from '../types/book';

export const HERO_BANNER_ARTWORK = '/src/assets/images/hero_monsoon_cartographer_1795758947513.jpg';
export const EDITORIAL_CAMPAIGN_BANNER = '/src/assets/images/editorial_classics_banner_1795758948398.jpg';

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Fiction',
    slug: 'fiction',
    tagline: 'Contemporary novels, coastal epics, and bold new storytelling.',
    accentHex: '#E85A1B',
  },
  {
    name: 'Non-Fiction',
    slug: 'non-fiction',
    tagline: 'Investigative reportage, essays, and ideas shaping modern life.',
    accentHex: '#2563EB',
  },
  {
    name: 'Business & Management',
    slug: 'business-management',
    tagline: 'Strategy, institutional craft, and economic transformations.',
    accentHex: '#1F2937',
  },
  {
    name: 'History',
    slug: 'history',
    tagline: 'Archival chronicles, maritime trade routes, and forgotten eras.',
    accentHex: '#92400E',
  },
  {
    name: 'Politics',
    slug: 'politics',
    tagline: 'Constitutional debates, diplomacy, and civic institutions.',
    accentHex: '#991B1B',
  },
  {
    name: 'Self-Help',
    slug: 'self-help',
    tagline: 'Mindful inquiry, creative discipline, and thoughtful living.',
    accentHex: '#0F766E',
  },
  {
    name: "Children's Books",
    slug: 'childrens-books',
    tagline: 'Illustrated folktales, bedtime fables, and young adventures.',
    accentHex: '#B45309',
  },
  {
    name: 'Biography & Memoir',
    slug: 'biography-memoir',
    tagline: 'Intimate portraits, letters, and lived cultural memories.',
    accentHex: '#4338CA',
  },
  {
    name: 'Literature',
    slug: 'literature',
    tagline: 'Translated classics, poetry anthologies, and critical essays.',
    accentHex: '#7C2D12',
  },
  {
    name: 'Education',
    slug: 'education',
    tagline: 'Foundational primers, pedagogy, and lifelong inquiry.',
    accentHex: '#166534',
  },
];

export const AUTHORS: Author[] = [
  {
    slug: 'kavita-raghavan',
    name: 'Kavita Raghavan',
    city: 'Kochi & New Delhi',
    portrait: '/src/assets/images/author_kavita_raghavan_1795758950673.jpg',
    shortBio:
      'Novelist and maritime archivist whose fiction traces memory, trade winds, and coastal family chronicles along the Arabian Sea.',
    fullBiography:
      'Kavita Raghavan spent twelve years cataloging nineteenth-century port ledgers in Fort Kochi and Lisbon before turning to fiction. Her novels explore how cartography, translation, and ocean commerce shape intimate domestic lives. Winner of the South Asian Literary Guild Prize, she divides her time between Kochi and New Delhi.',
    awards: ['South Asian Literary Guild Prize', 'Crossword Jury Shortlist'],
    primaryGenres: ['Fiction', 'Literature'],
    featured: true,
  },
  {
    slug: 'arjun-sen',
    name: 'Arjun Sen',
    city: 'Kolkata',
    portrait: '/src/assets/images/author_arjun_sen_1795758952281.jpg',
    shortBio:
      'Historian and constitutional scholar writing narrative histories of modern South Asian governance and urban institutions.',
    fullBiography:
      'Arjun Sen is a Professor of Modern Institutional History in Kolkata and a Visiting Fellow at the Centre for Public Archives. Over two decades of archival research, he has authored four landmark volumes examining parliamentary architecture, municipal reform, and public memory in post-independence South Asia.',
    awards: ['Kamaladevi Chattopadhyay Non-Fiction Finalist', 'Tagore Heritage Citation'],
    primaryGenres: ['History', 'Politics'],
    featured: true,
  },
  {
    slug: 'meera-deshmukh',
    name: 'Meera Deshmukh',
    city: 'Pune',
    shortBio:
      'Economic journalist and systems thinker chronicling manufacturing, infrastructure, and civic entrepreneurship across emerging cities.',
    fullBiography:
      'Meera Deshmukh has reported on industrial policy, supply chains, and design-led enterprises from Pune, Bengaluru, and Singapore for over fifteen years. Her work bridges field reporting with crisp analytical frameworks for founders, policymakers, and curious readers.',
    awards: ['Business Book of the Year Shortlist'],
    primaryGenres: ['Business & Management', 'Non-Fiction'],
    featured: true,
  },
  {
    slug: 'farhan-qureshi',
    name: 'Farhan Qureshi',
    city: 'Lucknow & London',
    shortBio:
      'Historical novelist and translator specializing in riverine trade cities, Urdu literary salons, and nineteenth-century architecture.',
    fullBiography:
      'Born in Lucknow and educated in architectural conservation, Farhan Qureshi writes atmospheric historical novels steeped in sensory detail. His translations of classical Awadhi travelogues have been celebrated for preserving lyrical cadence while welcoming contemporary readers.',
    awards: ['Deccan Literary Honour', 'Commonwealth Fiction Longlist'],
    primaryGenres: ['Fiction', 'Literature', 'History'],
    featured: true,
  },
  {
    slug: 'nandini-rao',
    name: 'Nandini Rao',
    city: 'Bengaluru',
    shortBio:
      'Children’s author, naturalist, and botanical illustrator weaving folklore with urban wildlife adventures for young readers.',
    fullBiography:
      'Nandini Rao began sketching old banyan groves in Bengaluru while studying ecology. Her illustrated chapter books invite children aged six to twelve to notice nocturnal birds, neighbourhood trees, and timeless oral storytelling traditions.',
    awards: ['Neev Children’s Book Honour'],
    primaryGenres: ["Children's Books", 'Education'],
    featured: true,
  },
  {
    slug: 'devika-nair',
    name: 'Devika Nair',
    city: 'Thiruvananthapuram',
    shortBio:
      'Essayist and memoirist examining culinary heritage, classical music training, and creative solitude.',
    fullBiography:
      'Devika Nair writes luminous personal essays and memoirs exploring how daily rituals—from spice roasting to early-morning raga practice—anchor identity across generations.',
    awards: ['Atta Galatta Non-Fiction Citation'],
    primaryGenres: ['Biography & Memoir', 'Self-Help'],
    featured: true,
  },
  {
    slug: 'rohan-bhattacharya',
    name: 'Rohan Bhattacharya',
    city: 'New Delhi',
    shortBio:
      'Educator, cognitive scientist, and author of practical guides on deep attention, reading habits, and seminar pedagogy.',
    fullBiography:
      'Rohan Bhattacharya directs an independent curriculum studio in New Delhi. His writing equips teachers, students, and lifelong learners with research-backed habits for clear thinking and sustained focus.',
    awards: ['National Education Fellows Medal'],
    primaryGenres: ['Education', 'Self-Help'],
    featured: false,
  },
  {
    slug: 'tara-kapoor',
    name: 'Tara Kapoor',
    city: 'Mumbai',
    shortBio:
      'Cultural critic and biographer uncovering the forgotten women architects and printers of twentieth-century Bombay.',
    fullBiography:
      'Tara Kapoor is an architectural historian and essayist based in Mumbai. Through oral interviews and private correspondence, she restores overlooked pioneers of modernism and independent print culture to the public record.',
    awards: ['Mumbai Civic Archive Fellowship'],
    primaryGenres: ['Biography & Memoir', 'Non-Fiction'],
    featured: false,
  },
];

export const BOOKS: Book[] = [
  {
    id: 'bk-01',
    slug: 'the-monsoon-cartographer',
    title: 'The Monsoon Cartographer',
    subtitle: 'A Novel of Salt, Charts & Memory',
    author: 'Kavita Raghavan',
    authorSlug: 'kavita-raghavan',
    authorImage: '/src/assets/images/author_kavita_raghavan_1795758950673.jpg',
    authorBiography:
      'Kavita Raghavan spent twelve years cataloging nineteenth-century port ledgers in Fort Kochi and Lisbon before turning to fiction.',
    category: 'Fiction',
    description:
      'In the rain-swept summer of 1924, an ageing hydrographer in Cochin discovers an unmarked brass astrolabe inside a cedar chest washed ashore after a cyclone. As he traces its engravings back to a vanished spice fleet, his granddaughter begins piecing together the secret correspondence that bound three families across the Arabian Sea. Rich with maritime atmosphere, The Monsoon Cartographer is an unforgettable meditation on ambition, inheritance, and the maps we draw to find home.',
    excerpt:
      'Before the June squall reached Mattancherry, the harbour smelled of wet coir and crushed cardamom. Grandfather kept his brass dividers oiled inside a velvet-lined teak box, insisting that sea charts lied less often than human recollections.',
    praiseQuote: {
      quote: 'A sweeping, tactile achievement—every page carries the salt wind and quiet thunder of the Malabar coast.',
      source: 'The Literary Chronicle',
    },
    coverImage: '/src/assets/images/hero_monsoon_cartographer_1795758947513.jpg',
    coverStyle: {
      background: '#1B3644',
      bandColor: '#E85A1B',
      textColor: '#FAF9F6',
      accentColor: '#D9A441',
      pattern: 'arch',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Literary',
    publicationDate: '2026-10-14',
    isbn: '978-93-84102-11-4',
    language: 'English',
    format: 'Hardcover',
    edition: 'First Edition',
    pages: 384,
    featured: true,
    bestseller: true,
    newRelease: true,
    collectorSeries: true,
    tags: ['coastal fiction', 'historical saga', 'malabar', 'family heirloom', 'literary'],
    verifiedLinks: [
      { label: 'Find at Independent Bookshops', url: 'https://bookshop.org/books?keywords=The+Monsoon+Cartographer' },
    ],
  },
  {
    id: 'bk-02',
    slug: 'letters-from-the-silk-rivers',
    title: 'Letters from the Silk Rivers',
    subtitle: 'Tales of Twilight Ghats & Forgotten Guilds',
    author: 'Farhan Qureshi',
    authorSlug: 'farhan-qureshi',
    authorBiography:
      'Born in Lucknow and educated in architectural conservation, Farhan Qureshi writes atmospheric historical novels steeped in sensory detail.',
    category: 'Fiction',
    description:
      'Set along the bustling river ports between Banaras and Murshidabad in the late eighteenth century, Letters from the Silk Rivers follows two sibling weavers and an itinerant calligrapher as shifting trade tariffs threaten their ancestral workshops. Told through recovered letters, workshop ledgers, and river-boat encounters, the novel illuminates a vibrant world of craft, loyalty, and resilience.',
    excerpt:
      'At dusk the sandstone steps held the warmth of the afternoon sun long after the lanterns were lit on the ferryboats.',
    praiseQuote: {
      quote: 'Luminous prose that turns historical craft into urgent, living drama.',
      source: 'Deccan Sunday Review',
    },
    coverImage: '/src/assets/images/cover_silk_rivers_1795758948729.jpg',
    coverStyle: {
      background: '#2D4339',
      bandColor: '#C27D38',
      textColor: '#FAF9F6',
      accentColor: '#E5C687',
      pattern: 'triband',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Literary',
    publicationDate: '2026-09-22',
    isbn: '978-93-84102-18-3',
    language: 'English',
    format: 'Hardcover',
    edition: 'First Edition',
    pages: 352,
    featured: true,
    bestseller: false,
    newRelease: true,
    collectorSeries: true,
    tags: ['historical fiction', 'craft', 'riverine', 'letters', 'literary'],
  },
  {
    id: 'bk-03',
    slug: 'the-silicon-monsoon',
    title: 'The Silicon Monsoon',
    subtitle: 'Building Resilient Institutions in Emerging Markets',
    author: 'Meera Deshmukh',
    authorSlug: 'meera-deshmukh',
    authorBiography:
      'Meera Deshmukh has reported on industrial policy, supply chains, and design-led enterprises for over fifteen years.',
    category: 'Business & Management',
    description:
      'Why do certain mid-sized engineering firms and civic platforms endure decades of volatility while heavily funded unicorns vanish? Drawing on five years of field research across Pune, Ahmedabad, Chennai, and Singapore, Meera Deshmukh unpacks the operational discipline, patient capital structures, and talent architectures behind enduring South Asian enterprises.',
    excerpt:
      'Speed without institutional memory produces brittle organizations. The firms that weathered three global downturns shared an unexpected trait: unhurried apprenticeships.',
    praiseQuote: {
      quote: 'Essential reading for founders and leaders tired of shallow growth slogans.',
      source: 'Economic Horizons',
    },
    coverImage: '/src/assets/images/cover_silicon_monsoon_1795758949505.jpg',
    coverStyle: {
      background: '#F4EFE6',
      bandColor: '#E85A1B',
      textColor: '#141413',
      accentColor: '#141413',
      pattern: 'grid',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Business',
    publicationDate: '2026-08-18',
    isbn: '978-93-84102-24-4',
    language: 'English',
    format: 'Hardcover',
    edition: 'Second Printing',
    pages: 296,
    featured: true,
    bestseller: true,
    newRelease: true,
    tags: ['strategy', 'entrepreneurship', 'institutions', 'economics', 'leadership'],
  },
  {
    id: 'bk-04',
    slug: 'the-silent-republic',
    title: 'The Silent Republic',
    subtitle: 'Architecture, Debate & the Making of Civic India',
    author: 'Arjun Sen',
    authorSlug: 'arjun-sen',
    authorImage: '/src/assets/images/author_arjun_sen_1795758952281.jpg',
    authorBiography:
      'Arjun Sen is a Professor of Modern Institutional History in Kolkata and a Visiting Fellow at the Centre for Public Archives.',
    category: 'Politics',
    description:
      'From the stone colonnades of New Delhi to municipal town halls in Madras and Calcutta, Arjun Sen examines the forgotten procedural debates, dissenting memoranda, and civic compromises that shaped democratic governance between 1946 and 1967. Rigorously sourced yet grippingly narrated, The Silent Republic reveals how ordinary civil servants and local editors forged constitutional habit.',
    excerpt:
      'Democracies rarely hinge on grand speeches alone; they survive inside committee minutes, stationery budgets, and the patience of municipal clerks.',
    praiseQuote: {
      quote: 'Magisterial, lucid, and deeply humane—Arjun Sen at the height of his powers.',
      source: 'Capital Book Review',
    },
    coverImage: '/src/assets/images/cover_silent_republic_1795758949523.jpg',
    coverStyle: {
      background: '#7F1D1D',
      bandColor: '#141413',
      textColor: '#FAF9F6',
      accentColor: '#E7D8C9',
      pattern: 'monolith',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Non-Fiction',
    publicationDate: '2026-06-05',
    isbn: '978-93-84102-09-1',
    language: 'English',
    format: 'Hardcover',
    edition: 'First Edition',
    pages: 468,
    featured: true,
    bestseller: true,
    newRelease: false,
    collectorSeries: true,
    tags: ['constitution', 'democracy', 'archives', 'civic history', 'governance'],
  },
  {
    id: 'bk-05',
    slug: 'fables-of-the-banyan-lantern',
    title: 'Fables of the Banyan Lantern',
    subtitle: 'Twelve Nocturnal Stories for Curious Minds',
    author: 'Nandini Rao',
    authorSlug: 'nandini-rao',
    authorBiography:
      'Nandini Rao began sketching old banyan groves in Bengaluru while studying ecology and weaves folklore with wildlife adventures.',
    category: "Children's Books",
    description:
      'When the paper lanterns are hung along the oldest banyan tree in Lalbagh, a curious red fox, two argumentative peacocks, and a young astronomer gather to trade stories of star-maps, monsoon frogs, and lost whistles. Lavishly imagined for ages 7 to 12, Fables of the Banyan Lantern celebrates wonder, friendship, and the quiet magic of neighbourhood nature.',
    excerpt:
      'No lantern ever stayed lit unless someone remembered to tell a true story beneath its paper shade.',
    coverImage: '/src/assets/images/cover_banyan_fables_1795758949815.jpg',
    coverStyle: {
      background: '#1E3A2F',
      bandColor: '#E85A1B',
      textColor: '#FAF9F6',
      accentColor: '#F59E0B',
      pattern: 'botanical',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Young Readers',
    publicationDate: '2026-10-02',
    isbn: '978-93-84102-31-2',
    language: 'English',
    format: 'Hardcover',
    edition: 'Illustrated Gift Edition',
    pages: 164,
    featured: false,
    bestseller: true,
    newRelease: true,
    tags: ['illustrated', 'folklore', 'nature', 'middle grade', 'bedtime'],
  },
  {
    id: 'bk-06',
    slug: 'salt-line-chronicles',
    title: 'Salt Line Chronicles',
    subtitle: 'Stories from the Coromandel Shore',
    author: 'Kavita Raghavan',
    authorSlug: 'kavita-raghavan',
    authorImage: '/src/assets/images/author_kavita_raghavan_1795758950673.jpg',
    authorBiography:
      'Kavita Raghavan spent twelve years cataloging nineteenth-century port ledgers in Fort Kochi and Lisbon before turning to fiction.',
    category: 'Fiction',
    description:
      'Eight interconnected short stories spanning four decades in a quiet coastal town north of Tranquebar. From a retired lighthouse keeper tending stray cats to a conservatory pianist returning for an auction of teak furniture, Raghavan captures the humour and longing of lives shaped by tides.',
    excerpt:
      'Every house near the salt pans kept two clocks: one for the railway timetable, and another for the high tide.',
    coverStyle: {
      background: '#1E3A5F',
      bandColor: '#E85A1B',
      textColor: '#FFFFFF',
      accentColor: '#FDE68A',
      pattern: 'triband',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Literary',
    publicationDate: '2024-11-12',
    isbn: '978-93-84102-02-2',
    language: 'English',
    format: 'Paperback',
    pages: 248,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['short stories', 'coastal fiction', 'literary', 'family'],
  },
  {
    id: 'bk-07',
    slug: 'anatomy-of-an-archive',
    title: 'Anatomy of an Archive',
    subtitle: 'How Paper, Ink & Memory Built Modern Cities',
    author: 'Arjun Sen',
    authorSlug: 'arjun-sen',
    authorImage: '/src/assets/images/author_arjun_sen_1795758952281.jpg',
    authorBiography:
      'Arjun Sen is a Professor of Modern Institutional History in Kolkata and a Visiting Fellow at the Centre for Public Archives.',
    category: 'History',
    description:
      'Before digital registries, cities ran on hand-stitched survey books, lithography presses, and municipal record rooms. Arjun Sen travels through century-old archives in Kolkata, Bombay, and Shimla to uncover how cartographers, bookbinders, and clerks preserved urban memory against tropical humidity and political upheaval.',
    excerpt:
      'To open a clothbound survey register from 1892 is to inhale cedar oil, iron-gall ink, and the meticulous patience of a vanished bureaucracy.',
    coverStyle: {
      background: '#3F2E21',
      bandColor: '#D97706',
      textColor: '#FAF9F6',
      accentColor: '#FDE68A',
      pattern: 'monolith',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Non-Fiction',
    publicationDate: '2025-03-19',
    isbn: '978-93-84102-05-3',
    language: 'English',
    format: 'Paperback',
    edition: 'Revised Paperback',
    pages: 340,
    featured: false,
    bestseller: true,
    newRelease: false,
    collectorSeries: true,
    tags: ['archives', 'urban history', 'print culture', 'kolkata'],
  },
  {
    id: 'bk-08',
    slug: 'the-unhurried-atelier',
    title: 'The Unhurried Atelier',
    subtitle: 'Craftsmanship, Patience & Creative Longevity',
    author: 'Devika Nair',
    authorSlug: 'devika-nair',
    authorBiography:
      'Devika Nair writes luminous personal essays and memoirs exploring how daily rituals anchor identity across generations.',
    category: 'Self-Help',
    description:
      'Against the tyranny of frantic productivity, Devika Nair proposes a quieter ethic drawn from master weavers, ceramicists, and classical musicians. Through twelve reflective essays and practical seasonal exercises, The Unhurried Atelier shows how deliberate rhythm deepens both creative work and everyday joy.',
    excerpt:
      'Mastery never announces itself in a rush; it settles quietly into the hands after ten thousand unrecorded mornings.',
    coverStyle: {
      background: '#EAE4D7',
      bandColor: '#0F766E',
      textColor: '#141413',
      accentColor: '#0F766E',
      pattern: 'triband',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Life',
    publicationDate: '2026-09-05',
    isbn: '978-93-84102-29-9',
    language: 'English',
    format: 'Paperback',
    pages: 224,
    featured: false,
    bestseller: true,
    newRelease: true,
    tags: ['creativity', 'mindfulness', 'craft', 'essays', 'rituals'],
  },
  {
    id: 'bk-09',
    slug: 'morning-ragas-copper-pots',
    title: 'Morning Ragas & Copper Pots',
    subtitle: 'A Memoir of Kitchens, Music & Return',
    author: 'Devika Nair',
    authorSlug: 'devika-nair',
    authorBiography:
      'Devika Nair writes luminous personal essays and memoirs exploring how daily rituals anchor identity across generations.',
    category: 'Biography & Memoir',
    description:
      'Returning to her grandmother’s tiled house in Travancore after a decade abroad, Devika Nair spends a monsoon season transcribing fading family recipes alongside early-morning Carnatic vocal lessons. Tender, aromatic, and clear-eyed, this memoir traces the invisible threads connecting kitchen tables and concert halls.',
    excerpt:
      'Tamarind and roasted cumin hung in the courtyard air just as the tanpura settled into its first steady drone.',
    coverStyle: {
      background: '#4C1D95',
      bandColor: '#E85A1B',
      textColor: '#FAF9F6',
      accentColor: '#FCD34D',
      pattern: 'arch',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Literary',
    publicationDate: '2025-07-11',
    isbn: '978-93-84102-14-5',
    language: 'English',
    format: 'Hardcover',
    pages: 276,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['memoir', 'food', 'music', 'kerala', 'family'],
  },
  {
    id: 'bk-10',
    slug: 'the-second-library-of-bombay',
    title: 'The Second Library of Bombay',
    subtitle: 'Women Architects, Printers & Dreamers of 1950s Modernism',
    author: 'Tara Kapoor',
    authorSlug: 'tara-kapoor',
    authorBiography:
      'Tara Kapoor is an architectural historian and essayist based in Mumbai restoring overlooked pioneers of modernism.',
    category: 'Non-Fiction',
    description:
      'In the wake of independence, a remarkable circle of women architects, bookbinders, and independent publishers transformed Bombay’s cultural skyline. Blending architectural biography with cultural reportage, Tara Kapoor reconstructs their salons, drafting tables, and bold civic visions.',
    excerpt:
      'On the fourth floor above Horniman Circle, blueprints for low-cost housing shared table space with galley proofs of modernist poetry.',
    coverStyle: {
      background: '#1E293B',
      bandColor: '#E85A1B',
      textColor: '#F8FAFC',
      accentColor: '#CBD5E1',
      pattern: 'grid',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Non-Fiction',
    publicationDate: '2026-07-28',
    isbn: '978-93-84102-22-0',
    language: 'English',
    format: 'Hardcover',
    edition: 'First Edition',
    pages: 332,
    featured: false,
    bestseller: false,
    newRelease: true,
    tags: ['architecture', 'mumbai', 'print culture', 'modernism', 'women pioneers'],
  },
  {
    id: 'bk-11',
    slug: 'selected-awadhi-travelogues',
    title: 'Selected Awadhi Travelogues',
    subtitle: 'Annotated Collector Classics in Translation',
    author: 'Farhan Qureshi',
    authorSlug: 'farhan-qureshi',
    authorBiography:
      'Born in Lucknow and educated in architectural conservation, Farhan Qureshi writes atmospheric historical novels and translations.',
    category: 'Literature',
    description:
      'Brought together in English for the first time, these lively nineteenth-century journals chronicle journeys by palanquin, river barge, and early steam train from Lucknow to Benaras, Calcutta, and Surat. Includes Farhan Qureshi’s acclaimed critical introduction and bilingual glossary.',
    excerpt:
      'At every sarai along the Grand Trunk Road, news travelled faster by poetic couplet than by postal rider.',
    coverStyle: {
      background: '#7C2D12',
      bandColor: '#F5F2EB',
      textColor: '#FAF9F6',
      accentColor: '#FDE68A',
      pattern: 'triband',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Classics',
    publicationDate: '2024-05-14',
    isbn: '978-93-84102-01-5',
    language: 'English (Translated from Urdu & Awadhi)',
    format: 'Collector Edition',
    edition: 'Clothbound Annotated Edition',
    pages: 412,
    featured: false,
    bestseller: false,
    newRelease: false,
    collectorSeries: true,
    tags: ['classics', 'translation', 'travelogue', 'poetry', 'awadh'],
  },
  {
    id: 'bk-12',
    slug: 'the-art-of-slow-reading',
    title: 'The Art of Slow Reading',
    subtitle: 'Attention, Critical Inquiry & Seminar Culture',
    author: 'Rohan Bhattacharya',
    authorSlug: 'rohan-bhattacharya',
    authorBiography:
      'Rohan Bhattacharya directs an independent curriculum studio in New Delhi focused on reading habits and pedagogy.',
    category: 'Education',
    description:
      'In an era of fragmented attention, how do classrooms and families cultivate deep reading stamina? Combining cognitive research with practical seminar designs, Rohan Bhattacharya offers educators, parents, and university students a clear blueprint for reading complex books with lasting comprehension.',
    excerpt:
      'A margin note is not an interruption; it is the first footprint of an independent mind conversing across centuries.',
    coverStyle: {
      background: '#14532D',
      bandColor: '#E85A1B',
      textColor: '#FAF9F6',
      accentColor: '#BBF7D0',
      pattern: 'grid',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Academy',
    publicationDate: '2025-11-08',
    isbn: '978-93-84102-15-2',
    language: 'English',
    format: 'Paperback',
    pages: 260,
    featured: false,
    bestseller: true,
    newRelease: false,
    tags: ['pedagogy', 'reading', 'attention', 'classrooms', 'learning'],
  },
  {
    id: 'bk-13',
    slug: 'ledgers-of-the-deccan',
    title: 'Ledgers of the Deccan',
    subtitle: 'Guilds, Credit & Long-Distance Commerce 1600–1850',
    author: 'Meera Deshmukh',
    authorSlug: 'meera-deshmukh',
    authorBiography:
      'Meera Deshmukh has reported on industrial policy, supply chains, and design-led enterprises for over fifteen years.',
    category: 'History',
    description:
      'A fascinating economic history exploring how merchant banking houses across Hyderabad, Pune, and Surat built trust networks stretching from inland cotton markets to Red Sea ports without modern telegraphy.',
    coverStyle: {
      background: '#78350F',
      bandColor: '#FAF9F6',
      textColor: '#FAF9F6',
      accentColor: '#FCD34D',
      pattern: 'monolith',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Non-Fiction',
    publicationDate: '2024-09-03',
    language: 'English',
    format: 'Hardcover',
    pages: 390,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['economic history', 'deccan', 'trade', 'institutions'],
  },
  {
    id: 'bk-14',
    slug: 'parliament-of-paper',
    title: 'Parliament of Paper',
    subtitle: 'Small-Town Presses & the Language of Rights',
    author: 'Arjun Sen',
    authorSlug: 'arjun-sen',
    authorImage: '/src/assets/images/author_arjun_sen_1795758952281.jpg',
    authorBiography:
      'Arjun Sen is a Professor of Modern Institutional History in Kolkata and a Visiting Fellow at the Centre for Public Archives.',
    category: 'Politics',
    description:
      'Before metropolitan television, provincial weeklies printed on hand-fed treadle presses shaped public accountability across small-town India. Arjun Sen profiles twelve fearless district editors whose lead type kept democratic debate alive.',
    coverStyle: {
      background: '#1C1917',
      bandColor: '#DC2626',
      textColor: '#FAF9F6',
      accentColor: '#FCA5A5',
      pattern: 'triband',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Non-Fiction',
    publicationDate: '2025-01-24',
    isbn: '978-93-84102-07-7',
    language: 'English',
    format: 'Paperback',
    pages: 318,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['press freedom', 'governance', 'democracy', 'print culture'],
  },
  {
    id: 'bk-15',
    slug: 'capital-with-patience',
    title: 'Capital with Patience',
    subtitle: 'Case Studies in Craft-Led Enterprise',
    author: 'Meera Deshmukh',
    authorSlug: 'meera-deshmukh',
    authorBiography:
      'Meera Deshmukh has reported on industrial policy, supply chains, and design-led enterprises for over fifteen years.',
    category: 'Business & Management',
    description:
      'Twelve detailed case studies of family-owned manufacturers, cooperative dairies, and regional textile brands that prioritized quality control and worker retention over reckless expansion.',
    coverStyle: {
      background: '#111827',
      bandColor: '#E85A1B',
      textColor: '#F9FAFB',
      accentColor: '#FDBA74',
      pattern: 'grid',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Business',
    publicationDate: '2024-03-15',
    isbn: '978-93-84102-00-8',
    language: 'English',
    format: 'Paperback',
    pages: 272,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['strategy', 'case studies', 'craft', 'operations'],
  },
  {
    id: 'bk-16',
    slug: 'sparrow-on-the-observatory-dome',
    title: 'Sparrow on the Observatory Dome',
    subtitle: 'A Young Naturalist’s Year in Old Delhi',
    author: 'Nandini Rao',
    authorSlug: 'nandini-rao',
    authorBiography:
      'Nandini Rao began sketching old banyan groves in Bengaluru while studying ecology and weaves folklore with wildlife adventures.',
    category: "Children's Books",
    description:
      'When eleven-year-old Kabir moves into a sandstone courtyard near Jantar Mantar, he thinks city life has no room for wildlife—until a whistling thrush nests behind the sundial. Complete with field-sketching prompts for young readers.',
    coverStyle: {
      background: '#B45309',
      bandColor: '#FAF9F6',
      textColor: '#FAF9F6',
      accentColor: '#FEF3C7',
      pattern: 'botanical',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Young Readers',
    publicationDate: '2025-05-09',
    isbn: '978-93-84102-12-1',
    language: 'English',
    format: 'Paperback',
    pages: 148,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['nature', 'middle grade', 'delhi', 'birds', 'illustrated'],
  },
  {
    id: 'bk-17',
    slug: 'drafting-tables-of-independence',
    title: 'Drafting Tables of Independence',
    subtitle: 'A Biography of Perin Mistri & Modern Civic Space',
    author: 'Tara Kapoor',
    authorSlug: 'tara-kapoor',
    authorBiography:
      'Tara Kapoor is an architectural historian and essayist based in Mumbai restoring overlooked pioneers of modernism.',
    category: 'Biography & Memoir',
    description:
      'An intimate, deeply researched biography tracing how pioneering builders and urban planners imagined civic schools, public libraries, and sunlit residential courtyards across western India between 1935 and 1975.',
    coverStyle: {
      background: '#312E81',
      bandColor: '#E85A1B',
      textColor: '#FAF9F6',
      accentColor: '#C7D2FE',
      pattern: 'arch',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Non-Fiction',
    publicationDate: '2025-10-16',
    isbn: '978-93-84102-19-0',
    language: 'English',
    format: 'Hardcover',
    edition: 'First Edition',
    pages: 364,
    featured: false,
    bestseller: false,
    newRelease: false,
    tags: ['biography', 'architecture', 'civic history', 'mumbai'],
  },
  {
    id: 'bk-18',
    slug: 'notebooks-on-civic-grammar',
    title: 'Notebooks on Civic Grammar',
    subtitle: 'Essays on Argument, Clarity & Public Reason',
    author: 'Rohan Bhattacharya',
    authorSlug: 'rohan-bhattacharya',
    authorBiography:
      'Rohan Bhattacharya directs an independent curriculum studio in New Delhi focused on reading habits and pedagogy.',
    category: 'Literature',
    description:
      'A crisp collection of twenty essays examining how clear prose, attentive listening, and intellectual humility sustain public conversation. Designed as both a bedside companion and a classic rhetoric primer.',
    coverStyle: {
      background: '#292524',
      bandColor: '#E85A1B',
      textColor: '#FAF9F6',
      accentColor: '#E7E5E4',
      pattern: 'triband',
    },
    publisher: 'Kestrel & Co.',
    imprint: 'Kestrel Classics',
    publicationDate: '2026-08-29',
    isbn: '978-93-84102-26-8',
    language: 'English',
    format: 'Collector Edition',
    edition: 'Pocket Clothbound',
    pages: 204,
    featured: false,
    bestseller: false,
    newRelease: true,
    collectorSeries: true,
    tags: ['essays', 'rhetoric', 'reading', 'classics', 'literature'],
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return BOOKS.find((book) => book.slug === slug);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((author) => author.slug === slug);
}

export function getBooksByAuthor(authorSlug: string): Book[] {
  return BOOKS.filter((book) => book.authorSlug === authorSlug);
}

export function getFeaturedBooks(): Book[] {
  return BOOKS.filter((book) => book.featured);
}

export function getLatestBooks(): Book[] {
  return [...BOOKS].sort(
    (a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
  );
}

export function getBestsellerBooks(): Book[] {
  return BOOKS.filter((book) => book.bestseller);
}

/**
 * Recommendation priority:
 * 1. Same category
 * 2. Same author
 * 3. Shared tags / subjects
 * Excludes current book and prevents duplicates.
 */
export function getRelatedBooks(currentBook: Book, limit = 8): Book[] {
  const seen = new Set<string>([currentBook.id]);
  const results: Book[] = [];

  const pushUnique = (candidates: Book[]) => {
    for (const item of candidates) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        results.push(item);
        if (results.length >= limit) return;
      }
    }
  };

  // 1. Same category
  pushUnique(BOOKS.filter((b) => b.category === currentBook.category));

  // 2. Same author
  if (results.length < limit) {
    pushUnique(BOOKS.filter((b) => b.authorSlug === currentBook.authorSlug));
  }

  // 3. Shared tags
  if (results.length < limit) {
    const tagSet = new Set(currentBook.tags.map((t) => t.toLowerCase()));
    const byTagScore = BOOKS.filter((b) => !seen.has(b.id))
      .map((b) => ({
        book: b,
        score: b.tags.filter((t) => tagSet.has(t.toLowerCase())).length,
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.book);

    pushUnique(byTagScore);
  }

  return results.slice(0, limit);
}

export function searchCatalog(query: string): Book[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return BOOKS.filter((book) => {
    const haystack = [
      book.title,
      book.subtitle ?? '',
      book.author,
      book.category,
      book.imprint,
      ...book.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function sortBooks(list: Book[], sortBy: SortOption): Book[] {
  const copy = [...list];
  switch (sortBy) {
    case 'newest':
      return copy.sort(
        (a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
      );
    case 'oldest':
      return copy.sort(
        (a, b) => new Date(a.publicationDate).getTime() - new Date(b.publicationDate).getTime()
      );
    case 'title-asc':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-desc':
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case 'author-asc':
      return copy.sort((a, b) => a.author.localeCompare(b.author));
    default:
      return copy;
  }
}

export function formatPublicationDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed);
}

export function formatPublicationMonthYear(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'short',
  }).format(parsed);
}

export function getCategoryCount(category: BookCategory): number {
  return BOOKS.filter((book) => book.category === category).length;
}

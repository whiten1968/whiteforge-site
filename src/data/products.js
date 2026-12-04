// Single source of truth for every Whiteforge product.
// Preserves existing product info, purchase integrations (Lemon Squeezy / App Store)
// and download links so the redesign is faithful. Prices from agreed pricing.

export const categories = [
  { id: 'chess',   name: 'Chess',         blurb: 'Serious tools for players who study.' },
  { id: 'watch',   name: 'Watch Timing',  blurb: 'Bench-grade instruments for the watchmaker’s desk.' },
  { id: 'privacy', name: 'Privacy Tools', blurb: 'Strip what documents and images quietly reveal.' },
  { id: 'mail',    name: 'Mail',          blurb: 'Your whole archive, searchable, on your device.', promoted: false },
  { id: 'health',  name: 'Health',        blurb: 'Quiet companions for lasting change.' },
];

export const products = [
  {
    slug: 'opening-research-studio', name: 'Opening Research Studio', category: 'chess',
    flagship: true, status: 'soon',
    platforms: ['iPadOS', 'macOS'],
    tagline: 'A research desk for the serious chess student.',
    description: 'A workspace for serious opening study. Curated research guides that explain an opening from both sides, a live engine and the Lichess Masters database, your own games searchable by position, spaced-repetition training, and print-ready study materials — synced privately between iPad and Mac.',
    icon: '/assets/opening-research-studio-icon.png',
    video: '/assets/opening-research-studio-tour.mp4',
    poster: '/assets/opening-research-studio-tour-poster.jpg',
    channel: 'none',
  },
  {
    slug: 'chessshorts', name: 'Chess Shorts', category: 'chess', status: 'available',
    platforms: ['iOS'],
    tagline: 'Any game, a share-ready vertical video.',
    description: 'Turn any chess game into a share-ready vertical video for YouTube Shorts, TikTok and Instagram Reels. Paste a Lichess or Chess.com link, or a PGN; the game animates on a clean board with an evaluation bar and move sounds, analysed entirely on your iPhone.',
    icon: '/assets/chessshorts-icon.png',
    channel: 'appstore', appStore: 'https://apps.apple.com/app/id6823935116',
  },
  {
    slug: 'caliber', name: 'Caliber', category: 'watch', status: 'available',
    platforms: ['macOS', 'iOS', 'iPadOS'],
    tagline: 'A proper record of every watch you own.',
    description: 'A proper record of every watch you own — references and calibers, service history with reminders, timing readings and six-position sets, straps, wear logs, photos and paperwork. Syncs privately through your own iCloud across iPhone, iPad and Mac. Also a direct Mac download.',
    icon: '/assets/caliber-icon.png', price: '£9.99',
    channel: 'both',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/bc07b65e-dea0-446f-ac88-ee0443684ca8',
    appStore: 'https://apps.apple.com/gb/app/caliber',
  },
  {
    slug: 'horocalc', name: 'HoroCalc', category: 'watch', status: 'available',
    platforms: ['iOS', 'iPadOS'],
    tagline: 'A watchmaker’s workshop in your pocket.',
    description: 'Twelve precision tools for mechanical watch and clock work — mainspring, beat rate, hairspring, gear train, depthing, pendulum and power-reserve calculators, a six-position regulation worksheet, saved movements with timing logs, converters, lubrication tables and a reference library. Works entirely offline.',
    icon: '/assets/horocalc-icon.png', price: '£4.99',
    channel: 'appstore', appStore: 'https://apps.apple.com/gb/app/horocalc/id6782066808',
  },
  {
    slug: 'tgtimer', name: 'TG Timer', category: 'watch', status: 'available',
    platforms: ['iOS'],
    tagline: 'A timegrapher in your pocket.',
    description: 'Precision timing instrument for mechanical watches. Measure rate, beat error, and amplitude — the same readings as a bench timegrapher — using a piezo contact microphone connected to your iPhone.',
    icon: '/assets/tgtimer-icon.png',
    shots: ['/assets/tgtimer-measure.webp', '/assets/tgtimer-report.webp', '/assets/tgtimer-setup.webp'],
    channel: 'appstore',
    appStore: 'https://apps.apple.com/app/apple-store/id6778817339?pt=128841045&ct=website&mt=8',
  },
  {
    slug: 'tg', name: 'TGMac', category: 'watch', status: 'available',
    platforms: ['macOS'],
    tagline: 'A full timegrapher for the Mac.',
    description: 'Full-featured timegrapher for Mac. Real-time rate, beat error, and amplitude using your Mac’s built-in mic or a piezo contact mic. Multi-stage analysis pipeline, paper-tape display, and WAV recording.',
    icon: '/assets/tgmac-icon.png', price: '£19.99',
    channel: 'lemonsqueezy',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/fd34bed8-9b92-41e3-b309-d60f97b549d4',
  },
  {
    slug: 'pdfredaction', name: 'PDF Redaction', category: 'privacy', status: 'available',
    platforms: ['macOS'],
    tagline: 'Redaction that actually removes.',
    description: 'Properly redact PDFs on your Mac. Text and images marked for redaction are surgically removed from the underlying file and the result is verified before save — not just covered by black rectangles.',
    icon: '/assets/pdfredaction-icon.png', price: '£14.99',
    channel: 'lemonsqueezy',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/13e83c1a-5114-48e0-8ed2-6899ccd434da',
    downloads: {
      aarch64: 'https://github.com/whiten1968/PDFRedaction-downloads/releases/latest/download/PDFRedaction-aarch64.dmg',
      x86_64: 'https://github.com/whiten1968/PDFRedaction-downloads/releases/latest/download/PDFRedaction-x86_64.dmg',
    },
  },
  {
    slug: 'pdfsanitizer', name: 'PDF Sanitizer', category: 'privacy', status: 'available',
    platforms: ['macOS'],
    tagline: 'See the hidden data, then strip it.',
    description: 'Inspect and clean the hidden data in a PDF — metadata, scripts, attachments, form values, comments — before you share it. Companion to PDF Redaction. Every save is verified.',
    icon: '/assets/pdfsanitizer-icon.png', price: '£9.99',
    channel: 'lemonsqueezy',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/85525300-7ba0-426d-8a34-8c0d3b907267',
    downloads: {
      aarch64: 'https://github.com/whiten1968/PDFSanitizer-downloads/releases/latest/download/PDFSanitizer-aarch64.dmg',
      x86_64: 'https://github.com/whiten1968/PDFSanitizer-downloads/releases/latest/download/PDFSanitizer-x86_64.dmg',
    },
  },
  {
    slug: 'imagesanitizer', name: 'Image Sanitizer', category: 'privacy', status: 'available',
    platforms: ['macOS'],
    tagline: 'Remove what a photo reveals about you.',
    description: 'A photo from your phone reveals where you took it. Image Sanitizer removes the GPS coordinates, device fingerprints, and other hidden data — without changing what the image looks like.',
    icon: '/assets/imagesanitizer-icon.png', price: '£7.99',
    channel: 'lemonsqueezy',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/7130e423-d1d2-49e4-ba88-e50db7d913a3',
    downloads: {
      aarch64: 'https://github.com/whiten1968/ImageSanitizer-downloads/releases/latest/download/ImageSanitizer-aarch64.dmg',
      x86_64: 'https://github.com/whiten1968/ImageSanitizer-downloads/releases/latest/download/ImageSanitizer-x86_64.dmg',
    },
  },
  {
    slug: 'docsanitizer', name: 'Doc Sanitizer', category: 'privacy', status: 'available',
    platforms: ['macOS'],
    tagline: 'Office files remember everything. Clean them.',
    description: 'Word, Excel and PowerPoint files carry the names of every person who edited them, every comment they wrote, the speaker notes they forgot, the pivot caches that still hold the unfiltered source data. Doc Sanitizer reveals it all, then strips it cleanly.',
    icon: '/assets/docsanitizer-icon.png', price: '£9.99',
    channel: 'lemonsqueezy',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/13528694-c554-468c-a06d-532e09cf3b14',
    downloads: {
      aarch64: 'https://github.com/whiten1968/DocSanitizer-downloads/releases/latest/download/DocSanitizer-aarch64.dmg',
      x86_64: 'https://github.com/whiten1968/DocSanitizer-downloads/releases/latest/download/DocSanitizer-x86_64.dmg',
    },
  },
  {
    slug: 'mailsearchmac', name: 'MailSearch for Mac', category: 'mail', status: 'soon', promoted: false,
    platforms: ['macOS'],
    tagline: 'Search every email you’ve ever received.',
    description: 'MailSearch indexes Gmail, Outlook, iCloud and any IMAP mailbox locally on your Mac — subjects, senders, body text, and the text inside PDF and document attachments. Tokens stay in your Keychain; no Whiteforge servers in the data path.',
    icon: '/assets/mailsearch-icon.png',
    shots: ['/assets/screenshots/home.png', '/assets/screenshots/search.png', '/assets/screenshots/message.png'],
    channel: 'none',
  },
  {
    slug: 'mailsearch', name: 'MailSearch for iPhone', category: 'mail', status: 'soon', promoted: false,
    platforms: ['iOS', 'iPadOS'],
    tagline: 'Private full-text search for all your mail.',
    description: 'Fast, private full-text search across your Gmail, Outlook, iCloud, and IMAP mailboxes. Mail is indexed and searched entirely on your device.',
    icon: '/assets/mailsearch-icon.png',
    channel: 'none',
  },
  {
    slug: 'cleared', name: 'A New Dawn', category: 'health', status: 'available',
    platforms: ['iOS', 'watchOS'],
    tagline: 'A calm companion for quitting smoking.',
    description: 'Quit-smoking companion for iPhone and Apple Watch. Track your smoke-free time, money saved, and health milestones. Beat cravings with a 5-minute countdown timer. One purchase, lifetime access.',
    icon: '/assets/cleared-icon.png',
    channel: 'appstore', appStore: 'https://apps.apple.com/gb/app/a-new-dawn/id6780919528',
  },
];

export const bundles = [
  {
    slug: 'privacy-tools-bundle', name: 'Privacy Tools Bundle', category: 'privacy',
    price: '£19.99', includes: ['pdfredaction', 'pdfsanitizer', 'imagesanitizer', 'docsanitizer'],
    blurb: 'All four privacy tools. One key activates each. Over 50% off buying separately.',
    checkout: 'https://whiteforge.lemonsqueezy.com/checkout/buy/1947bad3-0623-4077-bc04-2a404edbe72a',
  },
];

export const byCategory = (id) => products.filter((p) => p.category === id);
export const flagship = products.find((p) => p.flagship);

// Promotion-aware helpers. Products/categories marked `promoted: false`
// (currently MailSearch / Mail) keep their pages and URLs but are excluded
// from every promotional surface — footer columns, catalogue listings, etc.
export const promotedCategories = categories.filter((c) => c.promoted !== false);
export const byCategoryPromoted = (id) =>
  products.filter((p) => p.category === id && p.promoted !== false);

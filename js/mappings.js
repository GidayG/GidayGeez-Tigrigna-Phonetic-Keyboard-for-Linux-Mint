/**
 * GidayGeez Phonetic Mapping Tables — v2.0 (GeezIME-compatible)
 * Supports Tigrinya (ትግርኛ), Amharic (አማርኛ), Tigre (ትግሬ), Blin/Bilen (ብሌን)
 *
 * Key conventions (identical to GeezIME for Windows):
 *  - Vowel orders: e / u / i / a / ie / (bare) / o  [1st–7th]
 *  - Capital letters (S, C, N, Z, G, O, T, C, P, H, K, Q) map to distinct consonant families
 *  - '2' suffix on consonant prefix selects alternate series: s2=ሠ, h2=ኀ, x2=ፀ, d2=ዸ
 *  - Labialized velars: consonant + 'u' + vowel (e.g. kua=ኳ, gue=ጐ, qW=ቍ)
 */

const GIDAY_GEEZ_MAPPINGS = {

  // ──────────────────────────────────────────────────────────────────
  // CONSONANTS  →  [1st, 2nd, 3rd, 4th, 5th, 6th, 7th] vowel orders
  // ──────────────────────────────────────────────────────────────────
  consonants: {
    // Standard rows  (order: he hu hi ha hie h ho)
    'h':   ['ሀ', 'ሁ', 'ሂ', 'ሃ', 'ሄ', 'ህ', 'ሆ'],
    'l':   ['ለ', 'ሉ', 'ሊ', 'ላ', 'ሌ', 'ል', 'ሎ'],
    'H':   ['ሐ', 'ሑ', 'ሒ', 'ሓ', 'ሔ', 'ሕ', 'ሖ'],   // capital H  (GeezIME: He Hu…)
    'm':   ['መ', 'ሙ', 'ሚ', 'ማ', 'ሜ', 'ም', 'ሞ'],
    's2':  ['ሠ', 'ሡ', 'ሢ', 'ሣ', 'ሤ', 'ሥ', 'ሦ'],   // s + 2  →  ሠ series
    'r':   ['ረ', 'ሩ', 'ሪ', 'ራ', 'ሬ', 'ር', 'ሮ'],
    's':   ['ሰ', 'ሱ', 'ሲ', 'ሳ', 'ሴ', 'ስ', 'ሶ'],
    'S':   ['ሸ', 'ሹ', 'ሺ', 'ሻ', 'ሼ', 'ሽ', 'ሾ'],   // capital S  (GeezIME: Se Su…)
    'q':   ['ቀ', 'ቁ', 'ቂ', 'ቃ', 'ቄ', 'ቅ', 'ቆ'],
    'Q':   ['ቐ', 'ቑ', 'ቒ', 'ቓ', 'ቔ', 'ቕ', 'ቖ'],   // capital Q  (Tigrinya)
    'b':   ['በ', 'ቡ', 'ቢ', 'ባ', 'ቤ', 'ብ', 'ቦ'],
    'v':   ['ቨ', 'ቩ', 'ቪ', 'ቫ', 'ቬ', 'ቭ', 'ቮ'],
    't':   ['ተ', 'ቱ', 'ቲ', 'ታ', 'ቴ', 'ት', 'ቶ'],
    'c':   ['ቸ', 'ቹ', 'ቺ', 'ቻ', 'ቼ', 'ች', 'ቾ'],   // lowercase c  (GeezIME: ce cu…)
    'h2':  ['ኀ', 'ኁ', 'ኂ', 'ኃ', 'ኄ', 'ኅ', 'ኆ'],   // h + 2  →  ኀ series
    'n':   ['ነ', 'ኑ', 'ኒ', 'ና', 'ኔ', 'ን', 'ኖ'],
    'N':   ['ኘ', 'ኙ', 'ኚ', 'ኛ', 'ኜ', 'ኝ', 'ኞ'],   // capital N  (GeezIME: Ne Nu…)
    // አ series — standalone vowels; handled separately via vowelRow
    'k':   ['ከ', 'ኩ', 'ኪ', 'ካ', 'ኬ', 'ክ', 'ኮ'],
    'K':   ['ኸ', 'ኹ', 'ኺ', 'ኻ', 'ኼ', 'ኽ', 'ኾ'],   // capital K  (Tigrinya)
    'w':   ['ወ', 'ዉ', 'ዊ', 'ዋ', 'ዌ', 'ው', 'ዎ'],
    'O':   ['ዐ', 'ዑ', 'ዒ', 'ዓ', 'ዔ', 'ዕ', 'ዖ'],   // capital O  (GeezIME: Oe Ou…)
    'z':   ['ዘ', 'ዙ', 'ዚ', 'ዛ', 'ዜ', 'ዝ', 'ዞ'],
    'Z':   ['ዠ', 'ዡ', 'ዢ', 'ዣ', 'ዤ', 'ዥ', 'ዦ'],   // capital Z  (GeezIME: Ze Zu…)
    'y':   ['የ', 'ዩ', 'ዪ', 'ያ', 'ዬ', 'ይ', 'ዮ'],
    'd':   ['ደ', 'ዱ', 'ዲ', 'ዳ', 'ዴ', 'ድ', 'ዶ'],
    'j':   ['ጀ', 'ጁ', 'ጂ', 'ጃ', 'ጄ', 'ጅ', 'ጆ'],
    'g':   ['ገ', 'ጉ', 'ጊ', 'ጋ', 'ጌ', 'ግ', 'ጎ'],
    'T':   ['ጠ', 'ጡ', 'ጢ', 'ጣ', 'ጤ', 'ጥ', 'ጦ'],   // capital T  (emphatic)
    'C':   ['ጨ', 'ጩ', 'ጪ', 'ጫ', 'ጬ', 'ጭ', 'ጮ'],   // capital C  (emphatic)
    'P':   ['ጰ', 'ጱ', 'ጲ', 'ጳ', 'ጴ', 'ጵ', 'ጶ'],   // capital P  (emphatic)
    'x':   ['ጸ', 'ጹ', 'ጺ', 'ጻ', 'ጼ', 'ጽ', 'ጾ'],   // x  (GeezIME: xe xu…)
    'x2':  ['ፀ', 'ፁ', 'ፂ', 'ፃ', 'ፄ', 'ፅ', 'ፆ'],   // x + 2  →  ፀ series
    'f':   ['ፈ', 'ፉ', 'ፊ', 'ፋ', 'ፌ', 'ፍ', 'ፎ'],
    'p':   ['ፐ', 'ፑ', 'ፒ', 'ፓ', 'ፔ', 'ፕ', 'ፖ'],
    // Blin/Bilen — capital G
    'G':   ['ጘ', 'ጙ', 'ጚ', 'ጛ', 'ጜ', 'ጝ', 'ጞ'],   // capital G  (GeezIME: Ge Gu…)
    // Extended d2 series
    'd2':  ['ዸ', 'ዹ', 'ዺ', 'ዻ', 'ዼ', 'ዽ', 'ዾ'],   // d + 2  →  ዸ series
    // Uppercase fallbacks for unassigned consonants
    'B':   ['በ', 'ቡ', 'ቢ', 'ባ', 'ቤ', 'ብ', 'ቦ'],
    'D':   ['ደ', 'ዱ', 'ዲ', 'ዳ', 'ዴ', 'ድ', 'ዶ'],
    'F':   ['ፈ', 'ፉ', 'ፊ', 'ፋ', 'ፌ', 'ፍ', 'ፎ'],
    'J':   ['ጀ', 'ጁ', 'ጂ', 'ጃ', 'ጄ', 'ጅ', 'ጆ'],
    'L':   ['ለ', 'ሉ', 'ሊ', 'ላ', 'ሌ', 'ል', 'ሎ'],
    'M':   ['መ', 'ሙ', 'ሚ', 'ማ', 'ሜ', 'ም', 'ሞ'],
    'R':   ['ረ', 'ሩ', 'ሪ', 'ራ', 'ሬ', 'ር', 'ሮ'],
    'V':   ['ቨ', 'ቩ', 'ቪ', 'ቫ', 'ቬ', 'ቭ', 'ቮ'],
    'W':   ['ወ', 'ዉ', 'ዊ', 'ዋ', 'ዌ', 'ው', 'ዎ'],
    'X':   ['ጸ', 'ጹ', 'ጺ', 'ጻ', 'ጼ', 'ጽ', 'ጾ'],
    'Y':   ['የ', 'ዩ', 'ዪ', 'ያ', 'ዬ', 'ይ', 'ዮ'],
  },

  // ──────────────────────────────────────────────────────────────────
  // VOWEL SUFFIXES  →  array index (GeezIME 5th order = 'ie' not 'ee')
  // ──────────────────────────────────────────────────────────────────
  vowels: {
    'e':  0,   // 1st order
    'u':  1,   // 2nd order
    'i':  2,   // 3rd order
    'a':  3,   // 4th order
    'ie': 4,   // 5th order  ← GeezIME uses 'ie'
    'ea': 5,   // 6th order alias
    'o':  6,   // 7th order
    // legacy alias
    'ee': 4,
  },

  // ──────────────────────────────────────────────────────────────────
  // አ ROW — standalone vowels (GeezIME: e u i a ie E ea A o)
  // ──────────────────────────────────────────────────────────────────
  vowelRow: {
    'e':  'አ',
    'u':  'ኡ',
    'i':  'ኢ',
    'a':  'ኣ',
    'ie': 'ኤ',
    'E':  'እ',   // capital E  → እ  (6th order of አ family)
    'ea': 'እ',   // ea → እ
    'A':  'ዕ',   // capital A  → ዕ  (6th-order of ዐ series, GeezIME)
    'o':  'ኦ',
  },

  // ──────────────────────────────────────────────────────────────────
  // LABIALIZED VELARS — 5 forms per family: 1st(e) 3rd(i) 4th(a) 5th(ie) 6th(W)
  // Convention: consonant + 'u' + vowel  (GeezIME: kue kui kua kuie kW)
  // ──────────────────────────────────────────────────────────────────
  labialized: {
    // ቀ  → qu-
    'que': 'ቈ', 'qui': 'ቊ', 'qua': 'ቋ', 'quie': 'ቌ', 'qW': 'ቍ',
    // ቐ  → Qu-  (Tigrinya)
    'Que': 'ቘ', 'Qui': 'ቚ', 'Qua': 'ቛ', 'Quie': 'ቜ', 'QW': 'ቝ',
    // ኀ  → hu-
    'hue': 'ኈ', 'hui': 'ኊ', 'hua': 'ኋ', 'huie': 'ኌ', 'hW': 'ኍ',
    // ከ  → ku-
    'kue': 'ኰ', 'kui': 'ኲ', 'kua': 'ኳ', 'kuie': 'ኴ', 'kW': 'ኵ',
    // ኸ  → Ku-  (Tigrinya)
    'Kue': 'ዀ', 'Kui': 'ዂ', 'Kua': 'ዃ', 'Kuie': 'ዄ', 'KW': 'ዅ',
    // ገ  → gu-
    'gue': 'ጐ', 'gui': 'ጒ', 'gua': 'ጓ', 'guie': 'ጔ', 'gW': 'ጕ',
    // ጘ  → Gu-  (Blin)
    'Gue': 'ⶓ', 'Gui': 'ⶔ', 'Gua': 'ጟ', 'Guie': 'ⶕ', 'GW': 'ⶖ',

    // Extra/rare labialized characters (from GeezIME extended table)
    'hoa':  'ሇ',
    'lua':  'ሏ', 'Hua':  'ሗ', 'mua':  'ሟ', 's2ua': 'ሧ',
    'rua':  'ሯ', 'sua':  'ሷ', 'Sua':  'ሿ',
    'qoa':  'ቇ', 'bua':  'ቧ', 'vua':  'ቯ', 'tua':  'ቷ', 'cua':  'ቿ',
    'nua':  'ኗ', 'Nua':  'ኟ', 'ua':   'ኧ',
    'koa':  'ኯ', 'woa':  'ዏ',
    'zua':  'ዟ', 'Zua':  'ዧ', 'yoa':  'ዯ',
    'dua':  'ዷ', 'jua':  'ጇ', 'goa':  'ጏ',
    'Tua':  'ጧ', 'Cua':  'ጯ', 'Pua':  'ጷ',
    'xua':  'ጿ', 'x2ua': 'ፇ', 'fua':  'ፏ', 'pua':  'ፗ', 'd2ua': 'ዿ',
  },

  // ──────────────────────────────────────────────────────────────────
  // SPECIAL CHARACTERS
  // ──────────────────────────────────────────────────────────────────
  special: {
    'ri2': 'ፘ',
    'mi2': 'ፙ',
    'fi2': 'ፚ',
    '??':  '፧',
    '...': '፨',
    '....':'፠',
  },

  // ──────────────────────────────────────────────────────────────────
  // ETHIOPIC PUNCTUATION  (Keystroke → glyph)
  // ──────────────────────────────────────────────────────────────────
  punctuationKeys: {
    ':':   '፡',   // Word Space (ዓንቀጽ)
    '::':  '፥',   // Colon (ሠረዝ)
    ':::': ':',   // Western Colon
    ',':   '፣',   // Comma (ነጥቢ)
    ',,':  ',',   // Western Comma
    ';':   '፤',   // Semicolon (ድርብ ነጥቢ)
    ';;':  ';',   // Western Semicolon
    '-':   '፦',   // Preface (ነጥቢ ሠረዝ)
    '--':  '—',   // Em-dash
    '---': '-',   // Hyphen / Minus
    ';-':  '፦',   // Preface (alternate)
    '?':   '፧',   // Question Mark (ሕቶ)
    '??':  '?',   // Western Question Mark
    '*':   '፨',   // Paragraph Mark (ዓንቀጽ)
    '**':  '*',   // Asterisk
    '.':   '።',   // Full Stop
    '..':  '.',   // Western Full Stop / Period
    '...': '…',   // Ellipsis
  },

  // For display in the UI symbol pad
  punctuation: [
    { glyph: '፡', name: 'Word Space (ዓንቀጽ)',   key: ':' },
    { glyph: '፣', name: 'Comma (ነጥቢ)',        key: ',' },
    { glyph: '፤', name: 'Semicolon (ድርብ ነጥቢ)', key: ';' },
    { glyph: '፥', name: 'Colon (ሠረዝ)',        key: '::' },
    { glyph: '፦', name: 'Preface (ነጥቢ ሠረዝ)',  key: '-' },
    { glyph: '፧', name: 'Question Mark (ሕቶ)',  key: '?' },
    { glyph: '፨', name: 'Paragraph Mark (ዓንቀጽ)',key: '*' },
    { glyph: '።', name: 'Full Stop',            key: '.' },
  ],

  // ──────────────────────────────────────────────────────────────────
  // ETHIOPIC NUMERALS  (GeezIME: 1^ 2^ … 9^, 1^0 … 9^0, 1^00, 1^000)
  // ──────────────────────────────────────────────────────────────────
  numeralKeys: {
    '1^': '፩', '2^': '፪', '3^': '፫', '4^': '፬', '5^': '፭',
    '6^': '፮', '7^': '፯', '8^': '፰', '9^': '፱',
    '1^0': '፲', '2^0': '፳', '3^0': '፴', '4^0': '፵', '5^0': '፶',
    '6^0': '፷', '7^0': '፸', '8^0': '፹', '9^0': '፺',
    '1^00':  '፻',
    '1^000': '፼',
  },

  // For display in the numeral pad
  numerals: [
    { glyph: '፩', value: '1',    key: '1^' },
    { glyph: '፪', value: '2',    key: '2^' },
    { glyph: '፫', value: '3',    key: '3^' },
    { glyph: '፬', value: '4',    key: '4^' },
    { glyph: '፭', value: '5',    key: '5^' },
    { glyph: '፮', value: '6',    key: '6^' },
    { glyph: '፯', value: '7',    key: '7^' },
    { glyph: '፰', value: '8',    key: '8^' },
    { glyph: '፱', value: '9',    key: '9^' },
    { glyph: '፲', value: '10',   key: '1^0' },
    { glyph: '፳', value: '20',   key: '2^0' },
    { glyph: '፴', value: '30',   key: '3^0' },
    { glyph: '፵', value: '40',   key: '4^0' },
    { glyph: '፶', value: '50',   key: '5^0' },
    { glyph: '፷', value: '60',   key: '6^0' },
    { glyph: '፸', value: '70',   key: '7^0' },
    { glyph: '፹', value: '80',   key: '8^0' },
    { glyph: '፺', value: '90',   key: '9^0' },
    { glyph: '፻', value: '100',  key: '1^00' },
    { glyph: '፼', value: '10000',key: '1^000' },
  ],
};

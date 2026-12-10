/**
 * GidayGeez Phonetic Transliteration Engine — v2.0
 *
 * State-machine IME buffer compatible with GeezIME for Windows conventions:
 *  - '2' appended to certain consonant prefixes selects alt series (s2, h2, x2, d2)
 *  - '^' appended to digits produces Ethiopic numerals (1^, 2^, 1^0, 1^00…)
 *  - '..' produces ፡, '.' produces ። , '::' produces ፦, etc.
 *  - Labialized velars: qu+vowel, ku+vowel, gu+vowel, etc.
 *  - 5th-order vowel suffix is 'ie' (GeezIME convention)
 *  - Standalone vowels (e u i a ie o) → አ family characters
 *  - Capital A → ዕ (6th order of ዐ family, GeezIME convention)
 */

class GeezIMEEngine {
  constructor() {
    this.mode = 'tigrinya'; // 'tigrinya' | 'amharic' | 'english'
    this.buffer = '';
    this.lastCharCount = 0; // how many output chars the last token produced (for replace)
  }

  setMode(mode) {
    this.mode = mode;
    this.resetBuffer();
  }

  resetBuffer() {
    this.buffer = '';
    this.lastCharCount = 0;
  }

  /**
   * Process a single keystroke.
   * @param {string} key  – the typed character (e.g. 'k', 'S', 'u', 'e', '2', '^', '.')
   * @returns {{ replaceLength: number, resultText: string, buffer: string }}
   *   replaceLength  – number of previously-output characters to delete before inserting resultText
   *   resultText     – the string to insert (may be empty)
   *   buffer         – current pending buffer (for debugging / status display)
   */
  processKey(key) {
    if (this.mode === 'english') {
      return { replaceLength: 0, resultText: key, buffer: '' };
    }

    // ── Backspace ────────────────────────────────────────────────────
    if (key === 'Backspace') {
      if (this.buffer.length > 0) {
        this.buffer = this.buffer.slice(0, -1);
        if (this.buffer.length === 0) this.lastCharCount = 0;
        return { replaceLength: 1, resultText: '', buffer: this.buffer };
      }
      return { replaceLength: 0, resultText: '', buffer: '' };
    }

    // ── Enter pass-through ─────────────────────────────────────────
    if (key === 'Enter') {
      this.resetBuffer();
      return { replaceLength: 0, resultText: key, buffer: '' };
    }

    // ── Space handling ──────────────────────────────────────────────
    // If key is space, check if this.buffer + ' ' could form part of a punctuation sequence (e.g. ': :')
    const pKeysList = Object.keys(GIDAY_GEEZ_MAPPINGS.punctuationKeys);
    const spaceInPunct = (key === ' ') && pKeysList.some(k => k === (this.buffer + ' ') || (k.startsWith(this.buffer + ' ') && k.length > (this.buffer + ' ').length));

    if (key === ' ' && !spaceInPunct) {
      this.resetBuffer();
      return { replaceLength: 0, resultText: key, buffer: '' };
    }

    // ── Apostrophe (') Syllable Separator ───────────────────────────
    // Flushes an active consonant/vowel buffer so the next vowel forms
    // a standalone አ-family character (e.g. k'a → ክኣ, k'o → ክኦ).
    // Double apostrophe ('') produces a literal apostrophe.
    if (key === "'") {
      if (this.buffer === "'") {
        this.resetBuffer();
        return { replaceLength: 1, resultText: "'", buffer: '' };
      }
      if (this.buffer !== '') {
        this.resetBuffer();
        return { replaceLength: 0, resultText: '', buffer: '' };
      }
      this.buffer = "'";
      this.lastCharCount = 1;
      return { replaceLength: 0, resultText: "'", buffer: this.buffer };
    }

    const nextBuffer = this.buffer + key;

    // ────────────────────────────────────────────────────────────────
    // 1. SPECIAL SEQUENCES  (?? ... ....)
    // ────────────────────────────────────────────────────────────────
    if (GIDAY_GEEZ_MAPPINGS.special[nextBuffer] !== undefined) {
      const glyph = GIDAY_GEEZ_MAPPINGS.special[nextBuffer];
      this.resetBuffer();
      return { replaceLength: 0, resultText: glyph, buffer: '' };
    }
    // Check if nextBuffer is a prefix of any special key (keep buffering)
    if (Object.keys(GIDAY_GEEZ_MAPPINGS.special).some(k => k.startsWith(nextBuffer) && k !== nextBuffer)) {
      this.buffer = nextBuffer;
      return { replaceLength: 0, resultText: '', buffer: this.buffer };
    }

    // ────────────────────────────────────────────────────────────────
    // 2. PUNCTUATION  (: , ; : : - ? * .)
    //    Longest match first.
    // ────────────────────────────────────────────────────────────────
    {
      const pKeys = Object.keys(GIDAY_GEEZ_MAPPINGS.punctuationKeys)
                          .sort((a, b) => b.length - a.length);
      for (const pk of pKeys) {
        if (nextBuffer === pk) {
          const couldGrow = pKeys.some(k => k.startsWith(nextBuffer) && k.length > nextBuffer.length);
          const glyph = GIDAY_GEEZ_MAPPINGS.punctuationKeys[pk];
          const replaceLen = this.lastCharCount;
          if (!couldGrow) {
            this.resetBuffer();
            return { replaceLength: replaceLen, resultText: glyph, buffer: '' };
          }
          this.buffer = nextBuffer;
          this.lastCharCount = glyph.length;
          return { replaceLength: replaceLen, resultText: glyph, buffer: this.buffer };
        }
        // If nextBuffer starts with pk and the rest doesn't continue it, flush pk
        if (nextBuffer.startsWith(pk) && nextBuffer.length > pk.length) {
          const glyph = GIDAY_GEEZ_MAPPINGS.punctuationKeys[pk];
          // Recursively process the remainder
          this.resetBuffer();
          const remainder = nextBuffer.slice(pk.length);
          // Emit pk glyph, then process remainder key
          const next = this.processKey(remainder);
          return {
            replaceLength: 0,
            resultText: glyph + next.resultText,
            buffer: next.buffer
          };
        }
      }
      // If current buffer matches a punctuation key but key breaks the pattern
      if (this.buffer in GIDAY_GEEZ_MAPPINGS.punctuationKeys) {
        const glyph = GIDAY_GEEZ_MAPPINGS.punctuationKeys[this.buffer];
        this.resetBuffer();
        const next = this.processKey(key);
        return {
          replaceLength: 0,
          resultText: glyph + next.resultText,
          buffer: next.buffer
        };
      }
    }

    // ────────────────────────────────────────────────────────────────
    // 3. ETHIOPIC NUMERALS  (1^ 2^ … 1^0 … 1^00 1^000)
    //    Triggered by '^' after a digit already in buffer.
    // ────────────────────────────────────────────────────────────────
    {
      const nKeys = Object.keys(GIDAY_GEEZ_MAPPINGS.numeralKeys)
                          .sort((a, b) => b.length - a.length);
      for (const nk of nKeys) {
        if (nextBuffer === nk) {
          const couldGrow = nKeys.some(k => k.startsWith(nextBuffer) && k.length > nextBuffer.length);
          if (!couldGrow) {
            const glyph = GIDAY_GEEZ_MAPPINGS.numeralKeys[nk];
            this.resetBuffer();
            return { replaceLength: 0, resultText: glyph, buffer: '' };
          }
          this.buffer = nextBuffer;
          return { replaceLength: 0, resultText: '', buffer: this.buffer };
        }
      }
      // If buffer looks like a numeral prefix (digit[s] + optional ^)
      if (/^[1-9]\^?$/.test(this.buffer)) {
        // Key doesn't match — flush buffer as raw and start fresh
        const raw = this.buffer;
        this.resetBuffer();
        const next = this.processKey(key);
        return { replaceLength: 0, resultText: raw + next.resultText, buffer: next.buffer };
      }
    }

    // ────────────────────────────────────────────────────────────────
    // 4. LABIALIZED FORMS  (longest match, e.g. quie > que > qu)
    // ────────────────────────────────────────────────────────────────
    {
      const labKeys = Object.keys(GIDAY_GEEZ_MAPPINGS.labialized)
                            .sort((a, b) => b.length - a.length);
      // Exact match
      if (GIDAY_GEEZ_MAPPINGS.labialized[nextBuffer] !== undefined) {
        const couldGrow = labKeys.some(k => k.startsWith(nextBuffer) && k.length > nextBuffer.length);
        if (!couldGrow) {
          const glyph = GIDAY_GEEZ_MAPPINGS.labialized[nextBuffer];
          const replaceLen = this.lastCharCount;
          this.resetBuffer();
          return { replaceLength: replaceLen, resultText: glyph, buffer: '' };
        }
        // Buffer and show provisional 6th-order for shortest match
        this.buffer = nextBuffer;
        return { replaceLength: 0, resultText: '', buffer: this.buffer };
      }
      // If nextBuffer is a strict prefix of a labialized key, keep buffering (only if buffer is non-empty, e.g. after a consonant)
      if (this.buffer !== '' && labKeys.some(k => k.startsWith(nextBuffer))) {
        this.buffer = nextBuffer;
        return { replaceLength: 0, resultText: '', buffer: this.buffer };
      }
    }

    // ────────────────────────────────────────────────────────────────
    // 5. CONSONANT + VOWEL PARSING
    //    Longest consonant key match, then vowel suffix.
    //    Consonant alone → 6th-order (e.g. 'k' → 'ክ')
    // ────────────────────────────────────────────────────────────────
    {
      // Sort consonant keys longest-first so 's2' beats 's', 'h2' beats 'h', etc.
      const consKeys = Object.keys(GIDAY_GEEZ_MAPPINGS.consonants)
                             .sort((a, b) => b.length - a.length);

      // Vowel suffixes sorted longest-first so 'ie' beats 'i' / 'e'
      const vowSuffixes = Object.keys(GIDAY_GEEZ_MAPPINGS.vowels)
                                .sort((a, b) => b.length - a.length);

      let matchedCons = null;
      let matchedVowel = null;

      for (const ck of consKeys) {
        if (nextBuffer.startsWith(ck)) {
          const rest = nextBuffer.slice(ck.length);
          // Check if rest is a known vowel suffix
          if (rest === '') {
            matchedCons = ck;
            break;
          }
          for (const vs of vowSuffixes) {
            if (rest === vs) {
              matchedCons = ck;
              matchedVowel = vs;
              break;
            }
          }
          if (matchedCons) break;
          // rest is a prefix of some vowel suffix — keep buffering
          const isPrefix = vowSuffixes.some(vs => vs.startsWith(rest) && vs.length > rest.length);
          if (isPrefix) {
            matchedCons = ck; // will buffer below
            break;
          }
        }
      }

      if (matchedCons) {
        const series = GIDAY_GEEZ_MAPPINGS.consonants[matchedCons];
        const rest = nextBuffer.slice(matchedCons.length);

        if (rest === '') {
          // Consonant alone → 6th-order provisional
          const glyph = series[5];
          const replaceLen = this.lastCharCount;
          this.buffer = nextBuffer;
          this.lastCharCount = 1;
          return { replaceLength: replaceLen, resultText: glyph, buffer: this.buffer };
        }

        if (matchedVowel !== null) {
          // Full match: consonant + vowel suffix
          const orderIdx = GIDAY_GEEZ_MAPPINGS.vowels[matchedVowel];
          const glyph = series[orderIdx];
          const replaceLen = this.lastCharCount;
          const vowelCanGrow = vowSuffixes.some(vs => vs.startsWith(matchedVowel) && vs.length > matchedVowel.length);
          if (vowelCanGrow) {
            this.buffer = nextBuffer;
            this.lastCharCount = glyph.length;
          } else {
            this.resetBuffer();
          }
          return { replaceLength: replaceLen, resultText: glyph, buffer: this.buffer };
        }

        // rest is a prefix of a vowel suffix — buffer silently
        this.buffer = nextBuffer;
        return { replaceLength: 0, resultText: '', buffer: this.buffer };
      }
    }

    // ────────────────────────────────────────────────────────────────
    // 6. STANDALONE VOWELS → አ family  (e u i a ie E ea o)
    //    Also handles capital A → ዕ
    // ────────────────────────────────────────────────────────────────
    {
      // Multi-char standalone vowels: 'ie' -> 'ኤ', 'ea' -> 'እ', 'ua' -> 'ኧ'
      if (this.buffer !== '' && GIDAY_GEEZ_MAPPINGS.vowelRow[nextBuffer] !== undefined) {
        const glyph = GIDAY_GEEZ_MAPPINGS.vowelRow[nextBuffer];
        const replaceLen = this.lastCharCount;
        this.resetBuffer();
        return { replaceLength: replaceLen, resultText: glyph, buffer: '' };
      }

      if (GIDAY_GEEZ_MAPPINGS.vowelRow[key] !== undefined && this.buffer === '') {
        const glyph = GIDAY_GEEZ_MAPPINGS.vowelRow[key];
        // Buffer 'e' / 'i' / 'u' to allow potential 2-char standalone combinations ('ea' -> 'እ', 'ie' -> 'ኤ', 'ua' -> 'ኧ')
        if (['e', 'i', 'u'].includes(key)) {
          this.buffer = key;
          this.lastCharCount = 1;
        } else {
          this.resetBuffer();
        }
        return { replaceLength: 0, resultText: glyph, buffer: this.buffer };
      }
    }

    // ────────────────────────────────────────────────────────────────
    // 7. DIGIT BUFFERING (for numeral prefix: '1', '2', …, '9')
    // ────────────────────────────────────────────────────────────────
    if (/^[1-9]$/.test(key) && this.buffer === '') {
      this.buffer = key;
      return { replaceLength: 0, resultText: key, buffer: this.buffer };
    }

    // ────────────────────────────────────────────────────────────────
    // 8. UNMATCHED — flush buffer, re-process key if buffer was active
    // ────────────────────────────────────────────────────────────────
    if (this.buffer !== '') {
      this.resetBuffer();
      return this.processKey(key);
    }
    this.resetBuffer();
    return { replaceLength: 0, resultText: key, buffer: '' };
  }
}

# GidayGeez Keyboard Manual

**GidayGeez** — a phonetic Ge'ez Input Method for Linux, compatible with GeezIME conventions.
Supports **Tigrinya (ትግርኛ)**, **Amharic (አማርኛ)**, **Tigre (ትግሬ)**, and **Blin/Bilen (ብሌን)**.

---

## 1. How It Works

Type the **Latin sequence** shown in <span style="color:red">red</span> below to produce each Ge'ez character.
GidayGeez uses a **buffer**: as you type consonant + vowel letters, it assembles them into
a Ge'ez syllable and inserts the result automatically.

| Concept | Rule |
|---|---|
| **1st order** (ሀ) | consonant + `e`   e.g. `he` → ሀ |
| **2nd order** (ሁ) | consonant + `u`   e.g. `hu` → ሁ |
| **3rd order** (ሂ) | consonant + `i`   e.g. `hi` → ሂ |
| **4th order** (ሃ) | consonant + `a`   e.g. `ha` → ሃ |
| **5th order** (ሄ) | consonant + `ie`  e.g. `hie` → ሄ |
| **6th order** (ህ) | consonant alone   e.g. `h` → ህ |
| **7th order** (ሆ) | consonant + `o`   e.g. `ho` → ሆ |

> **Note:** The 5th-order vowel is `ie` (not `ee`), following GeezIME convention.

---

## 2. Complete Syllabary Table

### 2.1 ሀ — h

| ሀ | ሁ | ሂ | ሃ | ሄ | ህ | ሆ |
|---|---|---|---|---|---|---|
| `he` | `hu` | `hi` | `ha` | `hie` | `h` | `ho` |

### 2.2 ለ — l

| ለ | ሉ | ሊ | ላ | ሌ | ል | ሎ |
|---|---|---|---|---|---|---|
| `le` | `lu` | `li` | `la` | `lie` | `l` | `lo` |

### 2.3 ሐ — H (capital H)

| ሐ | ሑ | ሒ | ሓ | ሔ | ሕ | ሖ |
|---|---|---|---|---|---|---|
| `He` | `Hu` | `Hi` | `Ha` | `Hie` | `H` | `Ho` |

### 2.4 መ — m

| መ | ሙ | ሚ | ማ | ሜ | ም | ሞ |
|---|---|---|---|---|---|---|
| `me` | `mu` | `mi` | `ma` | `mie` | `m` | `mo` |

### 2.5 ሠ — s2  (type `s` then `2`)

| ሠ | ሡ | ሢ | ሣ | ሤ | ሥ | ሦ |
|---|---|---|---|---|---|---|
| `s2e` | `s2u` | `s2i` | `s2a` | `s2ie` | `s2` | `s2o` |

### 2.6 ረ — r

| ረ | ሩ | ሪ | ራ | ሬ | ር | ሮ |
|---|---|---|---|---|---|---|
| `re` | `ru` | `ri` | `ra` | `rie` | `r` | `ro` |

### 2.7 ሰ — s

| ሰ | ሱ | ሲ | ሳ | ሴ | ስ | ሶ |
|---|---|---|---|---|---|---|
| `se` | `su` | `si` | `sa` | `sie` | `s` | `so` |

### 2.8 ሸ — S (capital S)

| ሸ | ሹ | ሺ | ሻ | ሼ | ሽ | ሾ |
|---|---|---|---|---|---|---|
| `Se` | `Su` | `Si` | `Sa` | `Sie` | `S` | `So` |

### 2.9 ቀ — q

| ቀ | ቁ | ቂ | ቃ | ቄ | ቅ | ቆ |
|---|---|---|---|---|---|---|
| `qe` | `qu` | `qi` | `qa` | `qie` | `q` | `qo` |

**Labialized ቀ** (type `qu` + vowel):

| ቈ | ቊ | ቋ | ቌ | ቍ |
|---|---|---|---|---|
| `que` | `qui` | `qua` | `quie` | `qW` |

### 2.10 ቐ — Q (capital Q, Tigrinya)

| ቐ | ቑ | ቒ | ቓ | ቔ | ቕ | ቖ |
|---|---|---|---|---|---|---|
| `Qe` | `Qu` | `Qi` | `Qa` | `Qie` | `Q` | `Qo` |

**Labialized ቐ**:

| ቘ | ቚ | ቛ | ቜ | ቝ |
|---|---|---|---|---|
| `Que` | `Qui` | `Qua` | `Quie` | `QW` |

### 2.11 በ — b

| በ | ቡ | ቢ | ባ | ቤ | ብ | ቦ |
|---|---|---|---|---|---|---|
| `be` | `bu` | `bi` | `ba` | `bie` | `b` | `bo` |

### 2.12 ቨ — v

| ቨ | ቩ | ቪ | ቫ | ቬ | ቭ | ቮ |
|---|---|---|---|---|---|---|
| `ve` | `vu` | `vi` | `va` | `vie` | `v` | `vo` |

### 2.13 ተ — t

| ተ | ቱ | ቲ | ታ | ቴ | ት | ቶ |
|---|---|---|---|---|---|---|
| `te` | `tu` | `ti` | `ta` | `tie` | `t` | `to` |

### 2.14 ቸ — c (lowercase c)

| ቸ | ቹ | ቺ | ቻ | ቼ | ች | ቾ |
|---|---|---|---|---|---|---|
| `ce` | `cu` | `ci` | `ca` | `cie` | `c` | `co` |

### 2.15 ኀ — h2  (type `h` then `2`)

| ኀ | ኁ | ኂ | ኃ | ኄ | ኅ | ኆ |
|---|---|---|---|---|---|---|
| `h2e` | `h2u` | `h2i` | `h2a` | `h2ie` | `h2` | `h2o` |

**Labialized ኀ**:

| ኈ | ኊ | ኋ | ኌ | ኍ |
|---|---|---|---|---|
| `hue` | `hui` | `hua` | `huie` | `hW` |

### 2.16 ነ — n

| ነ | ኑ | ኒ | ና | ኔ | ን | ኖ |
|---|---|---|---|---|---|---|
| `ne` | `nu` | `ni` | `na` | `nie` | `n` | `no` |

### 2.17 ኘ — N (capital N)

| ኘ | ኙ | ኚ | ኛ | ኜ | ኝ | ኞ |
|---|---|---|---|---|---|---|
| `Ne` | `Nu` | `Ni` | `Na` | `Nie` | `N` | `No` |

### 2.18 አ — standalone vowels

The አ family is typed without a consonant prefix:

| አ | ኡ | ኢ | ኣ | ኤ | እ | ኦ |
|---|---|---|---|---|---|---|
| `e` | `u` | `i` | `a` | `ie` | `E` / `ea` | `o` |

> **Note:** Capital `E` or `ea` produces **እ** (6th-order of አ family). Capital `A` produces **ዕ** (6th-order of ዐ family).
>
> **Syllable Separator (`'`):** To write **ኣ**, **ኦ**, or any standalone vowel right after a 6th-order consonant (without vowelising that consonant), type `'` in between: e.g. `k'a` → **ክኣ**, `k'o` → **ክኦ**, `K'a` → **ኽኣ**, `K'o` → **ኽኦ**, `b'a` → **ብኣ**, `d'o` → **ድኦ**. Type `''` for a literal apostrophe.

### 2.19 ከ — k

| ከ | ኩ | ኪ | ካ | ኬ | ክ | ኮ |
|---|---|---|---|---|---|---|
| `ke` | `ku` | `ki` | `ka` | `kie` | `k` | `ko` |

**Labialized ከ**:

| ኰ | ኲ | ኳ | ኴ | ኵ |
|---|---|---|---|---|
| `kue` | `kui` | `kua` | `kuie` | `kW` |

### 2.20 ኸ — K (capital K, Tigrinya)

| ኸ | ኹ | ኺ | ኻ | ኼ | ኽ | ኾ |
|---|---|---|---|---|---|---|
| `Ke` | `Ku` | `Ki` | `Ka` | `Kie` | `K` | `Ko` |

**Labialized ኸ**:

| ዀ | ዂ | ዃ | ዄ | ዅ |
|---|---|---|---|---|
| `Kue` | `Kui` | `Kua` | `Kuie` | `KW` |

### 2.21 ወ — w

| ወ | ዉ | ዊ | ዋ | ዌ | ው | ዎ |
|---|---|---|---|---|---|---|
| `we` | `wu` | `wi` | `wa` | `wie` | `w` | `wo` |

### 2.22 ዐ — O (capital O)

| ዐ | ዑ | ዒ | ዓ | ዔ | ዕ | ዖ |
|---|---|---|---|---|---|---|
| `Oe` | `Ou` | `Oi` | `Oa` | `Oie` | `O` | `Oo` |

### 2.23 ዘ — z

| ዘ | ዙ | ዚ | ዛ | ዜ | ዝ | ዞ |
|---|---|---|---|---|---|---|
| `ze` | `zu` | `zi` | `za` | `zie` | `z` | `zo` |

### 2.24 ዠ — Z (capital Z)

| ዠ | ዡ | ዢ | ዣ | ዤ | ዥ | ዦ |
|---|---|---|---|---|---|---|
| `Ze` | `Zu` | `Zi` | `Za` | `Zie` | `Z` | `Zo` |

### 2.25 የ — y

| የ | ዩ | ዪ | ያ | ዬ | ይ | ዮ |
|---|---|---|---|---|---|---|
| `ye` | `yu` | `yi` | `ya` | `yie` | `y` | `yo` |

### 2.26 ደ — d

| ደ | ዱ | ዲ | ዳ | ዴ | ድ | ዶ |
|---|---|---|---|---|---|---|
| `de` | `du` | `di` | `da` | `die` | `d` | `do` |

### 2.27 ጀ — j

| ጀ | ጁ | ጂ | ጃ | ጄ | ጅ | ጆ |
|---|---|---|---|---|---|---|
| `je` | `ju` | `ji` | `ja` | `jie` | `j` | `jo` |

### 2.28 ገ — g

| ገ | ጉ | ጊ | ጋ | ጌ | ግ | ጎ |
|---|---|---|---|---|---|---|
| `ge` | `gu` | `gi` | `ga` | `gie` | `g` | `go` |

**Labialized ገ**:

| ጐ | ጒ | ጓ | ጔ | ጕ |
|---|---|---|---|---|
| `gue` | `gui` | `gua` | `guie` | `gW` |

### 2.29 ጠ — T (capital T, emphatic)

| ጠ | ጡ | ጢ | ጣ | ጤ | ጥ | ጦ |
|---|---|---|---|---|---|---|
| `Te` | `Tu` | `Ti` | `Ta` | `Tie` | `T` | `To` |

### 2.30 ጨ — C (capital C, emphatic)

| ጨ | ጩ | ጪ | ጫ | ጬ | ጭ | ጮ |
|---|---|---|---|---|---|---|
| `Ce` | `Cu` | `Ci` | `Ca` | `Cie` | `C` | `Co` |

### 2.31 ጰ — P (capital P, emphatic)

| ጰ | ጱ | ጲ | ጳ | ጴ | ጵ | ጶ |
|---|---|---|---|---|---|---|
| `Pe` | `Pu` | `Pi` | `Pa` | `Pie` | `P` | `Po` |

### 2.32 ጸ — x

| ጸ | ጹ | ጺ | ጻ | ጼ | ጽ | ጾ |
|---|---|---|---|---|---|---|
| `xe` | `xu` | `xi` | `xa` | `xie` | `x` | `xo` |

### 2.33 ፀ — x2  (type `x` then `2`)

| ፀ | ፁ | ፂ | ፃ | ፄ | ፅ | ፆ |
|---|---|---|---|---|---|---|
| `x2e` | `x2u` | `x2i` | `x2a` | `x2ie` | `x2` | `x2o` |

### 2.34 ፈ — f

| ፈ | ፉ | ፊ | ፋ | ፌ | ፍ | ፎ |
|---|---|---|---|---|---|---|
| `fe` | `fu` | `fi` | `fa` | `fie` | `f` | `fo` |

### 2.35 ፐ — p

| ፐ | ፑ | ፒ | ፓ | ፔ | ፕ | ፖ |
|---|---|---|---|---|---|---|
| `pe` | `pu` | `pi` | `pa` | `pie` | `p` | `po` |

---

## 3. Blin/Bilen Extensions  (ብሌን — GeezIME 3.0+)

### 3.1 ጘ — G (capital G)

| ጘ | ጙ | ጚ | ጛ | ጜ | ጝ | ጞ |
|---|---|---|---|---|---|---|
| `Ge` | `Gu` | `Gi` | `Ga` | `Gie` | `G` | `Go` |

**Labialized ጘ**:

| ⶓ | ⶔ | ጟ | ⶕ | ⶖ |
|---|---|---|---|---|
| `Gue` | `Gui` | `Gua` | `Guie` | `GW` |

### 3.2 ዸ — d2  (type `d` then `2`)

| ዸ | ዹ | ዺ | ዻ | ዼ | ዽ | ዾ |
|---|---|---|---|---|---|---|
| `d2e` | `d2u` | `d2i` | `d2a` | `d2ie` | `d2` | `d2o` |

| ዿ |
|---|
| `d2ua` |

---

## 4. Extended / Rare Labialized Characters

These characters appear in Unicode but are rare in practice.

| Char | Key | Char | Key | Char | Key | Char | Key |
|---|---|---|---|---|---|---|---|
| ሇ | `hoa` | ሏ | `lua` | ሗ | `Hua` | ሟ | `mua` |
| ሧ | `s2ua` | ሯ | `rua` | ሷ | `sua` | ሿ | `Sua` |
| ቇ | `qoa` | ቧ | `bua` | ቯ | `vua` | ቷ | `tua` |
| ቿ | `cua` | ኗ | `nua` | ኟ | `Nua` | ኧ | `ua` |
| ኯ | `koa` | ዃ | `Kua` | ዏ | `woa` | ዟ | `zua` |
| ዧ | `Zua` | ዯ | `yoa` | ዷ | `dua` | ጇ | `jua` |
| ጏ | `goa` | ጧ | `Tua` | ጯ | `Cua` | ጷ | `Pua` |
| ጿ | `xua` | ፇ | `x2ua` | ፏ | `fua` | ፗ | `pua` |

---

## 5. Special Characters

| Character | Key | Name |
|---|---|---|
| ፘ | `ri2` | Combining mark |
| ፙ | `mi2` | Combining mark |
| ፚ | `fi2` | Combining mark |
| ፧ | `??`  | Ethiopic question mark |
| ፨ | `...` | Paragraph separator |
| ፠ | `....` | Section mark |

---

## 6. Punctuation & Symbols (Ethiopic & Western)

GidayGeez uses an intuitive **multi-tap** convention:
- **1st tap** gives the traditional Ethiopic glyph (100% backward compatible with all previous setups).
- **2nd / 3rd tap** converts to the Western equivalent or extended symbol (e.g. `??` → `?`, `..` → `.`, `--` → `—`).

| Glyph | Name | Keystroke | Description |
|---|---|---|---|
| ፡ | Word Space (ዓንቀጽ) | `:` | Traditional word separator |
| ፥ | Colon (ሠረዝ) | `::` | Ethiopic colon |
| : | Western Colon | `:::` | Standard Latin colon |
| ፣ | Comma (ነጥቢ) | `,` | Ethiopic comma |
| , | Western Comma | `,,` | Standard Latin comma |
| ፤ | Semicolon (ድርብ ነጥቢ) | `;` | Ethiopic semicolon |
| ; | Western Semicolon | `;;` | Standard Latin semicolon |
| ፦ | Preface (ነጥቢ ሠረዝ) | `-` | Ethiopic preface mark |
| — | Em-dash | `--` or `__` | Em-dash for quotes/parentheses |
| - | Hyphen / Minus | `---` | Standard Latin hyphen / minus |
| ፧ | Question Mark (ሕቶ) | `?` | Traditional Ethiopic question mark |
| ? | Western Question Mark | `??` | Standard Latin question mark |
| ። | Full Stop (ዓራት ነጥቢ) | `.` | Traditional Ethiopic full stop |
| . | Western Period / Dot | `..` | Standard Latin period (decimals, URLs) |
| … | Ellipsis | `...` | Horizontal ellipsis |
| ፨ | Paragraph Mark (ዓንቀጽ) | `*` | Traditional section mark |
| * | Asterisk | `**` | Standard Latin asterisk |

---

## 7. Ethiopic Numerals

Type digit + `^` (caret) for Ethiopic numerals:

### Units (1–9)

| ፩ | ፪ | ፫ | ፬ | ፭ | ፮ | ፯ | ፰ | ፱ |
|---|---|---|---|---|---|---|---|---|
| `1^` | `2^` | `3^` | `4^` | `5^` | `6^` | `7^` | `8^` | `9^` |

### Tens (10–90)

| ፲ | ፳ | ፴ | ፵ | ፶ | ፷ | ፸ | ፹ | ፺ |
|---|---|---|---|---|---|---|---|---|
| `1^0` | `2^0` | `3^0` | `4^0` | `5^0` | `6^0` | `7^0` | `8^0` | `9^0` |

### Hundreds & Ten-Thousands

| ፻ | ፼ |
|---|---|
| `1^00` | `1^000` |

---

## 8. Quick Reference — Key Summary

| Latin Key(s) | Ge'ez Family | Notes |
|---|---|---|
| `h` | ሀ | |
| `l` | ለ | |
| `H` | ሐ | capital H |
| `m` | መ | |
| `s2` | ሠ | s then 2 |
| `r` | ረ | |
| `s` | ሰ | |
| `S` | ሸ | capital S |
| `q` | ቀ | |
| `Q` | ቐ | capital Q — Tigrinya |
| `b` | በ | |
| `v` | ቨ | |
| `t` | ተ | |
| `c` | ቸ | lowercase c |
| `h2` | ኀ | h then 2 |
| `n` | ነ | |
| `N` | ኘ | capital N |
| `e/u/i/a/ie/A/o` | አ | standalone vowels |
| `k` | ከ | |
| `K` | ኸ | capital K — Tigrinya |
| `w` | ወ | |
| `O` | ዐ | capital O |
| `z` | ዘ | |
| `Z` | ዠ | capital Z |
| `y` | የ | |
| `d` | ደ | |
| `j` | ጀ | |
| `g` | ገ | |
| `T` | ጠ | capital T — emphatic |
| `C` | ጨ | capital C — emphatic |
| `P` | ጰ | capital P — emphatic |
| `x` | ጸ | |
| `x2` | ፀ | x then 2 |
| `f` | ፈ | |
| `p` | ፐ | |
| `G` | ጘ | capital G — Blin |
| `d2` | ዸ | d then 2 — Blin |

---

## 9. Labialized Velar Summary

For labialized forms, type the consonant prefix + `u` + vowel:

| Family | Base | `ue` | `ui` | `ua` | `uie` | `W` |
|---|---|---|---|---|---|---|
| ቀ (q) | – | ቈ `que` | ቊ `qui` | ቋ `qua` | ቌ `quie` | ቍ `qW` |
| ቐ (Q) | – | ቘ `Que` | ቚ `Qui` | ቛ `Qua` | ቜ `Quie` | ቝ `QW` |
| ኀ (h2) | – | ኈ `hue` | ኊ `hui` | ኋ `hua` | ኌ `huie` | ኍ `hW` |
| ከ (k) | – | ኰ `kue` | ኲ `kui` | ኳ `kua` | ኴ `kuie` | ኵ `kW` |
| ኸ (K) | – | ዀ `Kue` | ዂ `Kui` | ዃ `Kua` | ዄ `Kuie` | ዅ `KW` |
| ገ (g) | – | ጐ `gue` | ጒ `gui` | ጓ `gua` | ጔ `guie` | ጕ `gW` |
| ጘ (G) | – | ⶓ `Gue` | ⶔ `Gui` | ጟ `Gua` | ⶕ `Guie` | ⶖ `GW` |

---

## 10. Example Words

| Word | Typing sequence | Result |
|---|---|---|
| ሰላም | `se` `la` `m` | ሰ ላ ም |
| ትግርኛ | `t` `g` `r` `N` `a` | ት ግ ር ኛ |
| ኤርትራ | `ie` `r` `t` `ra` | ኤ ር ት ራ |
| ኢትዮጵያ | `i` `t` `Oa` | ኢ ት ዮ... |
| ቋንቋ | `qua` `n` `qua` | ቋ ን ቋ |

---

*GidayGeez v2.0 — Based on GeezIME for Windows by GeezLab.com (2014)*
*Adapted for Linux by GidayGeez Project*

# GidayGeez Keyboard Manual (v2.1)

**GidayGeez** — a phonetic Ge'ez Input Method for Linux (m17n / IBus), compatible with GeezIME conventions.
Supports **Tigrinya (ትግርኛ)**, **Amharic (አማርኛ)**, **Tigre (ትግሬ)**, and **Blin/Bilen (ብሌን)**.

---

## 1. How It Works

Type the **Latin sequence** shown below to produce each Ge'ez character.
GidayGeez uses a **buffer**: as you type consonant + vowel letters, it assembles them into
a Ge'ez syllable and inserts the result automatically.

| Concept | Rule | Example |
|---|---|---|
| **1st order** (ሀ) | consonant + `e` | `he` → ሀ |
| **2nd order** (ሁ) | consonant + `u` | `hu` → ሁ |
| **3rd order** (ሂ) | consonant + `i` | `hi` → ሂ |
| **4th order** (ሃ) | consonant + `a` | `ha` → ሃ |
| **5th order** (ሄ) | consonant + `ie` | `hie` → ሄ |
| **6th order** (ህ) | consonant alone | `h` → ህ |
| **7th order** (ሆ) | consonant + `o` | `ho` → ሆ |

> **Note:** The 5th-order vowel is `ie` (not `ee`), following GeezIME convention.

---

## 2. Special Features in v2.1

### 2.1 Shift / Caps Lock Behavior on Unassigned Consonants
- **Unassigned Keys**: Consonant keys that do not have a secondary Tigrigna character assigned (`b`, `d`, `f`, `j`, `l`, `m`, `r`, `v`, `w`, `x`, `y`) produce the exact same 6th-order Tigrigna character when pressed with `Shift` or under `Caps Lock`:
  - `b` → `ብ` and `Shift+b` (`B`) → `ብ`
  - `m` → `ም` and `Shift+m` (`M`) → `ም`
  - `r` → `ር` and `Shift+r` (`R`) → `ር`
- **Assigned Keys**: Keys with distinct secondary uppercase characters maintain their unique assignments:
  - `n` → `ን`, `Shift+n` (`N`) → `ኝ`
  - `s` → `ሰ`, `Shift+s` (`S`) → `ሸ`
  - `q` → `ቀ`, `Shift+q` (`Q`) → `ቐ`
  - `k` → `ከ`, `Shift+k` (`K`) → `ኸ`
  - `z` → `ዘ`, `Shift+z` (`Z`) → `ዠ`
  - `t` → `ተ`, `Shift+t` (`T`) → `ጠ`
  - `c` → `ቸ`, `Shift+c` (`C`) → `ጨ`
  - `p` → `ፐ`, `Shift+p` (`P`) → `ጰ`
  - `g` → `ገ`, `Shift+g` (`G`) → `ጘ`
- **Caps Lock Word Typing**: Words typed under Caps Lock (e.g. `BE`, `BU`, `BI`, `BA`, `BIE`, `BO`) map seamlessly to `በ`, `ቡ`, `ቢ`, `ባ`, `ቤ`, `ቦ`.

### 2.2 Typing Standalone Vowels After Consonants (`አ`, `ኡ`, `ኢ`, `ኣ`, `ኤ`, `እ`, `ኦ`)
When typing a 6th-order consonant (e.g. `b` → `ብ`), you can type a standalone vowel immediately after without transforming the consonant using two methods:

1. **Apostrophe Separator (`'`)**:
   - `b'e` → `ብአ`
   - `b'u` → `ብኡ`
   - `b'i` → `ብኢ`
   - `b'a` → `ብኣ`
   - `b'ie` → `ብኤ`
   - `b'E` → `ብእ`
   - `b'o` → `ብኦ`
   - *Note*: Type `''` (double apostrophe) to output a literal apostrophe `'`.

2. **Shift + Vowel Direct Shortcut**:
   - `bU` (`b` + `Shift+u`) → `ብኡ`
   - `mE` (`m` + `Shift+e`) → `ምእ`
   - `rI` (`r` + `Shift+i`) → `ርኢ`
   - `nA` (`n` + `Shift+a`) → `ንኣ`
   - `tO` (`t` + `Shift+o`) → `ትኦ`

---

## 3. Recommended Font Configuration

For the best visual quality, **Ethiopia Jiret** font is configured as the default Ethiopic font.
Fontconfig configuration (`~/.config/fontconfig/fonts.conf`) automatically applies `Ethiopia Jiret` for all Tigrinya (`ti`) and Amharic (`am`) text system-wide.

---

## 4. Complete Syllabary Table

### 4.1 ሀ — h

| ሀ | ሁ | ሂ | ሃ | ሄ | ህ | ሆ |
|---|---|---|---|---|---|---|
| `he` | `hu` | `hi` | `ha` | `hie` | `h` | `ho` |

### 4.2 ለ — l

| ለ | ሉ | ሊ | ላ | ሌ | ል | ሎ |
|---|---|---|---|---|---|---|
| `le` | `lu` | `li` | `la` | `lie` | `l` | `lo` |

### 4.3 ሐ — H (capital H)

| ሐ | ሑ | ሒ | ሓ | ሔ | ሕ | ሖ |
|---|---|---|---|---|---|---|
| `He` | `Hu` | `Hi` | `Ha` | `Hie` | `H` | `Ho` |

### 4.4 መ — m

| መ | ሙ | ሚ | ማ | ሜ | ም | ሞ |
|---|---|---|---|---|---|---|
| `me` | `mu` | `mi` | `ma` | `mie` | `m` | `mo` |

### 4.5 ሠ — s2 (type `s` then `2`)

| ሠ | ሡ | ሢ | ሣ | ሤ | ሥ | ሦ |
|---|---|---|---|---|---|---|
| `s2e` | `s2u` | `s2i` | `s2a` | `s2ie` | `s2` | `s2o` |

### 4.6 ረ — r

| ረ | ሩ | ሪ | ራ | ሬ | ር | ሮ |
|---|---|---|---|---|---|---|
| `re` | `ru` | `ri` | `ra` | `rie` | `r` | `ro` |

### 4.7 ሰ — s

| ሰ | ሱ | ሲ | ሳ | ሴ | ስ | ሶ |
|---|---|---|---|---|---|---|
| `se` | `su` | `si` | `sa` | `sie` | `s` | `so` |

### 4.8 ሸ — S (capital S)

| ሸ | ሹ | ሺ | ሻ | ሼ | ሽ | ሾ |
|---|---|---|---|---|---|---|
| `Se` | `Su` | `Si` | `Sa` | `Sie` | `S` | `So` |

### 4.9 ቀ — q

| ቀ | ቁ | ቂ | ቃ | ቄ | ቅ | ቆ |
|---|---|---|---|---|---|---|
| `qe` | `qu` | `qi` | `qa` | `qie` | `q` | `qo` |

**Labialized ቀ** (type `qu` + vowel):

| ቈ | ቊ | ቋ | ቌ | ቍ |
|---|---|---|---|---|
| `que` | `qui` | `qua` | `quie` | `qW` |

### 4.10 ቐ — Q (capital Q, Tigrinya)

| ቐ | ቑ | ቒ | ቓ | ቔ | ቕ | ቖ |
|---|---|---|---|---|---|---|
| `Qe` | `Qu` | `Qi` | `Qa` | `Qie` | `Q` | `Qo` |

**Labialized ቐ**:

| ቘ | ቚ | ቛ | ቜ | ቝ |
|---|---|---|---|---|
| `Que` | `Qui` | `Qua` | `Quie` | `QW` |

### 4.11 በ — b

| በ | ቡ | ቢ | ባ | ቤ | ብ | ቦ |
|---|---|---|---|---|---|---|
| `be` | `bu` | `bi` | `ba` | `bie` | `b` | `bo` |

### 4.12 ቨ — v

| ቨ | ቩ | ቪ | ቫ | ቬ | ቭ | ቮ |
|---|---|---|---|---|---|---|
| `ve` | `vu` | `vi` | `va` | `vie` | `v` | `vo` |

### 4.13 ተ — t

| ተ | ቱ | ቲ | ታ | ቴ | ት | ቶ |
|---|---|---|---|---|---|---|
| `te` | `tu` | `ti` | `ta` | `tie` | `t` | `to` |

### 4.14 ቸ — c (lowercase c)

| ቸ | ቹ | ቺ | ቻ | ቼ | ች | ቾ |
|---|---|---|---|---|---|---|
| `ce` | `cu` | `ci` | `ca` | `cie` | `c` | `co` |

### 4.15 ኀ — h2 (type `h` then `2`)

| ኀ | ኁ | ኂ | ኃ | ኄ | ኅ | ኆ |
|---|---|---|---|---|---|---|
| `h2e` | `h2u` | `h2i` | `h2a` | `h2ie` | `h2` | `h2o` |

**Labialized ኀ**:

| ኈ | ኊ | ኋ | ኌ | ኍ |
|---|---|---|---|---|
| `hue` | `hui` | `hua` | `huie` | `hW` |

### 4.16 ነ — n

| ነ | ኑ | ኒ | ና | ኔ | ን | ኖ |
|---|---|---|---|---|---|---|
| `ne` | `nu` | `ni` | `na` | `nie` | `n` | `no` |

### 4.17 ኘ — N (capital N)

| ኘ | ኙ | ኚ | ኛ | ኜ | ኝ | ኞ |
|---|---|---|---|---|---|---|
| `Ne` | `Nu` | `Ni` | `Na` | `Nie` | `N` | `No` |

### 4.18 አ — standalone vowels

| አ | ኡ | ኢ | ኣ | ኤ | እ | ኦ |
|---|---|---|---|---|---|---|
| `e` | `u` | `i` | `a` | `ie` | `E` | `o` |

> **Note:** Capital `A` produces **ዕ** (the 6th-order of the ዐ family).

### 4.19 ከ — k

| ከ | ኩ | ኪ | ካ | ኬ | ክ | ኮ |
|---|---|---|---|---|---|---|
| `ke` | `ku` | `ki` | `ka` | `kie` | `k` | `ko` |

**Labialized ከ**:

| ኰ | ኲ | ኳ | ኴ | ኵ |
|---|---|---|---|---|
| `kue` | `kui` | `kua` | `kuie` | `kW` |

### 4.20 ኸ — K (capital K, Tigrinya)

| ኸ | ኹ | ኺ | ኻ | ኼ | ኽ | ኾ |
|---|---|---|---|---|---|---|
| `Ke` | `Ku` | `Ki` | `Ka` | `Kie` | `K` | `Ko` |

**Labialized ኸ**:

| ዀ | ዂ | ዃ | ዄ | ዅ |
|---|---|---|---|---|
| `Kue` | `Kui` | `Kua` | `Kuie` | `KW` |

### 4.21 ወ — w

| ወ | ዉ | ዊ | ዋ | ዌ | ው | ዎ |
|---|---|---|---|---|---|---|
| `we` | `wu` | `wi` | `wa` | `wie` | `w` | `wo` |

### 4.22 ዐ — O (capital O)

| ዐ | ዑ | ዒ | ዓ | ዔ | ዕ | ዖ |
|---|---|---|---|---|---|---|
| `Oe` | `Ou` | `Oi` | `Oa` | `Oie` | `O` | `Oo` |

### 4.23 ዘ — z

| ዘ | ዙ | ዚ | ዛ | ዜ | ዝ | ዞ |
|---|---|---|---|---|---|---|
| `ze` | `zu` | `zi` | `za` | `zie` | `z` | `zo` |

### 4.24 ዠ — Z (capital Z)

| ዠ | ዡ | ዢ | ዣ | ዤ | ዥ | ዦ |
|---|---|---|---|---|---|---|
| `Ze` | `Zu` | `Zi` | `Za` | `Zie` | `Z` | `Zo` |

### 4.25 የ — y

| የ | ዩ | ዪ | ያ | ዬ | ይ | ዮ |
|---|---|---|---|---|---|---|
| `ye` | `yu` | `yi` | `ya` | `yie` | `y` | `yo` |

### 4.26 ደ — d

| ደ | ዱ | ዲ | ዳ | ዴ | ድ | ዶ |
|---|---|---|---|---|---|---|
| `de` | `du` | `di` | `da` | `die` | `d` | `do` |

### 4.27 ጀ — j

| ጀ | ጁ | ጂ | ጃ | ጄ | ጅ | ጆ |
|---|---|---|---|---|---|---|
| `je` | `ju` | `ji` | `ja` | `jie` | `j` | `jo` |

### 4.28 ገ — g

| ገ | ጉ | ጊ | ጋ | ጌ | ግ | ጎ |
|---|---|---|---|---|---|---|
| `ge` | `gu` | `gi` | `ga` | `gie` | `g` | `go` |

**Labialized ገ**:

| ጐ | ጒ | ጓ | ጔ | ጕ |
|---|---|---|---|---|
| `gue` | `gui` | `gua` | `guie` | `gW` |

### 4.29 ጠ — T (capital T, emphatic)

| ጠ | ጡ | ጢ | ጣ | ጤ | ጥ | ጦ |
|---|---|---|---|---|---|---|
| `Te` | `Tu` | `Ti` | `Ta` | `Tie` | `T` | `To` |

### 4.30 ጨ — C (capital C, emphatic)

| ጨ | ጩ | ጪ | ጫ | ጬ | ጭ | ጮ |
|---|---|---|---|---|---|---|
| `Ce` | `Cu` | `Ci` | `Ca` | `Cie` | `C` | `Co` |

### 4.31 ጰ — P (capital P, emphatic)

| ጰ | ጱ | ጲ | ጳ | ጴ | ጵ | ጶ |
|---|---|---|---|---|---|---|
| `Pe` | `Pu` | `Pi` | `Pa` | `Pie` | `P` | `Po` |

### 4.32 ጸ — x

| ጸ | ጹ | ጺ | ጻ | ጼ | ጽ | ጾ |
|---|---|---|---|---|---|---|
| `xe` | `xu` | `xi` | `xa` | `xie` | `x` | `xo` |

### 4.33 ፀ — x2 (type `x` then `2`)

| ፀ | ፁ | ፂ | ፃ | ፄ | ፅ | ፆ |
|---|---|---|---|---|---|---|
| `x2e` | `x2u` | `x2i` | `x2a` | `x2ie` | `x2` | `x2o` |

### 4.34 ፈ — f

| ፈ | ፉ | ፊ | ፋ | ፌ | ፍ | ፎ |
|---|---|---|---|---|---|---|
| `fe` | `fu` | `fi` | `fa` | `fie` | `f` | `fo` |

### 4.35 ፐ — p

| ፐ | ፑ | ፒ | ፓ | ፔ | ፕ | ፖ |
|---|---|---|---|---|---|---|
| `pe` | `pu` | `pi` | `pa` | `pie` | `p` | `po` |

---

## 5. Blin/Bilen Extensions ( GeezIME 3.0+ )

### 5.1 ጘ — G (capital G)

| ጘ | ጙ | ጚ | ጛ | ጜ | ጝ | ጞ |
|---|---|---|---|---|---|---|
| `Ge` | `Gu` | `Gi` | `Ga` | `Gie` | `G` | `Go` |

### 5.2 ዸ — d2 (type `d` then `2`)

| ዸ | ዹ | ዺ | ዻ | ዼ | ዽ | ዾ |
|---|---|---|---|---|---|---|
| `d2e` | `d2u` | `d2i` | `d2a` | `d2ie` | `d2` | `d2o` |

---

## 6. Ethiopic Punctuation

| Ethiopic Glyph | Name | Keystroke |
|---|---|---|
| ፡ | Word Space | `:` |
| ፣ | Comma | `,` |
| ፤ | Semicolon | `;` |
| ፥ | Colon | `::` |
| ፦ | Preface | `-` |
| ፧ | Question Mark | `?` |
| ፨ | Paragraph Mark | `*` |
| ። | Full Stop | `.` |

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
*GidayGeez v2.1 — Maintained by Giday Gebrekidan (gidayg25@gmail.com)*

# GidayGeez Keyboard (ትግርኛን ግእዝን ፎነቲክ ኪቦርድ)

**GidayGeez** is a modern phonetic Ge'ez script keyboard layout and Input Method for Linux, Windows, macOS, Android, and Web, fully compatible with **GeezIME** conventions.

Supports:
- **Tigrinya (ትግርኛ)**
- **Amharic (አማርኛ)**
- **Tigre (ትግሬ)**
- **Blin / Bilen (ብሌን)**

---

## 🚀 Quick Linux Installation (IBus / m17n)

To install GidayGeez system-wide on Linux Mint, Ubuntu, Debian, Fedora, or Arch:

```bash
git clone https://github.com/<your-username>/GidayGeez-Keyboard.git
cd GidayGeez-Keyboard/install
chmod +x install.sh
./install.sh
```

### Enable the Keyboard in Settings:
1. Open **System Settings** -> **Keyboard** -> **Input Sources** (or **Layouts**).
2. Click **`+`** (Add), choose **Other** or search for **Tigrinya (gidaygeez)**.
3. Switch keyboards anytime using **`Super + Space`** or your configured shortcut!

---

## ⌨️ Punctuation & Signs (Ethiopic & Western)

GidayGeez uses an intuitive **multi-tap** convention:
- **1st tap** produces the traditional Ethiopic sign.
- **2nd / 3rd tap** automatically converts to the Western equivalent or extended symbol.

| Key | 1st Tap | 2nd Tap | 3rd Tap | Description |
| :--- | :--- | :--- | :--- | :--- |
| **`?`** | **`፧`** | **`?`** | `??` | Ethiopic question mark on single tap, Western question mark on double-tap |
| **`.`** | **`።`** | **`.`** | **`…`** | Ethiopic full stop on single tap, Western period on double-tap, Ellipsis on 3 |
| **`-`** | **`፦`** | **`—`** | **`-`** | Ethiopic preface on single tap, Em-dash on double-tap (`--`), Hyphen on 3 (`---`) |
| **`:`** | **`፡`** | **`፥`** | **`:`** | Ethiopic word space on single tap, Colon on double-tap (`::`), Western colon on 3 |
| **`,`** | **`፣`** | **`,`** | `,,` | Ethiopic comma on single tap, Western comma on double-tap |
| **`;`** | **`፤`** | **`;`** | `;;` | Ethiopic semicolon on single tap, Western semicolon on double-tap |
| **`*`** | **`፨`** | **`*`** | `**` | Paragraph separator on single tap, Asterisk on double-tap |

---

## 📖 Syllable Structure (1st–7th Orders)

| Order | Vowel | Example (h-family) | Example (s-family) | Example (q-family) |
|---|---|---|---|---|
| **1st** | `e` | `he` → ሀ | `se` → ሰ | `qe` → ቀ |
| **2nd** | `u` | `hu` → ሁ | `su` → ሱ | `qu` → ቁ |
| **3rd** | `i` | `hi` → ሂ | `si` → ሲ | `qi` → ቂ |
| **4th** | `a` | `ha` → ሃ | `sa` → ሳ | `qa` → ቃ |
| **5th** | `ie` | `hie` → ሄ | `sie` → ሴ | `qie` → ቄ |
| **6th** | (bare) | `h` → ህ | `s` → ስ | `q` → ቅ |
| **7th** | `o` | `ho` → ሆ | `so` → ሶ | `qo` → ቆ |

> **Note:** The 5th order uses **`ie`** (not `ee`), adhering to GeezIME convention.

---

## 🔤 Standalone Vowels (አ & ዕ Series)

| Glyph | Order | Keystroke | Alternate |
|---|---|---|---|
| **አ** | 1st | `e` | |
| **ኡ** | 2nd | `u` | |
| **ኢ** | 3rd | `i` | |
| **ኣ** | 4th | `a` | |
| **ኤ** | 5th | `ie` | |
| **እ** | 6th | `E` | `ea` |
| **ኦ** | 7th | `o` | |
| **ዕ** | 6th | `A` | `O` |

> **Syllable Separator (`'`):** After any 6th-order consonant (e.g. `ክ`, `ኽ`, `ብ`, `ድ`, `ህ`, `ሕ`), type `'` before a vowel to write a standalone vowel instead of vowelising the consonant — e.g. `k'a` → **ክኣ**, `k'o` → **ክኦ**, `K'a` → **ኽኣ**, `K'o` → **ኽኦ**, `b'a` → **ብኣ**, `h'o` → **ህኦ**. Type `''` for a literal apostrophe.

---

## 🌀 Labialized Consonants (8th Order)

Type consonant + `u` + `a` (or `u` + vowel for velars):

- **Standard 8th Order:** `lua` → ሏ, `mua` → ሟ, `rua` → ሯ, `sua` → ሷ, `bua` → ቧ, `tua` → ቷ, `nua` → ኗ, `zua` → ዟ, `dua` → ዷ, `jua` → ጇ, `fua` → ፏ
- **Velars (qu, Ku, gu):** `que` → ቈ, `qui` → ቊ, `qua` → ቋ, `quie` → ቌ, `qW` → ቍ
- **Tigrinya ቐ (Qu):** `Que` → ቘ, `Qui` → ቚ, `Qua` → ቛ, `Quie` → ቜ, `QW` → ቝ

---

## 🔢 Ethiopic Numerals

Type number followed by `^`:
- `1^` → ፩, `2^` → ፪, `3^` → ፫, `4^` → ፬, `5^` → ፭ ... `9^` → ፱
- `1^0` → ፲, `2^0` → ፳, `3^0` → ፴ ... `9^0` → ፺
- `1^00` → ፻, `1^000` → ፼

---

## 📂 Project Structure

```
GidayGeez-Keyboard/
├── README.md              # Project documentation and guide
├── MANUAL.md              # Full syllabary reference manual
├── index.html             # Web-based interactive virtual keyboard & IME
├── styles.css             # Web stylesheet
├── js/
│   ├── app.js             # Web app controller
│   ├── engine.js          # Phonetic IME transliteration engine
│   ├── keyboard.js        # On-screen touch keyboard controller
│   └── mappings.js        # Mapping tables
└── install/
    ├── install.sh         # Linux installer script
    ├── ti-gidaygeez.mim   # m17n input method definition for IBus
    └── gidaygeez.kmn      # Keyman source file (.kmn)
```

---

## 📄 License

GPL-3.0 / MIT. Free for personal, educational, and commercial use.

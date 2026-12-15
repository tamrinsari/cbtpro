# ExamON Design System — Portable Asset Pack (`design-assets/`)

Paket aset mandiri yang diekstrak langsung dari `web ExamON/` (v2.0.291) untuk diikuti secara 1:1 oleh aplikasi lain (Web, Android Capacitor, PWA, Electron, React, Vue, Flutter, dsb.).

## Struktur Paket

| Folder / File | Jumlah | Kegunaan |
|---|---|---|
| `tokens/tokens.css` | 1 | Seluruh CSS Custom Properties (`:root`) warna, gradien, tipografi, radius, elevasi, blur, z-index, dan kurva motion. |
| `tokens/tokens.json` | 1 | Token terstruktur lintas-platform (Tailwind, Figma Tokens Studio, Flutter, React Native). |
| `tokens/tailwind-preset.js` | 1 | Preset Tailwind siap pakai lengkap dengan screen `(pointer: fine)` khas ExamON. |
| `brand/` | 7 | Logo utama (`logo.png`), ikon PWA (`192`, `512`, `maskable`, `apple-touch-icon`), dan `login-banner-desktop.jpg`. |
| `menu-icons/manifest.json` | 1 | Registry terstruktur seluruh **26 item Grid Menu** (19 Admin/Guru + 4 Siswa + 3 Sekunder) lengkap dengan role, warna, dan path aset. |
| `menu-icons/webp/` | 23 | Aset asli 3D Clay isometric (`160×160`, WebP alpha) dari `web ExamON/img/menu/`. |
| `menu-icons/svg-tiles/` | 26 | Aset **vektor squircle gradient siap pakai** (`64×64`, SVG) untuk setiap grid menu (zero-dependency fallback / vector mode). |
| `menu-icons/svg-glyphs/` | 26 | Aset **glyph monokrom `currentColor`** (`24×24`, SVG) untuk setiap grid menu. |
| `ui-icons/ornaments/` | 14 | Seluruh inline SVG kustom yang diekstrak persis dari `onboarding.html`, `murid.html`, dan `app.js`. |
| `ui-icons/system/` | 52 | Ikon UI sistem inti (`24×24`, `currentColor`, stroke `2px`) mencakup Bottom Nav, Header, CRUD, Exam Workspace, Media, & Status. |
| `ui-icons/icons-sprite.svg` | 1 | SVG `<symbol>` sprite gabungan berisi 78 simbol (`#icon-*` dan `#menu-*`). |
| `ui-icons/icon-map.json` | 1 | Pemetaan 1:1 antara class Font Awesome 6.4.0 dan file SVG lokal. |
| `components/examon-components.css` | 1 | Stylesheet komponen portabel siap tempel (Grid Menu, iOS Bottom Nav, Hero Card, KPI Cards, Exam Workspace, Podium). |
| `components/design-system-preview.html` | 1 | Katalog interaktif standalone — buka langsung di browser untuk melihat semua warna, 26 grid menu (3D WebP & SVG Tile), 66 ikon UI, dan komponen. |

## Cara Mengadopsi di Aplikasi Lain

1. Salin `design.md` dan seluruh folder `design-assets/` ke proyek baru Anda.
2. Impor `tokens/tokens.css` dan `components/examon-components.css` (atau gabungkan `tokens/tailwind-preset.js` bila menggunakan Tailwind).
3. Gunakan `menu-icons/webp/*.webp` di dalam kontainer `.ex-menu-icon--webp` (`58×58px`, radius `16px`) dengan `menu-icons/svg-tiles/*.svg` sebagai fallback otomatis atau pengganti vektor penuh.
4. Baca spesifikasi lengkap di `../design.md`.

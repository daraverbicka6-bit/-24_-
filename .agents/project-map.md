# Project Map (Six Eyes)
> Read once at start. Use `L<n>` ranges with `read_file(StartLine, EndLine)` for files >=300L and check `deps`/`usedBy` before edits; batch reads & `edit_file`.
> Generated: 2026-12-02 10:44:06 | Files: 16 | Edges: 2 | Total: ≈908k tok

- `img/Strawberry.svg` (9L, ≈194k)
- `img/mojito.svg` (9L, ≈128k)
- `img/strawberry case.svg` (9L, ≈123k)
- `img/milk.svg` (9L, ≈107k)
- `img/pmargini.svg` (9L, ≈95k)
- `img/strawberry1.svg` (9L, ≈93k)
- `img/icon.svg` (9L, ≈62k)
- `img/Walmart.svg` (9L, ≈23k)
- `img/Agata & Valentina.svg` (9L, ≈23k)
- `img/Harris Teeter.svg` (9L, ≈20k)
- `img/Whole Foods Market.svg` (9L, ≈17k)
- `css/main.css` (1660L, ≈15k)
  deps: usedBy:[index.html]
  L152 Кнопка-перемикач теми у 1-му блоці | L241 Іконка бургер-кнопки з 3 смужок | L471 @media (hover: hover) and (min-width: 1025px) | L738 4-й блок (Plenty Richmond Farm) | L810 5-й блок (Investors and Partners) | L925 @media (max-width: 1200px) | L941 @media (max-width: 1024px) | L1409 @media (max-width: 768px)
- `index.html` (219L, ≈3.4k)
  deps: in:[css/main.css, js/script.js]
  L14 <header> | L48 <nav> | L197 <nav#navMenu> | L216 <script>
- `js/script.js` (346L, ≈4.0k)
  deps: usedBy:[index.html]
  L11 fn updateThemeUI | L32 fn setMenuState | L39 fn setActiveNavByHash | L88 fn updateActiveNavOnScroll | L132 fn setActiveCocktail | L148 fn animateCocktails | L273 fn revealSections | L316 fn triggerPartners
- `.gitattributes` (2L, ≈25)
- `.gitignore` (1L, ≈3)

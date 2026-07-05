# Marfatia Trading UI — Modern React Design

A cutting-edge stock broking website redesign for Marfatia Stock Broking Pvt. Ltd.
Built to showcase in the frontend developer interview — inspired by Groww, Angel One, and Zerodha,
but with several original, differentiating ideas.

---

## 🚀 HOW TO RUN

### Prerequisites
- Node.js 18+ installed (https://nodejs.org)
- npm 9+ (comes with Node)

### Steps

```bash
# 1. Open terminal in this folder
cd marfatia-ui

# 2. Install dependencies
npm install

# 3. Start dev server
npm start
```

App opens at: http://localhost:3000

---

## 📁 PROJECT STRUCTURE

```
marfatia-ui/
├── public/
│   └── index.html          # HTML template with Google Fonts
├── src/
│   ├── index.js            # React entry point
│   ├── index.css           # Global design tokens + utility classes
│   ├── App.js              # All components (single-file for portability)
│   └── data/
│       └── mockData.js     # Realistic mock market data
└── package.json
```

---

## 🎨 DESIGN SYSTEM

**Color Palette (Dark-first)**
- Background: #070B14 → #0D1321 → #111827
- Accent Blue: #3B82F6
- Accent Purple: #8B5CF6
- Green (bullish): #10B981
- Red (bearish): #EF4444
- Amber (neutral): #F59E0B

**Typefaces**
- Display: Space Grotesk (headers, brand name)
- Body: Inter (all UI text)
- Mono: JetBrains Mono (prices, symbols, tickers)

---

## ✨ PAGES & FEATURES

### 1. Landing Hero
- Animated gradient headline with keyword highlights
- Live index cards (SENSEX, NIFTY 50, BANK, IT, VIX)
- Feature grid (6 USPs)

### 2. Dashboard
- Portfolio value card with P&L and chart range selectors
- Live NIFTY 50 area chart (recharts)
- Sortable stock watchlist with sparklines
- Quick Trade widget (Buy/Sell, Market/Limit/SL-M, quantity)
- AI Signals sidebar
- News feed

### 3. Markets
- Index summary cards (color-coded by direction)
- **Market Heatmap** — block size = mkt cap weight, color intensity = % change
- Full stock table

### 4. Portfolio
- 4 summary stat cards
- Holdings table with P&L badges

### 5. AI Insights ⭐ (Original Feature)
- ML confidence bars for each signal
- Risk level badges
- **AI Chat** — ask questions about a specific stock
- Quick-prompt chips ("Should I buy now?", "Key risks?")

### 6. IPO Central ⭐ (Original Feature)
- Open / Upcoming / Listed IPOs
- GMP (Grey Market Premium) display
- Subscription data
- One-click Apply / Details

### 7. News
- Sentiment-tagged stories (green/red/amber dot)
- Tag + time chips

---

## 💡 WHAT MAKES THIS DIFFERENT (Interview Talking Points)

1. **AI Advisor Chat** — No Indian broker offers an in-app AI stock Q&A. This is a genuine product gap.
2. **Market Heatmap** — Visual, weight-proportional heatmap like TradingView but native in React.
3. **GMP Tracker in IPO page** — Grey Market Premium is tracked across Telegram; no broker shows it natively.
4. **Confidence bars on signals** — Transparency about model certainty builds user trust.
5. **Monospace prices** — JetBrains Mono for all numbers prevents layout jitter as digits change.
6. **Zero-blink sparklines** — Custom SVG sparklines (no library) for < 1KB per row.
7. **Design language** — Dark-first, financial-grade palette distinct from Groww's pastel or Zerodha's plain white.

---

## 🛠 TECH STACK

- React 18
- recharts (charting)
- lucide-react (icons)
- Pure CSS (no Tailwind / MUI) — full control
- Google Fonts (Space Grotesk + Inter + JetBrains Mono)

---

## 📝 NOTES

- All data is mock/static — no real API calls
- Fully self-contained; no backend needed
- Responsive at 1280px+ viewport (desktop-first, as trading UIs require)

<div align="center">

# 💳 CRYPTOFOLIO
### Decentralized Crypto Portfolio Tracker & Financial Analytics Engine

[![Live Demo](https://img.shields.io/badge/Demo-cryptofolio--dun.vercel.app-00FFCC?style=for-the-badge&logo=vercel)](https://cryptofolio-dun.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Chart.js](https://img.shields.io/badge/Chart.js-2-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)](https://www.chartjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**CRYPTOFOLIO** is a high-performance cryptocurrency market tracker, asset analytics dashboard, and portfolio management platform powered by CoinGecko API data feeds.

🌐 **Live Application:** [cryptofolio-dun.vercel.app](https://cryptofolio-dun.vercel.app/)

</div>

---

## 📈 Capabilities & Features

- **📊 Dynamic Market Telemetry**: Real-time market cap rankings, 24h trading volume, price oscillations, and circulating supply metrics across top digital assets.
- **📉 Interactive Historical Charting**: Granular price trend visualization (24h, 30d, 90d, 1y) using **Chart.js** with currency toggle (USD, EUR, UZS).
- **💼 Watchlist & Portfolio Management**: Dedicated drawer sidebar allowing users to track curated token holdings with aggregated net value computations.
- **⚡ Normalized State Management**: Multi-slice global state with **Redux Toolkit** (`cryptosSlice`, `currencySlice`, `watchingCryptosSlice`) ensuring zero redundant network waterfalls.
- **🎨 Glassmorphic Dark UI**: High-contrast, financial terminal styling built with Flowbite React, Tailwind CSS, and custom theme providers.

---

## 🏗️ Technical Architecture

```mermaid
flowchart TD
    API["CoinGecko REST API (v3)"]
    
    subgraph DataFlow["Client Data Pipeline"]
        Service["coinService.ts (Axios HTTP)"]
        Store["Redux Toolkit Global Store"]
        Slices["Watching / Currency / Cryptos Slices"]
    end
    
    subgraph Presentation["Presentation Components"]
        Hero["Hero Section & Trending Assets"]
        Table["Interactive Table & Pagination"]
        Chart["Chart.js Historical Graphs"]
        Drawer["Watchlist Portfolio Drawer"]
    end

    API --> Service --> Store --> Slices
    Slices --> Table
    Slices --> Chart
    Slices --> Hero
    Slices --> Drawer
```

---

## 📂 Codebase Organization

```
src/
├── components/
│   ├── Chart/             # Chart.js time-series graph wrapper
│   ├── Drawer/            # Watchlist drawer and asset removal actions
│   ├── Header/            # Currency selector, search input, navigation
│   ├── HeroSection/       # High-impact market ticker carousel
│   ├── SingleCrypto/      # Deep-dive individual asset analysis page
│   └── TableSection/      # Paginated market data table with sorting
├── services/
│   └── coinService.ts     # Centralized CoinGecko API client
├── store/
│   ├── cryptosSlice.tsx   # Market rankings & coin detail cache
│   ├── currencySlice.tsx  # Multi-currency rates & symbol state
│   ├── watchingCryptosSlice.tsx # User portfolio watchlist
│   └── store.ts           # Configured Redux root store
└── utils/
    └── formatters.ts      # Currency, percentage, and compact number helpers
```

---

## 🚀 Installation & Local Setup

```bash
# Clone the repository
git clone https://github.com/MusayevDoniyor/CRYPTOFOLIO.git
cd CRYPTOFOLIO

# Install dependencies
npm install

# Run Vite development server
npm run dev
```

Visit `http://localhost:5173` to test the application locally.

---

## 👤 Author & Maintainer

**Doniyor Musayev**
- **GitHub:** [@MusayevDoniyor](https://github.com/MusayevDoniyor)
- **Portfolio:** [doniyorweb.uz](https://doniyorweb.uz)
- **LinkedIn:** [linkedin.com/in/doniyor-musayev](https://www.linkedin.com/in/doniyor-musayev/)
- **Telegram:** [@Musayev_Doniyor](https://t.me/Musayev_Doniyor)

---

## 📄 License
Released under the [MIT License](LICENSE).

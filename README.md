# SafiGuard Frontend

> Parametric micro-insurance on Stellar/Soroban for underserved markets in Africa and Latin America.

SafiGuard provides automated crop and weather insurance using smart contracts on the Stellar/Soroban blockchain. Policies are triggered automatically by oracle-verified weather data, eliminating the need for manual claims processing.

<!-- Screenshots placeholder -->
<!-- ![SafiGuard Dashboard](./docs/screenshots/dashboard.png) -->

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type-safe development |
| Vite | Build tool and dev server |
| Tailwind CSS | Utility-first styling |
| Stellar SDK | Blockchain interaction |
| Freighter API | Wallet integration |
| React Router | Client-side routing |
| Recharts | Data visualization |
| React-Leaflet | Map visualization |
| Lucide React | Icon library |
| Vitest | Unit testing |
| date-fns | Date formatting |

## Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Freighter Wallet** browser extension ([Install](https://www.freighter.app/))
- Stellar Testnet account (for development)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Tetech-Labs/safiguard-frontend.git
cd safiguard-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration values (see [Environment Variables](#environment-variables)).

### 4. Start development server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

## Project Structure

```
safiguard-frontend/
├── public/                     # Static assets
├── src/
│   ├── components/
│   │   ├── common/             # Shared UI components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Loading.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── StatusBadge.tsx
│   │   ├── wallet/             # Wallet connection components
│   │   │   ├── ConnectButton.tsx
│   │   │   ├── WalletInfo.tsx
│   │   │   └── NetworkBadge.tsx
│   │   ├── policies/           # Insurance policy components
│   │   │   ├── PolicyCard.tsx
│   │   │   ├── PolicyList.tsx
│   │   │   ├── PremiumCalculator.tsx
│   │   │   ├── CoverageSelector.tsx
│   │   │   └── RegionPicker.tsx
│   │   ├── claims/             # Claims and payouts
│   │   │   ├── ClaimCard.tsx
│   │   │   ├── ClaimTimeline.tsx
│   │   │   └── PayoutDetails.tsx
│   │   ├── pools/              # Risk pool components
│   │   │   ├── PoolCard.tsx
│   │   │   ├── DepositForm.tsx
│   │   │   ├── WithdrawForm.tsx
│   │   │   └── PoolStats.tsx
│   │   ├── oracle/             # Oracle data feed components
│   │   │   ├── OracleCard.tsx
│   │   │   ├── WeatherMap.tsx
│   │   │   └── DataFeed.tsx
│   │   └── governance/         # DAO governance components
│   │       ├── ProposalCard.tsx
│   │       ├── VoteButton.tsx
│   │       └── ProposalForm.tsx
│   ├── config/
│   │   ├── contracts.ts        # Contract addresses and network config
│   │   └── regions.ts          # Monitored regions with coordinates
│   ├── contexts/
│   │   └── WalletContext.tsx    # Wallet state management
│   ├── hooks/
│   │   ├── useWallet.ts        # Wallet connection hook
│   │   ├── usePolicies.ts      # Policy data hook
│   │   ├── useRiskPool.ts      # Risk pool hook
│   │   └── useWeather.ts       # Weather data hook
│   ├── lib/
│   │   ├── stellar.ts          # Stellar SDK helpers
│   │   └── weather.ts          # Weather API helpers
│   ├── pages/
│   │   ├── Dashboard.tsx       # Overview and stats
│   │   ├── BuyPolicy.tsx       # Policy purchase flow
│   │   ├── MyPolicies.tsx      # User's policies
│   │   ├── Claims.tsx          # Claim history
│   │   ├── RiskPools.tsx       # Liquidity pools
│   │   ├── Governance.tsx      # DAO proposals and voting
│   │   ├── Analytics.tsx       # Data visualization
│   │   └── OracleStatus.tsx    # Oracle health monitoring
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── utils/
│   │   └── index.ts            # Utility functions
│   ├── test/
│   │   └── setup.ts            # Test setup
│   ├── App.tsx                 # Root component with routing
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles and Tailwind imports
├── .env.example                # Environment variable template
├── .github/
│   ├── workflows/ci.yml        # CI/CD pipeline
│   ├── ISSUE_TEMPLATE/         # Issue templates
│   └── PULL_REQUEST_TEMPLATE.md
├── index.html                  # HTML entry point
├── package.json
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite build configuration
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint on all TypeScript files |
| `npm run test` | Run tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run format` | Format code with Prettier |

## Component Architecture

The application follows a domain-driven component architecture:

- **Common Components** (`components/common/`) - Reusable UI primitives (Button, Card, Modal, etc.)
- **Domain Components** (`components/policies/`, `components/claims/`, etc.) - Feature-specific components organized by business domain
- **Page Components** (`pages/`) - Top-level route components that compose domain and common components
- **Contexts** (`contexts/`) - React Context providers for global state (wallet connection)
- **Hooks** (`hooks/`) - Custom React hooks for data fetching and state management
- **Libraries** (`lib/`) - Non-React utility modules for external API interaction

### State Management

- **Wallet State**: Managed via React Context (`WalletContext`) with Freighter wallet integration
- **Data Fetching**: Custom hooks with loading/error states (`usePolicies`, `useRiskPool`, `useWeather`)
- **Component State**: Local `useState` for form inputs and UI state

### Routing

Routes are defined in `App.tsx` using React Router v6 with lazy-loaded page components:

| Path | Page | Description |
|---|---|---|
| `/` | Dashboard | Platform overview with stats |
| `/buy-policy` | BuyPolicy | Step-by-step policy purchase |
| `/my-policies` | MyPolicies | User's active policies |
| `/claims` | Claims | Claim history and payouts |
| `/risk-pools` | RiskPools | Liquidity pool management |
| `/governance` | Governance | DAO proposals and voting |
| `/analytics` | Analytics | Charts and data viz |
| `/oracle-status` | OracleStatus | Oracle health monitoring |

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_NETWORK_PASSPHRASE` | No | Test SDF Network | Stellar network passphrase |
| `VITE_SOROBAN_RPC_URL` | No | Testnet RPC | Soroban RPC endpoint |
| `VITE_HORIZON_URL` | No | Testnet Horizon | Horizon API endpoint |
| `VITE_POLICY_CONTRACT_ID` | Yes | - | Policy registry contract ID |
| `VITE_RISK_POOL_CONTRACT_ID` | Yes | - | Risk pool contract ID |
| `VITE_ORACLE_CONTRACT_ID` | Yes | - | Oracle aggregator contract ID |
| `VITE_GOVERNANCE_CONTRACT_ID` | Yes | - | Governance contract ID |
| `VITE_TOKEN_CONTRACT_ID` | Yes | - | SafiGuard token contract ID |
| `VITE_PAYOUT_CONTRACT_ID` | Yes | - | Payout processor contract ID |
| `VITE_WEATHER_API_URL` | No | OpenWeatherMap | Weather data API base URL |
| `VITE_WEATHER_API_KEY` | Yes | - | Weather API key |
| `VITE_APP_NAME` | No | SafiGuard | Application display name |
| `VITE_APP_URL` | No | localhost:3000 | Application URL |

## Monitored Regions

SafiGuard monitors 8 regions across Africa and Latin America:

| Region | Country | Coordinates |
|---|---|---|
| Nairobi | Kenya | -1.29, 36.82 |
| Mombasa | Kenya | -4.04, 39.67 |
| Lagos | Nigeria | 6.52, 3.38 |
| Abuja | Nigeria | 9.06, 7.50 |
| Mexico City | Mexico | 19.43, -99.13 |
| Guadalajara | Mexico | 20.66, -103.35 |
| Bogota | Colombia | 4.71, -74.07 |
| Medellin | Colombia | 6.24, -75.58 |

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## Code of Conduct

This project adheres to a Code of Conduct. See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

---

Built with care by [Tetech Labs](https://github.com/Tetech-Labs) -- Powered by [Stellar/Soroban](https://stellar.org)

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server**: `npm run dev` (Vite, http://localhost:5173)
- **Build**: `npm run build` (tsc + vite build)
- **Lint**: `npm run lint` (ESLint 9 flat config)
- **Type check only**: `npx tsc --noEmit`
- **Preview production build**: `npm run preview`

Node is managed via **nvm** (`export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"` if shell doesn't auto-load it).

## Architecture

This is a French **auto-entrepreneur tax simulator** built with React 19 + TypeScript + Vite 7 + Tailwind CSS 4 + shadcn/ui (New York style).

### Core layers

1. **`src/types/tax.ts`** — All domain types: `ActivityType`, calculation result interfaces, tax bracket definition.

2. **`src/lib/tax-constants.ts`** — 2026 French tax rates and brackets. This is the single source of truth for all fiscal data:
   - Auto-entrepreneur social contribution rates by activity type (BIC/BNC/CIPAV)
   - Forfait abatement rates per activity
   - Progressive income tax brackets (barème IR 2026)
   - CDI employee contribution rate (~22.5%)

3. **`src/lib/tax-calculator.ts`** — Pure calculation functions (no UI dependencies):
   - `calculateAutoEntrepreneur()` — Full AE breakdown: social charges → taxable income → income tax → net revenue
   - `calculateCDIEquivalent()` — Binary search to find the gross CDI salary that yields the same net income
   - `calculateIncomeTax()` — Progressive tax with quotient familial (family parts)

4. **`src/lib/format.ts`** — `Intl.NumberFormat` wrappers for EUR currency and percent (fr-FR locale).

5. **`src/components/`** — UI components. Business components consume calculation results; `ui/` subfolder contains shadcn/ui primitives (do not edit manually).

### Data flow

`App.tsx` holds state (CA, activity type, parts) → calls calculation functions via `useMemo` → passes results to display components across 3 tabs (Results, CDI Comparison, Tax Breakdown).

## Key fiscal rules (2026)

When updating tax rates, change only `src/lib/tax-constants.ts`:

| Activity | Social contributions | Abatement | VFL rate |
|---|---|---|---|
| Vente marchandises (BIC) | 12.3% | 71% | 1% |
| Services (BIC) | 21.2% | 50% | 1.7% |
| Services (BNC) | 25.6% | 34% | 2.2% |
| Libéral CIPAV | 23.2% | 34% | 2.2% |

Income tax brackets: 0% (≤11 600€), 11% (≤29 579€), 30% (≤84 577€), 41% (≤181 917€), 45% (above).

CDI comparison uses: 22.5% employee social contributions + 10% salary abatement for income tax calculation.

## Conventions

- Path alias: `@/` maps to `src/`
- shadcn/ui components live in `src/components/ui/` — add new ones via `npx shadcn@latest add <component>`
- All monetary calculations use integers (Math.round) to avoid floating-point issues
- Strict TypeScript: `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`

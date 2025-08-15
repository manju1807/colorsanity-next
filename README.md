# 🎨 ColorSanity – The Ultimate Color Toolkit

**ColorSanity** is a modern color palette and gradient generator for designers and developers. It offers accessible, customizable themes, instant CSS code export, and a beautiful, responsive UI built with the latest web technologies.

---

## 🚀 Key Features

- 🎨 Generate, customize, and explore color palettes and gradients
- 🌗 Light/Dark mode with instant theme switching
- 🖌️ Accessible, WCAG-compliant color themes
- 🧩 Ready-to-use UI components (shadcn/ui)
- 🏷️ CSS code export for colors and gradients
- 🗂️ Curated color collections and tints/shades explorer
- ⚡ Blazing fast dev experience with Next.js 15 and Turbopack
- ♿ Accessibility-first design and keyboard navigation
- 📱 Fully responsive and mobile-friendly
- 🧠 Custom hooks and utility functions for productivity
- 🧪 Production-ready testing setup

---

## 🛠️ Built With

- ⚡ **Next.js 15** – App Router, SSR, and Turbopack
- ⚛️ **React 19** – Latest React features
- 📘 **TypeScript** – Type-safe development
- 🎨 **Tailwind CSS v4** – Utility-first styling
- 🧩 **shadcn/ui** – Accessible, composable UI primitives
- 🎭 **Radix UI** – Unstyled, accessible React components
- 🌙 **next-themes** – Theme management (light/dark/system)
- 🖼️ **Lucide React** – Icon pack
- 🧰 **Redux Toolkit** – Global state management
- 🧪 **Vitest** & **React Testing Library** – Testing stack
- 🦄 **Biome** – Linting and formatting

---

## 🔍 Key Features At a Glance

| Category         | Tech / Feature                        |
|------------------|---------------------------------------|
| Framework        | Next.js 15 App Router                 |
| Language         | TypeScript                            |
| UI Library       | React 19 + shadcn/ui + Tailwind CSS v4|
| State Management | Redux Toolkit + React-Redux           |
| Testing          | Vitest + React Testing Library        |
| Formatter/Linter | Biome.js                              |
| Git Hooks        | Husky + Commitlint                    |
| Dark Mode        | next-themes                           |
| Custom Hooks     | useLocalStorage, useScreenSize, etc.  |

---

## 🏗️ Development Process

1. 🎨 Designed accessible, customizable color themes and palettes
2. 🧩 Built atomic UI components with shadcn/ui and Radix UI
3. ⚡ Integrated Redux Toolkit for scalable state management
4. 🌗 Implemented theme switching and system preference detection
5. 🧪 Added comprehensive testing and code quality tooling

---

## 🤝 Built for Developers Like You

> “No more hours spent configuring tools. Just clone and code.”

- **Frontend Engineers:** Reduce boilerplate, ship faster.
- **Freelancers/Agencies:** Reuse the same battle-tested stack across clients.
- **Hackathon Teams:** Get up and running with scalable code in minutes.
- **Open Source Creators:** Build your next library or tool with solid infrastructure.

---

## 🗂️ Project Structure

```txt
nextjs-2025-starter-kit/
├── public/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── error.tsx
│   │   ├── globals.css
│   │   └── favicon.ico
│   ├── components/
│   │   ├── ui/
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── input.tsx
│   │   │   └── label.tsx
│   │   ├── customs/
│   │   │   └── CounterDemo.tsx
│   │   ├── themes/
│   │   │   ├── theme-provider.tsx
│   │   │   └── theme-toggle.tsx
│   ├── store/
│   │   ├── store.ts
│   │   └── slices/
│   │       └── counterSlice.ts
│   ├── hooks/
│   │   └── useLocalStorage.tsx
│   ├── utils/
│   │   └── capitalize.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── providers/
│   │   └── store-provider.tsx
│   ├── __tests__/
│   │   └── button.test.tsx
│   └── test/
│       └── setup.ts
├── package.json
├── tsconfig.json
├── README.md
└── ...
```

---

## 🧬 Application Architecture

```mermaid
flowchart TD
  subgraph AppRouter["Next.js App Router (src/app)"]
    LAYOUT[layout.tsx]
    PAGE[page.tsx]
    ERROR[error.tsx]
    GLOBALS[globals.css]
  end

  subgraph UI["UI Components (src/components/ui)"]
    BADGE[badge.tsx]
    BUTTON[button.tsx]
    CARD[card.tsx]
    DROPDOWN[dropdown-menu.tsx]
    INPUT[input.tsx]
    LABEL[label.tsx]
  end

  subgraph Themes["Themes (src/components/themes)"]
    THEMEPROVIDER[theme-provider.tsx]
    THEMETOGGLE[theme-toggle.tsx]
  end

  subgraph Customs["Custom Components (src/components/customs)"]
    COUNTERDEMO[CounterDemo.tsx]
  end

  subgraph Store["Redux Store (src/store)"]
    STORE[store.ts]
    COUNTERSLICE[counterSlice.ts]
  end

  subgraph Hooks["Custom Hooks (src/hooks)"]
    USELOCALSTORAGE[useLocalStorage.tsx]
  end

  subgraph Utils["Utilities (src/utils, src/lib)"]
    CAPITALIZE[capitalize.ts]
    LIBUTILS[utils.ts]
  end

  subgraph Providers["Providers (src/providers)"]
    STOREPROVIDER[store-provider.tsx]
  end

  subgraph Types["Types (src/types)"]
    INDEXTYPE[index.ts]
  end

  subgraph Tests["Tests (src/__tests__, src/test)"]
    BUTTONTEST[button.test.tsx]
    SETUP[setup.ts]
  end

  LAYOUT -->|wraps| PAGE
  LAYOUT -->|wraps| ERROR
  LAYOUT -->|wraps| STOREPROVIDER
  STOREPROVIDER -->|provides| STORE
  STORE --> COUNTERSLICE
  PAGE --> COUNTERDEMO
  COUNTERDEMO --> STORE
  COUNTERDEMO -->|uses| BUTTON
  COUNTERDEMO -->|uses| USELOCALSTORAGE
  PAGE -->|uses| UI
  PAGE -->|uses| Themes
  PAGE -->|uses| Utils
  PAGE -->|uses| Providers
  PAGE -->|uses| Types
  PAGE -->|uses| Tests
```

---

## 🚀 Futuristic & Engaging Features

- **Modular Architecture:** Each domain (UI, state, hooks, utilities) is isolated for scalability and maintainability.
- **Global Error Boundary:** `src/app/error.tsx` provides a developer-friendly error overlay with stack trace and reset.
- **Redux Toolkit:** Modern, scalable state management with slices and a global store.
- **Custom Hooks:** Easily extendable hooks for localStorage, screen size, and more.
- **TypeScript-First:** All logic and components are type-safe for robust development.
- **Theming:** ThemeProvider and ThemeToggle for instant dark/light mode switching.
- **Atomic UI Components:** Reusable, accessible, and style-consistent UI primitives.
- **Testing-Ready:** Vitest and React Testing Library for fast, reliable tests.
- **Provider Pattern:** Centralized context and store providers for clean dependency injection.
- **Ready for Growth:** Add new features, slices, hooks, or UI components with minimal friction.

---

## 🧱 Tech Stack

| Layer            | Technology                         |
| ---------------- | ---------------------------------- |
| Framework        | Next.js 15 (App Router)            |
| UI               | React 19 + shadcn/ui + Tailwind v4 |
| State Management | Redux Toolkit + React-Redux        |
| Language         | TypeScript                         |
| Lint & Format    | Biome                              |
| Testing          | Vitest + Testing Library           |
| Git Hooks        | Husky + Commitlint                 |

---

## 🔧 Setup & Installation

```bash
# 1. Clone the repo
npx degit your-username/nextjs-15-tailwind-redux-template my-app
cd my-app

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

---

## 📦 Available Scripts

| Script             | Description                             |
| ------------------ | --------------------------------------- |
| `npm run dev`      | Start dev server with Turbopack         |
| `npm run build`    | Build app for production                |
| `npm run start`    | Start production server                 |
| `npm run lint`     | Run ESLint                              |
| `npm run format`   | Format code with Biome                  |
| `npm run check`    | Check formatting and linting with Biome |
| `npm run test`     | Run tests in watch mode                 |
| `npm run test:ui`  | Run tests with UI mode                  |
| `npm run test:run` | Run tests once                          |

---

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run with UI
npm run test:ui

# Run once (CI)
npm run test:run
```

Testing stack:

- [x] Vitest
- [x] React Testing Library
- [x] jsdom

---

## 🌈 UI Components (shadcn/ui)

To add a new component:

```bash
npx shadcn-ui@latest add button
```

Already included:

- Button
- Card
- Input
- Label

---

## 🗃️ Redux Toolkit Setup

- Store: `src/store/store.ts`
- Slice: `src/store/counterSlice.ts`
- Hook: `useSelector` / `useDispatch`

```tsx
import { useSelector, useDispatch } from 'react-redux';
import { increment } from '@/store/counterSlice';

const count = useSelector((state: RootState) => state.counter.value);
const dispatch = useDispatch<AppDispatch>();
```

---

## 🪝 Custom Hooks

```tsx
import { useScreenSize, useIsMobile, useLocalStorage } from '@/lib/hooks';

const { width } = useScreenSize();
const isMobile = useIsMobile();
const [theme, setTheme] = useLocalStorage('theme', 'light');
```

Hooks included:

- `useLocalStorage`

---

## 🧩 Utility Functions

```ts
import { capitalize } from '@/lib/utils';
capitalize('hello'); // "Hello"
```

---

## ✅ Git Hooks & Commit Linting

**Commit message format:**

```
type(scope): description

Examples:
feat: add login form
fix(counter): resolve NaN bug
docs: update README
```

Pre-commit hooks:

- Format + lint via Biome
- Run tests
- Commit message check via Commitlint

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Vitest](https://vitest.dev)
- [Biome](https://biomejs.dev)

---

## ✨ Author

**Manjunath R** — [@manju1807](https://github.com/manju1807)  
Frontend Engineer @ Infosys · Indie Techie

---

## 🪄 License

MIT

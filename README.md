# EaseUI

A React + TypeScript UI component library and interactive showcase built with Tailwind CSS v4, class-variance-authority (CVA), Radix UI Slot, and GSAP animations.

## Features

- **14 UI Components**: Ready-to-use components with consistent `variant` and `size` APIs.
- **8 Interactive Templates**: Responsive Marketing, Auth, Dashboard, and Form layouts with desktop/mobile preview toggles.
- **GSAP Motion Presets**: Built-in entrance (`fadeIn`, `scaleIn`, `slideUp`, `bounceIn`) and hover (`jiggle`, `scale`, `bounce`, `shadowPulse`, `float3D`, `wobbleFollow`) animations.
- **Light & Dark Mode**: Instant theme switching via `[data-theme="dark"]` and Tailwind CSS v4 `@custom-variant dark` with OS preference fallback.
- **Interactive Docs App**: Live component previews, expandable copyable TSX snippets, prop reference tables, and instant search.

---

## Components

| Component | Description |
| --- | --- |
| `Button` | 8 style variants (`primary`, `secondary`, `dark`, `destructive`, `ok`, `ghost`, `link`, `outline`), `asChild`, GSAP hover/press feedback |
| `Card` | Content card with image aspect ratios (`16:9`, `4:3`, `square`), footer slot, and 3D/wobble hover animations |
| `Modal` | Overlay dialog with blurred backdrop, variants (`light`, `dark`, `outline`), and close/done actions |
| `Input` | Full form suite: `Input`, `AnimatedInput`, `FloatingLabelInput`, `InputWithIcon`, `PasswordInput`, `NumberInput`, `Textarea` |
| `Navbar` | Responsive navigation bar with `logo`, `links`, `actions`, `sticky`, and mobile menu drawer |
| `Carousel` | Slide track with GSAP transitions, arrow/dot controls, keyboard navigation, and pause-on-hover autoplay |
| `Tooltip` | Accessible hover/focus tooltips in `top`, `bottom`, `left`, and `right` positions |
| `Layout` | Flex/grid container and app-shell primitive with `header`, `sidebar`, and `footer` slots |
| `Accordion` | Collapsible FAQ/disclosure sections with single or multiple open panels |
| `Alert` | Semantic status banners (`info`, `success`, `warning`, `error`, `dark`) with optional dismiss button |
| `Badge` | Compact status pills with optional dot indicator and removable close action |
| `Tabs` | Pill, underline, and dark tab panels with GSAP transition |
| `Switch` | Accessible boolean toggle switch with label and description support |
| `Progress` | Animated progress bar with semantic color variants and percentage display |

---

## Templates

Available in the app at `/templates` with category filters, Desktop/Mobile width preview, Light/Dark canvas toggle, and copyable TSX:

- **Marketing**: SaaS Hero & Feature Grid, Pricing & FAQ
- **Auth**: Sign In / Create Account Card
- **Dashboard**: Workspace Dashboard Shell, Project Progress Tracker, Onboarding Checklist
- **Forms**: Workspace Settings Form, Notification Preferences

---

## Usage (Library Package)

Install the package and import its stylesheet once in your app entry file:

```bash
npm install dev-ease-ui
```

```tsx
// src/main.tsx
import "dev-ease-ui/style.css";
```

```tsx
// App.tsx
import { Button, Card, Tooltip } from "dev-ease-ui";

export function Example() {
  return (
    <Card
      variant="light"
      title="Welcome"
      description="Animated React UI components."
      hoverAnimation="scale"
      footer={
        <Tooltip content="Get started">
          <Button variant="primary" hoverAnimation="jiggle">
            Launch
          </Button>
        </Tooltip>
      }
    />
  );
}
```

---

## Local Development

### Prerequisites
- Node.js 18+
- npm

### Commands

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Typecheck application code
npx tsc -p tsconfig.app.json --noEmit

# Build library bundle (ESM, UMD, CSS, and TypeScript declarations)
npm run build

# Preview Vite build
npm run preview
```

---

## Project Structure

```text
src/
├── components/
│   ├── Accordion/
│   ├── Alert/
│   ├── Badge/
│   ├── Button/
│   ├── Card/
│   ├── Carousel/
│   ├── Input/
│   ├── Layout/
│   ├── Modal/
│   ├── Personal/        # Docs UI (Navbar, CodeBlock, PropsTable)
│   ├── Progress/
│   ├── Switch/
│   ├── Tabs/
│   ├── Tooltip/
│   ├── navbar/
│   └── index.ts         # Public library exports
├── features/            # Redux theme slice (light/dark persistence)
├── layouts/             # HomeLayout & ComponentLayout
├── libs/
│   ├── animations/      # GSAP entrance, hover, and focus helpers
│   └── utils.ts         # cn() classname helper
├── pages/
│   ├── components/      # Interactive demo pages for all 14 components
│   ├── AboutPage.tsx
│   ├── ComponentsDemo.tsx
│   ├── HomePage.tsx
│   └── TemplatesPage.tsx
├── router/              # React Router routes
└── store/               # Redux store
```

---

## Tech Stack

- **Core**: React, TypeScript, Vite
- **Styling**: Tailwind CSS v4, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Motion & Icons**: GSAP, `lucide-react`, `@radix-ui/react-slot`
- **Docs App**: React Router, Redux Toolkit, React Redux

## License

MIT · [Devendra Dhote](package.json)

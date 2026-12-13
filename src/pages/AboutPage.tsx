import { useNavigate } from "react-router";
import { ArrowUpRight, Layers, Package, Sliders, Zap } from "lucide-react";
import { Button } from "@/components/Button/Button";
import CodeBlock from "@/components/Personal/CodeBlock";

const COMPONENTS = [
  { name: "Button", path: "/components/button", desc: "8 style variants with GSAP hover and press animations." },
  { name: "Card", path: "/components/card", desc: "Content containers with image aspect ratios and hover effects." },
  { name: "Modal", path: "/components/modal", desc: "Overlay dialogs with blurred backdrop and action buttons." },
  { name: "Input", path: "/components/input", desc: "Text, password, number, floating label, icon, and textarea fields." },
  { name: "Navbar", path: "/components/navbar", desc: "Responsive navigation bar with mobile drawer support." },
  { name: "Carousel", path: "/components/carousel", desc: "GSAP slide track with arrows, dots, autoplay, and keyboard nav." },
  { name: "Tooltip", path: "/components/tooltip", desc: "4-direction hover and focus tooltips with smooth transitions." },
  { name: "Layout", path: "/components/layout", desc: "Flex, grid, and app-shell containers with header, sidebar, and footer." },
  { name: "Accordion", path: "/components/accordion", desc: "Collapsible FAQ and disclosure sections with single or multiple open panels." },
  { name: "Alert", path: "/components/alert", desc: "Contextual info, success, warning, and error banners with dismiss support." },
  { name: "Badge", path: "/components/badge", desc: "Status indicators, dot pills, and removable tag chips." },
  { name: "Tabs", path: "/components/tabs", desc: "Switchable pill, underline, and dark panel tabs with GSAP transitions." },
  { name: "Switch", path: "/components/switch", desc: "Accessible boolean toggle switches with label and description support." },
  { name: "Progress", path: "/components/progress", desc: "Animated progress bars with semantic variants and percentage labels." },
];

const STACK = [
  {
    icon: Zap,
    title: "GSAP Animations",
    description:
      "Entrance and hover presets (fadeIn, scaleIn, slideUp, bounceIn, jiggle, float3D, wobbleFollow) are wired into components.",
  },
  {
    icon: Sliders,
    title: "CVA Variant APIs",
    description:
      "Consistent variant and size props built with class-variance-authority and tailwind-merge for clean class overrides.",
  },
  {
    icon: Layers,
    title: "Radix Slot Composition",
    description:
      "Pass asChild to render underlying elements or custom router links without extra wrapper nodes.",
  },
  {
    icon: Package,
    title: "Tree-Shakeable Package",
    description:
      "Published as dev-ease-ui with ESM, UMD, stylesheet, and TypeScript declaration outputs.",
  },
];

const AboutPage = () => {
  const navigate = useNavigate();

  const installSnippet = `npm install dev-ease-ui

// src/main.tsx
import "dev-ease-ui/style.css";

// Example component
import { Button, Card } from "dev-ease-ui";`;

  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-4 py-8 space-y-14">
      <section className="space-y-4">
        <h1
          className="text-4xl sm:text-5xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          About EaseUI
        </h1>
        <p
          className="text-base sm:text-lg max-w-2xl leading-relaxed"
          style={{ color: "var(--muted-color)" }}
        >
          EaseUI (dev-ease-ui) is an open-source React UI component library built
          by Devendra Dhote. It pairs Tailwind CSS v4 styling with GSAP motion
          and accessible component primitives so you can preview, customize, and
          ship interfaces faster.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            variant="primary"
            hoverAnimation="scale"
            onClick={() => navigate("/components/button")}
          >
            Browse Components
          </Button>
          <Button
            variant="outline"
            hoverAnimation="none"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {STACK.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border p-6 space-y-2.5"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={18} className="text-indigo-500 shrink-0" />
                <h2
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  {item.title}
                </h2>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted-color)" }}
              >
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="space-y-4">
        <h2
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Included Components
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {COMPONENTS.map((comp) => (
            <button
              key={comp.name}
              type="button"
              onClick={() => navigate(comp.path)}
              className="text-left rounded-xl border p-4 flex items-start justify-between gap-4 cursor-pointer transition-colors hover:border-indigo-500/50"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="space-y-1">
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--text-color)" }}
                >
                  {comp.name}
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--muted-color)" }}
                >
                  {comp.desc}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                className="text-indigo-500 shrink-0 mt-0.5"
              />
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Installation
        </h2>
        <CodeBlock code={installSnippet} language="tsx" />
      </section>

      <footer
        className="pt-6 border-t flex flex-wrap items-center justify-between gap-4 text-xs"
        style={{
          borderColor: "var(--border-color)",
          color: "var(--muted-color)",
        }}
      >
        <span>dev-ease-ui v1.0.6 · MIT License</span>
        <span>Author: Devendra Dhote</span>
      </footer>
    </div>
  );
};

export default AboutPage;

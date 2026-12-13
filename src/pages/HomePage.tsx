import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { ArrowUpRight, Check, Copy, Layers, Terminal, Zap } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { Card } from "@/components/Card/Card";
import { Modal } from "@/components/Modal/Modal";
import {
  AnimatedInput,
  FloatingLabelInput,
  NumberInput,
  PasswordInput,
} from "@/components/Input";
import { Navbar as EaseNavbar } from "@/components/navbar";
import { Carousel } from "@/components/Carousel";
import { Tooltip } from "@/components/Tooltip";
import { Layout } from "@/components/Layout";
import CodeBlock from "@/components/Personal/CodeBlock";

const HomePage = () => {
  const navigate = useNavigate();
  const { mode } = useSelector(
    (state: { theme: { mode: "light" | "dark" } }) => state.theme
  );

  // Hero copy & sandbox state
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [sandboxName, setSandboxName] = useState("");
  const [sandboxClicks, setSandboxClicks] = useState(0);

  // Card tile hover preset state
  const [cardMotion, setCardMotion] = useState<
    "float3D" | "wobbleFollow" | "jiggle"
  >("float3D");

  // Input tile state
  const [qty, setQty] = useState(2);

  // Modal tile state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalVariant, setModalVariant] = useState<"light" | "dark" | "outline">(
    "light"
  );

  // Navbar + Layout shell tile state
  const [shellTab, setShellTab] = useState<"Preview" | "Motion" | "Tokens">(
    "Preview"
  );
  const [shellNavTab, setShellNavTab] = useState("Overview");

  const copyInstall = async () => {
    await navigator.clipboard.writeText("npm install dev-ease-ui");
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  const quickStartCode = `npm install dev-ease-ui

// src/main.tsx
import "dev-ease-ui/style.css";

// App.tsx
import { Button, Card, Modal, Tooltip } from "dev-ease-ui";

export function Example() {
  return (
    <Tooltip content="Ready to ship">
      <Button variant="primary" hoverAnimation="jiggle">
        Launch
      </Button>
    </Tooltip>
  );
}`;

  const surfaceVariant = mode === "dark" ? "dark" : "light";

  const shellContent: Record<typeof shellTab, string> = {
    Preview:
      "Compose responsive headers, sidebars, and content areas with unified CVA variants.",
    Motion:
      "Built-in GSAP entrance and hover presets run smoothly across Navbar, Card, Button, and Carousel.",
    Tokens:
      "Style with Tailwind CSS utilities and override any component via className or asChild.",
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 space-y-16">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-7 rounded-2xl border p-8 sm:p-10 flex flex-col justify-between gap-8"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="space-y-5">
            <h1
              className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight"
              style={{ color: "var(--text-color)" }}
            >
              Animated React UI components for Tailwind CSS.
            </h1>

            <p
              className="text-base sm:text-lg max-w-xl leading-relaxed"
              style={{ color: "var(--muted-color)" }}
            >
              Preview components live, test hover and click animations, and
              copy the code into your project.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              size="default"
              hoverAnimation="scale"
              onClick={() => navigate("/components/button")}
            >
              Explore Components
            </Button>

            <button
              type="button"
              onClick={copyInstall}
              className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-3 rounded-md border text-xs sm:text-sm font-mono cursor-pointer transition-colors hover:border-indigo-500/50"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-color)",
                color: "var(--text-color)",
              }}
            >
              <Terminal size={15} className="text-indigo-500" />
              <span>npm install dev-ease-ui</span>
              {copiedCmd ? (
                <Check size={15} className="text-emerald-500" />
              ) : (
                <Copy size={15} style={{ color: "var(--muted-color)" }} />
              )}
            </button>
          </div>
        </div>

        {/* Playground */}
        <div
          className="lg:col-span-5 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
          style={{
            backgroundColor: "var(--surface-elevated)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-sm font-semibold"
              style={{ color: "var(--text-color)" }}
            >
              Live Playground
            </span>
            <span
              className="text-xs"
              style={{ color: "var(--muted-color)" }}
            >
              Try hovering &amp; typing
            </span>
          </div>

          <div className="space-y-5">
            <FloatingLabelInput
              label="Your component name"
              value={sandboxName}
              onChange={(e) => setSandboxName(e.target.value)}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Tooltip
                content={
                  sandboxName
                    ? `Previewing "${sandboxName}"`
                    : "Hover animation: jiggle"
                }
                position="top"
                variant="primary"
              >
                <Button
                  size="sm"
                  variant="primary"
                  hoverAnimation="jiggle"
                  onClick={() => setSandboxClicks((c) => c + 1)}
                >
                  {sandboxName || "Test Jiggle"}
                  {sandboxClicks > 0 ? ` (${sandboxClicks})` : ""}
                </Button>
              </Tooltip>

              <Tooltip content="Opens Modal component" position="top">
                <Button
                  size="sm"
                  variant="outline"
                  hoverAnimation="scale"
                  onClick={() => setModalOpen(true)}
                >
                  Open Modal
                </Button>
              </Tooltip>
            </div>
          </div>

          <div
            className="pt-4 border-t flex items-center justify-between text-xs"
            style={{
              borderColor: "var(--border-color)",
              color: "var(--muted-color)",
            }}
          >
            <span>14 component families ready</span>
            <button
              type="button"
              onClick={() => navigate("/components/button")}
              className="inline-flex items-center gap-1 font-medium text-indigo-500 hover:underline cursor-pointer"
            >
              View docs <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Components Grid */}
      <section id="bento-showcase" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: "var(--text-color)" }}
            >
              Components
            </h2>
            <p
              className="text-sm sm:text-base mt-1"
              style={{ color: "var(--muted-color)" }}
            >
              Click any component to view examples, code, and props.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Carousel + Card */}
          <div
            className="md:col-span-7 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Carousel
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  GSAP slide track, arrows, dots &amp; keyboard support
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/components/carousel")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
              >
                Explore <ArrowUpRight size={14} />
              </button>
            </div>

            <Carousel variant={surfaceVariant} size="full" showArrows showDots>
              <div className="h-52 flex flex-col items-center justify-center bg-indigo-600 text-white px-12 text-center">
                <span className="text-lg font-semibold">
                  GSAP Track Transitions
                </span>
                <span className="text-xs text-indigo-100 mt-1">
                  Use arrows, dots, or Left/Right keys
                </span>
              </div>
              <div className="h-52 flex flex-col items-center justify-center bg-slate-800 text-white px-12 text-center">
                <span className="text-lg font-semibold">
                  Autoplay &amp; Pause on Hover
                </span>
                <span className="text-xs text-slate-300 mt-1">
                  Hovering pauses automatic slide progression
                </span>
              </div>
              <div className="h-52 flex flex-col items-center justify-center bg-emerald-600 text-white px-12 text-center">
                <span className="text-lg font-semibold">
                  Light, Dark &amp; Outline Variants
                </span>
                <span className="text-xs text-emerald-100 mt-1">
                  Fits any width with sm / md / lg / full sizes
                </span>
              </div>
            </Carousel>
          </div>

          <div
            className="md:col-span-5 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Card
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Switch hover presets and test directly
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/components/card")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer shrink-0"
              >
                Explore <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="flex gap-1.5 flex-wrap">
              {(["float3D", "wobbleFollow", "jiggle"] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCardMotion(preset)}
                  className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                    cardMotion === preset
                      ? "bg-indigo-600 text-white"
                      : "border border-indigo-500/30 text-indigo-500 hover:bg-indigo-500/10"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            <Card
              variant={surfaceVariant}
              size="sm"
              title="Interactive Card"
              description={`Hover to preview "${cardMotion}" animation.`}
              hoverAnimation={cardMotion}
              footer={
                <Button
                  size="sm"
                  variant="primary"
                  hoverAnimation="scale"
                  onClick={() => navigate("/components/card")}
                >
                  Inspect Card
                </Button>
              }
            />
          </div>

          {/* Input + Tooltip + Modal */}
          <div
            className="md:col-span-5 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Input Suite
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Animated, Password toggle &amp; Number +/-
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/components/input")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
              >
                Explore <ArrowUpRight size={14} />
              </button>
            </div>

            <div
              className="space-y-3 p-4 rounded-xl border"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-color)",
              }}
            >
              <AnimatedInput placeholder="Focus for glow lift..." />
              <PasswordInput label="Secret" placeholder="Toggle visibility" />
              <NumberInput
                label="Quantity"
                min={0}
                max={20}
                value={qty}
                onChange={setQty}
              />
            </div>
          </div>

          <div
            className="md:col-span-3 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Tooltip
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  4 directions
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/components/tooltip")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
              >
                Explore <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 place-items-center py-6">
              <Tooltip content="Top placement" position="top" variant="dark">
                <Button size="sm" variant="outline" hoverAnimation="none">
                  Top
                </Button>
              </Tooltip>
              <Tooltip
                content="Right placement"
                position="right"
                variant="primary"
              >
                <Button size="sm" variant="outline" hoverAnimation="none">
                  Right
                </Button>
              </Tooltip>
              <Tooltip
                content="Bottom placement"
                position="bottom"
                variant="light"
              >
                <Button size="sm" variant="outline" hoverAnimation="none">
                  Bottom
                </Button>
              </Tooltip>
              <Tooltip content="Left placement" position="left" variant="dark">
                <Button size="sm" variant="outline" hoverAnimation="none">
                  Left
                </Button>
              </Tooltip>
            </div>

            <p
              className="text-xs text-center"
              style={{ color: "var(--muted-color)" }}
            >
              Hover or Tab-focus any trigger
            </p>
          </div>

          <div
            className="md:col-span-4 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Modal
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Light, dark &amp; outline overlays
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/components/modal")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
              >
                Explore <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="space-y-4 py-4">
              <div className="flex gap-2">
                {(["light", "dark", "outline"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setModalVariant(v)}
                    className={`flex-1 py-1.5 rounded-md text-xs font-medium capitalize cursor-pointer transition-colors ${
                      modalVariant === v
                        ? "bg-indigo-600 text-white"
                        : "border border-indigo-500/30 text-indigo-500 hover:bg-indigo-500/10"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <Button
                variant="primary"
                size="full"
                hoverAnimation="scale"
                onClick={() => setModalOpen(true)}
              >
                Launch {modalVariant} Modal
              </Button>
            </div>

            <p
              className="text-xs"
              style={{ color: "var(--muted-color)" }}
            >
              Backdrop blur + Close &amp; Done actions
            </p>
          </div>

          {/* Navbar + Layout + Button */}
          <div
            className="md:col-span-8 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Navbar &amp; Layout Shell
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Responsive navigation + header/sidebar/footer Layout primitive
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/components/navbar")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
                >
                  Navbar <ArrowUpRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/components/layout")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
                >
                  Layout <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <EaseNavbar
                variant={surfaceVariant}
                size="sm"
                logo="EaseUI"
                animation="none"
                links={["Overview", "Docs", "API"].map((label) => ({
                  label,
                  href: `#${label.toLowerCase()}`,
                  active: shellNavTab === label,
                  onClick: (e) => {
                    e.preventDefault();
                    setShellNavTab(label);
                  },
                }))}
                actions={
                  <Button
                    size="sm"
                    variant="primary"
                    hoverAnimation="none"
                    onClick={() => navigate("/components/navbar")}
                  >
                    {shellNavTab}
                  </Button>
                }
              />

              <Layout
                variant={surfaceVariant}
                padding="md"
                sidebar={
                  <div className="flex md:flex-col gap-1.5">
                    {(["Preview", "Motion", "Tokens"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setShellTab(tab)}
                        className={`px-2.5 py-1.5 rounded text-xs font-medium text-left cursor-pointer transition-colors ${
                          shellTab === tab
                            ? "bg-indigo-600 text-white"
                            : "hover:bg-indigo-500/10"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                }
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold">{shellTab}</p>
                  <p className="text-xs opacity-80">{shellContent[shellTab]}</p>
                </div>
              </Layout>
            </div>
          </div>

          <div
            className="md:col-span-4 rounded-2xl border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className="font-semibold text-base"
                  style={{ color: "var(--text-color)" }}
                >
                  Button
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  8 variants · GSAP hover &amp; press
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/components/button")}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:underline cursor-pointer"
              >
                Explore <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="flex flex-wrap gap-3 items-center justify-center py-4">
              <Button size="sm" variant="primary" hoverAnimation="jiggle">
                Jiggle
              </Button>
              <Button size="sm" variant="secondary" hoverAnimation="bounce">
                Bounce
              </Button>
              <Button size="sm" variant="dark" hoverAnimation="scale">
                Scale
              </Button>
              <Button size="sm" variant="destructive" hoverAnimation="jiggle">
                Alert
              </Button>
              <Button size="sm" variant="outline" hoverAnimation="shadowPulse">
                Outline
              </Button>
            </div>

            <p
              className="text-xs text-center"
              style={{ color: "var(--muted-color)" }}
            >
              Hover or click to test animations
            </p>
          </div>
        </div>
      </section>

      {/* About & Quick Start */}
      <section
        id="about"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="lg:col-span-5 space-y-5">
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--text-color)" }}
          >
            Getting Started
          </h2>
          <p
            className="text-sm sm:text-base leading-relaxed"
            style={{ color: "var(--muted-color)" }}
          >
            EaseUI combines Tailwind CSS v4 utility styling with CVA variant
            APIs, Radix UI Slot composition, and GSAP animations so you can
            customize behavior without rewriting boilerplate.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <Zap size={18} className="text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "var(--text-color)" }}
                >
                  GSAP Entrance &amp; Hover Presets
                </p>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  fadeIn, scaleIn, slideUp, bounceIn, jiggle, float3D, and
                  wobbleFollow out of the box.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Layers size={18} className="text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "var(--text-color)" }}
                >
                  CVA Variants + Radix Slot
                </p>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Swap visual variants, sizes, or underlying elements via
                  asChild cleanly.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <CodeBlock code={quickStartCode} language="tsx" />
        </div>
      </section>

      {/* Footer */}
      <footer
        className="pt-8 pb-4 border-t flex flex-wrap items-center justify-between gap-4 text-xs"
        style={{
          borderColor: "var(--border-color)",
          color: "var(--muted-color)",
        }}
      >
        <span>dev-ease-ui · MIT License · Devendra Dhote</span>
        <div className="flex flex-wrap gap-4">
          {[
            "Button",
            "Card",
            "Modal",
            "Input",
            "Navbar",
            "Carousel",
            "Tooltip",
            "Layout",
            "Accordion",
            "Alert",
            "Badge",
            "Tabs",
            "Switch",
            "Progress",
          ].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => navigate(`/components/${item.toLowerCase()}`)}
              className="hover:underline cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>
      </footer>

      {/* Live Modal Triggered from Hero or Bento Modal Launcher */}
      <Modal
        isOpen={modalOpen}
        variant={modalVariant}
        size="md"
        title="EaseUI Interactive Modal"
        description={`Currently previewing the "${modalVariant}" variant directly from the Home Page.`}
        closeText="Close"
        doneText="Got it"
        onClose={() => setModalOpen(false)}
        onDone={() => setModalOpen(false)}
      >
        <p className="text-sm opacity-80">
          Press Close, Done, or click the blurred backdrop to dismiss this
          overlay.
        </p>
      </Modal>
    </div>
  );
};

export default HomePage;

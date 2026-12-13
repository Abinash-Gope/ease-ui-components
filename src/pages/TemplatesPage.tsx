import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Code, Mail, Monitor, Moon, Smartphone, Sun, User } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { Card } from "@/components/Card/Card";
import { Carousel } from "@/components/Carousel";
import {
  FloatingLabelInput,
  Input,
  InputWithIcon,
  NumberInput,
  PasswordInput,
  Textarea,
} from "@/components/Input";
import { Layout } from "@/components/Layout";
import { Modal } from "@/components/Modal/Modal";
import { Navbar as EaseNavbar } from "@/components/navbar";
import { Tooltip } from "@/components/Tooltip";
import CodeBlock from "@/components/Personal/CodeBlock";

type TemplateCategory = "All" | "Marketing" | "Auth" | "Dashboard" | "Forms";

interface TemplateFrameProps {
  title: string;
  category: Exclude<TemplateCategory, "All">;
  description: string;
  code: string;
  children: (isMobile: boolean) => React.ReactNode;
}

const TemplateFrame = ({
  title,
  category,
  description,
  code,
  children,
}: TemplateFrameProps) => {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [canvas, setCanvas] = useState<"auto" | "light" | "dark">("auto");
  const [showCode, setShowCode] = useState(false);

  const isMobile = viewport === "mobile";

  const canvasClass =
    canvas === "light"
      ? "bg-gray-100 text-gray-900"
      : canvas === "dark"
      ? "bg-zinc-900 text-zinc-100"
      : "bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-zinc-100";

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h2
              className="text-xl sm:text-2xl font-bold tracking-tight"
              style={{ color: "var(--text-color)" }}
            >
              {title}
            </h2>
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-500">
              {category}
            </span>
          </div>
          <p className="text-sm" style={{ color: "var(--muted-color)" }}>
            {description}
          </p>
        </div>
      </div>

      <div className="border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded cursor-pointer transition-colors ${
                viewport === "desktop"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-600 dark:text-zinc-400 hover:bg-gray-200/70 dark:hover:bg-zinc-800"
              }`}
            >
              <Monitor size={13} />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded cursor-pointer transition-colors ${
                viewport === "mobile"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-600 dark:text-zinc-400 hover:bg-gray-200/70 dark:hover:bg-zinc-800"
              }`}
            >
              <Smartphone size={13} />
              <span>Mobile</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setCanvas((prev) =>
                  prev === "auto" ? "dark" : prev === "dark" ? "light" : "auto"
                )
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {canvas === "dark" ? (
                <Moon size={13} />
              ) : canvas === "light" ? (
                <Sun size={13} />
              ) : null}
              <span className="capitalize">{canvas}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded bg-gray-200/80 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 hover:bg-gray-300/80 dark:hover:bg-zinc-700 cursor-pointer"
            >
              <Code size={13} />
              <span>{showCode ? "Hide Code" : "View Code"}</span>
            </button>
          </div>
        </div>

        <div className={`p-3 sm:p-8 transition-colors ${canvasClass}`}>
          <div
            className={`mx-auto transition-all duration-300 ${
              isMobile
                ? "max-w-[380px] w-full rounded-2xl border border-gray-300/80 dark:border-zinc-700 p-3 shadow-md bg-black/[0.02] dark:bg-white/[0.02]"
                : "w-full"
            }`}
          >
            {children(isMobile)}
          </div>
        </div>

        {showCode && (
          <div className="border-t border-gray-200 dark:border-zinc-800">
            <CodeBlock code={code} language="tsx" />
          </div>
        )}
      </div>
    </section>
  );
};

const TemplatesPage = () => {
  const { mode } = useSelector(
    (state: { theme: { mode: "light" | "dark" } }) => state.theme
  );
  const surface = mode === "dark" ? "dark" : "light";

  const [category, setCategory] = useState<TemplateCategory>("All");

  // Template 1: Marketing state
  const [heroNavTab, setHeroNavTab] = useState("Product");

  // Template 2: Auth state
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authStatus, setAuthStatus] = useState<string | null>(null);

  // Template 3: Dashboard state
  const [dashSection, setDashSection] = useState<"Overview" | "Projects" | "Team">(
    "Overview"
  );
  const [dashModalOpen, setDashModalOpen] = useState(false);
  const [projectTitle, setProjectTitle] = useState("");
  const [projects, setProjects] = useState([
    { name: "Design System", status: "Active" },
    { name: "Marketing Site", status: "Review" },
  ]);

  // Template 4: Forms state
  const [seats, setSeats] = useState(3);
  const [workspaceName, setWorkspaceName] = useState("Acme Studio");
  const [notes, setNotes] = useState("Monthly team billing and component access.");
  const [formModalOpen, setFormModalOpen] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthStatus(
      authMode === "signin"
        ? `Signed in as ${authEmail || "user@example.com"}`
        : `Account created for ${authName || authEmail || "new member"}`
    );
  };

  const handleCreateProject = () => {
    if (projectTitle.trim()) {
      setProjects((prev) => [
        ...prev,
        { name: projectTitle.trim(), status: "Active" },
      ]);
      setProjectTitle("");
    }
    setDashModalOpen(false);
  };

  const marketingCode = `import { Navbar, Button, Tooltip, Carousel, Layout, Card } from "dev-ease-ui";

export function MarketingTemplate() {
  return (
    <div className="space-y-6">
      <Navbar
        variant="light"
        logo="AcmeUI"
        links={[
          { label: "Product", href: "#product", active: true },
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
        ]}
        actions={<Button size="sm" hoverAnimation="scale">Start Free</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Ship interfaces faster</h2>
          <p className="text-gray-600">
            Combine EaseUI navigation, carousels, and cards into landing pages.
          </p>
          <div className="flex flex-wrap gap-3">
            <Tooltip content="Get started with EaseUI">
              <Button variant="primary" hoverAnimation="jiggle">Get Started</Button>
            </Tooltip>
            <Button variant="outline" hoverAnimation="none">Learn More</Button>
          </div>
        </div>

        <Carousel variant="light" size="full" showArrows showDots>
          <div className="h-44 px-12 flex items-center justify-center bg-indigo-600 text-white font-semibold text-center">
            Feature Slide 1
          </div>
          <div className="h-44 px-12 flex items-center justify-center bg-slate-800 text-white font-semibold text-center">
            Feature Slide 2
          </div>
        </Carousel>
      </div>

      <Layout display="grid" columns={3} gap="md">
        <Card title="Fast Setup" description="Install once and import anywhere." size="sm" hoverAnimation="scale" />
        <Card title="Theme Ready" description="Supports light and dark surfaces." size="sm" hoverAnimation="scale" />
        <Card title="GSAP Motion" description="Interactive hover and entrance states." size="sm" hoverAnimation="scale" />
      </Layout>
    </div>
  );
}`;

  const authCode = `import { useState } from "react";
import { Card, InputWithIcon, PasswordInput, FloatingLabelInput, Button, Tooltip } from "dev-ease-ui";
import { Mail } from "lucide-react";

export function AuthTemplate() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <Card variant="light" size="md" className="max-w-md mx-auto">
      <div className="flex flex-wrap gap-2 mb-6">
        <Button size="sm" variant={mode === "signin" ? "primary" : "outline"} onClick={() => setMode("signin")}>
          Sign In
        </Button>
        <Button size="sm" variant={mode === "signup" ? "primary" : "outline"} onClick={() => setMode("signup")}>
          Create Account
        </Button>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        {mode === "signup" && (
          <FloatingLabelInput label="Full Name" />
        )}
        <InputWithIcon label="Email" type="email" placeholder="you@example.com" icon={<Mail size={16} />} />
        <PasswordInput label="Password" placeholder="Enter password" />
        <Tooltip content="Submit form" position="top">
          <Button type="submit" size="full" variant="primary" hoverAnimation="scale">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </Button>
        </Tooltip>
      </form>
    </Card>
  );
}`;

  const dashboardCode = `import { useState } from "react";
import { Navbar, Layout, Card, Button, Modal, Input } from "dev-ease-ui";

export function DashboardTemplate() {
  const [tab, setTab] = useState("Overview");
  const [open, setOpen] = useState(false);

  return (
    <>
      <Layout
        variant="light"
        header={
          <Navbar
            variant="light"
            size="sm"
            logo="Workspace"
            actions={<Button size="sm" onClick={() => setOpen(true)}>New Project</Button>}
          />
        }
        sidebar={
          <div className="flex flex-col gap-2">
            {["Overview", "Projects", "Team"].map((item) => (
              <Button key={item} size="sm" variant={tab === item ? "primary" : "ghost"} onClick={() => setTab(item)}>
                {item}
              </Button>
            ))}
          </div>
        }
        footer={<span className="text-xs text-gray-500">Workspace v1.0</span>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card title="Design System" description="Status: Active" size="sm" hoverAnimation="scale" />
          <Card title="Marketing Site" description="Status: Review" size="sm" hoverAnimation="scale" />
        </div>
      </Layout>

      <Modal isOpen={open} title="New Project" onClose={() => setOpen(false)} onDone={() => setOpen(false)}>
        <Input label="Project Name" placeholder="e.g. Mobile App" />
      </Modal>
    </>
  );
}`;

  const formsCode = `import { useState } from "react";
import { Layout, Input, NumberInput, Textarea, Button, Modal } from "dev-ease-ui";

export function SettingsFormTemplate() {
  const [seats, setSeats] = useState(3);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <Layout variant="light" padding="lg" gap="md" className="max-w-lg mx-auto">
        <h3 className="text-lg font-semibold">Workspace Settings</h3>
        <Input label="Workspace Name" defaultValue="Acme Studio" />
        <NumberInput label="Team Seats" min={1} max={50} value={seats} onChange={setSeats} />
        <Textarea label="Billing Notes" rows={3} defaultValue="Monthly team billing." />
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" size="sm" hoverAnimation="none">Reset</Button>
          <Button variant="primary" size="sm" hoverAnimation="scale" onClick={() => setSaved(true)}>
            Save Changes
          </Button>
        </div>
      </Layout>

      <Modal
        isOpen={saved}
        title="Settings Saved"
        description={\`Updated workspace with \${seats} team seats.\`}
        onClose={() => setSaved(false)}
        onDone={() => setSaved(false)}
      />
    </>
  );
}`;

  const showSection = (cat: Exclude<TemplateCategory, "All">) =>
    category === "All" || category === cat;

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-8 space-y-10">
      <header className="space-y-4">
        <h1
          className="text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Templates
        </h1>
        <p
          className="text-base sm:text-lg max-w-2xl"
          style={{ color: "var(--muted-color)" }}
        >
          Ready-to-use page and section layouts built with EaseUI components.
          Test them at desktop or mobile widths and copy the TSX.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {(["All", "Marketing", "Auth", "Dashboard", "Forms"] as const).map(
            (item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                  category === item
                    ? "bg-indigo-600 text-white"
                    : "border border-gray-200 dark:border-zinc-800 hover:bg-indigo-500/10"
                }`}
                style={{
                  color: category === item ? undefined : "var(--text-color)",
                }}
              >
                {item}
              </button>
            )
          )}
        </div>
      </header>

      <div className="space-y-12">
        {showSection("Marketing") && (
          <TemplateFrame
            title="SaaS Hero & Feature Grid"
            category="Marketing"
            description="Landing section combining Navbar, Tooltip, Button, Carousel, and a 3-column Card grid."
            code={marketingCode}
          >
            {(isMobile) => (
              <div className="space-y-6">
                <EaseNavbar
                  variant={surface}
                  size="sm"
                  logo="AcmeUI"
                  animation="none"
                  forceMobile={isMobile}
                  links={["Product", "Features", "Pricing"].map((label) => ({
                    label,
                    href: `#${label.toLowerCase()}`,
                    active: heroNavTab === label,
                    onClick: (e) => {
                      e.preventDefault();
                      setHeroNavTab(label);
                    },
                  }))}
                  actions={
                    <Button size="sm" variant="primary" hoverAnimation="scale">
                      Start Free
                    </Button>
                  }
                />

                <div
                  className={
                    isMobile
                      ? "grid grid-cols-1 gap-5"
                      : "grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
                  }
                >
                  <div className="space-y-3">
                    <span className="text-xs font-medium text-indigo-500">
                      Section: {heroNavTab}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                      Ship interfaces faster
                    </h3>
                    <p className="text-sm opacity-75">
                      Combine EaseUI navigation, carousels, and cards into
                      responsive product landing pages.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <Tooltip content="Get started with EaseUI" position="top">
                        <Button size="sm" variant="primary" hoverAnimation="jiggle">
                          Get Started
                        </Button>
                      </Tooltip>
                      <Button size="sm" variant="outline" hoverAnimation="none">
                        Learn More
                      </Button>
                    </div>
                  </div>

                  <Carousel variant={surface} size="full" showArrows showDots>
                    <div className="h-44 px-12 flex items-center justify-center bg-indigo-600 text-white font-semibold text-center">
                      Feature Slide 1
                    </div>
                    <div className="h-44 px-12 flex items-center justify-center bg-slate-800 text-white font-semibold text-center">
                      Feature Slide 2
                    </div>
                    <div className="h-44 px-12 flex items-center justify-center bg-emerald-600 text-white font-semibold text-center">
                      Feature Slide 3
                    </div>
                  </Carousel>
                </div>

                <Layout
                  display="grid"
                  columns={isMobile ? 1 : 3}
                  gap="md"
                >
                  <Card
                    variant={surface}
                    size="sm"
                    title="Fast Setup"
                    description="Install once and import anywhere."
                    hoverAnimation="scale"
                  />
                  <Card
                    variant={surface}
                    size="sm"
                    title="Theme Ready"
                    description="Supports light and dark surfaces."
                    hoverAnimation="scale"
                  />
                  <Card
                    variant={surface}
                    size="sm"
                    title="GSAP Motion"
                    description="Interactive hover and entrance states."
                    hoverAnimation="scale"
                  />
                </Layout>
              </div>
            )}
          </TemplateFrame>
        )}

        {showSection("Auth") && (
          <TemplateFrame
            title="Authentication Card"
            category="Auth"
            description="Sign In / Create Account switcher using Card, FloatingLabelInput, InputWithIcon, PasswordInput, and Button."
            code={authCode}
          >
            {() => (
              <div className="max-w-md mx-auto">
                <Card variant={surface} size="md" hoverAnimation="none">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Button
                      size="sm"
                      variant={authMode === "signin" ? "primary" : "outline"}
                      hoverAnimation="none"
                      onClick={() => {
                        setAuthMode("signin");
                        setAuthStatus(null);
                      }}
                    >
                      Sign In
                    </Button>
                    <Button
                      size="sm"
                      variant={authMode === "signup" ? "primary" : "outline"}
                      hoverAnimation="none"
                      onClick={() => {
                        setAuthMode("signup");
                        setAuthStatus(null);
                      }}
                    >
                      Create Account
                    </Button>
                  </div>

                  <form className="space-y-4" onSubmit={handleAuthSubmit}>
                    {authMode === "signup" && (
                      <FloatingLabelInput
                        label="Full Name"
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                      />
                    )}
                    <InputWithIcon
                      label="Email"
                      type="email"
                      placeholder="you@example.com"
                      icon={<Mail size={16} />}
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                    />
                    <PasswordInput
                      label="Password"
                      placeholder="Enter password"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                    />
                    <Button
                      type="submit"
                      size="full"
                      variant="primary"
                      hoverAnimation="scale"
                    >
                      {authMode === "signin" ? "Sign In" : "Create Account"}
                    </Button>
                  </form>

                  {authStatus && (
                    <p className="mt-4 text-xs text-emerald-500 font-medium text-center">
                      {authStatus}
                    </p>
                  )}
                </Card>
              </div>
            )}
          </TemplateFrame>
        )}

        {showSection("Dashboard") && (
          <TemplateFrame
            title="Workspace Dashboard Shell"
            category="Dashboard"
            description="App shell built with Layout slots, Navbar, interactive sidebar tabs, Cards, and a New Project Modal."
            code={dashboardCode}
          >
            {(isMobile) => (
              <Layout
                variant={surface}
                forceMobile={isMobile}
                header={
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold">Workspace</span>
                    <Button
                      size="sm"
                      variant="primary"
                      hoverAnimation="scale"
                      onClick={() => setDashModalOpen(true)}
                    >
                      New Project
                    </Button>
                  </div>
                }
                sidebar={
                  <div
                    className={
                      isMobile
                        ? "flex flex-wrap gap-2"
                        : "flex flex-wrap md:flex-col gap-2"
                    }
                  >
                    {(["Overview", "Projects", "Team"] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setDashSection(item)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium text-left cursor-pointer transition-colors ${
                          dashSection === item
                            ? "bg-indigo-600 text-white"
                            : "hover:bg-indigo-500/10"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                }
                footer={
                  <div className="flex items-center justify-between text-xs opacity-70">
                    <span>Active View: {dashSection}</span>
                    <span>{projects.length} projects</span>
                  </div>
                }
              >
                {dashSection === "Team" ? (
                  <div className="flex items-center gap-3 p-2">
                    <User size={18} className="text-indigo-500 shrink-0" />
                    <span className="text-sm">
                      Team directory and member permissions preview.
                    </span>
                  </div>
                ) : (
                  <div
                    className={
                      isMobile
                        ? "grid grid-cols-1 gap-4"
                        : "grid grid-cols-1 sm:grid-cols-2 gap-4"
                    }
                  >
                    {projects.map((p) => (
                      <Card
                        key={p.name}
                        variant={surface}
                        size="sm"
                        title={p.name}
                        description={`Status: ${p.status}`}
                        hoverAnimation="scale"
                      />
                    ))}
                  </div>
                )}
              </Layout>
            )}
          </TemplateFrame>
        )}

        {showSection("Forms") && (
          <TemplateFrame
            title="Workspace Settings Form"
            category="Forms"
            description="Structured form using Layout, Input, NumberInput, Textarea, and a confirmation Modal."
            code={formsCode}
          >
            {() => (
              <Layout
                variant={surface}
                padding="md"
                gap="md"
                className="max-w-lg mx-auto sm:p-8"
              >
                <h3 className="text-lg font-semibold">Workspace Settings</h3>
                <Input
                  label="Workspace Name"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                />
                <NumberInput
                  label="Team Seats"
                  min={1}
                  max={50}
                  value={seats}
                  onChange={setSeats}
                />
                <Textarea
                  label="Billing Notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    hoverAnimation="none"
                    onClick={() => {
                      setWorkspaceName("Acme Studio");
                      setSeats(3);
                      setNotes("Monthly team billing and component access.");
                    }}
                  >
                    Reset
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    hoverAnimation="scale"
                    onClick={() => setFormModalOpen(true)}
                  >
                    Save Changes
                  </Button>
                </div>
              </Layout>
            )}
          </TemplateFrame>
        )}
      </div>

      {/* Dashboard New Project Modal */}
      <Modal
        isOpen={dashModalOpen}
        variant={surface}
        size="sm"
        title="New Project"
        description="Add a project card to the dashboard preview."
        doneText="Create"
        onClose={() => setDashModalOpen(false)}
        onDone={handleCreateProject}
      >
        <Input
          label="Project Name"
          placeholder="e.g. Mobile App"
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
        />
      </Modal>

      {/* Settings Confirmation Modal */}
      <Modal
        isOpen={formModalOpen}
        variant={surface}
        size="sm"
        title="Settings Saved"
        description={`Saved "${workspaceName}" with ${seats} team seats.`}
        doneText="Done"
        onClose={() => setFormModalOpen(false)}
        onDone={() => setFormModalOpen(false)}
      />
    </div>
  );
};

export default TemplatesPage;

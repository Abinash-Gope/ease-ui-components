import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/Card/Card";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const LayoutPage = () => {
  const [activeSection, setActiveSection] = useState<
    "Dashboard" | "Analytics" | "Settings"
  >("Dashboard");

  const gridCode = `import { Layout } from "@/components/Layout";
import { Card } from "@/components/Card/Card";

<Layout display="grid" columns={3} gap="md" padding="md" variant="light">
  <Card title="Column 1" description="Responsive grid item" hoverAnimation="scale" size="sm" />
  <Card title="Column 2" description="Responsive grid item" hoverAnimation="scale" size="sm" />
  <Card title="Column 3" description="Responsive grid item" hoverAnimation="scale" size="sm" />
</Layout>`;

  const shellCode = `import { Layout } from "@/components/Layout";

<Layout
  variant="light"
  header={<span className="font-semibold">App Header</span>}
  sidebar={<div className="text-sm">Sidebar Navigation</div>}
  footer={<span className="text-xs text-gray-500">EaseUI Layout Shell</span>}
>
  <p className="text-sm text-gray-700">Main content area</p>
</Layout>`;

  const propsData = [
    {
      prop: "variant",
      type: '"transparent" | "light" | "dark" | "outline"',
      default: '"transparent"',
      description: "Visual surface style of the layout container",
    },
    {
      prop: "display",
      type: '"flex" | "grid" | "block"',
      default: '"flex"',
      description: "CSS layout mode for arranging children",
    },
    {
      prop: "direction",
      type: '"row" | "col" | "rowReverse" | "colReverse"',
      default: '"col"',
      description: "Flex direction when display is flex",
    },
    {
      prop: "columns",
      type: "1 | 2 | 3 | 4",
      default: "undefined",
      description: "Responsive grid column count when display is grid",
    },
    {
      prop: "gap",
      type: '"none" | "sm" | "md" | "lg" | "xl"',
      default: '"md"',
      description: "Spacing between child items",
    },
    {
      prop: "padding",
      type: '"none" | "sm" | "md" | "lg" | "xl"',
      default: '"none"',
      description: "Inner padding of the container",
    },
    {
      prop: "container",
      type: "boolean",
      default: "false",
      description: "Applies max-w-7xl mx-auto centering",
    },
    {
      prop: "header / sidebar / footer",
      type: "React.ReactNode",
      default: "undefined",
      description: "Optional shell slots for structured page layouts",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"none"',
      description: "GSAP entrance animation when mounting",
    },
  ];

  const sectionDescriptions: Record<typeof activeSection, string> = {
    Dashboard: "Overview metrics and recent activity inside the main shell.",
    Analytics: "Traffic, conversion, and engagement charts appear here.",
    Settings: "Manage workspace preferences, theme, and team access.",
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Layout
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Flexible flex/grid container and page-shell primitive with header,
          sidebar, and footer slots.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Grid Usage</h2>
        <ComponentDemo code={gridCode}>
          <Layout
            display="grid"
            columns={3}
            gap="md"
            padding="md"
            variant="light"
          >
            <Card
              title="Column 1"
              description="Hover to scale"
              hoverAnimation="scale"
              size="sm"
            />
            <Card
              title="Column 2"
              description="Hover to jiggle"
              hoverAnimation="jiggle"
              size="sm"
            />
            <Card
              title="Column 3"
              description="Hover to wobble"
              hoverAnimation="wobbleFollow"
              size="sm"
            />
          </Layout>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">App Shell Usage</h2>
        <ComponentDemo code={shellCode}>
          <Layout
            variant="light"
            header={
              <div className="flex items-center justify-between">
                <span className="font-semibold">App Header</span>
                <span className="text-xs text-indigo-600 font-medium">
                  {activeSection}
                </span>
              </div>
            }
            sidebar={
              <ul className="space-y-1.5 text-sm">
                {(["Dashboard", "Analytics", "Settings"] as const).map(
                  (item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => setActiveSection(item)}
                        className={`w-full text-left px-2.5 py-1.5 rounded cursor-pointer transition-colors ${
                          activeSection === item
                            ? "bg-indigo-50 text-indigo-600 font-medium"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  )
                )}
              </ul>
            }
            footer={
              <span className="text-xs text-gray-500">
                EaseUI Layout Shell
              </span>
            }
          >
            <h3 className="font-semibold text-gray-900">{activeSection}</h3>
            <p className="text-sm text-gray-700">
              {sectionDescriptions[activeSection]}
            </p>
          </Layout>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default LayoutPage;

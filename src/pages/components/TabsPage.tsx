import { Tabs } from "@/components/Tabs";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const TabsPage = () => {
  const tabItems = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <p className="text-sm opacity-85">
          Overview tab content with smooth GSAP panel fade.
        </p>
      ),
    },
    {
      id: "code",
      label: "Usage",
      content: (
        <p className="text-sm opacity-85">
          Switch between pill, underline, and dark tab list styles.
        </p>
      ),
    },
    {
      id: "settings",
      label: "Settings",
      content: (
        <p className="text-sm opacity-85">
          Supports controlled value/onValueChange or uncontrolled defaultValue.
        </p>
      ),
    },
  ];

  const usageCode = `import { Tabs } from "@/components/Tabs";

<Tabs
  variant="pill"
  items={[
    { id: "overview", label: "Overview", content: <p>Overview content</p> },
    { id: "usage", label: "Usage", content: <p>Usage content</p> },
    { id: "settings", label: "Settings", content: <p>Settings content</p> },
  ]}
/>`;

  const propsData = [
    {
      prop: "items",
      type: "TabItem[]",
      default: "-",
      description: "Array of tab definitions with id, label, content, and disabled",
    },
    {
      prop: "variant",
      type: '"pill" | "underline" | "dark"',
      default: '"pill"',
      description: "Visual style of the tab list",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Padding and text scale for tabs",
    },
    {
      prop: "value / defaultValue",
      type: "string",
      default: "first enabled",
      description: "Controlled or initial active tab ID",
    },
    {
      prop: "onValueChange",
      type: "(id: string) => void",
      default: "undefined",
      description: "Callback invoked when active tab changes",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight" style={{ color: "var(--text-color)" }}>
          Tabs
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Organizes content into switchable panels with pill, underline, and dark variants.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="w-full max-w-xl space-y-8">
            <Tabs variant="pill" items={tabItems} />
            <Tabs variant="underline" items={tabItems} />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TabsPage;

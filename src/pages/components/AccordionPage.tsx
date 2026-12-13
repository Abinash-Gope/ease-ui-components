import { Accordion } from "@/components/Accordion";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const AccordionPage = () => {
  const faqItems = [
    {
      id: "install",
      title: "How do I install EaseUI?",
      content: "Run npm install dev-ease-ui and import dev-ease-ui/style.css in your entry file.",
    },
    {
      id: "theme",
      title: "Does it support dark mode?",
      content: "Yes, every component includes dark mode variants alongside light and outline styles.",
    },
    {
      id: "multi",
      title: "Can multiple items stay open?",
      content: "Pass allowMultiple to let users expand multiple panels at the same time.",
    },
  ];

  const usageCode = `import { Accordion } from "@/components/Accordion";

<Accordion
  variant="light"
  defaultOpenIds={["install"]}
  items={[
    { id: "install", title: "How do I install EaseUI?", content: "Run npm install dev-ease-ui." },
    { id: "theme", title: "Does it support dark mode?", content: "Yes, dark variants are included." },
  ]}
/>`;

  const propsData = [
    {
      prop: "items",
      type: "AccordionItem[]",
      default: "-",
      description: "Array of items with id, title, and content",
    },
    {
      prop: "variant",
      type: '"light" | "dark" | "outline"',
      default: '"light"',
      description: "Visual style variant of the accordion",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Padding and font size scale",
    },
    {
      prop: "allowMultiple",
      type: "boolean",
      default: "false",
      description: "Allows multiple panels to remain expanded at once",
    },
    {
      prop: "defaultOpenIds",
      type: "string[]",
      default: "[]",
      description: "IDs of panels expanded on initial render",
    },
    {
      prop: "onChange",
      type: "(openIds: string[]) => void",
      default: "undefined",
      description: "Callback invoked when open panels change",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight" style={{ color: "var(--text-color)" }}>
          Accordion
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Vertically stacked interactive sections for FAQs and collapsible content.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="w-full max-w-xl space-y-4">
            <Accordion variant="light" defaultOpenIds={["install"]} items={faqItems} />
            <Accordion variant="dark" allowMultiple items={faqItems.slice(0, 2)} />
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

export default AccordionPage;

import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button/Button";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const TooltipPage = () => {
  const usageCode = `import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button/Button";

<Tooltip content="Top tooltip" position="top" variant="dark">
  <Button size="sm" hoverAnimation="none">Top</Button>
</Tooltip>
<Tooltip content="Bottom tooltip" position="bottom" variant="primary">
  <Button size="sm" variant="secondary" hoverAnimation="none">Bottom</Button>
</Tooltip>
<Tooltip content="Left tooltip" position="left" variant="light">
  <Button size="sm" variant="outline" hoverAnimation="none">Left</Button>
</Tooltip>
<Tooltip content="Right tooltip" position="right" variant="outline">
  <Button size="sm" variant="dark" hoverAnimation="none">Right</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "Text or element displayed inside the tooltip",
    },
    {
      prop: "position",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "Placement relative to the trigger element",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "primary" | "outline"',
      default: '"dark"',
      description: "The visual style variant of the tooltip",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Padding and font size of the tooltip",
    },
    {
      prop: "delay",
      type: "number",
      default: "100",
      description: "Delay in milliseconds before appearing",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables tooltip display when true",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Tooltip
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Displays contextual information on hover or focus with smooth GSAP
          transitions.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Tooltip content="Top tooltip" position="top" variant="dark">
              <Button size="sm" hoverAnimation="none">
                Top
              </Button>
            </Tooltip>

            <Tooltip
              content="Bottom tooltip"
              position="bottom"
              variant="primary"
            >
              <Button size="sm" variant="secondary" hoverAnimation="none">
                Bottom
              </Button>
            </Tooltip>

            <Tooltip content="Left tooltip" position="left" variant="light">
              <Button size="sm" variant="outline" hoverAnimation="none">
                Left
              </Button>
            </Tooltip>

            <Tooltip content="Right tooltip" position="right" variant="outline">
              <Button size="sm" variant="dark" hoverAnimation="none">
                Right
              </Button>
            </Tooltip>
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

export default TooltipPage;

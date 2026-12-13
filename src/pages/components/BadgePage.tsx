import { useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button/Button";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const BadgePage = () => {
  const [tags, setTags] = useState(["React", "Tailwind", "GSAP", "TypeScript"]);

  const usageCode = `import { Badge } from "@/components/Badge";

<Badge variant="default">Default</Badge>
<Badge variant="primary" dot>Active</Badge>
<Badge variant="success">Passed</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="destructive">Failed</Badge>
<Badge variant="outline" removable onRemove={() => {}}>Removable</Badge>`;

  const propsData = [
    {
      prop: "variant",
      type: '"default" | "primary" | "success" | "warning" | "destructive" | "outline" | "dark"',
      default: '"default"',
      description: "Visual style of the badge",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Size of the badge",
    },
    {
      prop: "dot",
      type: "boolean",
      default: "false",
      description: "Renders a leading status dot",
    },
    {
      prop: "removable",
      type: "boolean",
      default: "false",
      description: "Displays a close button on the badge",
    },
    {
      prop: "onRemove",
      type: "() => void",
      default: "undefined",
      description: "Callback invoked when remove is clicked",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight" style={{ color: "var(--text-color)" }}>
          Badge
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Compact status indicators and removable tag pills.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="space-y-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="primary" dot>Active</Badge>
              <Badge variant="success" dot>Passed</Badge>
              <Badge variant="warning">Pending</Badge>
              <Badge variant="destructive">Failed</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="dark">Dark</Badge>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  size="lg"
                  removable
                  onRemove={() => setTags((t) => t.filter((x) => x !== tag))}
                >
                  {tag}
                </Badge>
              ))}
              {tags.length < 4 && (
                <Button
                  size="sm"
                  variant="ghost"
                  hoverAnimation="none"
                  onClick={() => setTags(["React", "Tailwind", "GSAP", "TypeScript"])}
                >
                  Restore Tags
                </Button>
              )}
            </div>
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

export default BadgePage;

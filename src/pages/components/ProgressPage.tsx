import { useState } from "react";
import { Progress } from "@/components/Progress";
import { Button } from "@/components/Button/Button";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const ProgressPage = () => {
  const [progress, setProgress] = useState(65);

  const usageCode = `import { Progress } from "@/components/Progress";

<Progress label="Upload progress" value={65} showValue variant="primary" />
<Progress label="Completed" value={100} showValue variant="success" size="lg" />
<Progress label="Storage used" value={80} showValue variant="warning" size="sm" />`;

  const propsData = [
    {
      prop: "value",
      type: "number",
      default: "0",
      description: "Current progress value",
    },
    {
      prop: "max",
      type: "number",
      default: "100",
      description: "Maximum progress value",
    },
    {
      prop: "variant",
      type: '"primary" | "success" | "warning" | "destructive" | "dark"',
      default: '"primary"',
      description: "Fill bar color variant",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Height of the progress bar",
    },
    {
      prop: "label",
      type: "string",
      default: "undefined",
      description: "Optional label above the bar",
    },
    {
      prop: "showValue",
      type: "boolean",
      default: "false",
      description: "Displays percentage value on the right",
    },
    {
      prop: "animated",
      type: "boolean",
      default: "true",
      description: "Animates width changes with GSAP",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight" style={{ color: "var(--text-color)" }}>
          Progress
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Displays completion status with GSAP width transitions and color variants.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="w-full max-w-lg space-y-5">
            <Progress label="Interactive Progress" value={progress} showValue variant="primary" size="lg" />
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                hoverAnimation="none"
                onClick={() => setProgress((v) => Math.max(0, v - 15))}
              >
                -15%
              </Button>
              <Button
                size="sm"
                variant="primary"
                hoverAnimation="none"
                onClick={() => setProgress((v) => Math.min(100, v + 15))}
              >
                +15%
              </Button>
            </div>
            <Progress label="Build passed" value={100} showValue variant="success" />
            <Progress label="Quota warning" value={80} showValue variant="warning" size="sm" />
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

export default ProgressPage;

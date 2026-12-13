import { useState } from "react";
import { Switch } from "@/components/Switch";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const SwitchPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(false);

  const usageCode = `import { Switch } from "@/components/Switch";

<Switch
  label="Email notifications"
  description="Receive weekly activity summaries."
  defaultChecked
/>
<Switch label="Auto-save drafts" variant="success" />
<Switch label="Disabled option" disabled />`;

  const propsData = [
    {
      prop: "checked / defaultChecked",
      type: "boolean",
      default: "false",
      description: "Controlled or initial checked state",
    },
    {
      prop: "onCheckedChange",
      type: "(checked: boolean) => void",
      default: "undefined",
      description: "Callback invoked when toggled",
    },
    {
      prop: "variant",
      type: '"primary" | "success" | "dark"',
      default: '"primary"',
      description: "Track color when checked",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Dimensions of the switch track and thumb",
    },
    {
      prop: "label",
      type: "string",
      default: "undefined",
      description: "Clickable label displayed next to the switch",
    },
    {
      prop: "description",
      type: "string",
      default: "undefined",
      description: "Supporting helper text below the label",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables interaction",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight" style={{ color: "var(--text-color)" }}>
          Switch
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Accessible toggle control for boolean settings and preferences.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="flex flex-col gap-5">
            <Switch
              label="Email notifications"
              description={`Currently ${notifications ? "enabled" : "disabled"}`}
              checked={notifications}
              onCheckedChange={setNotifications}
            />
            <Switch
              label="Auto-save drafts"
              description={`Currently ${autoSave ? "on" : "off"}`}
              variant="success"
              size="lg"
              checked={autoSave}
              onCheckedChange={setAutoSave}
            />
            <Switch label="Disabled switch" disabled defaultChecked />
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

export default SwitchPage;

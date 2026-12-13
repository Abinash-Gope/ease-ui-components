import { useState } from "react";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button/Button";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const AlertPage = () => {
  const [resetKey, setResetKey] = useState(0);

  const usageCode = `import { Alert } from "@/components/Alert";

<Alert variant="info" title="Heads up" description="You can dismiss any alert banner." dismissible />
<Alert variant="success" title="Saved" description="Your workspace settings are updated." />
<Alert variant="warning" title="Expiring soon" description="Your trial ends in 3 days." />
<Alert variant="error" title="Request failed" description="Check your network connection and retry." />`;

  const propsData = [
    {
      prop: "variant",
      type: '"info" | "success" | "warning" | "error" | "dark"',
      default: '"info"',
      description: "Color and semantic icon variant",
    },
    {
      prop: "title",
      type: "React.ReactNode",
      default: "undefined",
      description: "Primary heading inside the alert",
    },
    {
      prop: "description",
      type: "React.ReactNode",
      default: "undefined",
      description: "Supporting message text",
    },
    {
      prop: "dismissible",
      type: "boolean",
      default: "false",
      description: "Shows a close button to dismiss the alert",
    },
    {
      prop: "onDismiss",
      type: "() => void",
      default: "undefined",
      description: "Callback invoked when the alert is dismissed",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"none"',
      description: "GSAP entrance animation on mount",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight" style={{ color: "var(--text-color)" }}>
          Alert
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Displays contextual status banners with optional dismiss action.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div key={resetKey} className="w-full max-w-xl space-y-3">
            <Alert
              variant="info"
              title="Heads up"
              description="Click the close icon to dismiss this alert."
              dismissible
            />
            <Alert
              variant="success"
              title="Saved"
              description="Your workspace settings are updated."
              dismissible
            />
            <Alert
              variant="warning"
              title="Warning"
              description="Review unsaved changes before leaving."
            />
            <Alert
              variant="error"
              title="Error"
              description="Unable to reach the server. Please try again."
            />
            <div className="pt-2 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                hoverAnimation="none"
                onClick={() => setResetKey((k) => k + 1)}
              >
                Reset Dismissed
              </Button>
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

export default AlertPage;

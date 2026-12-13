import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button/Button";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const NavbarPage = () => {
  const [activeTab, setActiveTab] = useState("Home");
  const [clicks, setClicks] = useState(0);

  const makeLinks = () =>
    ["Home", "Docs", "Pricing"].map((label) => ({
      label,
      href: `#${label.toLowerCase()}`,
      active: activeTab === label,
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setActiveTab(label);
      },
    }));

  const usageCode = `import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button/Button";

<Navbar
  logo="EaseUI"
  variant="light"
  animation="fadeIn"
  links={[
    { label: "Home", href: "#home", active: true },
    { label: "Docs", href: "#docs" },
    { label: "Pricing", href: "#pricing" },
  ]}
  actions={<Button size="sm" hoverAnimation="none">Get Started</Button>}
/>`;

  const variantsCode = `<Navbar variant="light" size="sm" logo="Light" links={links} />
<Navbar variant="dark" size="default" logo="Dark" links={links} />
<Navbar variant="primary" size="lg" logo="Primary" links={links} />
<Navbar variant="glass" size="default" logo="Glass" links={links} />`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "dark" | "primary" | "glass"',
      default: '"light"',
      description: "The visual style variant of the navbar",
    },
    {
      prop: "size",
      type: '"sm" | "default" | "lg" | "xl"',
      default: '"default"',
      description: "The height and text size of the navbar",
    },
    {
      prop: "logo",
      type: "React.ReactNode",
      default: '"EaseUI"',
      description: "Brand logo or title displayed on the left",
    },
    {
      prop: "links",
      type: "NavbarLink[]",
      default: "[]",
      description: "Array of navigation links with label, href, and active state",
    },
    {
      prop: "actions",
      type: "React.ReactNode",
      default: "undefined",
      description: "Action elements rendered on the right side",
    },
    {
      prop: "sticky",
      type: "boolean",
      default: "false",
      description: "Pins the navbar to the top on scroll",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"fadeIn"',
      description: "Animation when mounting",
    },
    {
      prop: "hoverAnimation",
      type: '"jiggle" | "scale" | "bounce" | "shadowPulse" | "none"',
      default: '"none"',
      description: "Animation triggered when hovering on navbar",
    },
  ];

  const navLinks = makeLinks();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Navbar
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          Displays a responsive navigation bar with variants, sizes, and GSAP
          animations.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="w-full space-y-3">
            <Navbar
              logo="EaseUI"
              variant="light"
              hoverAnimation="shadowPulse"
              links={navLinks}
              actions={
                <Button
                  size="sm"
                  hoverAnimation="scale"
                  onClick={() => setClicks((c) => c + 1)}
                >
                  {clicks > 0 ? `Clicked (${clicks})` : "Get Started"}
                </Button>
              }
            />
            <p className="text-xs text-center text-gray-600 dark:text-zinc-400">
              Active link: <span className="font-semibold">{activeTab}</span>
            </p>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <ComponentDemo code={variantsCode}>
          <div className="w-full space-y-4">
            <Navbar
              variant="light"
              size="sm"
              logo="Light"
              hoverAnimation="shadowPulse"
              links={navLinks}
            />
            <Navbar
              variant="dark"
              size="default"
              logo="Dark"
              hoverAnimation="shadowPulse"
              links={navLinks}
            />
            <Navbar
              variant="primary"
              size="lg"
              logo="Primary"
              hoverAnimation="shadowPulse"
              links={navLinks}
            />
            <div className="p-4 rounded-md bg-gradient-to-r from-indigo-500 to-purple-600">
              <Navbar
                variant="glass"
                size="default"
                logo="Glass"
                hoverAnimation="shadowPulse"
                links={navLinks}
              />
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

export default NavbarPage;

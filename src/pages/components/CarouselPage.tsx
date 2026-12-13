import { Carousel } from "@/components/Carousel";
import PropsTable from "@/components/Personal/PropsTable";
import ComponentDemo from "../ComponentsDemo";

const CarouselPage = () => {
  const usageCode = `import { Carousel } from "@/components/Carousel";

<Carousel variant="light" size="md" showArrows showDots>
  <div className="h-56 flex items-center justify-center bg-indigo-500 text-white text-2xl font-bold">
    Slide 1: Smooth GSAP Track
  </div>
  <div className="h-56 flex items-center justify-center bg-emerald-500 text-white text-2xl font-bold">
    Slide 2: Arrow & Dot Controls
  </div>
  <div className="h-56 flex items-center justify-center bg-amber-500 text-white text-2xl font-bold">
    Slide 3: Keyboard Navigation
  </div>
</Carousel>`;

  const autoPlayCode = `import { Carousel } from "@/components/Carousel";

<Carousel variant="dark" size="md" autoPlay interval={3000}>
  <div className="h-44 flex items-center justify-center text-lg font-medium">
    Auto-advancing Slide A (pauses on hover)
  </div>
  <div className="h-44 flex items-center justify-center text-lg font-medium">
    Auto-advancing Slide B
  </div>
  <div className="h-44 flex items-center justify-center text-lg font-medium">
    Auto-advancing Slide C
  </div>
</Carousel>`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "dark" | "outline"',
      default: '"light"',
      description: "The visual style variant of the carousel",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg" | "full"',
      default: '"md"',
      description: "The maximum width of the carousel",
    },
    {
      prop: "items",
      type: "React.ReactNode[]",
      default: "undefined",
      description: "Optional slide array (alternative to children)",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "false",
      description: "Automatically advances slides on a timer",
    },
    {
      prop: "interval",
      type: "number",
      default: "4000",
      description: "Autoplay interval in milliseconds",
    },
    {
      prop: "showArrows",
      type: "boolean",
      default: "true",
      description: "Displays previous and next navigation arrows",
    },
    {
      prop: "showDots",
      type: "boolean",
      default: "true",
      description: "Displays slide indicator dots",
    },
    {
      prop: "loop",
      type: "boolean",
      default: "true",
      description: "Wraps around at the first and last slides",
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
      description: "Animation triggered when hovering on element",
    },
    {
      prop: "onSlideChange",
      type: "(index: number) => void",
      default: "undefined",
      description: "Callback invoked when active slide changes",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Carousel
        </p>
        <p className="text-lg text-gray-600 dark:text-zinc-400">
          An interactive slider with GSAP slide transitions, arrow/dot controls,
          keyboard navigation, and autoplay.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <Carousel variant="light" size="md" showArrows showDots>
            <div className="h-56 px-12 flex items-center justify-center bg-indigo-500 text-white text-xl sm:text-2xl font-bold text-center">
              Slide 1: Smooth GSAP Track
            </div>
            <div className="h-56 px-12 flex items-center justify-center bg-emerald-500 text-white text-xl sm:text-2xl font-bold text-center">
              Slide 2: Arrow &amp; Dot Controls
            </div>
            <div className="h-56 px-12 flex items-center justify-center bg-amber-500 text-white text-xl sm:text-2xl font-bold text-center">
              Slide 3: Keyboard Navigation
            </div>
          </Carousel>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Autoplay Dark Variant</h2>
        <ComponentDemo code={autoPlayCode}>
          <Carousel variant="dark" size="md" autoPlay interval={3000}>
            <div className="h-44 flex items-center justify-center text-lg font-medium">
              Auto-advancing Slide A (pauses on hover)
            </div>
            <div className="h-44 flex items-center justify-center text-lg font-medium">
              Auto-advancing Slide B
            </div>
            <div className="h-44 flex items-center justify-center text-lg font-medium">
              Auto-advancing Slide C
            </div>
          </Carousel>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default CarouselPage;

import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";

type Props = {};

const ComponentLayout = ({}: Props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const components = [
    "Button",
    "Card",
    "Modal",
    "Input",
    "Navbar",
    "Carousel",
    "Tooltip",
    "Layout",
    "Accordion",
    "Alert",
    "Badge",
    "Tabs",
    "Switch",
    "Progress",
  ];

  const handleNavigate = (slug: string) => {
    navigate(slug);
    setSidebarOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto flex items-start min-h-[calc(100vh-7rem)] relative">
      {sidebarOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/40 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          w-60 shrink-0 p-6 flex flex-col border-r
          fixed top-16 left-0 h-[calc(100vh-4rem)] z-30 overflow-y-auto
          md:sticky md:top-20 md:h-[calc(100vh-5rem)] md:z-10
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          transition-transform duration-300 ease-in-out
          md:translate-x-0
        `}
        style={{
          backgroundColor: "var(--bg-color)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-md font-bold"
            style={{ color: "var(--text-color)" }}
          >
            Components
          </h2>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 rounded cursor-pointer"
            style={{ color: "var(--muted-color)" }}
          >
            <X size={18} />
          </button>
        </div>

        <ul className="flex flex-col gap-2">
          {components.map((item) => {
            const slug = item.toLowerCase();
            const isActive = location.pathname === `/components/${slug}`;
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => handleNavigate(slug)}
                  className={`w-full text-left cursor-pointer text-sm py-1.5 px-2.5 rounded-md hover:translate-x-1 transition-transform duration-200 ${
                    isActive ? "font-semibold bg-indigo-500/10" : "opacity-70 hover:opacity-100"
                  }`}
                  style={{
                    color: isActive ? "var(--primary-color)" : "var(--text-color)",
                  }}
                >
                  {item}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="flex-1 min-w-0 md:pl-8 p-2 sm:p-6">
        <button
          type="button"
          aria-label="Open components menu"
          className="md:hidden mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-sm cursor-pointer"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--text-color)",
          }}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={18} />
          <span>Components</span>
        </button>

        <Outlet />
      </div>
    </div>
  );
};

export default ComponentLayout;

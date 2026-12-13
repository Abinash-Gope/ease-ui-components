import { useEffect, useRef, useState } from "react";
import { toggleTheme } from "@/features/ThemeSlice";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router";

const COMPONENT_ROUTES = [
  { name: "Button", path: "/components/button", category: "Actions" },
  { name: "Card", path: "/components/card", category: "Display" },
  { name: "Modal", path: "/components/modal", category: "Overlay" },
  { name: "Input", path: "/components/input", category: "Forms" },
  { name: "Navbar", path: "/components/navbar", category: "Navigation" },
  { name: "Carousel", path: "/components/carousel", category: "Media" },
  { name: "Tooltip", path: "/components/tooltip", category: "Overlay" },
  { name: "Layout", path: "/components/layout", category: "Structure" },
  { name: "Accordion", path: "/components/accordion", category: "Display" },
  { name: "Alert", path: "/components/alert", category: "Feedback" },
  { name: "Badge", path: "/components/badge", category: "Display" },
  { name: "Tabs", path: "/components/tabs", category: "Navigation" },
  { name: "Switch", path: "/components/switch", category: "Forms" },
  { name: "Progress", path: "/components/progress", category: "Feedback" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);

  const filteredComponents = COMPONENT_ROUTES.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectComponent = (path: string) => {
    setQuery("");
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  const handleAboutClick = () => {
    setMobileOpen(false);
    navigate("/about");
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && filteredComponents.length > 0) {
      e.preventDefault();
      handleSelectComponent(filteredComponents[0].path);
    } else if (e.key === "Escape") {
      setSearchOpen(false);
    }
  };

  return (
    <header
      className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-color) 88%, transparent)",
        borderColor: "var(--border-color)",
      }}
    >
      <nav className="h-16 max-w-7xl mx-auto flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="font-bold text-2xl tracking-tight cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-500 rounded"
            style={{ color: "var(--text-color)" }}
          >
            EaseUi
          </button>

          <div ref={searchRef} className="relative hidden sm:block">
            <div
              className="flex items-center rounded-lg px-3 py-1.5 border w-64 transition-colors"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-color)",
              }}
            >
              <Search size={16} style={{ color: "var(--muted-color)" }} />
              <input
                type="text"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search components..."
                aria-label="Search components"
                className="ml-2 w-full bg-transparent outline-none text-sm"
                style={{ color: "var(--text-color)" }}
              />
            </div>

            {searchOpen && (
              <div
                className="absolute left-0 right-0 mt-2 rounded-lg border shadow-lg overflow-hidden z-50"
                style={{
                  backgroundColor: "var(--surface-elevated)",
                  borderColor: "var(--border-color)",
                }}
              >
                {filteredComponents.length > 0 ? (
                  <ul className="py-1 max-h-64 overflow-y-auto">
                    {filteredComponents.map((item) => (
                      <li key={item.path}>
                        <button
                          type="button"
                          onClick={() => handleSelectComponent(item.path)}
                          className="w-full px-3 py-2 text-left text-sm flex items-center justify-between hover:bg-indigo-500/10 cursor-pointer transition-colors"
                          style={{ color: "var(--text-color)" }}
                        >
                          <span className="font-medium">{item.name}</span>
                          <span
                            className="text-xs"
                            style={{ color: "var(--muted-color)" }}
                          >
                            {item.category}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p
                    className="px-3 py-2.5 text-sm"
                    style={{ color: "var(--muted-color)" }}
                  >
                    No components found
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          <li>
            <button
              type="button"
              onClick={() => navigate("/components/button")}
              className="cursor-pointer transition-opacity hover:opacity-75"
              style={{
                color: location.pathname.startsWith("/components")
                  ? "var(--primary-color)"
                  : "var(--muted-color)",
              }}
            >
              Components
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={handleAboutClick}
              className="cursor-pointer transition-opacity hover:opacity-75"
              style={{
                color:
                  location.pathname === "/about"
                    ? "var(--primary-color)"
                    : "var(--muted-color)",
              }}
            >
              About
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => navigate("/templates")}
              className="cursor-pointer transition-opacity hover:opacity-75"
              style={{
                color:
                  location.pathname === "/templates"
                    ? "var(--primary-color)"
                    : "var(--muted-color)",
              }}
            >
              Templates
            </button>
          </li>
          <li>
            <button
              type="button"
              aria-label={
                mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              onClick={() => dispatch(toggleTheme())}
              className="cursor-pointer p-2 rounded-full hover:bg-indigo-500/10 transition-colors"
            >
              {mode === "dark" ? (
                <Sun size={18} className="text-amber-400" />
              ) : (
                <Moon size={18} style={{ color: "var(--muted-color)" }} />
              )}
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label={
              mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-full hover:bg-indigo-500/10 cursor-pointer"
          >
            {mode === "dark" ? (
              <Sun size={18} className="text-amber-400" />
            ) : (
              <Moon size={18} style={{ color: "var(--muted-color)" }} />
            )}
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-md hover:bg-indigo-500/10 cursor-pointer"
            style={{ color: "var(--text-color)" }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="md:hidden border-t px-6 py-4 space-y-4"
          style={{
            backgroundColor: "var(--surface-elevated)",
            borderColor: "var(--border-color)",
          }}
        >
          <div
            className="flex items-center rounded-lg px-3 py-2 border"
            style={{
              backgroundColor: "var(--bg-color)",
              borderColor: "var(--border-color)",
            }}
          >
            <Search size={16} style={{ color: "var(--muted-color)" }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Jump to component..."
              className="ml-2 w-full bg-transparent outline-none text-sm"
              style={{ color: "var(--text-color)" }}
            />
          </div>

          {query.trim() && (
            <div className="flex flex-wrap gap-2">
              {filteredComponents.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleSelectComponent(item.path)}
                  className="px-2.5 py-1 text-xs rounded-md border cursor-pointer"
                  style={{
                    borderColor: "var(--border-color)",
                    color: "var(--text-color)",
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-2 text-sm font-medium">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate("/components/button");
              }}
              className="text-left py-1.5 cursor-pointer"
              style={{ color: "var(--text-color)" }}
            >
              Components
            </button>
            <button
              type="button"
              onClick={handleAboutClick}
              className="text-left py-1.5 cursor-pointer"
              style={{ color: "var(--text-color)" }}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate("/templates");
              }}
              className="text-left py-1.5 cursor-pointer"
              style={{ color: "var(--text-color)" }}
            >
              Templates
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

import { useState } from "react";
import { Code, Moon, Sun } from "lucide-react";
import CodeBlock from "@/components/Personal/CodeBlock";

interface ComponentDemoProps {
  children?: React.ReactNode;
  code: string;
  showCode?: boolean;
}

const ComponentDemo = ({ children, code }: ComponentDemoProps) => {
  const [isCodeVisible, setIsCodeVisible] = useState(false);
  const [canvasMode, setCanvasMode] = useState<"auto" | "light" | "dark">("auto");

  const previewBgClass =
    canvasMode === "light"
      ? "bg-gray-100 text-gray-900"
      : canvasMode === "dark"
      ? "bg-zinc-900 text-zinc-100"
      : "bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-zinc-100";

  return (
    <div className="border border-gray-200 dark:border-zinc-800 rounded-lg overflow-hidden shadow-sm transition-colors">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950">
        <span className="text-sm font-medium text-gray-700 dark:text-zinc-300">
          Preview
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            title="Toggle preview background"
            onClick={() =>
              setCanvasMode((prev) =>
                prev === "auto" ? "dark" : prev === "dark" ? "light" : "auto"
              )
            }
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {canvasMode === "dark" ? (
              <Moon size={13} />
            ) : canvasMode === "light" ? (
              <Sun size={13} />
            ) : null}
            <span className="capitalize">{canvasMode}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCodeVisible(!isCodeVisible)}
            className="flex items-center gap-1 px-3 py-1 text-sm bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded transition-colors cursor-pointer"
          >
            <Code size={14} />
            {isCodeVisible ? "Hide Code" : "View Code"}
          </button>
        </div>
      </div>

      <div
        className={`py-20 px-4 flex items-center justify-center transition-colors ${previewBgClass}`}
      >
        {children}
      </div>

      {isCodeVisible && (
        <div className="border-t border-gray-200 dark:border-zinc-800">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  );
};

export default ComponentDemo;

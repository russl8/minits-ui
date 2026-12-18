import { useEffect } from "react";
import { useLoadingContext } from "../context/loadingContext";
import { useCompile } from "../lib/useCompile";

const CompileButton = () => {
  const { isLoading } = useLoadingContext();
  const compile = useCompile();

  // Ctrl/Cmd+Enter outside the editor (the editor registers its own command)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.key === "Enter" && (e.metaKey || e.ctrlKey))) return;
      if ((e.target as HTMLElement | null)?.closest(".monaco-editor")) return;
      e.preventDefault();
      if (!isLoading) compile();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [compile, isLoading]);

  return (
    <button
      onClick={() => compile()}
      disabled={isLoading}
      title="Compile (Ctrl/⌘ + Enter)"
      className="flex items-center gap-2 h-8 px-3 bg-foreground text-background text-sm font-medium
        cursor-pointer hover:bg-white disabled:opacity-50 disabled:cursor-wait"
    >
      Compile
      <kbd className="hidden md:inline font-mono text-xs opacity-50">⌘↵</kbd>
    </button>
  );
};

export default CompileButton;

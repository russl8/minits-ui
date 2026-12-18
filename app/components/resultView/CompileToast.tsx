import { useEffect, useState } from "react";
import { useCompilationResultContext } from "../context/compilationResultContext";
import { useLoadingContext } from "../context/loadingContext";
import { getErrors } from "../lib/types";

const DISMISS_MS = 5000;

interface CompileToastProps {
  // on phones the output lives in another tab, so offer a shortcut to it
  showViewOutput: boolean;
  onViewOutput: () => void;
}

export default function CompileToast({
  showViewOutput,
  onViewOutput,
}: CompileToastProps) {
  const { compilationResult } = useCompilationResultContext();
  const { isLoading, serverStatus } = useLoadingContext();
  const [open, setOpen] = useState(false);

  // reopen whenever a compile starts or a new result arrives
  const [prevResult, setPrevResult] = useState(compilationResult);
  const [prevLoading, setPrevLoading] = useState(isLoading);
  if (compilationResult !== prevResult || isLoading !== prevLoading) {
    setPrevResult(compilationResult);
    setPrevLoading(isLoading);
    if (isLoading || compilationResult) setOpen(true);
  }

  useEffect(() => {
    if (!open || isLoading) return;
    const timer = window.setTimeout(() => setOpen(false), DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [open, isLoading, compilationResult]);

  let dot: string;
  let text: string;
  if (isLoading) {
    dot = "bg-amber-400 animate-pulse";
    text = serverStatus === "waking" ? "Waking up server…" : "Compiling…";
  } else if (compilationResult?.success) {
    dot = "bg-green-500";
    text = "Compiled";
  } else if (compilationResult) {
    dot = "bg-red-500";
    const count = getErrors(compilationResult).length;
    text =
      serverStatus === "down"
        ? "Couldn't reach the server"
        : `${count} error${count === 1 ? "" : "s"}`;
  } else {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed z-50 bottom-12 left-1/2 -translate-x-1/2 lg:left-auto lg:right-4 lg:translate-x-0
        flex items-center gap-3 whitespace-nowrap border border-line bg-panel
        px-3 py-2 text-sm text-foreground transition-opacity duration-200
        ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <span className={`h-1.5 w-1.5 ${dot}`} />
      <span>{text}</span>
      {showViewOutput && !isLoading && (
        <button
          onClick={() => {
            onViewOutput();
            setOpen(false);
          }}
          className="underline underline-offset-2 cursor-pointer hover:text-white"
        >
          view output
        </button>
      )}
      <button
        onClick={() => setOpen(false)}
        title="Dismiss"
        aria-label="Dismiss"
        className="text-muted hover:text-foreground cursor-pointer"
      >
        ×
      </button>
    </div>
  );
}

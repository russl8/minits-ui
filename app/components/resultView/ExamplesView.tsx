import { useMemo, useState } from "react";
import { Example, examples } from "../lib/examples";
import { useCodeContext } from "../context/codeContext";

const ExamplesView = ({ onLoad }: { onLoad?: () => void }) => {
  const { setCode, demoRef } = useCodeContext();
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const rows = useMemo(() => {
    // skip initialExample
    return examples.slice(1);
  }, []);

  function loadSnippet(ex: Example) {
    // stop the typing demo so it doesn't overwrite the loaded example
    if (demoRef.current.active) {
      demoRef.current.cancelled = true;
      demoRef.current.replaced = true;
    }
    setCode(ex.snippet);
    onLoad?.();
  }

  async function copySnippet(ex: Example) {
    try {
      await navigator.clipboard.writeText(ex.snippet);
    } catch {
      // fallback (older browsers)
      const ta = document.createElement("textarea");
      ta.value = ex.snippet;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedName(ex.name);
    window.setTimeout(() => setCopiedName(null), 900);
  }

  if (rows.length === 0) {
    return <p className="text-sm text-muted">No examples.</p>;
  }

  const btn = "text-muted hover:text-foreground cursor-pointer";

  return (
    <div className="space-y-6 text-sm">
      {rows.map((ex) => (
        <section key={ex.name}>
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-foreground">{prettifyName(ex.name)}</span>
            <button
              onClick={() => loadSnippet(ex)}
              title="Replace the editor's code with this example"
              className={btn}
            >
              load
            </button>
            <button onClick={() => copySnippet(ex)} className={btn}>
              {copiedName === ex.name ? "copied" : "copy"}
            </button>
          </div>
          <pre className="font-mono text-xs text-foreground whitespace-pre-wrap break-words bg-panel border border-line p-3">
            {ex.snippet}
          </pre>
        </section>
      ))}
    </div>
  );
};

function prettifyName(name: string) {
  return name
    .replaceAll("_", " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
}

export default ExamplesView;

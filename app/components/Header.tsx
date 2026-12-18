import CompileButton from "./textEditor/CompileButton";
import { useLoadingContext } from "./context/loadingContext";
import { DOCS_URL, REPO_URL } from "./lib/links";

const ServerStatus = () => {
  const { serverStatus } = useLoadingContext();
  const { dot, text } = {
    waking: { dot: "bg-amber-400 animate-pulse", text: "waking up" },
    ready: { dot: "bg-green-500", text: "online" },
    down: { dot: "bg-red-500", text: "offline" },
  }[serverStatus];

  return (
    <span
      className="flex items-center gap-2 text-muted"
      title={`Interpreter ${text}`}
    >
      <span className={`h-1.5 w-1.5 ${dot}`} />
      <span className="hidden sm:inline">{text}</span>
    </span>
  );
};

const linkClass = "text-muted hover:text-foreground";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-3 h-12 px-4 border-b border-line">
      <h1 className="font-mono font-semibold text-foreground">miniTS</h1>

      <div className="flex items-center gap-4 text-sm">
        <ServerStatus />
        <a
          href={DOCS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          docs
        </a>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          github
        </a>
        <CompileButton />
      </div>
    </header>
  );
}

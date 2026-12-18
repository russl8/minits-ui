import { useState } from "react";
import OutputView from "./OutputView";
import ExamplesView from "./ExamplesView";
import GuideView from "./GuideView";
import CompileToast from "./CompileToast";
import TextEditor from "../textEditor/TextEditor";

type Tab = "Code" | "Output" | "Examples" | "Guide";

const ResultView = ({ isSmall }: { isSmall: boolean }) => {
  const [tab, setTab] = useState<Tab>(isSmall ? "Code" : "Output");
  const tabs: Tab[] = isSmall
    ? ["Code", "Output", "Examples", "Guide"]
    : ["Output", "Examples", "Guide"];

  return (
    <div className="flex flex-col h-full w-full min-w-0">
      <nav className="flex shrink-0 border-b border-line text-sm">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-9 px-4 -mb-px border-b cursor-pointer ${
              tab === t
                ? "border-foreground text-foreground"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <div
        className={`flex-1 min-h-0 ${
          tab === "Code" ? "" : "overflow-y-auto p-4"
        }`}
      >
        {tab === "Code" && <TextEditor />}
        {tab === "Output" && <OutputView />}
        {tab === "Examples" && (
          // on phones the editor is a separate tab, so jump to it after loading
          <ExamplesView onLoad={() => isSmall && setTab("Code")} />
        )}
        {tab === "Guide" && <GuideView />}
      </div>

      <CompileToast
        showViewOutput={isSmall && tab !== "Output"}
        onViewOutput={() => setTab("Output")}
      />
    </div>
  );
};

export default ResultView;

import { Editor } from "@monaco-editor/react";
import { useEffect, useRef } from "react";
import { useCodeContext } from "../context/codeContext";
import { useCompile } from "../lib/useCompile";

const TextEditor = () => {
  const { code, setCode, demoRef } = useCodeContext();
  const compile = useCompile();
  // monaco commands are registered once, so keep the latest compile in a ref
  const compileRef = useRef(compile);
  useEffect(() => {
    compileRef.current = compile;
  }, [compile]);

  return (
    <div className="h-full w-full">
      <Editor
        beforeMount={(monaco) => {
          // grayscale syntax colors
          monaco.editor.defineTheme("minits-mono", {
            base: "vs-dark",
            inherit: true,
            rules: [
              { token: "", foreground: "d4d4d4" },
              { token: "keyword", foreground: "ffffff", fontStyle: "bold" },
              { token: "type", foreground: "ffffff" },
              { token: "type.identifier", foreground: "e5e5e5" },
              { token: "identifier", foreground: "d4d4d4" },
              { token: "number", foreground: "a3a3a3" },
              { token: "string", foreground: "a3a3a3" },
              { token: "delimiter", foreground: "8a8a8a" },
              { token: "comment", foreground: "5c5c5c", fontStyle: "italic" },
            ],
            colors: {
              "editor.background": "#0a0a0a",
              "editor.foreground": "#d4d4d4",
              "editor.lineHighlightBackground": "#141414",
              "editor.lineHighlightBorder": "#141414",
              "editor.selectionBackground": "#3a3a3a",
              "editor.inactiveSelectionBackground": "#262626",
              "editorCursor.foreground": "#ffffff",
              "editorLineNumber.foreground": "#4a4a4a",
              "editorLineNumber.activeForeground": "#a3a3a3",
              "editorIndentGuide.background1": "#1f1f1f",
              "editorIndentGuide.activeBackground1": "#333333",
              "editorBracketMatch.background": "#262626",
              "editorBracketMatch.border": "#4a4a4a",
              "editorBracketHighlight.foreground1": "#a3a3a3",
              "editorBracketHighlight.foreground2": "#a3a3a3",
              "editorBracketHighlight.foreground3": "#a3a3a3",
              "scrollbarSlider.background": "#26262699",
              "scrollbarSlider.hoverBackground": "#333333",
              "scrollbarSlider.activeBackground": "#404040",
            },
          });
        }}
        onMount={(editor, monaco) => {
          // tighter gutter and smaller text on phones
          if (window.matchMedia("(max-width: 1023px)").matches) {
            editor.updateOptions({
              fontSize: 13,
              lineNumbersMinChars: 2,
              lineDecorationsWidth: 4,
              folding: false,
            });
          }

          // any interaction skips the typing demo
          const cancelDemo = () => {
            if (demoRef.current.active) demoRef.current.cancelled = true;
          };
          editor.onKeyDown(cancelDemo);
          editor.onMouseDown(cancelDemo);
          editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () =>
            compileRef.current()
          );
        }}
        theme="minits-mono"
        height="100%"
        language="typescript"
        options={{
          minimap: { enabled: false },
          renderValidationDecorations: "off",
          scrollBeyondLastLine: false,
          fontSize: 15,
          lineNumbers: "on",
          wordWrap: "on",
          padding: { top: 12 },
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          renderLineHighlight: "line",
        }}
        value={code}
        onChange={(v) => setCode(v ?? "")}
      />
    </div>
  );
};

export default TextEditor;

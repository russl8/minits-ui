import React from "react";
import { CompilationResult } from "../lib/types";

interface OutputViewSuccessProps {
  result: CompilationResult;
}

type MiniTSValueObj = {
  type?: string;
  value?: any;
};

export default function OutputViewSuccess({ result }: OutputViewSuccessProps) {
  if (!result?.success) return null;

  return (
    <div className="font-mono text-sm space-y-5">
      {(result.classes ?? []).map((cls: any) => (
        <section key={cls.className}>
          <div className="mb-1">
            <span className="text-muted">class </span>
            <span className="text-foreground font-semibold">{cls.className}</span>
          </div>

          {cls.evaluatedVars && Object.keys(cls.evaluatedVars).length > 0 ? (
            <table className="w-full">
              <tbody>
                {Object.entries(cls.evaluatedVars).map(
                  ([varName, valueObj]: any) => (
                    <tr key={varName} className="align-top">
                      <td className="w-px pl-4 pr-3 py-0.5 whitespace-nowrap">
                        {varName}
                      </td>
                      <td className="pr-3 py-0.5 break-all">
                        <span className="text-muted">= </span>
                        {formatValue(valueObj as MiniTSValueObj)}
                      </td>
                      <td className="w-px py-0.5 text-right text-muted whitespace-nowrap">
                        {formatType(valueObj?.type)}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          ) : (
            <div className="pl-4 text-muted">no variables</div>
          )}
        </section>
      ))}
    </div>
  );
}

// INT -> int, LIST_CHAR -> list[char]
function formatType(t: unknown): string {
  if (typeof t !== "string") return "";
  if (t.startsWith("LIST_")) return `list[${t.slice(5).toLowerCase()}]`;
  return t.toLowerCase();
}

function formatValue(valueObj: MiniTSValueObj): string {
  const t = valueObj?.type;
  const v = valueObj?.value;

  // Handle LIST_* where value looks like { items: [{ val: ... }, ...] }
  const items = v?.items;
  const isListType = typeof t === "string" && t.startsWith("LIST_");
  const hasItemsArray = Array.isArray(items);

  if (isListType && hasItemsArray) {
    const vals = items.map((it: any) => it?.val);

    // LIST_CHAR: join into a string
    if (t === "LIST_CHAR") {
      return `"${vals.map((x: any) => String(x ?? "")).join("")}"`;
    }

    // LIST_BOOL / LIST_INT: show array-like
    return `[${vals.map((x: any) => String(x)).join(", ")}]`;
  }

  if (v === null || v === undefined) return "null";
  if (typeof v === "string") return v; // already a string
  if (typeof v === "number" || typeof v === "boolean") return String(v);

  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

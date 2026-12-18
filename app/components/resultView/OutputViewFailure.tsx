import React, { useMemo } from "react";
import { CompilationResult, getErrors } from "../lib/types";
import { parseCompilerError } from "./utils";

interface OutputViewFailureProps {
  result: CompilationResult;
}

export default function OutputViewFailure({ result }: OutputViewFailureProps) {
  const errors = getErrors(result);

  const parsed = useMemo(() => {
    const rows = errors.map(parseCompilerError);

    rows.sort((a, b) => {
      const la = a.line ?? Number.POSITIVE_INFINITY;
      const lb = b.line ?? Number.POSITIVE_INFINITY;
      if (la !== lb) return la - lb;

      const ca = a.col ?? Number.POSITIVE_INFINITY;
      const cb = b.col ?? Number.POSITIVE_INFINITY;
      if (ca !== cb) return ca - cb;

      return a.message.localeCompare(b.message);
    });

    return rows;
  }, [errors]);

  if (!result || result.success) return null;

  return (
    <div className="text-sm">
      <p className="mb-3 text-red-400">
        {parsed.length} error{parsed.length === 1 ? "" : "s"}
      </p>

      <table className="w-full table-fixed font-mono">
        <thead className="text-muted text-xs">
          <tr className="border-b border-line">
            <th className="text-left font-normal w-12 pb-1">line</th>
            <th className="text-left font-normal w-12 pb-1">col</th>
            <th className="text-left font-normal pb-1">message</th>
          </tr>
        </thead>

        <tbody>
          {parsed.map((e, idx) => (
            <tr
              key={`${e.line ?? "?"}:${e.col ?? "?"}:${idx}`}
              className="align-top border-b border-line"
            >
              <td className="text-muted py-1.5">{e.line ?? "-"}</td>
              <td className="text-muted py-1.5">{e.col ?? "-"}</td>
              <td className="py-1.5 whitespace-normal break-words">
                {e.message}
              </td>
            </tr>
          ))}

          {parsed.length === 0 && (
            <tr>
              <td colSpan={3} className="text-muted py-1.5">
                No errors returned.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

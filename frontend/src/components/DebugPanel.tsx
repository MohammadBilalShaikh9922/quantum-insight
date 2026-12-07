
"use client";

export default function DebugPanel({
  result,
  onApplyFix,
}: {
  result: any;
  onApplyFix?: (code: string) => void;
}) {
  if (!result) return null;

  const suggestedFix = result.suggested_fix;

  const panelStyle = {
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    boxSizing: "border-box" as const,
  };

  const cardStyle = {
    ...panelStyle,
    padding: "20px",
  };

  return (
    <div
      className="card w-full min-w-0 max-w-full overflow-hidden space-y-4"
      style={cardStyle}
    >
      {/* Debug Result Header */}
      <h3 className="max-w-full break-words font-bold text-cyan-500">
        Debug result
      </h3>

      {/* Error Type */}
      <div className="w-full min-w-0 max-w-full break-words [overflow-wrap:anywhere]">
        <b>Type:</b>{" "}
        {result.error?.type || "Unknown"}
      </div>

      {/* Diagnosis */}
      <div className="w-full min-w-0 max-w-full break-words leading-7 [overflow-wrap:anywhere]">
        <b>Diagnosis:</b>{" "}
        {result.diagnosis || "No diagnosis available."}
      </div>

      {/* Suggestions */}
      {result.suggestions?.length > 0 && (
        <ul className="w-full min-w-0 max-w-full list-disc space-y-2 pl-5">
          {result.suggestions.map((x: string, i: number) => (
            <li
              key={i}
              className="min-w-0 max-w-full break-words leading-6 [overflow-wrap:anywhere]"
            >
              {x}
            </li>
          ))}
        </ul>
      )}

      {/* Verification Status */}
      <div className="w-full min-w-0 max-w-full break-words">
        <b>Verified:</b>{" "}
        <span
          className={
            result.verified
              ? "text-emerald-500"
              : "text-red-500"
          }
        >
          {String(result.verified)}
        </span>
      </div>

      {/* Patch Information */}
      {result.changed !== undefined && (
        <div className="w-full min-w-0 max-w-full space-y-4 border-t border-slate-300/40 pt-4">

          {/* Automatic Fix Status */}
          <div className="min-w-0 max-w-full break-words">
            <b>Automatic fix:</b>{" "}
            <span
              className={
                result.changed
                  ? "text-amber-500"
                  : "text-slate-500"
              }
            >
              {result.changed ? "Applied" : "Not applied"}
            </span>
          </div>

          {/* Patch Note */}
          {result.note && (
            <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-300/40 bg-slate-500/5 p-3 text-sm leading-6 text-slate-600 dark:text-slate-300 box-border">
              <b className="text-slate-800 dark:text-slate-200">
                Patch note:
              </b>{" "}
              <span className="break-words [overflow-wrap:anywhere]">
                {result.note}
              </span>
            </div>
          )}

          {/* Suggested Fix */}
          {suggestedFix?.code && (
            <div className="w-full min-w-0 max-w-full space-y-3">

              <div className="w-full min-w-0 max-w-full">
                <p className="mb-2 break-words text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                  Suggested Fix
                </p>

                {/* Suggested Code */}
                <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-cyan-400/20 bg-slate-100 dark:bg-slate-950">
                  <pre
                    className="block w-full min-w-0 max-w-full overflow-x-auto p-4 text-sm leading-6 text-slate-800 dark:text-slate-200"
                    style={{ overscrollBehaviorX: "contain" }}
                  >
                    <code className="whitespace-pre">
                      {suggestedFix.code}
                    </code>
                  </pre>
                </div>
              </div>

              {/* Suggestion Details */}
              <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-sm leading-6 text-amber-700 dark:text-amber-200/80 box-border">

                <p className="break-words [overflow-wrap:anywhere]">
                  <b>Suggested change:</b>{" "}
                  Qubit {suggestedFix.invalid_qubit}{" "}
                  → Qubit {suggestedFix.suggested_qubit}
                </p>

                <p className="mt-2 break-words [overflow-wrap:anywhere]">
                  <b>Gate:</b>{" "}
                  {suggestedFix.gate}
                </p>

                <p className="mt-2 break-words [overflow-wrap:anywhere]">
                  <b>Line:</b>{" "}
                  {suggestedFix.line}
                </p>

                {suggestedFix.warning && (
                  <p className="mt-2 break-words [overflow-wrap:anywhere]">
                    ⚠ {suggestedFix.warning}
                  </p>
                )}
              </div>

              {/* Apply Suggested Fix */}
              {onApplyFix && (
                <button
                  type="button"
                  className="btn btn-primary w-full min-w-0 max-w-full"
                  onClick={() => onApplyFix(suggestedFix.code)}
                >
                  Apply Suggested Fix
                </button>
              )}
            </div>
          )}

          {/* Automatically Fixed Code */}
          {result.changed && result.fixed_code && (
            <div className="w-full min-w-0 max-w-full">

              <p className="mb-2 break-words text-xs font-bold uppercase tracking-wider text-slate-500">
                Fixed code
              </p>

              <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-300/40 bg-slate-100 dark:bg-slate-950">
                <pre
                  className="block w-full min-w-0 max-w-full overflow-x-auto p-4 text-sm leading-6 text-slate-800 dark:text-slate-200"
                  style={{ overscrollBehaviorX: "contain" }}
                >
                  <code className="whitespace-pre">
                    {result.fixed_code}
                  </code>
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


"use client";

import { useState } from "react";

export default function OptimizationPanel({
  data,
}: {
  data: any;
}) {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const optimizedCode = data.optimized_code || "";

  const original = data.original || {};
  const optimized = data.optimized || {};
  const improvement = data.improvement || {};

  const copyOptimizedCode = async () => {
    if (!optimizedCode) return;

    try {
      await navigator.clipboard.writeText(optimizedCode);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const metrics = [
    [
      "Gates",
      original.gate_count ?? 0,
      optimized.gate_count ?? 0,
      improvement.gate_reduction_percent ?? 0,
    ],
    [
      "Depth",
      original.depth ?? 0,
      optimized.depth ?? 0,
      improvement.depth_reduction_percent ?? 0,
    ],
    [
      "2Q Gates",
      original.two_qubit_gates ?? 0,
      optimized.two_qubit_gates ?? 0,
      improvement.two_qubit_reduction_percent ?? 0,
    ],
  ];

  return (
    <div className="w-full min-w-0 max-w-full space-y-6 overflow-x-clip box-border">

      {/* Before vs After */}
      <div className="card w-full min-w-0 max-w-full overflow-hidden box-border">

        <h3 className="mb-4 break-words font-bold text-cyan-600 dark:text-cyan-400">
          Before vs After
        </h3>

        <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

          {metrics.map(([name, a, b, p]: any) => (
            <div
              key={name}
              className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-950 box-border"
            >
              <div className="break-words text-sm text-slate-500 dark:text-slate-400">
                {name}
              </div>

              <div className="mt-2 flex min-w-0 max-w-full flex-wrap items-center gap-2 text-lg font-semibold text-slate-800 dark:text-white">
                <span>{a}</span>
                <span className="text-cyan-600 dark:text-cyan-400">→</span>
                <span>{b}</span>
              </div>

              <div className="mt-2 break-words text-sm text-cyan-600 dark:text-cyan-400">
                ↓ {p}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optimization Status */}
      <div className="card w-full min-w-0 max-w-full overflow-hidden box-border">

        <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div className="min-w-0 max-w-full flex-1">

            <h3 className="break-words font-bold text-slate-900 dark:text-white">
              Optimization result
            </h3>

            <p className="mt-1 max-w-full break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
              The optimized circuit was generated from the
              supported static circuit representation.
            </p>
          </div>

          <div
            className={`inline-flex w-fit max-w-full shrink-0 items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${
              data.optimization_applied
                ? "bg-cyan-400/10 text-cyan-600 dark:text-cyan-400"
                : "bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            }`}
          >
            <span className="break-words">
              {data.optimization_applied
                ? "Optimization applied"
                : "No optimization applied"}
            </span>
          </div>
        </div>
      </div>

      {/* Optimized Qiskit Code */}
      {optimizedCode && (
        <div className="card w-full min-w-0 max-w-full overflow-hidden box-border">

          <div className="mb-4 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div className="min-w-0 max-w-full flex-1">

              <h3 className="break-words font-bold text-cyan-600 dark:text-cyan-400">
                Optimized Qiskit Code
              </h3>

              <p className="mt-1 max-w-full break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
                Generated Qiskit code after applying the
                optimization rules.
              </p>
            </div>

            <button
              type="button"
              onClick={copyOptimizedCode}
              className="w-full max-w-full shrink-0 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-600 transition hover:bg-cyan-400/20 dark:text-cyan-400 sm:w-auto"
            >
              {copied
                ? "✓ Copied"
                : "Copy optimized code"}
            </button>
          </div>

          {/* Code container */}
          <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">

            {/* Code header */}
            <div className="flex min-w-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">

              <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-slate-500">
                Python
              </span>

              <span className="min-w-0 break-words text-right text-xs text-slate-500">
                Optimized circuit
              </span>
            </div>

            {/* Horizontally scrollable code */}
            <pre className="block w-full min-w-0 max-w-full overflow-x-auto p-4 text-sm leading-6 text-slate-800 dark:text-slate-200 sm:p-5">
              <code className="block w-max min-w-full whitespace-pre">
                {optimizedCode}
              </code>
            </pre>
          </div>
        </div>
      )}

      {/* Optimization Summary */}
      <div className="card w-full min-w-0 max-w-full overflow-hidden box-border">

        <h3 className="mb-4 break-words font-bold text-slate-900 dark:text-white">
          Optimization summary
        </h3>

        <div className="w-full min-w-0 max-w-full space-y-3 text-sm">

          {/* Gate Reduction */}
          <div className="flex min-w-0 flex-col gap-1 border-b border-slate-200 pb-3 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <span className="min-w-0 break-words text-slate-500 dark:text-slate-400">
              Gate reduction
            </span>

            <span className="shrink-0 font-medium text-cyan-600 dark:text-cyan-400">
              {improvement.gate_reduction_percent ?? 0}%
            </span>
          </div>

          {/* Depth Reduction */}
          <div className="flex min-w-0 flex-col gap-1 border-b border-slate-200 pb-3 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <span className="min-w-0 break-words text-slate-500 dark:text-slate-400">
              Depth reduction
            </span>

            <span className="shrink-0 font-medium text-cyan-600 dark:text-cyan-400">
              {improvement.depth_reduction_percent ?? 0}%
            </span>
          </div>

          {/* Two-Qubit Gate Reduction */}
          <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <span className="min-w-0 break-words text-slate-500 dark:text-slate-400">
              Two-qubit gate reduction
            </span>

            <span className="shrink-0 font-medium text-cyan-600 dark:text-cyan-400">
              {improvement.two_qubit_reduction_percent ?? 0}%
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}

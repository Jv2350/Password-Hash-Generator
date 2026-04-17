function ResultCard({ title, value, mono = false }) {
  return (
    <article className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/80">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{title}</p>
      <pre className={`overflow-x-auto whitespace-pre-wrap break-words text-sm ${mono ? 'font-mono' : ''}`}>
        {String(value)}
      </pre>
    </article>
  )
}

export function ResultPanel({ result, error, selectedAlgorithm }) {
  return (
    <section className="rounded-[1.5rem] border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-300">
            Result
          </p>
          <h2 className="mt-2 text-lg font-black tracking-tight text-slate-950 dark:text-white">
            {selectedAlgorithm.name}
          </h2>
        </div>
        {result ? (
          <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            Time: {result.elapsedMs} ms
          </div>
        ) : null}
      </div>

      {error ? (
        <div className="rounded-[1.5rem] border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      ) : null}

      {result ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <ResultCard title="Result" value={typeof result.result === 'boolean' ? (result.result ? 'Verification succeeded' : 'Verification failed') : result.result} mono />
          <ResultCard title="Explanation" value={result.explanation} />
          {result.details ? <ResultCard title="Technical Details" value={JSON.stringify(result.details, null, 2)} mono /> : null}
          {result.mappingTable ? <ResultCard title="Mapping Table" value={JSON.stringify(result.mappingTable, null, 2)} mono /> : null}
        </div>
      ) : (
        <div className="rounded-[1.25rem] border border-dashed border-slate-300 px-5 py-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          Your output will appear here after you run an action.
        </div>
      )}
    </section>
  )
}

function MetaPill({ label, value, tone = 'slate' }) {
  const tones = {
    slate: 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
    red: 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200',
    amber: 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200',
    emerald: 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200',
  }

  return (
    <div className={`rounded-full border px-3 py-2 text-sm font-semibold ${tones[tone]}`}>
      {label}: {value}
    </div>
  )
}

export function EducationPanel({ selectedAlgorithm, compact = false, summaryOnly = false }) {
  const securityTone =
    selectedAlgorithm.securityLevel === 'High'
      ? 'emerald'
      : selectedAlgorithm.securityLevel === 'Medium'
        ? 'amber'
        : 'red'

  const containerClassName = summaryOnly
    ? 'rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85'
    : compact
      ? 'rounded-[1.25rem] border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40'
      : 'rounded-[2rem] border border-slate-800/10 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80'

  return (
    <section className={containerClassName}>
      {!summaryOnly ? (
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-300">
            Learn About This Algorithm
          </p>
          <h2 className="mt-2 text-xl font-black tracking-tight text-slate-950 dark:text-white">
            Security profile for {selectedAlgorithm.name}
          </h2>
        </div>
      ) : (
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-300">
            Quick Summary
          </p>
          <h2 className="mt-2 text-lg font-black tracking-tight text-slate-950 dark:text-white">
            {selectedAlgorithm.name}
          </h2>
        </div>
      )}

      <div className="mb-5 flex flex-wrap gap-3">
        <MetaPill label="Type" value={selectedAlgorithm.type} />
        <MetaPill label="Reversible" value={selectedAlgorithm.reversible ? 'Yes' : 'No'} />
        <MetaPill label="Security" value={selectedAlgorithm.securityLevel} tone={securityTone} />
        <MetaPill label="Category" value={selectedAlgorithm.category} />
      </div>

      <div className={`grid gap-4 ${summaryOnly ? 'grid-cols-1' : 'lg:grid-cols-3'}`}>
        <article className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/80">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">What it does</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{selectedAlgorithm.description}</p>
        </article>
        {!summaryOnly ? (
          <article className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/80">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Speed vs security</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{selectedAlgorithm.speedVsSecurity}</p>
          </article>
        ) : null}
        {!summaryOnly ? (
          <article className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/80">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Real-world usage</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{selectedAlgorithm.realWorldUsage}</p>
          </article>
        ) : null}
      </div>
      {summaryOnly ? (
        <div className="mt-4 rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/80">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Speed vs security</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {selectedAlgorithm.speedVsSecurity}
          </p>
        </div>
      ) : null}
    </section>
  )
}

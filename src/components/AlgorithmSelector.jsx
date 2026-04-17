export function AlgorithmSelector({ algorithms, selectedAlgorithmId, onChange, selectedAlgorithm }) {
  const sections = algorithms.reduce((grouped, algorithm) => {
    grouped[algorithm.section] = grouped[algorithm.section] || []
    grouped[algorithm.section].push(algorithm)
    return grouped
  }, {})

  return (
    <section className="rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-300">
              Choose Algorithm
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Pick a category first, then choose the exact technique you want to explore.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {Object.entries(sections).map(([section, sectionAlgorithms]) => {
              const isActive = sectionAlgorithms.some((algorithm) => algorithm.id === selectedAlgorithmId)

              return (
                <button
                  key={section}
                  type="button"
                  onClick={() => onChange(sectionAlgorithms[0].id)}
                  className={`rounded-[1.25rem] border px-4 py-3 text-left transition ${
                    isActive
                      ? 'border-cyan-500 bg-cyan-50 text-slate-950 dark:border-cyan-400 dark:bg-cyan-400/10 dark:text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-900'
                  }`}
                >
                  <p className="text-sm font-bold">{section}</p>
                  <p className="mt-1 text-xs opacity-75">{sectionAlgorithms.length} algorithms</p>
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Selected technique
          </label>
          <select
            value={selectedAlgorithmId}
            onChange={(event) => onChange(event.target.value)}
            className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {Object.entries(sections).map(([section, sectionAlgorithms]) => (
              <optgroup key={section} label={section}>
                {sectionAlgorithms.map((algorithm) => (
                  <option key={algorithm.id} value={algorithm.id}>
                    {algorithm.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="font-semibold text-slate-900 dark:text-slate-100">{selectedAlgorithm.name}</p>
            <p className="mt-1 text-slate-500 dark:text-slate-400">{selectedAlgorithm.type} • {selectedAlgorithm.securityLevel} security</p>
          </div>
        </div>
      </div>
    </section>
  )
}

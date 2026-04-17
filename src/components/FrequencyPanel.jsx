export function FrequencyPanel({ result, selectedAlgorithm }) {
  const analysis = result?.frequencyAnalysis || []
  const bruteForce = result?.bruteForce || []

  return (
    <section className="rounded-[2rem] border border-slate-800/10 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">
          Weak Cipher Analysis
        </p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
          Frequency patterns and attack simulation
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/80">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
            Frequency Analysis
          </p>
          {analysis.length ? (
            <div className="space-y-3">
              {analysis.slice(0, 8).map((item) => (
                <div key={item.letter}>
                  <div className="mb-1 flex items-center justify-between text-sm text-slate-700 dark:text-slate-300">
                    <span>{item.letter}</span>
                    <span>{item.count} ({item.percentage}%)</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-cyan-500" style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Run any algorithm to inspect its letter distribution.
            </p>
          )}
        </article>

        <article className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/80">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
            Caesar Brute Force
          </p>
          {selectedAlgorithm.id === 'caesar' && bruteForce.length ? (
            <div className="max-h-72 space-y-2 overflow-y-auto text-sm">
              {bruteForce.slice(0, 8).map((guess) => (
                <div key={guess.shift} className="rounded-2xl border border-slate-200 px-3 py-2 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Shift {guess.shift}:</span>{' '}
                  <span className="text-slate-600 dark:text-slate-300">{guess.guess}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Caesar mode includes a built-in brute-force preview to show why fixed-shift ciphers are weak.
            </p>
          )}
        </article>
      </div>
    </section>
  )
}


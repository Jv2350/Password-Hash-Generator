export function VisualizationPanel({ result }) {
  const steps = result?.steps || []

  return (
    <section className="rounded-[2rem] border border-slate-800/10 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">
          Visualization
        </p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
          Step-by-step learning view
        </h2>
      </div>

      {steps.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <article
              key={`${step.title}-${index}`}
              className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/80"
            >
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">{step.title}</h3>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-700 dark:text-slate-300">
                {step.detail}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[1.5rem] border border-dashed border-slate-300 px-5 py-8 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          Algorithms like Rail Fence, Playfair, and the block/stream demos will surface their intermediate steps here.
        </div>
      )}
    </section>
  )
}


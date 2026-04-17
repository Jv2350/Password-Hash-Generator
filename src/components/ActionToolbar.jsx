function ActionButton({ label, onClick, disabled, tone = 'primary' }) {
  const tones = {
    primary:
      'border-cyan-400/40 bg-cyan-500 text-slate-950 hover:bg-cyan-400',
    secondary:
      'border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900',
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-xl border px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]}`}
    >
      {label}
    </button>
  )
}

export function ActionToolbar({ selectedAlgorithm, isBusy, onRunAction, onExportJson }) {
  const actions = selectedAlgorithm.actions || []
  const primaryLabel = actions.includes('hash') ? 'Hash password' : 'Encrypt text'

  return (
    <section className="rounded-[1.5rem] border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Run Action</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {selectedAlgorithm.type === 'Hash'
              ? 'Create a stored hash or verify a password candidate.'
              : 'Encrypt or decrypt with the selected algorithm.'}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {actions.includes('encrypt') ? (
          <ActionButton label={isBusy ? 'Working...' : primaryLabel} onClick={() => onRunAction('encrypt')} disabled={isBusy} />
        ) : null}
        {actions.includes('decrypt') ? (
          <ActionButton label={isBusy ? 'Working...' : 'Decrypt'} onClick={() => onRunAction('decrypt')} disabled={isBusy} tone="secondary" />
        ) : null}
        {actions.includes('hash') ? (
          <ActionButton label={isBusy ? 'Working...' : primaryLabel} onClick={() => onRunAction('hash')} disabled={isBusy} />
        ) : null}
        {actions.includes('verify') ? (
          <ActionButton label={isBusy ? 'Working...' : 'Verify password'} onClick={() => onRunAction('verify')} disabled={isBusy} tone="secondary" />
        ) : null}
        <ActionButton label="Export JSON" onClick={onExportJson} disabled={isBusy} tone="secondary" />
      </div>
    </section>
  )
}

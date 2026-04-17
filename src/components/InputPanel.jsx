function FieldLabel({ children }) {
  return <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{children}</p>
}

export function InputPanel({
  selectedAlgorithm,
  input,
  verifyInput,
  options,
  onInputChange,
  onVerifyInputChange,
  onOptionChange,
}) {
  return (
    <section className="rounded-[1.5rem] border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
      <div className="grid gap-5 xl:grid-cols-[1.55fr,0.95fr]">
        <div>
          <FieldLabel>{selectedAlgorithm.inputKind === 'password' ? 'Password or Input' : 'Plaintext or Ciphertext'}</FieldLabel>
          <textarea
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            rows={11}
            className="w-full rounded-[1.25rem] border border-slate-300 bg-white px-4 py-4 font-mono text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            placeholder="Enter plaintext, ciphertext, or a password to explore the selected algorithm."
          />
        </div>

        <div className="space-y-4">
          <div>
            <FieldLabel>Required Settings</FieldLabel>
            <div className="grid gap-3">
              {(selectedAlgorithm.options || []).map((option) => {
                const sharedClassName =
                  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'

                return (
                  <label key={option.name} className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                      {option.label}
                    </span>
                    {option.type === 'textarea' ? (
                      <textarea
                        rows={5}
                        value={options[option.name] ?? ''}
                        onChange={(event) => onOptionChange(option.name, event.target.value)}
                        className={sharedClassName}
                      />
                    ) : (
                      <input
                        type={option.type === 'number' ? 'number' : 'text'}
                        min={option.min}
                        max={option.max}
                        value={options[option.name] ?? ''}
                        onChange={(event) =>
                          onOptionChange(
                            option.name,
                            option.type === 'number' ? Number(event.target.value) : event.target.value,
                          )
                        }
                        className={sharedClassName}
                      />
                    )}
                  </label>
                )
              })}
            </div>
          </div>

          {!selectedAlgorithm.options?.length ? (
            <div className="rounded-[1.25rem] border border-dashed border-slate-300 px-4 py-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
              This algorithm does not need extra settings before you run it.
            </div>
          ) : null}

          {selectedAlgorithm.type === 'Hash' ? (
            <div>
              <FieldLabel>Verification Candidate</FieldLabel>
              <textarea
                value={verifyInput}
                onChange={(event) => onVerifyInputChange(event.target.value)}
                rows={4}
                className="w-full rounded-[1.25rem] border border-slate-300 bg-white px-4 py-4 font-mono text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                placeholder="Enter a password candidate to test with Verify."
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

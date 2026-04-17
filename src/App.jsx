import { useState } from 'react'
import { ActionToolbar } from './components/ActionToolbar.jsx'
import { AlgorithmSelector } from './components/AlgorithmSelector.jsx'
import { EducationPanel } from './components/EducationPanel.jsx'
import { FrequencyPanel } from './components/FrequencyPanel.jsx'
import { Header } from './components/Header.jsx'
import { InputPanel } from './components/InputPanel.jsx'
import { ResultPanel } from './components/ResultPanel.jsx'
import { VisualizationPanel } from './components/VisualizationPanel.jsx'
import { useCryptoWorkbench } from './hooks/useCryptoWorkbench.js'

function App() {
  const [activeTab, setActiveTab] = useState('learn')
  const {
    algorithms,
    selectedAlgorithm,
    selectedAlgorithmId,
    input,
    verifyInput,
    options,
    result,
    isBusy,
    error,
    isDarkMode,
    setInput,
    setVerifyInput,
    setIsDarkMode,
    handleAlgorithmChange,
    updateOption,
    runAction,
    exportJson,
  } = useCryptoWorkbench()

  return (
    <main className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
        <Header isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode((current) => !current)} />

        <AlgorithmSelector
          algorithms={algorithms}
          selectedAlgorithmId={selectedAlgorithmId}
          onChange={handleAlgorithmChange}
          selectedAlgorithm={selectedAlgorithm}
        />

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr),360px]">
          <div className="space-y-5">
            <div className="rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-300">
                    Main Workspace
                  </p>
                  <h2 className="mt-2 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                    {selectedAlgorithm.name}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {selectedAlgorithm.description}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{selectedAlgorithm.section}</p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">{selectedAlgorithm.category}</p>
                </div>
              </div>

              <InputPanel
                selectedAlgorithm={selectedAlgorithm}
                input={input}
                verifyInput={verifyInput}
                options={options}
                onInputChange={setInput}
                onVerifyInputChange={setVerifyInput}
                onOptionChange={updateOption}
              />
              <div className="mt-4">
                <ActionToolbar
                  selectedAlgorithm={selectedAlgorithm}
                  isBusy={isBusy}
                  onRunAction={runAction}
                  onExportJson={exportJson}
                />
              </div>
              <div className="mt-4">
                <ResultPanel result={result} error={error} selectedAlgorithm={selectedAlgorithm} />
              </div>
            </div>

            <section className="rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'learn', label: 'Learn View' },
                  { id: 'steps', label: 'Steps' },
                  { id: 'analysis', label: 'Analysis' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? 'bg-slate-950 text-white dark:bg-cyan-400 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                {activeTab === 'learn' ? <EducationPanel selectedAlgorithm={selectedAlgorithm} compact /> : null}
                {activeTab === 'steps' ? <VisualizationPanel result={result} /> : null}
                {activeTab === 'analysis' ? (
                  <FrequencyPanel result={result} selectedAlgorithm={selectedAlgorithm} />
                ) : null}
              </div>
            </section>
          </div>

          <div className="space-y-5">
            <EducationPanel selectedAlgorithm={selectedAlgorithm} summaryOnly />

            <section className="rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-300">
                How To Use
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <li>1. Pick an algorithm from the categories above.</li>
                <li>2. Enter plaintext, ciphertext, or a password in the workspace.</li>
                <li>3. Fill in the required key, keyword, salt, or cost settings if needed.</li>
                <li>4. Choose Encrypt, Decrypt, Hash, or Verify.</li>
                <li>5. Use the Learn, Steps, and Analysis tabs to understand what happened.</li>
              </ol>
            </section>

            <section className="rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-300">
                Security Reminder
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Classical ciphers here are for learning only. For real protection, use modern encryption like AES or
                ChaCha20 and password hashing like bcrypt, scrypt, or Argon2.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App

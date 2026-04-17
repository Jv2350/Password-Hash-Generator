export function Header({ isDarkMode, onToggleDarkMode }) {
  return (
    <header className="rounded-[1.5rem] border border-white/10 bg-slate-950/55 p-4 shadow-lg shadow-cyan-950/10 backdrop-blur dark:border-white/10 dark:bg-slate-950/55">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl space-y-2">
          <h1 className="max-w-3xl text-xl font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
            Cryptography Learning Application
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-300">
            Learn encryption and hashing with a simpler hands-on workspace.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="inline-flex items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-400/20"
        >
          {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        </button>
      </div>
    </header>
  )
}

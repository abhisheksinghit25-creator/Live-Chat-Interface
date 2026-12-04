


function EmptyState() {
    return (
        <section className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-white via-white to-emerald-50/50 px-6 text-center transition-colors duration-300 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
            <div className="relative mb-6">
                <div className="absolute inset-0 rounded-full bg-emerald-200/60 motion-safe:animate-ping dark:bg-emerald-500/20" />
                <div className="relative flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-sm shadow-emerald-200/70 dark:bg-emerald-950 dark:text-emerald-300 dark:shadow-emerald-950/50">
                    <span className="text-3xl" aria-hidden="true">💬</span>
                </div>
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                Select a conversation
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                Choose a contact from your conversations to start chatting.
            </p>
        </section>
    )
}

export default EmptyState
function ConversationItem({ conversation, isActive, onSelect }) {
  const initial = conversation.name?.charAt(0).toUpperCase() || '?'

  return (
    <button
      type="button"
      onClick={() => onSelect(conversation.id)}
      aria-pressed={isActive}
      className={`group mb-1 flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-slate-800 ${
        isActive
          ? 'border-emerald-100 bg-emerald-50/80 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/60'
          : 'border-transparent'
      }`}
    >
      <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-sm font-semibold text-emerald-700 dark:from-emerald-900 dark:to-teal-900 dark:text-emerald-200">
        {initial}
        {conversation.avatar && (
          <img
            src={conversation.avatar}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
            className="absolute inset-0 size-full rounded-full object-cover"
          />
        )}
        {conversation.online && (
          <span
            aria-label="Online"
            className="absolute bottom-0 right-0 z-10 size-3 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
          {conversation.name}
        </p>
        <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
          {conversation.lastMessage}
        </p>
      </div>

      <span className="shrink-0 text-[11px] text-slate-400 dark:text-slate-500">
        {conversation.time}
      </span>
    </button>
  )
}

export default ConversationItem
function MessageBubble({ message, isOwn }) {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
          isOwn
            ? 'bg-emerald-600 text-white dark:bg-emerald-700'
            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-sm">
          {message.text}
        </p>

        {message.time && (
          <span
            className={`mt-1 block text-right text-xs ${
              isOwn
                ? 'text-emerald-100'
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {message.time}
          </span>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
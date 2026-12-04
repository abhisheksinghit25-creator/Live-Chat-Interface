import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'

function ChatWindow({ conversation, messages, onSend }) {
  const initial = conversation.name?.charAt(0).toUpperCase() || '?'

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-3 border-b border-slate-100 bg-white px-5 py-4 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-sm font-semibold text-emerald-700 dark:from-emerald-900 dark:to-teal-900 dark:text-emerald-200">
          {initial}
          {conversation.avatar && (
            <img
              src={conversation.avatar}
              alt=""
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
              className="absolute inset-0 size-full rounded-full object-cover"
            />
          )}
          {conversation.online && (
            <span className="absolute bottom-0 right-0 z-10 size-3 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />
          )}
        </div>
        <div>
          <h2 className="font-semibold text-slate-800 dark:text-slate-100">
            {conversation.name}
          </h2>
          <p
            className={`mt-0.5 text-xs ${
              conversation.online
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {conversation.online ? 'Online now' : 'Offline'}
          </p>
        </div>
      </header>

      <div
        aria-live="polite"
        className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-slate-50/80 to-white p-5 transition-colors duration-300 sm:p-6 dark:from-slate-950 dark:to-slate-900"
      >
        {messages.length > 0 ? (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwn={message.isOwn}
            />
          ))
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="rounded-2xl border border-slate-100 bg-white px-5 py-3 text-center text-sm text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No messages yet. Send the first message!
            </p>
          </div>
        )}
      </div>

      <MessageInput onSend={onSend} />
    </section>
  )
}

export default ChatWindow
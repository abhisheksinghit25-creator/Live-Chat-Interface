import { useState } from 'react'
import ConversationItem from './ConversationItem'

function Sidebar({
  conversations,
  selectedConversationId,
  onSelectConversation,
  isDark,
  onToggleTheme,
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const filteredConversations = conversations.filter((conversation) =>
    `${conversation.name} ${conversation.lastMessage}`
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase()),
  )

  return (
    <aside className="flex h-full w-80 shrink-0 flex-col border-r border-slate-100 bg-white transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
      <header className="border-b border-slate-100 p-5 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100">
              Messages
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Stay close to your people
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex size-9 items-center justify-center rounded-full text-base transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
            </button>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              {conversations.length} chats
            </span>
          </div>
        </div>

        <label className="relative mt-5 block">
          <span className="sr-only">Search conversations</span>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8.5 3a5.5 5.5 0 1 0 3.46 9.78l3.63 3.63a.75.75 0 1 0 1.06-1.06l-3.63-3.63A5.5 5.5 0 0 0 8.5 3ZM4.5 8.5a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search or start a new chat"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800"
          />
        </label>
      </header>

      <nav aria-label="Conversations" className="flex-1 overflow-y-auto p-3">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              isActive={conversation.id === selectedConversationId}
              onSelect={onSelectConversation}
            />
          ))
        ) : (
          <p className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No conversations found.
          </p>
        )}
      </nav>
    </aside>
  )
}

export default Sidebar
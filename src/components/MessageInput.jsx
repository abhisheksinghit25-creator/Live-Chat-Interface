import { useState } from 'react'

function MessageInput({ onSend }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const message = text.trim()
    if (!message) return

    onSend(message)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 border-t border-slate-200 p-4 dark:border-slate-800">
      <label htmlFor="message-input" className="sr-only">
        Type a message
      </label>

      <input
        id="message-input"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write a message..."
        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
      />

      <button
        type="submit"
        disabled={!text.trim()}
        className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send
      </button>
    </form>
  )
}

export default MessageInput
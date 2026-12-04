import { useEffect, useState } from 'react'
import ChatWindow from './components/ChatWindow'
import EmptyState from './components/EmptyState'
import Sidebar from './components/sidebar'

const initialConversations = [
  {
    id: 'maya',
    name: 'Maya',
    lastMessage: 'Hi! How are you?',
    time: '10:30 AM',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&h=128&q=80',
    online: true,
  },
  {
    id: 'arjun',
    name: 'Arjun',
    lastMessage: 'See you soon!',
    time: 'Yesterday',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&h=128&q=80',
    online: false,
  },
  {
    id: 'mohit',
    name: 'Mohit',
    lastMessage: 'See you soon!',
    time: '4:32 PM',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=128&h=128&q=80',
    online: true,
  }
]

const initialMessagesByConversation = {
  maya: [
    {
      id: 'maya-1',
      text: 'Hi! How are you?',
      time: '10:30',
      isOwn: false,
    },
  ],
}

function App() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('live-chat-theme') === 'dark',
  )
  const [conversations, setConversations] = useState(initialConversations)
  const [selectedConversationId, setSelectedConversationId] = useState(null)
  const [messagesByConversation, setMessagesByConversation] = useState(
    initialMessagesByConversation,
  )

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedConversationId,
  )
  const messages = selectedConversation
    ? messagesByConversation[selectedConversation.id] ?? []
    : []

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('live-chat-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  function handleSend(text) {
    if (!selectedConversationId) return

    const time = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    })
    const newMessage = {
      id: String(Date.now()),
      text,
      time,
      isOwn: true,
    }

    setMessagesByConversation((previousMessages) => ({
      ...previousMessages,
      [selectedConversationId]: [
        ...(previousMessages[selectedConversationId] ?? []),
        newMessage,
      ],
    }))
    setConversations((previousConversations) =>
      previousConversations.map((conversation) =>
        conversation.id === selectedConversationId
          ? { ...conversation, lastMessage: text, time }
          : conversation,
      ),
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-emerald-50/40 to-slate-200 p-4 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="flex h-[min(90vh,48rem)] w-full max-w-6xl overflow-hidden rounded-3xl border border-white bg-white shadow-2xl shadow-slate-300/60 ring-1 ring-slate-900/5 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40 dark:ring-white/10">
        <Sidebar
          conversations={conversations}
          selectedConversationId={selectedConversationId}
          onSelectConversation={setSelectedConversationId}
          isDark={isDark}
          onToggleTheme={() => setIsDark((currentTheme) => !currentTheme)}
        />
        <div className="min-w-0 flex-1">
          {selectedConversation ? (
            <ChatWindow
              conversation={selectedConversation}
              messages={messages}
              onSend={handleSend}
            />
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </main>
  )
}

export default App

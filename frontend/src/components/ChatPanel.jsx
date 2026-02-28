import { useState, useRef, useEffect } from 'react'
import { sendMessage } from '../api/chat'

function Bubble({ role, text }) {
  const isUser = role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-violet-600 text-white rounded-br-sm'
            : 'bg-neutral-700 text-neutral-100 rounded-bl-sm'
        }`}
      >
        {text}
      </div>
    </div>
  )
}

export default function ChatPanel() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm your finance assistant. Ask me anything about your spending — e.g. \"How much did I spend on food this month?\"" },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async () => {
    const text = input.trim()
    if (!text || loading) return
    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setLoading(true)
    try {
      const response = await sendMessage(text)
      setMessages((prev) => [...prev, { role: 'assistant', text: response }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Sorry, something went wrong. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full bg-neutral-800 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-neutral-700">
        <h2 className="text-base font-semibold text-white">AI Finance Assistant</h2>
        <p className="text-xs text-neutral-500">Powered by Claude</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {messages.map((m, i) => (
          <Bubble key={i} role={m.role} text={m.text} />
        ))}
        {loading && (
          <div className="flex justify-start mb-3">
            <div className="bg-neutral-700 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-4 py-3 border-t border-neutral-700 flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask about your spending…"
          rows={1}
          className="flex-1 bg-neutral-700 text-white rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-neutral-500"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  )
}

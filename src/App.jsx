
import { useState, useRef, useEffect } from "react";
import {
  Send, Bot, User, Sparkles, Building2, Plus,
  MessageCircle, LoaderCircle, Menu
} from "lucide-react";
import "./App.css";

const suggestions = [
  "What services does SSSI BizSoft provide?",
  "Tell me about AI solutions and automation.",
  "What is website development?",
  "Explain SEO, AEO and GEO services."
];

function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! Welcome to SSSI BizSoft. 👋\n\nI'm your AI Business Assistant. I can help you understand our services, technology solutions and business offerings.\n\nHow can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text = input) {
    const question = text.trim();

    if (!question || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: question }
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.slice(-10).map((msg) => ({
            role: msg.role,
            content: msg.content
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      if (!data.reply || typeof data.reply !== "string") {
        throw new Error("Invalid response received from AI.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);
    } catch (err) {
      setError(err.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage();
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Building2 size={23} /></div>
          <div>
            <h2>SSSI BizSoft</h2>
            <span>Business Assistant</span>
          </div>
        </div>

        <button
          className="new-chat"
          onClick={() => {
            setMessages([{
              role: "assistant",
              content: "Hello! Welcome to SSSI BizSoft. 👋\n\nI'm your AI Business Assistant. How can I help you today?"
            }]);
            setError("");
          }}
        >
          <Plus size={18} /> New Chat
        </button>

        <div className="sidebar-label">YOUR ASSISTANT</div>
        <div className="sidebar-item">
          <MessageCircle size={17} />
          <span>Business Enquiry</span>
        </div>

        <div className="sidebar-bottom">
          <div className="online-dot"></div>
          <span>AI Assistant Online</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <div className="mobile-brand"><Menu size={21} /></div>
            <div>
              <h3>AI Business Assistant</h3>
              <span><i className="status-dot"></i> Ready to assist you</span>
            </div>
          </div>
          <div className="topbar-badge">
            <Sparkles size={15} /> AI Powered
          </div>
        </header>

        <section className="chat-area">
          <div className="chat-content">
            {messages.length === 1 && (
              <div className="welcome">
                <div className="welcome-icon"><Sparkles size={30} /></div>
                <h1>How can we help<br />your business?</h1>
                <p>Ask anything about SSSI BizSoft services and solutions.</p>

                <div className="suggestions">
                  {suggestions.map((item) => (
                    <button key={item} onClick={() => sendMessage(item)}>
                      <MessageCircle size={16} />
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="messages">
              {messages.map((msg, index) => (
                <div className={`message ${msg.role}`} key={index}>
                  <div className="avatar">
                    {msg.role === "assistant"
                      ? <Bot size={19} />
                      : <User size={19} />}
                  </div>
                  <div className="message-body">
                    <span className="sender">
                      {msg.role === "assistant" ? "SSSI Assistant" : "You"}
                    </span>
                    <div className="message-text">{msg.content}</div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="message assistant">
                  <div className="avatar"><Bot size={19} /></div>
                  <div className="message-body">
                    <span className="sender">SSSI Assistant</span>
                    <div className="typing">
                      <LoaderCircle size={17} className="spin" />
                      Thinking...
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                  <button onClick={() => sendMessage(messages[messages.length - 1]?.content)}>
                    Retry
                  </button>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          </div>
        </section>

        <footer className="input-area">
          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about SSSI BizSoft..."
              disabled={loading}
            />
            <button type="submit" disabled={!input.trim() || loading}>
              <Send size={19} />
            </button>
          </form>
          <p>AI can make mistakes. Please verify important business information.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;

import React, { useState, useEffect, useRef } from 'react';
import './ChatAI.css';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const CHATS_STORAGE_KEY = 'careeros_gemini_ai_chats_v1';

// Reads Gemini API key strictly from .env (supports both Vite and Create React App)
const GEMINI_API_KEY =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_GEMINI_API_KEY) ||
  (typeof process !== 'undefined' &&
    process.env &&
    process.env.REACT_APP_GEMINI_API_KEY) ||
  '';

const GEMINI_MODELS = [
  { id: 'gemini-helium', label: 'Gemini Helium', desc: 'Fast & smart everyday default' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', desc: 'High-speed multimodal answers' },
  { id: 'gemini-4-neon', label: 'Gemini 4 Neon', desc: 'Deep coding & reasoning' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', desc: 'Ultra-fast lightweight' },
];

const STARTER_PROMPTS = [
  {
    tag: 'Coding',
    title: 'Explain Sliding Window & DP patterns with C++ / JS examples',
    prompt: 'Explain Sliding Window and Dynamic Programming interview patterns with clean JavaScript and C++ code examples.',
  },
  {
    tag: 'System Design',
    title: 'Design a scalable URL shortener with Redis & PostgreSQL',
    prompt: 'Walk me through designing a high-scale URL shortener using Node.js, Redis caching, and PostgreSQL indexing.',
  },
  {
    tag: 'Career',
    title: 'Rewrite my resume bullets using the Google X-Y-Z formula',
    prompt: 'Give me 5 strong software engineering resume bullet examples using the Google X-Y-Z impact formula.',
  },
  {
    tag: 'Web Search',
    title: 'Find the latest tech hiring & AI engineering trends',
    prompt: 'What are the most in-demand full-stack and AI engineering skills companies are hiring for right now?',
  },
];

function createEmptyChat() {
  return {
    id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: 'New chat', updatedAt: Date.now(), messages: [], }; }  function loadChats() { try { const raw = localStorage.getItem(CHATS_STORAGE_KEY); if (raw) { const parsed = JSON.parse(raw); if (Array.isArray(parsed) && parsed.length > 0) return parsed; } } catch { /* ignore storage errors */ } return [createEmptyChat()]; }  function readFileAsBase64(file) { return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => { const dataUrl = String(reader.result || ''); const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl; resolve({ name: file.name, mimeType: file.type || 'application/octet-stream', data: base64, previewUrl: file.type.startsWith('image/') ? dataUrl : '', }); }; reader.onerror = () => reject(new Error('Failed to read attached file.')); reader.readAsDataURL(file); }); }  /* Gemini 4-Point Sparkle SVG */ function GeminiSpark({ size = 22, spinning = false }) { return ( <svg className={`gem-spark ${spinning ? 'is-spinning' : ''}`}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gemSparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a73e8" />
          <stop offset="50%" stopColor="#7b61ff" />
          <stop offset="100%" stopColor="#d96570" />
        </linearGradient>
      </defs>
      <path
        d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
        fill="url(#gemSparkGrad)"
      />
    </svg>
  );
}

/* Lightweight Markdown & Code Block Renderer */
function FormattedResponse({ text }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const renderInline = (line) => {
    const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith('**') && tok.endsWith('**')) {
        return <strong key={i}>{tok.slice(2, -2)}</strong>;
      }
      if (tok.startsWith('`') && tok.endsWith('`')) {
        return (
          <code key={i} className="gem-inline-code">
            {tok.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={i}>{tok}</React.Fragment>;
    });
  };

  const segments = String(text || '').split(/(```[\s\S]*?```)/g);

  return (
    <div className="gem-md">
      {segments.map((seg, idx) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const inner = seg.slice(3, -3);
          const firstNl = inner.indexOf('\n');
          const lang = firstNl > -1 ? inner.slice(0, firstNl).trim() || 'code' : 'code';
          const code = firstNl > -1 ? inner.slice(firstNl + 1) : inner;

          return (
            <div key={idx} className="gem-code-block">
              <div className="gem-code-head">
                <span>{lang}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(code);
                    setCopiedIdx(idx);
                    setTimeout(() => setCopiedIdx(null), 1800);
                  }}
                >
                  {copiedIdx === idx ? '✓ Copied' : 'Copy code'}
                </button>
              </div>
              <pre>
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        const lines = seg.split('\n');
        const elements = [];
        let listItems = [];

        const flushList = (keyBase) => {
          if (listItems.length > 0) {
            elements.push(
              <ul key={`ul-${keyBase}`} className="gem-md-list">
                {listItems.map((li, j) => (
                  <li key={j}>{renderInline(li)}</li>
                ))}
              </ul>
            );
            listItems = [];
          }
        };

        lines.forEach((rawLine, lineIdx) => {
          const line = rawLine.trim();
          if (!line) {
            flushList(`${idx}-${lineIdx}`);
            return;
          }
          if (/^[-*•]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
            listItems.push(line.replace(/^([-*•]|\d+\.)\s+/, ''));
            return;
          }
          flushList(`${idx}-${lineIdx}`);
          if (line.startsWith('### ')) {
            elements.push(<h4 key={`${idx}-${lineIdx}`}>{renderInline(line.slice(4))}</h4>);
          } else if (line.startsWith('## ')) {
            elements.push(<h3 key={`${idx}-${lineIdx}`}>{renderInline(line.slice(3))}</h3>);
          } else if (line.startsWith('# ')) {
            elements.push(<h2 key={`${idx}-${lineIdx}`}>{renderInline(line.slice(2))}</h2>);
          } else {
            elements.push(<p key={`${idx}-${lineIdx}`}>{renderInline(line)}</p>);
          }
        });

        flushList(`${idx}-end`);
        return <React.Fragment key={idx}>{elements}</React.Fragment>;
      })}
    </div>
  );
}

/* Direct Gemini REST API Caller with Automatic Model Fallback */
async function callGeminiAPI({ model, history, useWebSearch, signal }) {
  const apiKey = GEMINI_API_KEY.trim();
  if (!apiKey) {
    throw new Error(
      'Gemini API key not found in .env. Add VITE_GEMINI_API_KEY or REACT_APP_GEMINI_API_KEY to .env and restart the dev server.'
    );
  }

  const contents = history.map((msg) => {
    const parts = [];
    if (msg.attachment?.data) {
      parts.push({
        inline_data: {
          mime_type: msg.attachment.mimeType,
          data: msg.attachment.data,
        },
      });
    }
    if (msg.text) {
      parts.push({ text: msg.text });
    }
    return {
      role: msg.role === 'user' ? 'user' : 'model',
      parts,
    };
  });

  const body = {
    system_instruction: {
      parts: [
        {
          text: 'You are Gemini AI inside CareerOS. Answer any question accurately, clearly, and thoroughly—including coding, debugging, system design, academics, career advice, and general knowledge. Format code in fenced markdown blocks.',
        },
      ],
    },
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 4096,
    },
  };

  if (useWebSearch) {
    body.tools = [{ google_search: {} }];
  }

  // Fallback sequence of active 2026 models if the chosen one returns 404/unavailable
  const candidates = [
    model,
    ...GEMINI_MODELS.map((m) => m.id).filter((id) => id !== model),
  ];

  let lastErr = null;

  for (const modelId of candidates) {
    const res = await fetch(`${GEMINI_API_BASE}/${modelId}:generateContent`, {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      const candidate = data.candidates?.[0];
      const text = (candidate?.content?.parts || [])
        .map((p) => p.text || '')
        .join('')
        .trim();

      const chunks = candidate?.groundingMetadata?.groundingChunks || [];
      const sources = chunks
        .filter((c) => c.web?.uri)
        .map((c) => ({
          title: c.web.title || new URL(c.web.uri).hostname,
          uri: c.web.uri,
        }))
        .slice(0, 6);

      return {
        text: text || 'I received an empty response. Please try rephrasing your question.',
        sources,
        usedModel: modelId,
      };
    }

    lastErr = new Error(data?.error?.message || `Gemini API error (${res.status})`);
    // Only retry another model on 404/400 model-not-found; fail fast on invalid API key (401/403)
    if (res.status === 401 || res.status === 403 || res.status === 429) {
      throw lastErr;
    }
  }

  throw lastErr || new Error('Unable to connect to Gemini API.');
}

export default function GeminiAI() {
  const [chats, setChats] = useState(loadChats);
  const [activeChatId, setActiveChatId] = useState(() => loadChats()[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [selectedModel, setSelectedModel] = useState(GEMINI_MODELS[0].id);
  const [useWebSearch, setUseWebSearch] = useState(true);
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState(null);

  const feedEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  const abortRef = useRef(null);
  const recRef = useRef(null);

  useEffect(() => {
    try {
      // Strip heavy base64 data before persisting history to localStorage
      const lean = chats.map((c) => ({
        ...c,
        messages: c.messages.map((m) =>
          m.attachment
            ? {
                ...m,
                attachment: {
                  name: m.attachment.name,
                  mimeType: m.attachment.mimeType,
                  previewUrl: '',
                },
              }
            : m
        ),
      }));
      localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(lean));
    } catch {
      /* ignore quota errors */
    }
  }, [chats]);

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages?.length, loading]);

  const handleNewChat = () => {
    if (abortRef.current) abortRef.current.abort();
    const fresh = createEmptyChat();
    setChats((prev) => [fresh, ...prev]);
    setActiveChatId(fresh.id);
    setInput('');
    setAttachment(null);
    setLoading(false);
  };

  const handleDeleteChat = (id, e) => {
    e.stopPropagation();
    setChats((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (remaining.length === 0) {
        const fresh = createEmptyChat();
        setActiveChatId(fresh.id);
        return [fresh];
      }
      if (activeChatId === id) {
        setActiveChatId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleAttachFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      alert('Please select a file under 6 MB.');
      e.target.value = '';
      return;
    }
    try {
      const encoded = await readFileAsBase64(file);
      setAttachment(encoded);
    } catch (err) {
      alert(err.message);
    }
    e.target.value = '';
  };

  const toggleVoiceInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert('Voice recognition is not supported in this browser.');
      return;
    }
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => {
      const transcript = e.results?.[0]?.[0]?.transcript || '';
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recRef.current = rec;
    rec.start();
  };

  const sendMessage = async (overrideText) => {
    const text = (overrideText ?? input).trim();
    if ((!text && !attachment) || loading) return;

    const targetChatId = activeChat.id;
    const userMsg = {
      id: `m-${Date.now()}`,
      role: 'user',
      text: text || `Analyze attached file: ${attachment?.name}`,
      attachment: attachment || null,
    };

    const nextHistory = [...activeChat.messages, userMsg];
    const newTitle =
      activeChat.messages.length === 0
        ? (text || attachment?.name || 'New chat').slice(0, 40)
        : activeChat.title;

    setChats((prev) =>
      prev.map((c) =>
        c.id === targetChatId
          ? { ...c, title: newTitle, updatedAt: Date.now(), messages: nextHistory }
          : c
      )
    );

    setInput('');
    setAttachment(null);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);

    try {
      const reply = await callGeminiAPI({
        model: selectedModel,
        history: nextHistory,
        useWebSearch,
        signal: controller.signal,
      });

      const botMsg = {
        id: `m-${Date.now() + 1}`,
        role: 'model',
        text: reply.text,
        sources: reply.sources,
        model: reply.usedModel,
      };

      setChats((prev) =>
        prev.map((c) =>
          c.id === targetChatId
            ? { ...c, updatedAt: Date.now(), messages: [...nextHistory, botMsg] }
            : c
        )
      );
    } catch (err) {
      if (err.name !== 'AbortError') {
        const errMsg = {
          id: `m-${Date.now() + 1}`,
          role: 'model',
          isError: true,
          text: `**Error:** ${err.message || 'Could not reach Gemini API.'}`,
        };
        setChats((prev) =>
          prev.map((c) =>
            c.id === targetChatId
              ? { ...c, updatedAt: Date.now(), messages: [...nextHistory, errMsg] }
              : c
          )
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const handleStop = () => {
    if (abortRef.current) abortRef.current.abort();
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleCopyMessage = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 1600);
  };

  const hasMessages = activeChat.messages.length > 0;

  return (
    <div className="gem-shell">
      {/* Left Collapsible Gemini Sidebar */}
      <aside className={`gem-sidebar ${sidebarOpen ? 'is-open' : 'is-collapsed'}`}>
        <div className="gem-side-top">
          <button
            type="button"
            className="gem-icon-btn"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle chat sidebar"
            title="Toggle sidebar"
          >
            ☰
          </button>

          {sidebarOpen && (
            <button type="button" className="gem-new-btn" onClick={handleNewChat}>
              <span>＋</span> New chat
            </button>
          )}
        </div>

        {sidebarOpen && (
          <>
            <div className="gem-side-label">Recent</div>
            <div className="gem-history-list">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  role="button"
                  tabIndex={0}
                  className={`gem-history-item ${chat.id === activeChat.id ? 'active' : ''}`}
                  onClick={() => setActiveChatId(chat.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setActiveChatId(chat.id);
                  }}
                >
                  <span className="gem-history-title">{chat.title}</span>
                  <button
                    type="button"
                    className="gem-history-del"
                    onClick={(e) => handleDeleteChat(chat.id, e)}
                    aria-label="Delete chat"
                    title="Delete chat"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </aside>

      {/* Main Gemini Conversation Workspace */}
      <main className="gem-main">
        {/* Top Gemini Header Bar */}
        <header className="gem-topbar">
          <div className="gem-brand-pick">
            {!sidebarOpen && (
              <button
                type="button"
                className="gem-icon-btn gem-mobile-menu"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                ☰
              </button>
            )}
            <GeminiSpark size={22} />
            <span className="gem-brand-title">Gemini</span>

            <select
              className="gem-model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              aria-label="Select Gemini model"
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="gem-top-right">
            <button
              type="button"
              className={`gem-search-toggle ${useWebSearch ? 'on' : ''}`}
              onClick={() => setUseWebSearch((v) => !v)}
              title="Use Google Search grounding for live up-to-date answers"
            >
              🌐 Web Search: {useWebSearch ? 'On' : 'Off'}
            </button>
          </div>
        </header>

        {/* Scrollable Chat Feed OR Centered Welcome View */}
        <section className="gem-feed">
          {!hasMessages ? (
            <div className="gem-welcome">
              <div className="gem-welcome-title">
                <GeminiSpark size={34} />
                <h1>
                  <span>Hello, ask Gemini anything</span>
                </h1>
              </div>
              <p className="gem-welcome-sub">
                Get instant answers, debug code, plan system designs, analyze files, or search the web in real time.
              </p>

              <div className="gem-starter-grid">
                {STARTER_PROMPTS.map((item) => (
                  <button
                    type="button"
                    key={item.title}
                    className="gem-starter-card"
                    onClick={() => sendMessage(item.prompt)}
                  >
                    <span className="gem-starter-tag">{item.tag}</span>
                    <strong>{item.title}</strong>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="gem-thread">
              {activeChat.messages.map((msg) => (
                <div key={msg.id} className={`gem-msg-row ${msg.role}`}>
                  {msg.role === 'model' && (
                    <div className="gem-avatar-bot">
                      <GeminiSpark size={20} />
                    </div>
                  )}

                  <div className={`gem-msg-content ${msg.isError ? 'is-error' : ''}`}>
                    {msg.attachment && (
                      <div className="gem-msg-attach">
                        {msg.attachment.previewUrl ? (
                          <img src={msg.attachment.previewUrl} alt={msg.attachment.name} />
                        ) : (
                          <span>📎 {msg.attachment.name}</span>
                        )}
                      </div>
                    )}

                    {msg.role === 'user' ? (
                      <p className="gem-user-text">{msg.text}</p>
                    ) : (
                      <>
                        <FormattedResponse text={msg.text} />

                        {msg.sources?.length > 0 && (
                          <div className="gem-sources">
                            <span className="gem-sources-label">Sources:</span>
                            {msg.sources.map((src, i) => (
                              <a
                                key={`${src.uri}-${i}`}
                                href={src.uri}
                                target="_blank"
                                rel="noreferrer"
                                className="gem-source-chip"
                              >
                                {src.title} ↗
                              </a>
                            ))}
                          </div>
                        )}

                        <div className="gem-msg-actions">
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg.id, msg.text)}
                          >
                            {copiedMsgId === msg.id ? '✓ Copied' : 'Copy'}
                          </button>
                          {msg.model && <span className="gem-model-tag">{msg.model}</span>}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="gem-msg-row model">
                  <div className="gem-avatar-bot">
                    <GeminiSpark size={20} spinning />
                  </div>
                  <div className="gem-thinking">
                    <span className="gem-shimmer-line w80" />
                    <span className="gem-shimmer-line w60" />
                    <span className="gem-shimmer-line w40" />
                  </div>
                </div>
              )}

              <div ref={feedEndRef} />
            </div>
          )}
        </section>

        {/* Bottom Floating Gemini Prompt Composer */}
        <footer className="gem-composer-wrap">
          {attachment && (
            <div className="gem-attach-preview">
              {attachment.previewUrl ? (
                <img src={attachment.previewUrl} alt={attachment.name} />
              ) : (
                <span>📎</span>
              )}
              <span className="gem-attach-name">{attachment.name}</span>
              <button
                type="button"
                onClick={() => setAttachment(null)}
                aria-label="Remove attachment"
              >
                ✕
              </button>
            </div>
          )}

          <form
            className="gem-composer"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf,.txt,.md,.js,.jsx,.ts,.tsx,.py,.java,.cpp,.json"
              hidden
              onChange={handleAttachFile}
            />

            <button
              type="button"
              className="gem-tool-btn"
              onClick={() => fileInputRef.current?.click()}
              title="Attach image or file"
              aria-label="Attach file"
            >
              ＋
            </button>

            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="Ask Gemini anything..."
              value={input}
              onKeyDown={handleKeyDown}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
              }}
            />

            <button
              type="button"
              className={`gem-tool-btn ${listening ? 'is-recording' : ''}`}
              onClick={toggleVoiceInput}
              title="Voice input"
              aria-label="Voice input"
            >
              🎤
            </button>

            {loading ? (
              <button
                type="button"
                className="gem-send-btn stop"
                onClick={handleStop}
                aria-label="Stop generating"
                title="Stop"
              >
                ■
              </button>
            ) : (
              <button
                type="submit"
                className="gem-send-btn"
                disabled={!input.trim() && !attachment}
                aria-label="Send prompt"
                title="Send"
              >
                ↑
              </button>
            )}
          </form>

          <p className="gem-disclaimer">
            Gemini can make mistakes, so double-check important code and facts.
          </p>
        </footer>
      </main>
    </div>
  );
}

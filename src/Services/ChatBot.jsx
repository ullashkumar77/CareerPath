import React, { useState, useRef } from 'react';
import './ChatBot.css';

export default function VoiceChatBot({ activeRoute, onNavigate, onAddTodo, openTodos }) {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState([
    { from: 'bot', text: 'Hi! I am your CareerOS Voice Assistant. Try: "Open resume review", "Add task practice SQL", "Find YouTube courses", or "Open jobs".' },
  ]);
  const recRef = useRef(null);

  const speak = (text) => {
    if (!voiceOn || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.05;
    window.speechSynthesis.speak(u);
  };

  const handleCommand = (raw) => {
    const text = raw.trim();
    if (!text) return;
    const low = text.toLowerCase();
    let reply = `You are on "${activeRoute}" with ${openTodos} open tasks. Say "open roadmap", "open resume", "open jobs", "open youtube", or "add task <name>".`;

    if (low.startsWith('add task') || low.startsWith('todo')) {
      const task = text.replace(/^(add task|todo)\s*/i, '').trim() || 'Review study notes';
      onAddTodo(task, 'High', 'Voice Bot');
      reply = `Added "${task}" to your AI To-Do list.`;
    } else if (low.includes('roadmap')) {
      onNavigate('roadmap');
      reply = 'Opened your Learning Roadmap.';
    } else if (low.includes('build')) {
      onNavigate('resume-builder');
      reply = 'Opened the ATS Resume Builder.';
    } else if (low.includes('resume') || low.includes('review')) {
      onNavigate('resume-review');
      reply = 'Opened Resume Upload & Role Review with AI suggestions and YouTube study notes.';
    } else if (low.includes('job')) {
      onNavigate('jobs');
      reply = 'Opened Live Internet Job Posts.';
    } else if (low.includes('time') || low.includes('schedule')) {
      onNavigate('timetable');
      reply = 'Opened your AI Timetable and To-Do workspace.';
    } else if (low.includes('youtube') || low.includes('course') || low.includes('video')) {
      onNavigate('youtube-hub');
      reply = 'Opened the YouTube Skill Improver & All Courses Hub.';
    } else if (low.includes('home') || low.includes('landing')) {
      onNavigate('landing');
      reply = 'Returned to the Home page.';
    }

    setMsgs((m) => [...m, { from: 'user', text }, { from: 'bot', text: reply }]);
    speak(reply);
    setInput('');
  };

  const toggleMic = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMsgs((m) => [...m, { from: 'bot', text: 'Voice recognition is not supported in this browser. Type your command below!' }]);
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
    rec.onresult = (e) => handleCommand(e.results[0][0].transcript);
    recRef.current = rec;
    rec.start();
  };

  return (
    <div className="vbot-wrap">
      {open && (
        <div className="vbot-panel">
          <header className="vbot-head">
            <div>
              <strong>AI Voice Multi-Tasker</strong>
              <small>{listening ? 'Listening...' : 'Chat + Voice Ready'}</small>
            </div>
            <div className="vbot-head-btns">
              <button onClick={() => setVoiceOn((v) => !v)} title="Toggle Voice Output">{voiceOn ? '🔊' : '🔇'}</button>
              <button onClick={() => setOpen(false)} aria-label="Close">✕</button>
            </div>
          </header>

          <div className="vbot-quick">
            <button onClick={() => handleCommand('Open resume review')}>Resume AI</button>
            <button onClick={() => handleCommand('Open youtube courses')}>YT Courses</button>
            <button onClick={() => handleCommand('Add task Review Docker notes')}>+ Quick Task</button>
          </div>

          <div className="vbot-msgs">
            {msgs.map((m, i) => <div key={i} className={`vbot-msg ${m.from}`}>{m.text}</div>)}
          </div>

          <form className="vbot-input" onSubmit={(e) => { e.preventDefault(); handleCommand(input); }}>
            <button type="button" className={`vbot-mic ${listening ? 'live' : ''}`} onClick={toggleMic} title="Voice Command">🎤</button>
            <input placeholder="Type or speak a command..." value={input} onChange={(e) => setInput(e.target.value)} />
            <button type="submit" className="vbot-send">→</button>
          </form>
        </div>
      )}

      <button className="vbot-fab" onClick={() => setOpen((o) => !o)} aria-label="Open AI Voice Assistant">
        <span>AI</span>
      </button>
    </div>
  );
}

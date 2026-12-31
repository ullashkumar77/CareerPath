import React, { useState } from 'react';
import './TimeTable.css';

const buildSchedule = (hours, focus) => {
  const hrs = Number(hours);
  return [
    { slot: '07:00 – 08:30', block: `Deep Concept Study (${focus})`, detail: 'Watch 1 focused YouTube module + summarize key notes.' },
    { slot: '10:00 – 11:30', block: 'Hands-On Project Implementation', detail: 'Apply concepts directly to a portfolio repository.' },
    ...(hrs >= 4 ? [{ slot: '15:00 – 16:00', block: 'Resume & Job Applications', detail: 'Tailor 2 bullets and apply to 3 target internet job posts.' }] : []),
    { slot: '19:30 – 20:30', block: 'Mock Interview & Spaced Recall', detail: 'Review study notes and solve 2 timed coding/design prompts.' },
  ];
};

export default function AiTimetableTodo({ todos, setTodos, targetRole }) {
  const [hours, setHours] = useState(4);
  const [focus, setFocus] = useState(targetRole);
  const [schedule, setSchedule] = useState(() => buildSchedule(4, targetRole));
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('High');

  const regenerate = (e) => {
    e.preventDefault();
    setSchedule(buildSchedule(hours, focus));
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTodos((prev) => [{ id: Date.now(), text: newTask.trim(), priority, done: false, tag: 'Personal' }, ...prev]);
    setNewTask('');
  };

  const toggleTodo = (id) => setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const removeTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="svc-page container">
      <div className="svc-head">
        <div>
          <span className="badge-blue">AI TIMETABLE & TO-DO</span>
          <h1>Smart Study Schedule & Task Workspace</h1>
          <p>Generate an AI-balanced daily timetable and manage action items added from Resume Review or the Voice Bot.</p>
        </div>
      </div>

      <div className="tt-grid">
        <section className="tt-panel">
          <h2>AI Timetable Generator</h2>
          <form className="tt-controls" onSubmit={regenerate}>
            <label>Focus Track<input value={focus} onChange={(e) => setFocus(e.target.value)} /></label>
            <label>Daily Study Hours
              <select value={hours} onChange={(e) => setHours(e.target.value)}>
                <option value={2}>2 Hours / Day (Light)</option>
                <option value={4}>4 Hours / Day (Balanced)</option>
                <option value={6}>6 Hours / Day (Intensive)</option>
              </select>
            </label>
            <button type="submit" className="btn-blue">Generate AI Timetable</button>
          </form>

          <div className="tt-slots">
            {schedule.map((s) => (
              <div key={s.slot} className="tt-slot">
                <span className="tt-time">{s.slot}</span>
                <div>
                  <h4>{s.block}</h4>
                  <p>{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="tt-panel">
          <h2>Actionable To-Do List ({todos.filter((t) => !t.done).length} open)</h2>
          <form className="tt-add-form" onSubmit={addTodo}>
            <input placeholder="Add study task or interview milestone..." value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>High</option><option>Medium</option><option>Low</option>
            </select>
            <button type="submit" className="btn-blue">Add</button>
          </form>

          <div className="tt-todo-list">
            {todos.map((t) => (
              <div key={t.id} className={`tt-todo ${t.done ? 'done' : ''}`}>
                <label>
                  <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
                  <span>{t.text}</span>
                </label>
                <div className="tt-todo-meta">
                  <small className={`prio-${t.priority.toLowerCase()}`}>{t.priority}</small>
                  <small className="tag-pill">{t.tag}</small>
                  <button onClick={() => removeTodo(t.id)} aria-label="Delete">✕</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

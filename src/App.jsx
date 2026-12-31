
import React, { useState } from 'react';
import SiteNavbar from './Pages/Navbar';
import Landing, { BlogPage, HelpPage } from './Pages/Landing';
import GeminiAI from './Services/GeminiAI';
import LearningRoadmap from './Services/LearningRoadmap';
import ResumeReview from './Services/ResumeReview';
import ResumeBuilder from './Services/ResumeBuilder';
import JobBoard from './Services/JobBoard';
import AiTimetableTodo from './Services/TimeTable';
import YoutubeSkillHub from './Services/YoutubeCourse';

export default function App() {
  const [route, setRoute] = useState('landing');
  const [resumeText, setResumeText] = useState(
    'React, JavaScript, HTML, CSS, Git, REST APIs, Tailwind'
  );
  const [targetRole, setTargetRole] = useState('Full-Stack Software Engineer');
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: 'Finish System Design caching module',
      priority: 'High',
      done: false,
      tag: 'Roadmap',
    },
    {
      id: 2,
      text: 'Update resume with Docker & AWS metrics',
      priority: 'High',
      done: false,
      tag: 'Resume',
    },
    {
      id: 3,
      text: 'Watch TypeScript Generics video + notes',
      priority: 'Medium',
      done: true,
      tag: 'YouTube',
    },
  ]);

  const navigate = (nextRoute, opts = {}) => {
    if (opts.targetRole) setTargetRole(opts.targetRole);
    if (opts.resumeText) setResumeText(opts.resumeText);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addTodo = (text, priority = 'High', tag = 'AI Bot') => {
    setTodos((prev) => [
      { id: Date.now(), text, priority, done: false, tag },
      ...prev,
    ]);
  };

  return (
    <div className="app-shell">
      {/* Persistent Top Navbar (Services, Support, Blog, Help) */}
      <SiteNavbar activeRoute={route} onNavigate={navigate} />

      <main className={route === 'landing' ? '' : 'app-main'}>
        {route === 'landing' && (
          <Landing activeRoute={route} onNavigate={navigate} showNavbar={false} />
        )}
        {route === 'gemini-ai' && <GeminiAI />}
        {route === 'blog' && <BlogPage onNavigate={navigate} />}
        {route === 'help' && <HelpPage onNavigate={navigate} />}
        {route === 'roadmap' && (
          <LearningRoadmap targetRole={targetRole} onNavigate={navigate} />
        )}
        {route === 'resume-review' && (
          <ResumeReview
            initialResume={resumeText}
            initialRole={targetRole}
            onSyncResume={setResumeText}
            onAddTodo={addTodo}
            onNavigate={navigate}
          />
        )}
        {route === 'resume-builder' && (
          <ResumeBuilder
            onSendToReview={(txt, role) =>
              navigate('resume-review', { resumeText: txt, targetRole: role })
            }
          />
        )}
        {route === 'jobs' && (
          <JobBoard
            onCheckFit={(role) =>
              navigate('resume-review', { targetRole: role })
            }
          />
        )}
        {route === 'timetable' && (
          <AiTimetableTodo
            todos={todos}
            setTodos={setTodos}
            targetRole={targetRole}
          />
        )}
        {route === 'youtube-hub' && <YoutubeSkillHub onAddTodo={addTodo} />}
      </main>
    </div>
  );
}

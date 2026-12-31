import React, { useState } from 'react';
import './YoutubeCourse.css';

const YT_API_BASE = 'https://www.googleapis.com/youtube/v3';

// API key loaded strictly from .env (supports both Vite and Create React App)
const YOUTUBE_API_KEY =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_YOUTUBE_API_KEY) ||
  (typeof process !== 'undefined' &&
    process.env &&
    process.env.REACT_APP_YOUTUBE_API_KEY) ||
  '';

const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

const POPULAR_YOUTUBERS = [
  'freeCodeCamp',
  'Traversy Media',
  'Programming with Mosh',
  'Apna College',
  'TechWorld with Nana',
  'Andrej Karpathy',
  'SuperSimpleDev',
  '3Blue1Brown',
  'Sheryians Coding School',
  'CodeWithHarry',
  'Chai aur Code',
  'Love Babbar',
];

const SKILL_VIDEOS = [
  {
    id: 'v1',
    videoId: 'w7ejDZ8SWv8',
    skill: 'React Performance',
    duration: '1:48:47',
    title: 'React JS Crash Course | Hooks, State & Component Optimization',
    channel: 'Traversy Media',
    avatar: 'TM',
    avatarBg: '#166534',
    verified: true,
    views: '4.1M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('w7ejDZ8SWv8'),
    note: 'Colocate state, avoid unnecessary parent re-renders, and profile using React DevTools.',
  },
  {
    id: 'v2',
    videoId: 'fBNz5xF-Kx4',
    skill: 'Node.js APIs',
    duration: '1:30:04',
    title: 'Node.js Crash Course | HTTP Modules, Events & REST Architecture',
    channel: 'Traversy Media',
    avatar: 'TM',
    avatarBg: '#166534',
    verified: true,
    views: '2.9M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('fBNz5xF-Kx4'),
    note: 'Understand non-blocking I/O, middleware chains, and clean API error handling.',
  },
  {
    id: 'v3',
    videoId: '3c-iBn73dDE',
    skill: 'Docker Containers',
    duration: '3:10:15',
    title: 'Docker Tutorial for Beginners | Complete Practical Skill Fix',
    channel: 'TechWorld with Nana',
    avatar: 'TN',
    avatarBg: '#2563eb',
    verified: true,
    views: '5.8M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('3c-iBn73dDE'),
    note: 'Master multi-stage Dockerfiles, volumes, Docker Compose, and container networking.',
  },
  {
    id: 'v4',
    videoId: 'VMj-3S1tku0',
    skill: 'Neural Networks',
    duration: '2:25:47',
    title: 'The Spelled-Out Intro to Neural Networks and Backpropagation',
    channel: 'Andrej Karpathy',
    avatar: 'AK',
    avatarBg: '#6d28d9',
    verified: true,
    views: '2.3M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('VMj-3S1tku0'),
    note: 'Build a micrograd autograd engine from scratch to master backpropagation.',
  },
  {
    id: 'v5',
    videoId: 'G3e-cpL7ofc',
    skill: 'CSS Grid & Flexbox',
    duration: '6:31:24',
    title: 'HTML & CSS Full Course | Flexbox, Grid & Responsive YouTube Layout',
    channel: 'SuperSimpleDev',
    avatar: 'SS',
    avatarBg: '#0284c7',
    verified: true,
    views: '12M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('G3e-cpL7ofc'),
    note: 'Build real responsive interfaces using CSS Grid, Flexbox, and clean spacing.',
  },
  {
    id: 'v6',
    videoId: 'fNk_zzaMoSs',
    skill: 'Linear Algebra',
    duration: '9:52',
    title: 'Vectors, What Even Are They? | Essence of Linear Algebra',
    channel: '3Blue1Brown',
    avatar: '3B',
    avatarBg: '#0369a1',
    verified: true,
    views: '16M',
    uploaded: '4 yr ago',
    thumbUrl: ytThumb('fNk_zzaMoSs'),
    note: 'Build geometric intuition for vectors, span, and linear transformations.',
  },
];

const FULL_COURSES = [
  {
    id: 'c1',
    videoId: 'G3e-cpL7ofc',
    category: 'Frontend',
    duration: '6:31:24',
    title: 'HTML & CSS Full Course - Beginner to Pro (Build Real Web UI)',
    channel: 'SuperSimpleDev',
    avatar: 'SS',
    avatarBg: '#0284c7',
    verified: true,
    views: '12M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('G3e-cpL7ofc'),
    note: 'Semantic HTML, CSS Grid, Flexbox, positioning, and responsive breakpoints.',
  },
  {
    id: 'c2',
    videoId: 'PkZNo7MFNFg',
    category: 'JavaScript',
    duration: '3:26:42',
    title: 'Learn JavaScript - Full Course for Beginners to Intermediate',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0a0a23',
    verified: true,
    views: '18M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('PkZNo7MFNFg'),
    note: 'ES6+, closures, destructuring, array methods, and async fundamentals.',
  },
  {
    id: 'c3',
    videoId: 'w7ejDZ8SWv8',
    category: 'React',
    duration: '1:48:47',
    title: 'React JS Complete Crash Course | Components, Hooks & Routing',
    channel: 'Traversy Media',
    avatar: 'TM',
    avatarBg: '#166534',
    verified: true,
    views: '4.1M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('w7ejDZ8SWv8'),
    note: 'Build a complete React app with hooks, state flow, and REST API integration.',
  },
  {
    id: 'c4',
    videoId: 'Oe421EPjeBE',
    category: 'Backend',
    duration: '8:16:48',
    title: 'Node.js and Express.js - Complete Backend Engineering Full Course',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0a0a23',
    verified: true,
    views: '4.7M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('Oe421EPjeBE'),
    note: 'Express routing, middleware, authentication, and scalable API structure.',
  },
  {
    id: 'c5',
    videoId: 'RBSGKlAvoiM',
    category: 'DSA',
    duration: '8:03:17',
    title: 'Data Structures Easy to Advanced Course - Full Tutorial from Google Engineer',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0a0a23',
    verified: true,
    views: '6.9M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('RBSGKlAvoiM'),
    note: 'Arrays, linked lists, stacks, queues, trees, heaps, and hash tables.',
  },
  {
    id: 'c6',
    videoId: '_uQrJ0TkZlc',
    category: 'Python',
    duration: '6:14:07',
    title: 'Python Full Course for Beginners [Complete Programming Tutorial]',
    channel: 'Programming with Mosh',
    avatar: 'PM',
    avatarBg: '#4338ca',
    verified: true,
    views: '41M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('_uQrJ0TkZlc'),
    note: 'OOP, modules, automation, Django intro, and machine learning basics.',
  },
  {
    id: 'c7',
    videoId: 'eIrMbAQSU34',
    category: 'Java',
    duration: '2:30:48',
    title: 'Java Tutorial for Beginners | Core Java & OOP Complete Course',
    channel: 'Programming with Mosh',
    avatar: 'PM',
    avatarBg: '#4338ca',
    verified: true,
    views: '11M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('eIrMbAQSU34'),
    note: 'Java types, control flow, clean coding practices, and OOP architecture.',
  },
  {
    id: 'c8',
    videoId: 'vLnPwxZdW4Y',
    category: 'C++',
    duration: '4:01:19',
    title: 'C++ Tutorial for Beginners - Full Course for Competitive Coding & CS',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0a0a23',
    verified: true,
    views: '13M',
    uploaded: '4 yr ago',
    thumbUrl: ytThumb('vLnPwxZdW4Y'),
    note: 'Pointers, memory layout, classes, inheritance, and DSA foundations.',
  },
  {
    id: 'c9',
    videoId: 'kCc8FmEb1nY',
    category: 'AI / ML',
    duration: '1:56:20',
    title: "Let's Build GPT: From Scratch, in Code, Spelled Out (LLMs & Transformers)",
    channel: 'Andrej Karpathy',
    avatar: 'AK',
    avatarBg: '#6d28d9',
    verified: true,
    views: '5.5M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('kCc8FmEb1nY'),
    note: 'Self-attention, tokenization, transformer blocks, and PyTorch training.',
  },
  {
    id: 'c10',
    videoId: 'i_LwzRVP7bg',
    category: 'Data Science',
    duration: '3:53:53',
    title: 'Machine Learning for Everybody – Full Course with Python & Scikit-Learn',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0a0a23',
    verified: true,
    views: '3.8M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('i_LwzRVP7bg'),
    note: 'Supervised & unsupervised ML, regression, k-NN, SVM, and neural nets.',
  },
  {
    id: 'c11',
    videoId: 'HXV3zeQKqGY',
    category: 'Databases',
    duration: '4:20:38',
    title: 'SQL Tutorial - Full Database Course for Beginners (MySQL & RDBMS)',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0a0a23',
    verified: true,
    views: '19M',
    uploaded: '4 yr ago',
    thumbUrl: ytThumb('HXV3zeQKqGY'),
    note: 'Schema design, joins, nested queries, triggers, and ER diagrams.',
  },
  {
    id: 'c12',
    videoId: 'X48VuDVv0do',
    category: 'DevOps',
    duration: '3:36:55',
    title: 'Kubernetes Tutorial for Beginners [FULL COURSE in 4 Hours]',
    channel: 'TechWorld with Nana',
    avatar: 'TN',
    avatarBg: '#2563eb',
    verified: true,
    views: '7.4M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('X48VuDVv0do'),
    note: 'Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, and StatefulSets.',
  },
  {
    id: 'c13',
    videoId: 'SOTamWNgDKc',
    category: 'Cloud',
    duration: '13:52:45',
    title: 'AWS Certified Cloud Practitioner Certification Course (CLF-C02)',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#ea580c',
    verified: true,
    views: '5.1M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('SOTamWNgDKc'),
    note: 'EC2, S3, IAM, VPC networking, serverless Lambda, and AWS pricing.',
  },
  {
    id: 'c14',
    videoId: '3Kq1MIfTWCE',
    category: 'Cybersecurity',
    duration: '15:11:36',
    title: 'Full Ethical Hacking Course - Network Penetration Testing for Beginners',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#15803d',
    verified: true,
    views: '8.9M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('3Kq1MIfTWCE'),
    note: 'Linux basics, reconnaissance, scanning, exploitation, and web security.',
  },
  {
    id: 'c15',
    videoId: 'qiQR5rTSshw',
    category: 'Core CS',
    duration: '4:01:45',
    title: 'Computer Networking Course - Network Engineering Full Tutorial',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#b91c1c',
    verified: true,
    views: '4.3M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('qiQR5rTSshw'),
    note: 'OSI model, TCP/IP, DNS, HTTP/HTTPS, subnetting, and routing protocols.',
  },
  {
    id: 'c16',
    videoId: 'VPvVD8t02U8',
    category: 'Mobile Dev',
    duration: '36:56:00',
    title: 'Flutter Course for Beginners – 37-Hour Cross Platform App Development',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#0284c7',
    verified: true,
    views: '4.6M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('VPvVD8t02U8'),
    note: 'Dart language, widgets, BLoC state management, Firebase, and deployment.',
  },
  {
    id: 'c17',
    videoId: 'gyMwXuJrbJQ',
    category: 'Web3',
    duration: '31:50:55',
    title: 'Learn Blockchain, Solidity, and Full Stack Web3 Development with JS',
    channel: 'freeCodeCamp',
    avatar: 'FC',
    avatarBg: '#3730a3',
    verified: true,
    views: '4.2M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('gyMwXuJrbJQ'),
    note: 'Smart contracts, Hardhat/Foundry, NFTs, DeFi protocols, and auditing.',
  },
  {
    id: 'c18',
    videoId: 'UmnCZ7-9yDY',
    category: 'Placement Prep',
    duration: '2:04:49',
    title: 'Java Tutorial for Beginners | Learn Java in 2 Hours (Complete One-Shot)',
    channel: 'Apna College',
    avatar: 'AC',
    avatarBg: '#dc2626',
    verified: true,
    views: '14M',
    uploaded: '3 yr ago',
    thumbUrl: ytThumb('UmnCZ7-9yDY'),
    note: 'Fast-paced placement Java fundamentals, arrays, strings, and methods.',
  },
  {
    id: 'c19',
    videoId: 'fNk_zzaMoSs',
    category: 'Mathematics',
    duration: '2:45:00',
    title: 'Essence of Linear Algebra, Vectors & Matrix Transformations for AI',
    channel: '3Blue1Brown',
    avatar: '3B',
    avatarBg: '#0369a1',
    verified: true,
    views: '16M',
    uploaded: '4 yr ago',
    thumbUrl: ytThumb('fNk_zzaMoSs'),
    note: 'Visual math foundations for deep learning, graphics, and data science.',
  },
  {
    id: 'c20',
    videoId: '3c-iBn73dDE',
    category: 'System Design',
    duration: '3:10:15',
    title: 'Docker, Microservices & Production Deployment Architecture Course',
    channel: 'TechWorld with Nana',
    avatar: 'TN',
    avatarBg: '#0f766e',
    verified: true,
    views: '5.8M',
    uploaded: '2 yr ago',
    thumbUrl: ytThumb('3c-iBn73dDE'),
    note: 'Containerized services, reverse proxies, CI/CD, and scalable systems.',
  },
];

const CATEGORIES = [
  'All',
  'Frontend',
  'JavaScript',
  'React',
  'Backend',
  'DSA',
  'Python',
  'Java',
  'C++',
  'AI / ML',
  'Data Science',
  'Databases',
  'DevOps',
  'Cloud',
  'Cybersecurity',
  'Core CS',
  'Mobile Dev',
  'Web3',
  'Placement Prep',
  'Mathematics',
  'System Design',
];

function decodeHtml(str = '') {
  const el = document.createElement('textarea');
  el.innerHTML = str;
  return el.value;
}

function parseISODuration(iso = '') {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 'Video';
  const h = parseInt(m[1] || '0', 10);
  const min = parseInt(m[2] || '0', 10);
  const sec = parseInt(m[3] || '0', 10);
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(min)}:${pad(sec)}` : `${min}:${pad(sec)}`;
}

function formatViews(val) {
  const n = Number(val || 0);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

function formatTimeAgo(dateStr) {
  const days = Math.max(
    1,
    Math.floor((Date.now() - new Date(dateStr).getTime()) / 86_400_000)
  );
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)} wk ago`;
  if (days < 365) return `${Math.floor(days / 30)} mo ago`;
  return `${Math.floor(days / 365)} yr ago`;
}

function getInitials(name = 'YT') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

async function fetchParticularYouTuberVideos({
  youtuberName,
  courseQuery,
  onlyLongCourses,
}) {
  const apiKey = YOUTUBE_API_KEY.trim();
  if (!apiKey) {
    throw new Error('Unable to load live YouTube search results right now.');
  }

  const creator = youtuberName.trim();
  const topic = courseQuery.trim();
  let matchedChannel = null;

  // Step 1: Resolve exact YouTuber channelId
  if (creator) {
    const chUrl = new URL(`${YT_API_BASE}/search`);
    chUrl.searchParams.set('part', 'snippet');
    chUrl.searchParams.set('type', 'channel');
    chUrl.searchParams.set('q', creator);
    chUrl.searchParams.set('maxResults', '1');
    chUrl.searchParams.set('key', apiKey);

    const chRes = await fetch(chUrl.toString());
    const chData = await chRes.json();
    if (!chRes.ok) {
      throw new Error(chData?.error?.message || 'Channel search failed.');
    }

    const ch = chData.items?.[0];
    if (ch) {
      matchedChannel = {
        id: ch.snippet.channelId || ch.id.channelId,
        title: decodeHtml(ch.snippet.title),
        avatarUrl: ch.snippet.thumbnails?.default?.url || '',
      };
    }
  }

  // Step 2: Fetch videos strictly inside that YouTuber's channel for the course topic
  const searchUrl = new URL(`${YT_API_BASE}/search`);
  searchUrl.searchParams.set('part', 'snippet');
  searchUrl.searchParams.set('type', 'video');
  searchUrl.searchParams.set('maxResults', '12');
  searchUrl.searchParams.set('key', apiKey);

  if (matchedChannel?.id) {
    searchUrl.searchParams.set('channelId', matchedChannel.id);
    searchUrl.searchParams.set('q', topic || 'full course');
  } else {
    searchUrl.searchParams.set('q', `${creator} ${topic}`.trim());
  }

  if (onlyLongCourses) {
    searchUrl.searchParams.set('videoDuration', 'long');
  }

  const searchRes = await fetch(searchUrl.toString());
  const searchData = await searchRes.json();
  if (!searchRes.ok) {
    throw new Error(searchData?.error?.message || 'Video search failed.');
  }

  const items = searchData.items || [];
  if (items.length === 0) {
    return { videos: [], matchedChannel };
  }

  const videoIds = items.map((i) => i.id.videoId).filter(Boolean);
  const channelIds = [...new Set(items.map((i) => i.snippet.channelId).filter(Boolean))];

  // Step 3: Batch fetch exact durations, views, HD thumbnails, and channel avatars
  const detailsUrl = new URL(`${YT_API_BASE}/videos`);
  detailsUrl.searchParams.set('part', 'contentDetails,statistics,snippet');
  detailsUrl.searchParams.set('id', videoIds.join(','));
  detailsUrl.searchParams.set('key', apiKey);

  const channelsUrl = new URL(`${YT_API_BASE}/channels`);
  channelsUrl.searchParams.set('part', 'snippet');
  channelsUrl.searchParams.set('id', channelIds.join(','));
  channelsUrl.searchParams.set('key', apiKey);

  const [detailsRes, channelsRes] = await Promise.all([
    fetch(detailsUrl.toString()),
    fetch(channelsUrl.toString()),
  ]);
  const [detailsData, channelsData] = await Promise.all([
    detailsRes.json(),
    channelsRes.json(),
  ]);

  const detailsMap = {};
  (detailsData.items || []).forEach((d) => {
    detailsMap[d.id] = d;
  });

  const avatarMap = {};
  (channelsData.items || []).forEach((c) => {
    avatarMap[c.id] = c.snippet?.thumbnails?.default?.url || '';
  });

  const videos = items.map((item) => {
    const vid = item.id.videoId;
    const detail = detailsMap[vid];
    const snip = detail?.snippet || item.snippet;
    const channelTitle = decodeHtml(
      snip.channelTitle || matchedChannel?.title || 'YouTube'
    );
    const desc = decodeHtml(snip.description || '').slice(0, 140);

    return {
      id: `live-${vid}`,
      videoId: vid,
      category: topic || 'YouTube Course',
      duration: parseISODuration(detail?.contentDetails?.duration),
      title: decodeHtml(snip.title),
      channel: channelTitle,
      avatar: getInitials(channelTitle),
      avatarUrl: avatarMap[snip.channelId] || matchedChannel?.avatarUrl || '',
      avatarBg: '#111827',
      verified: true,
      views: formatViews(detail?.statistics?.viewCount),
      uploaded: formatTimeAgo(snip.publishedAt),
      thumbUrl:
        snip.thumbnails?.maxres?.url ||
        snip.thumbnails?.high?.url ||
        snip.thumbnails?.medium?.url ||
        ytThumb(vid),
      note: desc
        ? `${desc}...`
        : `Video by ${channelTitle} matching "${topic || creator}".`,
    };
  });

  return { videos, matchedChannel };
}

function VideoThumb({ video }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="yt-thumb">
      {!failed && video.thumbUrl ? (
        <img
          src={video.thumbUrl}
          alt={video.title}
          className="yt-thumb-img"
          loading="lazy"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth <= 120) setFailed(true);
          }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="yt-thumb-fallback">
          <span className="yt-fallback-tag">{video.skill || video.category}</span>
          <span className="yt-fallback-ch">{video.channel}</span>
        </div>
      )}
      <span className="yt-thumb-badge">{video.skill || video.category}</span>
      <span className="yt-hover-play" aria-hidden="true">
        ▶
      </span>
      <span className="yt-dur">{video.duration}</span>
    </div>
  );
}

export default function YoutubeCourse({ onAddTodo }) {
  const [mode, setMode] = useState('courses'); // 'courses' | 'skills' | 'live'
  const [youtuberQuery, setYoutuberQuery] = useState('');
  const [courseQuery, setCourseQuery] = useState('');
  const [cat, setCat] = useState('All');

  const [onlyLongCourses, setOnlyLongCourses] = useState(false);
  const [liveVideos, setLiveVideos] = useState([]);
  const [matchedChannel, setMatchedChannel] = useState(null);
  const [loadingLive, setLoadingLive] = useState(false);
  const [liveError, setLiveError] = useState('');

  const [openMenuId, setOpenMenuId] = useState(null);
  const [expandedNoteId, setExpandedNoteId] = useState(null);
  const [addedIds, setAddedIds] = useState({});
  const [activeVideo, setActiveVideo] = useState(null);

  const ytSearchUrl = (q) =>
    `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  const ytWatchUrl = (v) =>
    v.videoId
      ? `https://www.youtube.com/watch?v=${v.videoId}`
      : ytSearchUrl(`${v.channel} ${v.title}`);

  const combinedQuery = `${youtuberQuery} ${courseQuery}`.trim();

  const runSearch = async (e, creatorOverride, courseOverride) => {
    if (e) e.preventDefault();
    const creator = (creatorOverride ?? youtuberQuery).trim();
    const course = (courseOverride ?? courseQuery).trim();

    if (!creator && !course) {
      setLiveError('');
      setMatchedChannel(null);
      setMode('courses');
      return;
    }

    if (!YOUTUBE_API_KEY.trim()) {
      setLiveError('');
      if (mode === 'live') setMode('courses');
      return;
    }

    setLoadingLive(true);
    setLiveError('');
    setMode('live');

    try {
      const { videos, matchedChannel: ch } = await fetchParticularYouTuberVideos({
        youtuberName: creator,
        courseQuery: course,
        onlyLongCourses,
      });
      setLiveVideos(videos);
      setMatchedChannel(ch);
      if (videos.length === 0) {
        setLiveError(
          `No YouTube videos found for "${creator || 'Any YouTuber'}" + "${course || 'Full Course'}".`
        );
      }
    } catch (err) {
      setLiveError(err.message || 'Unable to fetch videos right now.');
      setLiveVideos([]);
    } finally {
      setLoadingLive(false);
    }
  };

  const handleSelectCreator = (name) => {
    setYoutuberQuery(name);
    if (YOUTUBE_API_KEY.trim() && name) {
      runSearch(null, name, courseQuery);
    } else if (!name) {
      setMatchedChannel(null);
      if (mode === 'live') setMode('courses');
    }
  };

  const handleClear = () => {
    setYoutuberQuery('');
    setCourseQuery('');
    setLiveError('');
    setMatchedChannel(null);
    if (mode === 'live') setMode('courses');
  };

  const handleAddTask = (video) => {
    if (typeof onAddTodo === 'function') {
      onAddTodo(`Watch (${video.channel}): ${video.title}`, 'Medium', 'YouTube');
    }
    setAddedIds((prev) => ({ ...prev, [video.id]: true }));
    setOpenMenuId(null);
  };

  const toggleNote = (id) => {
    setExpandedNoteId((prev) => (prev === id ? null : id));
    setOpenMenuId(null);
  };

  const localList = (mode === 'skills' ? SKILL_VIDEOS : FULL_COURSES).filter((item) => {
    const cFilter = youtuberQuery.trim().toLowerCase();
    const qFilter = courseQuery.trim().toLowerCase();
    const tag = (item.skill || item.category || '').toLowerCase();

    const matchCreator = !cFilter || item.channel.toLowerCase().includes(cFilter);
    const matchCourse =
      !qFilter ||
      item.title.toLowerCase().includes(qFilter) ||
      tag.includes(qFilter) ||
      item.note.toLowerCase().includes(qFilter);
    const matchCat = mode !== 'courses' || cat === 'All' || item.category === cat;

    return matchCreator && matchCourse && matchCat;
  });

  const displayedList = mode === 'live' ? liveVideos : localList;

  return (
    <div className="svc-page container yt-feed-page" onClick={() => setOpenMenuId(null)}>
      {/* Top Header */}
      <div className="svc-head yt-top-header">
        <div>
          <span className="badge-blue">YOUTUBE LEARNING ENGINE</span>
          <h1>Search Any YouTuber + Course &amp; Top 20 Courses</h1>
          <p>
            Search a particular YouTuber with any course name to get their exact videos
            with real thumbnails, or browse curated full courses across 20 subjects.
          </p>
        </div>

        <div className="yt-switch">
          <button
            type="button"
            className={mode === 'courses' ? 'active' : ''}
            onClick={() => setMode('courses')}
          >
            Top 20 Courses
          </button>
          <button
            type="button"
            className={mode === 'skills' ? 'active' : ''}
            onClick={() => {
              setMode('skills');
              setCat('All');
            }}
          >
            Skill Improver
          </button>
          {liveVideos.length > 0 && (
            <button
              type="button"
              className={mode === 'live' ? 'active' : ''}
              onClick={() => setMode('live')}
            >
              Search Results ({liveVideos.length})
            </button>
          )}
        </div>
      </div>

      {/* Dual Search Bar: Particular YouTuber Name + Course Name */}
      <form className="yt-dual-search" onSubmit={runSearch}>
        <div className="yt-field">
          <label htmlFor="yt-creator-input">Particular YouTuber Name</label>
          <input
            id="yt-creator-input"
            type="text"
            placeholder="e.g. Apna College, Traversy Media, CodeWithHarry..."
            value={youtuberQuery}
            onChange={(e) => setYoutuberQuery(e.target.value)}
          />
        </div>

        <div className="yt-field">
          <label htmlFor="yt-course-input">Course / Subject Name</label>
          <input
            id="yt-course-input"
            type="text"
            placeholder="e.g. React, DSA, Python, Docker, SQL..."
            value={courseQuery}
            onChange={(e) => setCourseQuery(e.target.value)}
          />
        </div>

        <div className="yt-search-actions">
          <label
            className="yt-check-label"
            title="Only fetch 20+ min full courses in YouTube search"
          >
            <input
              type="checkbox"
              checked={onlyLongCourses}
              onChange={(e) => setOnlyLongCourses(e.target.checked)}
            />
            <span>Long Courses</span>
          </label>

          <button type="submit" className="yt-primary-btn" disabled={loadingLive}>
            {loadingLive ? 'Searching...' : 'Search Videos'}
          </button>

          {combinedQuery && (
            <>
              <a
                className="yt-ext-btn"
                href={ytSearchUrl(combinedQuery)}
                target="_blank"
                rel="noreferrer"
              >
                YouTube ↗
              </a>
              <button
                type="button"
                className="yt-clear-btn"
                onClick={handleClear}
                aria-label="Clear search"
              >
                ✕
              </button>
            </>
          )}
        </div>
      </form>

      {/* Quick-Pick YouTubers Strip */}
      <div className="yt-creator-strip">
        <span className="yt-strip-label">YouTubers:</span>
        <div className="yt-strip-chips">
          <button
            type="button"
            className={!youtuberQuery ? 'active' : ''}
            onClick={() => handleSelectCreator('')}
          >
            All Creators
          </button>
          {POPULAR_YOUTUBERS.map((creator) => (
            <button
              type="button"
              key={creator}
              className={
                youtuberQuery.toLowerCase() === creator.toLowerCase() ? 'active' : ''
              }
              onClick={() => handleSelectCreator(creator)}
            >
              {creator}
            </button>
          ))}
        </div>
      </div>

      {/* Matched Channel Banner */}
      {mode === 'live' && matchedChannel && (
        <div className="yt-matched-banner">
          {matchedChannel.avatarUrl && (
            <img src={matchedChannel.avatarUrl} alt={matchedChannel.title} />
          )}
          <span>
            Showing videos from <strong>{matchedChannel.title}</strong>
            {courseQuery ? (
              <>
                {' '}
                for course <strong>"{courseQuery}"</strong>
              </>
            ) : null}
          </span>
        </div>
      )}

      {/* Subject Category Pills */}
      {mode === 'courses' && (
        <div className="yt-cats" role="tablist" aria-label="Course Subjects">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              className={cat === c ? 'active' : ''}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {liveError && <div className="yt-error-box">{liveError}</div>}

      {/* Video Grid */}
      {loadingLive ? (
        <div className="yt-grid">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="yt-skeleton-card">
              <div className="yt-skel-thumb" />
              <div className="yt-skel-row">
                <div className="yt-skel-avatar" />
                <div className="yt-skel-lines">
                  <div className="yt-skel-line" />
                  <div className="yt-skel-line short" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : displayedList.length === 0 ? (
        <div className="yt-empty">
          <p>
            No video matched{' '}
            <strong>
              {youtuberQuery ? `YouTuber "${youtuberQuery}"` : 'your query'}
              {courseQuery ? ` + "${courseQuery}"` : ''}
            </strong>
            .
          </p>
          <a
            className="yt-ext-btn"
            href={ytSearchUrl(combinedQuery || 'full programming course')}
            target="_blank"
            rel="noreferrer"
          >
            Search "{combinedQuery || 'Course'}" on YouTube ↗
          </a>
        </div>
      ) : (
        <div className="yt-grid">
          {displayedList.map((v) => {
            const watchUrl = ytWatchUrl(v);
            const isMenuOpen = openMenuId === v.id;
            const isNoteOpen = expandedNoteId === v.id;
            const isAdded = Boolean(addedIds[v.id]);

            return (
              <article key={v.id} className="yt-card">
                <button
                  type="button"
                  className="yt-thumb-btn"
                  onClick={() => setActiveVideo(v)}
                  aria-label={`Play ${v.title}`}
                >
                  <VideoThumb video={v} />
                </button>

                <div className="yt-meta-row">
                  <div
                    className="yt-avatar"
                    style={{ backgroundColor: v.avatarBg }}
                    title={v.channel}
                  >
                    {v.avatarUrl ? (
                      <img src={v.avatarUrl} alt={v.channel} className="yt-avatar-img" />
                    ) : (
                      v.avatar
                    )}
                  </div>

                  <div className="yt-info">
                    <button
                      type="button"
                      className="yt-title-btn"
                      onClick={() => setActiveVideo(v)}
                    >
                      <h3>{v.title}</h3>
                    </button>

                    <div className="yt-channel-line">
                      <button
                        type="button"
                        className="yt-channel-btn"
                        title={`Show videos by ${v.channel}`}
                        onClick={() => handleSelectCreator(v.channel)}
                      >
                        {v.channel}
                      </button>
                      {v.verified && (
                        <span className="yt-verified" title="Verified Channel">
                          ✓
                        </span>
                      )}
                    </div>

                    <div className="yt-stats-line">
                      <span>▷ {v.views}</span>
                      <span>•</span>
                      <span>{v.uploaded}</span>
                    </div>

                    <div className="yt-quick-chips">
                      <button
                        type="button"
                        className="yt-mini-btn"
                        onClick={() => toggleNote(v.id)}
                      >
                        {isNoteOpen ? 'Hide Note' : 'Study Note'}
                      </button>
                      <button
                        type="button"
                        className={`yt-mini-btn ${isAdded ? 'added' : ''}`}
                        onClick={() => handleAddTask(v)}
                      >
                        {isAdded ? '✓ Added' : '+ Add Task'}
                      </button>
                    </div>
                  </div>

                  <div className="yt-menu-wrap" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="yt-kebab"
                      aria-label="More options"
                      onClick={() => setOpenMenuId(isMenuOpen ? null : v.id)}
                    >
                      ⋮
                    </button>

                    {isMenuOpen && (
                      <div className="yt-dropdown">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideo(v);
                            setOpenMenuId(null);
                          }}
                        >
                          ▶ Play Inside App
                        </button>
                        <a href={watchUrl} target="_blank" rel="noreferrer">
                          ↗ Watch on YouTube
                        </a>
                        <button
                          type="button"
                          onClick={() => handleSelectCreator(v.channel)}
                        >
                          👤 More by {v.channel}
                        </button>
                        <button type="button" onClick={() => toggleNote(v.id)}>
                          📝 {isNoteOpen ? 'Hide Study Note' : 'View Study Note'}
                        </button>
                        <button type="button" onClick={() => handleAddTask(v)}>
                          {isAdded ? '✓ Added to Tasks' : '+ Add to Study Tasks'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {isNoteOpen && (
                  <p className="yt-note">
                    <strong>Study Note:</strong> {v.note}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Embedded YouTube Player Modal */}
      {activeVideo && (
        <div
          className="yt-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
        >
          <div className="yt-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="yt-modal-head">
              <div>
                <span className="yt-modal-ch">{activeVideo.channel}</span>
                <h2>{activeVideo.title}</h2>
              </div>
              <button
                type="button"
                className="yt-modal-close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close player"
              >
                ✕
              </button>
            </div>

            <div className="yt-player-frame">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="yt-modal-footer">
              <p className="yt-modal-note">
                <strong>Study Note:</strong> {activeVideo.note}
              </p>
              <div className="yt-modal-actions">
                <button
                  type="button"
                  className={`yt-mini-btn ${addedIds[activeVideo.id] ? 'added' : ''}`}
                  onClick={() => handleAddTask(activeVideo)}
                >
                  {addedIds[activeVideo.id] ? '✓ Added' : '+ Add Task'}
                </button>
                <a
                  className="yt-primary-btn"
                  href={ytWatchUrl(activeVideo)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open on YouTube ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

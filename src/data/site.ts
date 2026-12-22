// All site copy lives here. Edit this file to update the portfolio.

export const person = {
  name: 'Chereub Rajesh',
  role: 'Software Engineer',
  location: 'Jaipur, India',
  lead:
    'I build mobile apps that treat sensitive data with care. Flutter on the surface, Python underneath, and native Kotlin or Swift wherever the framework runs out of road.',
  background:
    'Computer science undergrad at Manipal University Jaipur, graduating 2027. Currently a software engineer intern at Sorora Health.',
};

export const links = [
  { label: 'GitHub', href: 'https://github.com/CHERRYSLASH' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chereub-rajesh' },
  { label: 'Email', href: 'mailto:chereubrajesh.k@gmail.com' },
];

export const work = {
  kicker: 'Things I have shipped.',
  intro:
    'One internship building privacy-first health software, and three projects I took from an empty repo to a working app.',
  items: [
    {
      kind: 'Internship',
      title: 'Sorora Health',
      meta: 'Software Engineer Intern / 2026 - Present / Remote',
      summary:
        'A cross-platform health app where the hard constraint is privacy: behavioural and biometric signals get used without raw personal data ever leaving the device.',
      points: [
        'Built the Flutter app with BLoC state management, tuned for a calm, sensory-friendly UI on iOS and Android.',
        'Wrote Kotlin and Swift method channels to capture high-frequency behavioural signals without stalling the UI.',
        'Built a zero-retention FastAPI pipeline that strips PII before storage, with hardware-backed encryption on device.',
      ],
      tags: ['Flutter', 'BLoC', 'Kotlin', 'Swift', 'Python', 'FastAPI'],
    },
    {
      kind: 'Assistive AI',
      title: 'Cogni Anchor',
      repo: 'https://github.com/olildu/cogni_anchor',
      meta: 'Mobile app + AI backend',
      summary:
        'A support app for people living with cognitive impairments, with a voice assistant they can talk to and tools that keep caregivers close.',
      points: [
        'Voice conversations powered by a LangGraph backend with Whisper speech recognition.',
        'On-device face recognition with TFLite, so familiar people are identified with low latency.',
        'Live GPS tracking and remote microphone access over WebSockets and Firebase Cloud Messaging.',
      ],
      tags: ['Flutter', 'Python', 'LangGraph', 'Firebase', 'TFLite'],
    },
    {
      kind: 'Systems',
      title: 'Local File Search',
      repo: 'https://github.com/CHERRYSLASH/Search-Engine',
      meta: 'Search engine for your own disk',
      summary:
        'A fast search engine for local files, built on an inverted index that stays current as files change.',
      points: [
        'Indexing pipeline that scans, tokenises and updates metadata through OS file-system watchers.',
        'Results ranked by relevance, with newer files first on ties.',
        'Partial-word matching across filenames and the text of TXT, PDF and DOCX files.',
      ],
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Whoosh', 'Flutter'],
    },
    {
      kind: 'Marketplace',
      title: 'Revalue',
      repo: 'https://github.com/CHERRYSLASH/Revalue',
      meta: 'Mobile marketplace app',
      summary:
        'A second-hand marketplace app with category browsing, product discovery and email sign-in.',
      points: [
        'Email and password sign-up and login against a REST API, with JWT sessions.',
        'Modular UI components for listings, navigation and item detail views.',
        'Architecture laid out to support personalised recommendations.',
      ],
      tags: ['Flutter', 'BLoC'],
    },
  ],
};

export const toolkit = [
  { label: 'Languages', items: ['C/C++', 'Python', 'JavaScript', 'SQL', 'Dart'] },
  { label: 'Frameworks', items: ['Flutter', 'FastAPI', 'Flask', 'Redis', 'Streamlit'] },
  { label: 'AI / ML', items: ['OpenCV', 'scikit-learn', 'NumPy', 'Pandas'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Google Cloud', 'Firebase'] },
];

export const education = {
  school: 'Manipal University Jaipur',
  degree: 'B.Tech, Computer Science Engineering',
  meta: '2023 - 2027 / CGPA 7.87',
  certifications: [
    'Deloitte Capstone Project',
    'Google AI Essentials',
    'Fundamentals of Network Communication',
    'Introduction to Machine Learning',
    'Dynamic Programming, Greedy Algorithms',
    'Microcontroller and Industrial Applications',
  ],
};

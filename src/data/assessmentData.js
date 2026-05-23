// ── Pathfinder Assessment Data ──

export const QUESTIONS = [
  {
    id: 'role',
    text: 'Where are you right now in your journey?',
    subtitle: 'This helps us tailor your recommendations.',
    type: 'role',
    options: [
      { value: 'student', label: 'Student', icon: '🎓', desc: 'Currently enrolled in college or university' },
      { value: 'working', label: 'Working Professional', icon: '💼', desc: 'Currently employed or job-seeking' },
    ],
  },
  {
    id: 'q1',
    text: 'When you walk into a new project, what\'s your first instinct?',
    type: 'personality',
    trait: ['innovator', 'analyst', 'leader', 'creator', 'helper'],
    options: [
      { value: 'innovator', label: 'Brainstorm bold new ideas' },
      { value: 'analyst', label: 'Map out the data and logic first' },
      { value: 'leader', label: 'Rally the team and set a vision' },
      { value: 'creator', label: 'Sketch or prototype something tangible' },
      { value: 'helper', label: 'Understand how it helps people' },
    ],
  },
  {
    id: 'q2',
    text: 'Which environment makes you feel most alive?',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Fast-moving startup or lab' },
      { value: 'analyst', label: 'Structured research or finance setting' },
      { value: 'leader', label: 'Large organisation with real impact' },
      { value: 'creator', label: 'Studio, agency, or design space' },
      { value: 'helper', label: 'Community, school, or healthcare setting' },
    ],
  },
  {
    id: 'q3',
    text: 'Your biggest career motivator is…',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Disrupting the status quo' },
      { value: 'analyst', label: 'Mastering complex systems' },
      { value: 'leader', label: 'Influencing people and strategy' },
      { value: 'creator', label: 'Making something beautiful or expressive' },
      { value: 'helper', label: 'Improving lives directly' },
    ],
  },
  {
    id: 'q4',
    text: 'A colleague is stuck on a hard problem. You…',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Suggest an unconventional approach' },
      { value: 'analyst', label: 'Break it down step by step with them' },
      { value: 'leader', label: 'Connect them with the right people' },
      { value: 'creator', label: 'Draw it out or use a metaphor' },
      { value: 'helper', label: 'Listen deeply and offer emotional support first' },
    ],
  },
  {
    id: 'q5',
    text: 'Which of these superpowers feels most like you?',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Seeing opportunity where others see problems' },
      { value: 'analyst', label: 'Spotting patterns hidden in noise' },
      { value: 'leader', label: 'Inspiring trust and action in others' },
      { value: 'creator', label: 'Turning abstract ideas into real things' },
      { value: 'helper', label: 'Making everyone feel seen and valued' },
    ],
  },
  {
    id: 'q6',
    text: 'How do you prefer to learn something new?',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Experiment and iterate rapidly' },
      { value: 'analyst', label: 'Read deeply, then apply systematically' },
      { value: 'leader', label: 'Learn from mentors and through doing' },
      { value: 'creator', label: 'Watch, observe, then recreate it myself' },
      { value: 'helper', label: 'Discuss and teach others to solidify it' },
    ],
  },
  {
    id: 'q7',
    text: 'What do friends or colleagues ask for your help with?',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Brainstorming wild ideas' },
      { value: 'analyst', label: 'Making sense of complex information' },
      { value: 'leader', label: 'Navigating tough decisions or conflicts' },
      { value: 'creator', label: 'Design, writing, or creative work' },
      { value: 'helper', label: 'Emotional support or personal advice' },
    ],
  },
  {
    id: 'q8',
    text: 'In five years, you picture yourself…',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Launching something that didn\'t exist before' },
      { value: 'analyst', label: 'Being the go-to expert in a specialised field' },
      { value: 'leader', label: 'Leading a team or organisation' },
      { value: 'creator', label: 'Recognised for a body of creative work' },
      { value: 'helper', label: 'Deeply embedded in a cause that matters' },
    ],
  },
  {
    id: 'q9',
    text: 'Your ideal work week looks like…',
    type: 'personality',
    options: [
      { value: 'innovator', label: 'Autonomous, unpredictable, always changing' },
      { value: 'analyst', label: 'Focused deep-work blocks with clear goals' },
      { value: 'leader', label: 'Mix of strategy meetings and execution' },
      { value: 'creator', label: 'Long creative flows interrupted by feedback' },
      { value: 'helper', label: 'Consistent interaction with people I\'m serving' },
    ],
  },
]

// ── Personality Profiles ──
export const PERSONALITIES = {
  innovator: {
    type: 'The Innovator',
    tagline: 'You see the future before it arrives.',
    color: '#2d6b6b',
    accent: '#3d8080',
    icon: '🚀',
    description:
      'You thrive on disruption and love turning "what if" into reality. Conventional paths bore you — you want to build, launch, and lead change. Your restless curiosity and risk tolerance make you a natural entrepreneur or product visionary.',
    strengths: ['Creative thinking', 'Risk tolerance', 'Adaptability', 'Visionary outlook'],
    weaknesses: ['May struggle with routine tasks', 'Can overlook details', 'Restlessness'],
    opportunities_student: [
      'Startup incubator programs at your university',
      'Hackathons and innovation challenges',
      'Product management internships at tech companies',
      'Join or found an entrepreneurship club',
    ],
    opportunities_working: [
      'Internal innovation or R&D teams',
      'Startup ecosystems and accelerators',
      'Product leadership roles',
      'Angel investing or side ventures',
    ],
    threats: ['Burnout from constant pivoting', 'Market competition', 'Impatience with slow institutions'],
    careers: ['Product Manager', 'Entrepreneur / Founder', 'Venture Capitalist', 'Innovation Consultant', 'UX Strategist', 'Chief Technology Officer'],
    colleges_student: [
      { name: 'MIT', program: 'Entrepreneurship & Innovation', location: 'Cambridge, MA' },
      { name: 'Stanford University', program: 'Design Thinking (d.school)', location: 'Stanford, CA' },
      { name: 'Babson College', program: 'Entrepreneurship', location: 'Wellesley, MA' },
      { name: 'Carnegie Mellon', program: 'Technology & Innovation', location: 'Pittsburgh, PA' },
    ],
    jobs_working: [
      { title: 'Product Manager', company: 'Google', type: 'Full-time', salary: '$130k–$180k' },
      { title: 'Innovation Lead', company: 'McKinsey & Co.', type: 'Full-time', salary: '$120k–$160k' },
      { title: 'Startup Founder', company: 'Y Combinator Batch', type: 'Entrepreneurial', salary: 'Equity-based' },
      { title: 'Head of Product', company: 'Series B Startup', type: 'Full-time', salary: '$110k–$150k' },
    ],
  },

  analyst: {
    type: 'The Analyst',
    tagline: 'You find truth hidden in complexity.',
    color: '#7c1d1d',
    accent: '#9e2a2a',
    icon: '🔬',
    description:
      'Patterns, data, and logic are your native language. You love going deep on a topic, deriving insight from complexity, and building systems that work with precision. Others rely on your clarity when everything feels uncertain.',
    strengths: ['Critical thinking', 'Data literacy', 'Deep focus', 'Systematic approach'],
    weaknesses: ['Can over-analyse decisions', 'May avoid ambiguity', 'Communication of technical insights'],
    opportunities_student: [
      'Research assistantships in labs or departments',
      'Data science and quantitative internships',
      'Case competitions (consulting, finance)',
      'Certifications in Python, SQL, or statistics',
    ],
    opportunities_working: [
      'Senior analyst or data science leadership roles',
      'Academic research or think-tank positions',
      'Financial modelling and strategy roles',
      'AI/ML engineering pathways',
    ],
    threats: ['Automation of routine analysis', 'Communication gaps with non-technical stakeholders', 'Analysis paralysis'],
    careers: ['Data Scientist', 'Financial Analyst', 'Research Scientist', 'Consultant', 'Quantitative Analyst', 'Policy Analyst'],
    colleges_student: [
      { name: 'University of Chicago', program: 'Statistics & Economics', location: 'Chicago, IL' },
      { name: 'UC Berkeley', program: 'Data Science', location: 'Berkeley, CA' },
      { name: 'London School of Economics', program: 'Economics & Finance', location: 'London, UK' },
      { name: 'Georgia Tech', program: 'Industrial Engineering / Analytics', location: 'Atlanta, GA' },
    ],
    jobs_working: [
      { title: 'Senior Data Scientist', company: 'Meta', type: 'Full-time', salary: '$150k–$200k' },
      { title: 'Quantitative Analyst', company: 'Goldman Sachs', type: 'Full-time', salary: '$130k–$180k' },
      { title: 'Strategy Consultant', company: 'Boston Consulting Group', type: 'Full-time', salary: '$110k–$160k' },
      { title: 'Research Scientist', company: 'DeepMind', type: 'Full-time', salary: '$140k–$190k' },
    ],
  },

  leader: {
    type: 'The Leader',
    tagline: 'You move people toward what matters.',
    color: '#5a4a1a',
    accent: '#c9933a',
    icon: '⚡',
    description:
      'You\'re energised by people, strategy, and real-world impact. You naturally step into the gap when direction is needed and have an instinct for aligning teams around a common goal. Your ability to inspire and execute makes you a force in any organisation.',
    strengths: ['Strategic thinking', 'Interpersonal influence', 'Decision-making under pressure', 'Team building'],
    weaknesses: ['Can carry too much', 'May neglect technical depth', 'High expectations of others'],
    opportunities_student: [
      'Student government and leadership roles',
      'Management consulting internships',
      'MBA pipeline programs at top firms',
      'Non-profit board observer positions',
    ],
    opportunities_working: [
      'People management and director track',
      'Executive MBA programs',
      'Board advisory and governance roles',
      'Social enterprise leadership',
    ],
    threats: ['Organisational politics', 'Burnout from managing others', 'Leadership without authority in large firms'],
    careers: ['General Manager', 'Management Consultant', 'Chief Operating Officer', 'Non-profit Director', 'Politician / Public Servant', 'HR & Talent Executive'],
    colleges_student: [
      { name: 'Harvard University', program: 'Public Policy / Business', location: 'Cambridge, MA' },
      { name: 'Wharton (UPenn)', program: 'Management & Leadership', location: 'Philadelphia, PA' },
      { name: 'Northwestern (Kellogg)', program: 'Management', location: 'Evanston, IL' },
      { name: 'Georgetown University', program: 'Government / International Affairs', location: 'Washington, DC' },
    ],
    jobs_working: [
      { title: 'Senior Manager', company: 'Amazon', type: 'Full-time', salary: '$120k–$160k' },
      { title: 'Associate Partner', company: 'Accenture Strategy', type: 'Full-time', salary: '$140k–$180k' },
      { title: 'Executive Director', company: 'Non-profit / NGO', type: 'Full-time', salary: '$90k–$130k' },
      { title: 'VP of Operations', company: 'Fortune 500', type: 'Full-time', salary: '$130k–$175k' },
    ],
  },

  creator: {
    type: 'The Creator',
    tagline: 'You shape the world through what you make.',
    color: '#2a4a6b',
    accent: '#3a6b9e',
    icon: '🎨',
    description:
      'You think in images, stories, and experiences. You have the rare ability to translate abstract ideas into tangible, beautiful things that resonate deeply with others. The world needs what you make — and increasingly, it will pay well for it.',
    strengths: ['Visual and conceptual thinking', 'Storytelling', 'Attention to craft', 'Empathy in design'],
    weaknesses: ['May undervalue business skills', 'Client feedback can be hard', 'Income variability as freelancer'],
    opportunities_student: [
      'Portfolio development through projects and freelancing',
      'Design and creative internships',
      'Film, music, or arts competitions',
      'UX/UI bootcamps or design programs',
    ],
    opportunities_working: [
      'Senior creative director roles',
      'Brand and content strategy',
      'UX/product design at tech companies',
      'Creative entrepreneurship and IP licensing',
    ],
    threats: ['AI-generated content disruption', 'Oversaturated creative markets', 'Spec work culture undervaluing creators'],
    careers: ['UX/UI Designer', 'Art Director', 'Content Strategist', 'Filmmaker / Animator', 'Brand Designer', 'Architect / Interior Designer'],
    colleges_student: [
      { name: 'RISD', program: 'Graphic Design / Fine Arts', location: 'Providence, RI' },
      { name: 'Parsons School of Design', program: 'Design & Technology', location: 'New York, NY' },
      { name: 'SVA (School of Visual Arts)', program: 'UX Design', location: 'New York, NY' },
      { name: 'USC School of Cinematic Arts', program: 'Film & Media', location: 'Los Angeles, CA' },
    ],
    jobs_working: [
      { title: 'Senior UX Designer', company: 'Apple', type: 'Full-time', salary: '$130k–$170k' },
      { title: 'Creative Director', company: 'Ogilvy', type: 'Full-time', salary: '$110k–$150k' },
      { title: 'Brand Designer', company: 'Airbnb', type: 'Full-time', salary: '$120k–$160k' },
      { title: 'Content Strategist', company: 'Netflix', type: 'Full-time', salary: '$100k–$140k' },
    ],
  },

  helper: {
    type: 'The Helper',
    tagline: 'You make the human difference.',
    color: '#2d6b2d',
    accent: '#3d8a3d',
    icon: '🌱',
    description:
      'Your greatest reward is seeing others thrive because of you. You\'re emotionally intelligent, a deeply empathetic listener, and driven by purpose over prestige. You have an extraordinary ability to build trust — which is the currency of every great career.',
    strengths: ['Empathy and emotional intelligence', 'Active listening', 'Conflict resolution', 'Long-term relationship building'],
    weaknesses: ['May neglect own needs', 'Boundary-setting can be hard', 'Underrepresented in higher-paying fields'],
    opportunities_student: [
      'Clinical, counselling, or social work placements',
      'Teaching assistantships and tutoring',
      'Community service and NGO internships',
      'Healthcare administration programs',
    ],
    opportunities_working: [
      'People & culture leadership roles',
      'Clinical psychology or counselling pathways',
      'Non-profit executive leadership',
      'Social enterprise and impact investing',
    ],
    threats: ['Emotional burnout in caring professions', 'Underfunding in social sector', 'Undervaluing of soft skills in job market'],
    careers: ['Counsellor / Therapist', 'Nurse / Healthcare Practitioner', 'Social Worker', 'HR Business Partner', 'Teacher / Professor', 'Public Health Advocate'],
    colleges_student: [
      { name: 'Johns Hopkins', program: 'Public Health', location: 'Baltimore, MD' },
      { name: 'Columbia University', program: 'Social Work', location: 'New York, NY' },
      { name: 'NYU', program: 'Counselling & Psychology', location: 'New York, NY' },
      { name: 'Vanderbilt University', program: 'Education & Human Development', location: 'Nashville, TN' },
    ],
    jobs_working: [
      { title: 'HR Business Partner', company: 'Microsoft', type: 'Full-time', salary: '$90k–$130k' },
      { title: 'Clinical Psychologist', company: 'Healthcare Network', type: 'Full-time', salary: '$80k–$120k' },
      { title: 'Director of Impact', company: 'NGO / Non-profit', type: 'Full-time', salary: '$75k–$110k' },
      { title: 'Learning & Development Lead', company: 'Deloitte', type: 'Full-time', salary: '$95k–$135k' },
    ],
  },
}

// ── Scoring Logic ──
export function scoreAnswers(answers) {
  const scores = { innovator: 0, analyst: 0, leader: 0, creator: 0, helper: 0 }

  Object.entries(answers).forEach(([id, value]) => {
    if (id === 'role') return
    if (scores[value] !== undefined) scores[value]++
  })

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  return sorted[0][0] // return dominant type
}

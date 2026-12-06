export const COHORT = { name: 'Cohort 07', start: 'Jan 11, 2027', deadline: 'Jan 2, 2027', seatsTotal: 30, seatsLeft: 9 }

export const MODULES = [
  { id: 'm1', title: 'Web Foundations', range: 'W01–W03', weeks: [
    { t: 'Semantic HTML and accessibility', topics: ['Document outline and landmarks', 'Forms, labels and focus order', 'Reading a Lighthouse audit'], out: 'Accessible resume page' },
    { t: 'CSS layout that survives real screens', topics: ['Flexbox and grid patterns', 'Fluid type and spacing', 'Mobile-first breakpoints'], out: 'Responsive pricing page' },
    { t: 'JavaScript fundamentals', topics: ['Types, scope and closures', 'Arrays, objects and iteration', 'DOM events and delegation'], out: 'Vanilla JS expense tracker' },
  ] },
  { id: 'm2', title: 'Modern JavaScript and Tooling', range: 'W04–W06', weeks: [
    { t: 'ES6+ and asynchronous code', topics: ['Modules and destructuring', 'Promises and async/await', 'Fetching and caching API data'], out: 'Weather dashboard with offline cache' },
    { t: 'Git, npm and the build pipeline', topics: ['Branching and pull requests', 'Vite, bundling and env files', 'Debugging with browser devtools'], out: 'Open-source bug fix PR' },
    { t: 'TypeScript essentials', topics: ['Types, interfaces and generics', 'Typing API responses', 'Migrating JS safely'], out: 'Typed API client library' },
  ] },
  { id: 'm3', title: 'React in Depth', range: 'W07–W09', weeks: [
    { t: 'Components, props and state', topics: ['Composition over inheritance', 'Lifting state up', 'Rendering lists and keys'], out: 'Kanban board' },
    { t: 'Hooks and effects', topics: ['useEffect and cleanup', 'useReducer and context', 'Writing custom hooks'], out: 'Habit tracker with local persistence' },
    { t: 'Routing, forms and data fetching', topics: ['Client-side routing', 'Validation and error states', 'Loading, empty and failure UI'], out: 'Job-board app with filters' },
  ] },
  { id: 'm4', title: 'Ship It', range: 'W10–W12', weeks: [
    { t: 'Testing and performance', topics: ['Component tests with Testing Library', 'Core Web Vitals', 'Code splitting and lazy loading'], out: 'Test suite and perf report' },
    { t: 'Capstone build', topics: ['Scoping with a mentor', 'Daily standups and code review', 'Deploying to production'], out: 'Capstone live on Vercel' },
    { t: 'Demo day and interview prep', topics: ['Live demo to hiring partners', 'Mock technical rounds', 'Portfolio and resume review'], out: 'Demo day presentation' },
  ] },
]

export const MENTORS = [
  { name: 'Ananya Rao', role: 'Staff Frontend Engineer', co: ['Razorpay', 'Flipkart'], bio: 'Led the checkout design system used across 40+ merchant surfaces. Teaches CSS architecture and performance.' },
  { name: 'Karthik Menon', role: 'Senior Software Engineer', co: ['Atlassian', 'Zoho'], bio: 'Works on collaborative editing in React. Runs the hooks and state-management weeks.' },
  { name: 'Ishita Bose', role: 'Engineering Manager', co: ['Swiggy', 'Microsoft'], bio: 'Has hired more than 60 junior engineers. Owns the capstone reviews and mock interviews.' },
]

export const OUTCOMES = [
  { n: '87%', l: 'placed within 6 months of graduating' },
  { n: '₹9.2L', l: 'median first-year salary' },
  { n: '214', l: 'graduates across six cohorts' },
  { n: '12:1', l: 'learner-to-mentor ratio' },
]

export const TUITION = 120000
export const PLANS = [
  { id: 'upfront', label: 'Pay upfront', months: 1, total: 108000, note: '10% early-payment discount' },
  { id: 'emi3', label: '3-month EMI', months: 3, total: 114000, note: 'Starts the month you enrol' },
  { id: 'emi6', label: '6-month EMI', months: 6, total: 123000, note: 'Lowest monthly outgo' },
]

export const FAQS = [
  { q: 'Do I need prior coding experience?', a: 'No. Week 1 starts from semantic HTML. You do need about 20 hours a week for live sessions and projects, and a laptop made after 2016.' },
  { q: 'When are the live sessions?', a: 'Weekdays 7:30–9:30 pm IST, plus a Saturday build lab from 10 am to 1 pm. Every session is recorded for 90 days.' },
  { q: 'How does the application work?', a: 'Submit the form below, then complete a 30-minute logic and CSS screen. Decisions are sent within 3 working days.' },
  { q: 'What if I miss the cohort deadline?', a: 'Applications close on January 2, or earlier if seats fill. You can join the waitlist for the next cohort from the same form.' },
  { q: 'Is there a refund policy?', a: 'Yes. Withdraw within the first 14 days for a full refund. After that, remaining EMI instalments are cancelled, not charged.' },
]

export const lessons = [
  {
    id: 'mental-model',
    number: '01',
    title: 'React mental model',
    subtitle: 'Components, JSX, rendering, and the root',
    goal: 'Understand what React is doing before learning APIs.',
    learn: [
      'A component is a function that describes a piece of UI.',
      'JSX is JavaScript syntax for describing elements and components.',
      'React renders a tree and updates the DOM when inputs change.',
      'Rendering should be pure: calculate UI, do not perform side effects.',
    ],
    tradeoffs: [
      'React gives composable UI and predictable data flow, but adds a build step and a mental model.',
      'A re-render is not the same as rebuilding the whole page; React commits only needed DOM changes.',
    ],
    build: 'Create a Profile component that returns a heading, paragraph, and button. Then split the button into its own component.',
    code: `function Profile() {
  return (
    <section>
      <h1>Learning React</h1>
      <p>One concept at a time.</p>
    </section>
  )
}`,
    demo: 'mental',
    quiz: [
      { question: 'What should a render function primarily do?', options: ['Fetch data', 'Calculate UI from inputs', 'Mutate the DOM', 'Start timers'], answer: 1, explanation: 'Rendering should be pure. Effects and event handlers handle work outside the calculation of UI.' },
      { question: 'What is JSX?', options: ['A database', 'A CSS framework', 'JavaScript syntax for describing UI', 'A browser API'], answer: 2, explanation: 'JSX is transformed into JavaScript calls that describe the UI tree.' },
    ],
  },
  {
    id: 'composition',
    number: '02',
    title: 'Composition and JSX',
    subtitle: 'Build UI from reusable pieces',
    goal: 'Learn how to split a screen without creating pointless components.',
    learn: [
      'Use components for reusable behavior, visual boundaries, or meaningful concepts.',
      'Component names start with uppercase letters; HTML tags are lowercase.',
      'Fragments group siblings without adding a DOM node.',
      'Use semantic HTML first, then add components around meaningful UI.',
    ],
    tradeoffs: [
      'More components improve reuse and testing, but too many tiny components make code harder to follow.',
      'Composition is usually preferable to inheritance for React UI.',
    ],
    build: 'Turn a page into Header, MainContent, and Footer components. Keep the page semantic.',
    code: `function App() {
  return (
    <>
      <Header />
      <main><MainContent /></main>
      <Footer />
    </>
  )
}`,
    demo: 'composition',
    quiz: [
      { question: 'Which name is treated as a custom component?', options: ['button', 'Card', 'section', 'input'], answer: 1, explanation: 'Uppercase names tell JSX to resolve the name as a JavaScript component.' },
      { question: 'What does a Fragment do?', options: ['Adds a div', 'Adds CSS', 'Groups elements without an extra DOM node', 'Creates state'], answer: 2, explanation: 'The <>...</> syntax groups siblings without adding a wrapper element.' },
    ],
  },
  {
    id: 'props-data-flow',
    number: '03',
    title: 'Props and data flow',
    subtitle: 'Parent to child, callbacks back up',
    goal: 'Understand the main direction of information in React.',
    learn: [
      'Props are read-only inputs passed from a parent to a child.',
      'A child communicates upward by calling a callback prop.',
      'Avoid changing props or reaching into a parent component directly.',
      'When two siblings need shared data, lift state to their common parent.',
    ],
    tradeoffs: [
      'Props make dependencies explicit, but deeply passing them can become prop drilling.',
      'Context can reduce prop drilling, but it creates an implicit dependency and broad re-render boundaries.',
    ],
    build: 'Create a UserCard that accepts name, role, and onSelect props. Make the parent display the selected user.',
    code: `function UserCard({ name, role, onSelect }) {
  return (
    <button onClick={() => onSelect(name)}>
      {name} · {role}
    </button>
  )
}`,
    demo: 'props',
    quiz: [
      { question: 'What are props?', options: ['Mutable global variables', 'Read-only component inputs', 'CSS rules', 'DOM nodes'], answer: 1, explanation: 'Props are values supplied by the parent. The child should treat them as read-only.' },
      { question: 'How does a child usually notify a parent?', options: ['Mutate parent state', 'Call a callback passed as a prop', 'Use innerHTML', 'Import the parent'], answer: 1, explanation: 'The parent passes a function; the child calls it with information.' },
    ],
  },
  {
    id: 'state-events',
    number: '04',
    title: 'State and events',
    subtitle: 'Make the interface remember and react',
    goal: 'Master useState, event handlers, batching, and functional updates.',
    learn: [
      'useState returns the current snapshot and a setter that schedules a re-render.',
      'Use functional updates when the next value depends on the previous value.',
      'Do not expect a state variable to change immediately inside the same handler.',
      'Pass a function to onClick; wrap it in an arrow function for custom arguments.',
    ],
    tradeoffs: [
      'Local state is simple and fast to reason about; shared state belongs higher in the tree.',
      'Multiple small state variables are often clearer, but related values may be grouped when they always change together.',
    ],
    build: 'Build a counter with +1, +5, and Reset. Then make +1 run twice with functional updates.',
    code: `const [count, setCount] = useState(0)

function addOne() {
  setCount((current) => current + 1)
}`,
    demo: 'state',
    quiz: [
      { question: 'What does useState return?', options: ['A Promise', 'A value and setter in an array', 'Only a setter', 'A DOM node'], answer: 1, explanation: 'For example: const [count, setCount] = useState(0).' },
      { question: 'Why use setCount(c => c + 1)?', options: ['It adds CSS', 'It reads the latest queued state', 'It prevents rendering', 'It changes props'], answer: 1, explanation: 'Functional updates are safe when multiple updates may be batched or depend on the previous value.' },
    ],
  },
  {
    id: 'forms-conditions',
    number: '05',
    title: 'Forms and conditional UI',
    subtitle: 'Controlled inputs and explicit UI states',
    goal: 'Build forms without manually querying or mutating the DOM.',
    learn: [
      'A controlled input gets value from state and updates it with onChange.',
      'Use event.preventDefault() for client-side form submission.',
      'Use && for show-if and a ternary for either/or UI.',
      'Model loading, error, empty, and success states explicitly.',
    ],
    tradeoffs: [
      'Controlled inputs give React one source of truth, but can require more code for large forms.',
      'Uncontrolled inputs can be useful for simple forms or integrations through refs.',
    ],
    build: 'Build a name form with empty, typing, and submitted states. Do not use document.getElementById or innerHTML.',
    code: `const [name, setName] = useState('')

<form onSubmit={handleSubmit}>
  <input value={name} onChange={(event) => setName(event.target.value)} />
  {name && <p>Hello, {name}</p>}
</form>` ,
    demo: 'form',
    quiz: [
      { question: 'What makes an input controlled?', options: ['It has an id', 'React state owns its value', 'It uses CSS', 'It is inside a form'], answer: 1, explanation: 'value plus onChange connected to state makes React the source of truth.' },
      { question: 'What should a submit handler usually do first?', options: ['Reload the page', 'Call preventDefault', 'Mutate innerHTML', 'Call useEffect'], answer: 1, explanation: 'preventDefault stops the browser navigation so React can handle the submission.' },
    ],
  },
  {
    id: 'lists-derived',
    number: '06',
    title: 'Lists and derived state',
    subtitle: 'Map, keys, filtering, and source of truth',
    goal: 'Render collections and avoid redundant state.',
    learn: [
      'map transforms an array into rendered elements.',
      'Keys give sibling items stable identity; prefer database IDs.',
      'filter and reduce are usually calculated during render.',
      'Do not store a value in state if it can be calculated from existing state.',
    ],
    tradeoffs: [
      'Index keys are acceptable only when item order and identity never change.',
      'Memoization can optimize expensive derived calculations, but it adds complexity and is not automatic correctness.',
    ],
    build: 'Build a task list with add, toggle, filter, and completed count. Store tasks, not completedCount.',
    code: `const completed = tasks.filter((task) => task.done).length

{tasks.map((task) => (
  <Task key={task.id} task={task} />
))}`,
    demo: 'list',
    quiz: [
      { question: 'Why does a list item need a key?', options: ['For CSS', 'For stable identity during reconciliation', 'To pass state', 'To prevent all renders'], answer: 1, explanation: 'Keys let React match the same logical item between renders.' },
      { question: 'Where should completed count usually live?', options: ['Separate state', 'A ref', 'Derived from tasks during render', 'Context always'], answer: 2, explanation: 'It is redundant state; calculate it from tasks.' },
    ],
  },
  {
    id: 'effects-async',
    number: '07',
    title: 'Hooks and Effects',
    subtitle: 'useEffect, dependencies, cleanup, and async work',
    goal: 'Know exactly when an Effect belongs in a component and how it behaves.',
    learn: [
      'Effects synchronize with external systems after React commits a render.',
      'No dependency array means after every commit; [] means mount behavior; [value] means mount and value changes.',
      'Cleanup runs before a changed Effect is replaced and when the component unmounts.',
      'Do not use Effects for ordinary calculations or event-specific work.',
      'Hooks must be called at the top level of components or custom Hooks.',
    ],
    tradeoffs: [
      'Effects solve synchronization, but unnecessary Effects create loops, race conditions, and stale data.',
      'Strict Mode may run setup and cleanup twice in development to reveal missing cleanup; production behavior differs.',
    ],
    build: 'Add a document-title Effect, then a timer with cleanup. Predict the logs for each dependency array.',
    code: `useEffect(() => {
  document.title = \`Count: \${count}\`
}, [count])

useEffect(() => {
  const timer = setInterval(tick, 1000)
  return () => clearInterval(timer)
}, [])`,
    demo: 'effect',
    quiz: [
      { question: 'What is useEffect primarily for?', options: ['Calculating totals', 'Synchronizing with an external system', 'Replacing props', 'Styling'], answer: 1, explanation: 'Effects connect React to timers, network, browser APIs, subscriptions, and other external systems.' },
      { question: 'When does cleanup run?', options: ['Only on page close', 'Before replacement and on unmount', 'Before first setup only', 'Never'], answer: 1, explanation: 'Cleanup mirrors the previous setup and prevents leaks or stale work.' },
    ],
  },
  {
    id: 'refs-context',
    number: '08',
    title: 'Refs and Context',
    subtitle: 'Escape hatches and shared values',
    goal: 'Know when to use refs and when Context is worth the trade-off.',
    learn: [
      'useRef persists a mutable value without triggering re-renders.',
      'Refs can point to DOM nodes for focus or measurement.',
      'Context lets descendants read a Provider value without prop drilling.',
      'Context is not automatically a complete state-management solution.',
    ],
    tradeoffs: [
      'Refs are useful for imperative APIs but can bypass React’s declarative flow.',
      'Context reduces plumbing but can create hidden dependencies and broad update boundaries.',
    ],
    build: 'Create a focus button using useRef. Then imagine a ThemeContext and identify which components consume it.',
    code: `const inputRef = useRef(null)

function focusInput() {
  inputRef.current.focus()
}

<input ref={inputRef} />`,
    demo: 'ref',
    quiz: [
      { question: 'Does changing ref.current trigger a render?', options: ['Always', 'No', 'Only in production', 'Only with Context'], answer: 1, explanation: 'Refs persist mutable values but do not notify React to render.' },
      { question: 'What does Context help avoid?', options: ['All state', 'Some prop drilling', 'All network calls', 'All effects'], answer: 1, explanation: 'Context provides values to descendants without passing props through every intermediate component.' },
    ],
  },
  {
    id: 'reducer-custom',
    number: '09',
    title: 'Reducers and custom Hooks',
    subtitle: 'Scale state logic without losing clarity',
    goal: 'Recognize when state transitions deserve a reducer or reusable Hook.',
    learn: [
      'useReducer centralizes transitions as action plus current state to next state.',
      'Reducers should be pure and return new state without mutation.',
      'A custom Hook extracts reusable stateful logic, not UI markup.',
      'Custom Hooks share logic, not one shared state instance.',
    ],
    tradeoffs: [
      'Reducers are explicit and testable, but verbose for a single boolean or input.',
      'Custom Hooks reduce duplication, but should have a focused responsibility and clear inputs/outputs.',
    ],
    build: 'Convert the counter to useReducer with increment, addAmount, and reset actions. Extract a useToggle Hook.',
    code: `function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 }
    case 'reset': return { count: 0 }
    default: return state
  }
}`,
    demo: 'reducer',
    quiz: [
      { question: 'What should a reducer do?', options: ['Mutate the DOM', 'Return the next state from state and action', 'Fetch automatically', 'Render CSS'], answer: 1, explanation: 'A reducer is a pure state transition function.' },
      { question: 'What does a custom Hook share?', options: ['The same state instance', 'Reusable stateful logic', 'A DOM node always', 'A CSS file'], answer: 1, explanation: 'Each call gets its own state; the logic is reused.' },
    ],
  },
  {
    id: 'performance-architecture',
    number: '10',
    title: 'Performance and architecture',
    subtitle: 'Memoization, boundaries, testing, and decisions',
    goal: 'Understand trade-offs instead of memorizing optimization APIs.',
    learn: [
      'React.memo can skip a child render when props are equal.',
      'useMemo caches a calculation; useCallback caches a function reference.',
      'Optimize after measuring; memoization adds complexity and dependency risk.',
      'Good component boundaries make behavior easier to test and change.',
      'Separate server state, UI state, and derived data conceptually.',
    ],
    tradeoffs: [
      'Memoization helps with expensive work or referential equality, not ordinary small components.',
      'Global state libraries can coordinate distant state, but local state and lifted state are simpler when enough.',
    ],
    build: 'Explain which part of the task app is local state, derived data, and server state. Identify one place where memoization would not help.',
    code: `const visibleItems = useMemo(
  () => items.filter((item) => item.active),
  [items],
)`,
    demo: 'architecture',
    quiz: [
      { question: 'What does useMemo cache?', options: ['A component', 'A calculated value', 'A DOM element forever', 'A server'], answer: 1, explanation: 'useMemo caches a calculation result until dependencies change.' },
      { question: 'When should memoization be added?', options: ['Always', 'After identifying a real cost or reference problem', 'Before writing code', 'Only for strings'], answer: 1, explanation: 'Memoization is an optimization with its own complexity.' },
    ],
  },
]

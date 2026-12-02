export const guidedLabs = {
  'mental-model': {
    title: 'Build your first component from zero',
    intro: 'You do not need to search for code. Follow each step, save, and compare the result.',
    steps: [
      { title: 'Return one element', action: 'Replace the App return with one heading.', code: `function App() {\n  return <h1>Hello, React!</h1>\n}`, expected: 'The browser shows Hello, React!', why: 'A component is a function that returns the UI React should render.' },
      { title: 'Add a parent', action: 'Return a main element containing a heading and paragraph.', code: `function App() {\n  return (\n    <main>\n      <h1>My first app</h1>\n      <p>I am learning React.</p>\n    </main>\n  )\n}`, expected: 'Both elements appear inside main.', why: 'JSX must have one parent when returning multiple sibling elements.' },
      { title: 'Extract a component', action: 'Create WelcomeMessage above App and render it inside App.', code: `function WelcomeMessage() {\n  return <p>I am learning React.</p>\n}\n\nfunction App() {\n  return (\n    <main>\n      <h1>My first app</h1>\n      <WelcomeMessage />\n    </main>\n  )\n}`, expected: 'The paragraph still appears, but now it comes from a reusable component.', why: 'Component boundaries let you name and reuse pieces of UI.' },
    ],
  },
  composition: {
    title: 'Split a page without losing the structure',
    intro: 'Practice composition and semantic HTML together.',
    steps: [
      { title: 'Create Header', action: 'Make a Header component returning a header element.', code: `function Header() {\n  return <header>React Mastery Lab</header>\n}`, expected: 'Nothing changes until the component is used.', why: 'Defining a component does not render it; JSX must include it.' },
      { title: 'Compose the page', action: 'Render Header, main content, and footer from App.', code: `function App() {\n  return (\n    <>\n      <Header />\n      <main><h1>Lessons</h1></main>\n      <footer>Keep practicing</footer>\n    </>\n  )\n}`, expected: 'The page has three semantic regions.', why: 'Fragments group sibling regions without adding a meaningless div.' },
      { title: 'Make it reusable', action: 'Create a Section component that accepts a title prop.', code: `function Section({ title, children }) {\n  return (\n    <section>\n      <h2>{title}</h2>\n      {children}\n    </section>\n  )\n}`, expected: 'Section can display different content while keeping structure consistent.', why: 'The children prop lets a component receive nested JSX.' },
    ],
  },
  'props-data-flow': {
    title: 'Pass data down and events up',
    intro: 'This is the pattern behind most React screens.',
    steps: [
      { title: 'Pass a string', action: 'Give Greeting a name prop and display it.', code: `function Greeting({ name }) {\n  return <p>Hello, {name}!</p>\n}\n\n<Greeting name="Alisha" />`, expected: 'The page says Hello, Alisha!', why: 'Props are like function arguments supplied by the parent.' },
      { title: 'Pass dynamic data', action: 'Use a variable as a prop. Curly braces mean JavaScript expression.', code: `const name = 'Alisha'\n<Greeting name={name} />`, expected: 'The result is the same, but the value can now change.', why: 'Quoted JSX values are strings; braces evaluate JavaScript.' },
      { title: 'Pass a callback', action: 'Give a child a function and call it from a button.', code: `function Card({ onChoose }) {\n  return <button onClick={() => onChoose('chosen')}>Choose</button>\n}\n\n<Card onChoose={(value) => console.log(value)} />`, expected: 'Clicking the child button logs chosen in the parent context.', why: 'The child cannot directly change parent state; it calls a callback prop.' },
    ],
  },
  'state-events': {
    title: 'Build state without guessing',
    intro: 'Do these in order. Predict what happens before clicking.',
    steps: [
      { title: 'Add memory', action: 'Import useState and create count state.', code: `import { useState } from 'react'\n\nfunction App() {\n  const [count, setCount] = useState(0)\n  return <p>{count}</p>\n}`, expected: 'The page shows 0.', why: 'useState returns the current value and the setter that requests a new render.' },
      { title: 'Respond to a click', action: 'Update the count when the button is clicked.', code: `function handleClick() {\n  setCount(count + 1)\n}\n\n<button onClick={handleClick}>Add</button>`, expected: 'Each click increases the displayed value.', why: 'Event handlers are the right place for interaction-specific state changes.' },
      { title: 'Use the safe updater', action: 'Replace the update with the functional form.', code: `function handleClick() {\n  setCount((currentCount) => currentCount + 1)\n}`, expected: 'The behavior is the same for one click, but this remains correct for queued updates.', why: 'The updater receives the latest pending state instead of relying on a stale render snapshot.' },
      { title: 'Prove batching', action: 'Call the setter twice using the value form, then twice using the functional form.', code: `setCount(count + 1)\nsetCount(count + 1)\n// usually adds 1\n\nsetCount((c) => c + 1)\nsetCount((c) => c + 1)\n// adds 2`, expected: 'The two forms behave differently.', why: 'Both value-form calls can read the same snapshot; functional updates chain.' },
    ],
  },
  'forms-conditions': {
    title: 'Control an input and render states',
    intro: 'This replaces the direct DOM manipulation you tried earlier.',
    steps: [
      { title: 'Create input state', action: 'Connect an input value to name state.', code: `const [name, setName] = useState('')\n\n<input\n  value={name}\n  onChange={(event) => setName(event.target.value)}\n/>`, expected: 'The input is controlled by React.', why: 'The state is the source of truth; onChange keeps it synchronized.' },
      { title: 'Render conditionally', action: 'Show a greeting only when name is not empty.', code: `{name && <p>Hello, {name}!</p>}`, expected: 'The greeting appears as you type.', why: 'The && operator renders the right side only when the left side is truthy.' },
      { title: 'Submit without reload', action: 'Wrap the input in a form and prevent the browser default.', code: `function handleSubmit(event) {\n  event.preventDefault()\n  console.log('submitted', name)\n}\n\n<form onSubmit={handleSubmit}>...</form>`, expected: 'Submitting does not reload the page.', why: 'React handles the event while the browser default navigation is prevented.' },
    ],
  },
  'lists-derived': {
    title: 'Turn data into a working list',
    intro: 'The important skill is not memorizing map; it is modeling the source of truth.',
    steps: [
      { title: 'Render an array', action: 'Map topics to list items.', code: `const topics = ['Props', 'State', 'Effects']\n\n<ul>\n  {topics.map((topic) => <li key={topic}>{topic}</li>)}\n</ul>`, expected: 'Three list items appear.', why: 'map transforms each data item into one JSX item.' },
      { title: 'Use object data', action: 'Render tasks with an id, text, and done field.', code: `const tasks = [\n  { id: 1, text: 'Learn props', done: true },\n  { id: 2, text: 'Learn Effects', done: false },\n]\n\n{tasks.map((task) => <li key={task.id}>{task.text}</li>)}`, expected: 'Each task has a stable key from its identity.', why: 'Keys help React match the same logical item when the array changes.' },
      { title: 'Derive, do not duplicate', action: 'Calculate completed count from tasks.', code: `const completed = tasks.filter((task) => task.done).length`, expected: 'The count always matches the task data.', why: 'Derived data should not be stored separately or it can become inconsistent.' },
    ],
  },
  'effects-async': {
    title: 'Understand useEffect by experiment',
    intro: 'Do not memorize dependency arrays. Predict when synchronization should happen.',
    steps: [
      { title: 'Synchronize the title', action: 'Update the browser title whenever count changes.', code: `useEffect(() => {\n  document.title = \`Count: \${count}\`\n}, [count])`, expected: 'The browser tab title follows count.', why: 'document.title is outside React, so an Effect synchronizes it after commit.' },
      { title: 'Add a timer', action: 'Start an interval and return cleanup.', code: `useEffect(() => {\n  const timer = setInterval(() => {\n    setSeconds((current) => current + 1)\n  }, 1000)\n\n  return () => clearInterval(timer)\n}, [])`, expected: 'Seconds increase while mounted and stop when leaving the lesson.', why: 'Cleanup prevents duplicate timers and memory leaks.' },
      { title: 'Predict dependencies', action: 'Compare no array, [], and [roomId].', code: `useEffect(setup)             // every commit\nuseEffect(setup, [])         // mount behavior\nuseEffect(setup, [roomId])   // mount + room changes`, expected: 'You can explain the trigger for each form.', why: 'Dependencies describe which reactive values the Effect reads.' },
      { title: 'Spot the unnecessary Effect', action: 'Replace an Effect that calculates total with render-time calculation.', code: `// Avoid\nuseEffect(() => setTotal(price * quantity), [price, quantity])\n\n// Prefer\nconst total = price * quantity`, expected: 'One render instead of a render → Effect → second render chain.', why: 'Effects are for external synchronization, not derived values.' },
    ],
  },
  'refs-context': {
    title: 'Choose ref, state, or Context',
    intro: 'The goal is choosing the right tool, not using every Hook.',
    steps: [
      { title: 'Focus a DOM node', action: 'Use useRef to focus an input from a button.', code: `const inputRef = useRef(null)\n\n<input ref={inputRef} />\n<button onClick={() => inputRef.current.focus()}>Focus</button>`, expected: 'Clicking the button focuses the input.', why: 'Refs are an escape hatch for imperative DOM actions.' },
      { title: 'Classify values', action: 'Decide where each value belongs.', code: `visibleName -> state (affects UI)\ninputElement -> ref (DOM identity)\ntheme -> Context (many descendants need it)`, expected: 'You can justify each choice.', why: 'State renders, refs persist silently, and Context distributes a shared value.' },
    ],
  },
  'reducer-custom': {
    title: 'Move complex transitions into a reducer',
    intro: 'Reducers are about making state transitions explicit and testable.',
    steps: [
      { title: 'Define actions', action: 'List events rather than manually setting every field.', code: `dispatch({ type: 'increment', amount: 1 })\ndispatch({ type: 'reset' })`, expected: 'The UI describes what happened, not how state is mutated.', why: 'Actions make transitions auditable and consistent.' },
      { title: 'Write a pure reducer', action: 'Return new state for each action.', code: `function reducer(state, action) {\n  if (action.type === 'increment') {\n    return { count: state.count + action.amount }\n  }\n  if (action.type === 'reset') return { count: 0 }\n  return state\n}`, expected: 'The same input state and action always produce the same next state.', why: 'Pure reducers are easy to test and do not mutate old state.' },
    ],
  },
  'performance-architecture': {
    title: 'Make an engineering decision',
    intro: 'Performance APIs are trade-offs, not badges of advanced React knowledge.',
    steps: [
      { title: 'Classify state', action: 'Label each value as UI state, server state, or derived data.', code: `modalOpen -> UI state\nusersFromAPI -> server state\nactiveUsers -> derived data`, expected: 'You can decide where each value belongs.', why: 'The source of truth determines the right tool and update flow.' },
      { title: 'Question memoization', action: 'Before adding useMemo, ask what expensive work or reference equality it solves.', code: `const visible = useMemo(() => expensiveFilter(items), [items])`, expected: 'You can state the reason for the optimization.', why: 'Memoization adds dependency and memory complexity; measure first.' },
    ],
  },
}

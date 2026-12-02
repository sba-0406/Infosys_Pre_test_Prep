import React, { useEffect, useState } from 'react'
 
function Empty() { return <div style={{ minHeight: 30, outline: '1px dashed #879b92' }} /> }
function Hello() { return <h2>Hello, React!</h2> }
function NameHeading() {
  const name = 'Alisha'
  return <h2>Hello, {name}!</h2>
}
function Greeting(props) { return <h2>Hello, {props.name}!</h2> }
function Greetings() {
  return (
    <div>
      <Greeting name="Alisha" />
      <Greeting name="Sam" />
    </div>
  )
}
function ClickExample() {
  function handleClick() { alert('The handler ran!') }
  return <button onClick={handleClick}>Say hello</button>
}
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
function Snapshot() {
  const [count, setCount] = useState(0)
  const [seen, setSeen] = useState(null)
  function click() {
    setCount(count + 1)
    setSeen(count)
  }
  return (
    <button onClick={click}>
      Visible: {count}. Handler saw: {seen ?? 'no click'}
    </button>
  )
}
function LiveGreeting() {
  const [name, setName] = useState('')
  return (
    <div>
      <label>Name <input value={name} onChange={event => setName(event.target.value)} /></label>
      {name ? <p>Hello, {name}!</p> : <p>Type a name.</p>}
    </div>
  )
}
const topics = [{ id: 1, title: 'Props' }, { id: 2, title: 'State' }]
function TopicList() {
  return <ul>{topics.map(topic => (
    <li key={topic.id}>{topic.title}</li>
  ))}</ul>
}
function Timer() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSeconds((current) => current + 1), 1000)
    return () => clearInterval(timer)
  }, [])
  return <p>Seconds: {seconds}</p>
}

function TimerPreview() {
  const [show, setShow] = useState(true)
  return (
    <>
      <button onClick={() => setShow((current) => !current)}>{show ? 'Remove timer' : 'Add timer'}</button>
      {show && <Timer />}
    </>
  )
}

const previews = { Empty, Hello, NameHeading, Greetings, ClickExample, Counter, Snapshot, LiveGreeting, TopicList, TimerPreview }

const lessons = [
  {
    "title": "A page starts with an empty spot",
    "intro": "Start with the browser. HTML gives it a page structure. JavaScript can find an element on that page. React uses both.",
    "code": "<!-- index.html -->\n<div id=\"root\"></div>",
    "lines": [
      [
        "root",
        "An ID is a name for one element on a page."
      ],
      [
        "<div id=\"root\"></div>",
        "This div is empty. It gives our app a place to go."
      ]
    ],
    "tryIt": "Predict what the browser shows for an empty div. Click Run example to see an empty div with an outline added by the lesson.",
    "why": "The outline shows where the element is. The element has no text to display yet.",
    "question": "Where will the React app appear?",
    "options": [
      "Inside the element named root",
      "Inside the browser address bar"
    ],
    "answer": 0,
    "feedback": "Correct. The HTML supplies the container.",
    "hint": "Look for the name written next to id.",
    "preview": "Empty"
  },
  {
    "title": "Put something on the page",
    "intro": "Our project starts React in src/main.jsx. We give React the container and tell it what to show inside it.",
    "code": "import React from \"react\"\nimport { createRoot } from \"react-dom/client\"\n\nconst container = document.getElementById(\"root\")\nconst root = createRoot(container)\nroot.render(<h2>Hello, React!</h2>)",
    "lines": [
      [
        "document.getElementById(\"root\")",
        "Find the existing HTML container by ID."
      ],
      [
        "createRoot(container)",
        "Create a React root that manages the UI inside that container."
      ],
      [
        "root.render(...)",
        "Ask React to show the UI described by the argument."
      ]
    ],
    "tryIt": "Predict what text you expect to see, then run the example.",
    "why": "The JSX describes a heading. React calculates what needs to appear and commits a real heading to the browser DOM. This preview uses the course’s existing root. The snippet shows how a fresh app sets up its own.",
    "question": "Which line asks React to display the heading?",
    "options": [
      "createRoot(container)",
      "root.render(<h2>Hello, React!</h2>)"
    ],
    "answer": 1,
    "feedback": "Correct. Creating the root prepares the container. Calling render supplies the UI.",
    "hint": "Look for the line with the heading itself.",
    "preview": "Hello"
  },
  {
    "title": "Turn a heading into a component",
    "intro": "A component is a named piece of UI. In this example it is a JavaScript function. A function contains instructions, and return gives back a result.",
    "code": "function Hello() {\n  return <h2>Hello, React!</h2>\n}\n\n// Inside React’s root:\nroot.render(<Hello />)",
    "lines": [
      [
        "function Hello()",
        "Define a function called Hello. Component names begin with uppercase letters."
      ],
      [
        "return <h2>...",
        "Give React a description of a heading."
      ],
      [
        "<Hello />",
        "Ask React to render the component by name."
      ]
    ],
    "tryIt": "Predict whether extracting the heading into Hello changes its appearance. Run the example.",
    "why": "React calls Hello to find out what UI it describes. The returned heading becomes the visible result.",
    "question": "If you define Hello and never include <Hello />, what appears from that definition?",
    "options": [
      "The heading appears immediately",
      "Nothing appears from it"
    ],
    "answer": 1,
    "feedback": "Correct. A definition makes the component available for use.",
    "hint": "Defining a function and using it are two separate steps.",
    "preview": "Hello"
  },
  {
    "title": "Put JavaScript inside JSX",
    "intro": "JSX looks like HTML. When React code needs to insert a JavaScript value into it, braces mark the expression to evaluate.",
    "code": "function NameHeading() {\n  const name = \"Alisha\"\n  return <h2>Hello, {name}!</h2>\n}",
    "lines": [
      [
        "const name = \"Alisha\"",
        "Give the text Alisha a name you can refer to."
      ],
      [
        "{name}",
        "Read that JavaScript value and put it into the heading."
      ],
      [
        "Hello, ",
        "Text outside the braces is written directly into the heading."
      ]
    ],
    "tryIt": "Predict the exact text before selecting Run example.",
    "why": "React displays the string read from name between the surrounding pieces of text. In this version the variable gets the same value every time the component runs.",
    "question": "What would <h2>Hello, name!</h2> display?",
    "options": [
      "Hello, name!",
      "Hello, Alisha!"
    ],
    "answer": 0,
    "feedback": "Correct. Without braces, name is literal text.",
    "hint": "Find the punctuation that tells JSX to evaluate JavaScript.",
    "preview": "NameHeading"
  },
  {
    "title": "Give a component inputs with props",
    "intro": "Props are the inputs supplied by the component that uses your component. The same function can produce different headings based on what it receives.",
    "code": "function Greeting(props) {\n  return <h2>Hello, {props.name}!</h2>\n}\n\nfunction Greetings() {\n  return (\n    <div>\n      <Greeting name=\"Alisha\" />\n      <Greeting name=\"Sam\" />\n    </div>\n  )\n}",
    "lines": [
      [
        "name=\"Alisha\"",
        "The parent gives this use of Greeting a prop named name."
      ],
      [
        "props",
        "React supplies an object containing the inputs for this component."
      ],
      [
        "props.name",
        "Read the name property from that object."
      ]
    ],
    "tryIt": "Predict both headings. Run the example and compare them.",
    "why": "React renders Greeting twice. Each instance gets its own props. The div groups the siblings into one JSX expression.",
    "question": "Who chooses the value received by Greeting?",
    "options": [
      "Greeting itself",
      "The parent that writes <Greeting name=\"...\" />"
    ],
    "answer": 1,
    "feedback": "Correct. The child reads the value supplied by its parent.",
    "hint": "Look for where the quoted name is written.",
    "preview": "Greetings"
  },
  {
    "title": "Connect a click to a function",
    "intro": "React can run a function when you interact with an element. Start with a click. This example uses a browser dialog so you can see the function run.",
    "code": "function ClickExample() {\n  function handleClick() {\n    alert(\"The handler ran!\")\n  }\n\n  return <button onClick={handleClick}>Say hello</button>\n}",
    "lines": [
      [
        "handleClick",
        "A function containing the work to do on a click."
      ],
      [
        "onClick={handleClick}",
        "Give React the function so it can call it later."
      ],
      [
        "handleClick()",
        "Parentheses call the function immediately."
      ]
    ],
    "tryIt": "Run the example. Notice the button appears first. Click Say hello to trigger the browser dialog.",
    "why": "React creates the button on render. The click is a separate event. React calls the handler when that event arrives.",
    "question": "Which expression calls the handler immediately if used during render?",
    "options": [
      "handleClick()",
      "handleClick"
    ],
    "answer": 0,
    "feedback": "Correct. The parentheses make it a function call.",
    "hint": "Look for the version with parentheses.",
    "preview": "ClickExample"
  },
  {
    "title": "Give the component memory",
    "intro": "When a click should change what the page shows, the component needs a remembered value and a way to request a new render. React provides useState for that.",
    "code": "import React, { useState } from \"react\"\n\nfunction Counter() {\n  const [count, setCount] = useState(0)\n  return <button onClick={() => setCount(count + 1)}>{count}</button>\n}",
    "lines": [
      [
        "useState(0)",
        "Ask React to remember a value for this component instance. It starts at zero."
      ],
      [
        "[count, setCount]",
        "Read the current value and the function for requesting a new value."
      ],
      [
        "() => setCount(count + 1)",
        "Give React a small function to call when the button is clicked."
      ],
      [
        "{count}",
        "Display the count from this render."
      ]
    ],
    "tryIt": "Run the example. Predict what one click will do, then click three times and see what changes.",
    "why": "React calls Counter with count = 0 on the first render. One click requests 1. React runs Counter again with count = 1 and commits the new button text.",
    "question": "Which thing changes the displayed count through React?",
    "options": [
      "Calling setCount with a new value",
      "Creating a new variable named total"
    ],
    "answer": 0,
    "feedback": "Correct. The setter asks React to update its stored state and render with the result.",
    "hint": "Look for the function useState gives back alongside count.",
    "preview": "Counter"
  },
  {
    "title": "See why state can look one step behind",
    "intro": "You saw this when the input showed Alisha and the greeting showed Alish. A render gives its event handler a snapshot. The setter queues a value for a later render.",
    "code": "function Snapshot() {\n  const [count, setCount] = useState(0)\n  const [seen, setSeen] = useState(null)\n  function click() {\n    setCount(count + 1)\n    setSeen(count)\n  }\n  return (\n    <button onClick={click}>\n      Visible: {count}. Handler saw: {seen ?? \"no click\"}\n    </button>\n  )\n}",
    "lines": [
      [
        "setCount(count + 1)",
        "Queue the next count using the value this handler captured."
      ],
      [
        "setSeen(count)",
        "Save the same captured count so you can inspect it after the render."
      ],
      [
        "seen ?? \"no click\"",
        "Show the fallback only while seen is null or undefined. Zero stays visible."
      ]
    ],
    "tryIt": "Run the example. Predict both numbers after the first click. Then click twice and compare the values.",
    "why": "The first handler reads count = 0 both times. React applies the queued values and renders visible count = 1 and seen = 0. Calling a setter does not rewrite the variables in that handler.",
    "question": "What does the first click display?",
    "options": [
      "Visible 1, handler saw 1",
      "Visible 1, handler saw 0"
    ],
    "answer": 1,
    "feedback": "Correct. The display uses the next render. The handler used the previous render’s snapshot.",
    "hint": "Trace both setter arguments while count is still 0.",
    "preview": "Snapshot"
  },
  {
    "title": "Make a live greeting from an input",
    "intro": "Now use the same state idea for text. The browser event contains the latest text. The next React render uses that text for both the input and greeting.",
    "code": "function LiveGreeting() {\n  const [name, setName] = useState(\"\")\n  return (\n    <div>\n      <label>Name <input value={name}\n        onChange={event => setName(event.target.value)} /></label>\n      {name ? <p>Hello, {name}!</p> : <p>Type a name.</p>}\n    </div>\n  )\n}",
    "lines": [
      [
        "value={name}",
        "React state supplies the input’s displayed value."
      ],
      [
        "event.target.value",
        "Read what is currently in the input when the browser reports a change."
      ],
      [
        "name ? ... : ...",
        "Choose one paragraph if the name has text and the other if it is empty."
      ]
    ],
    "tryIt": "Run the example, type Alisha, then delete the whole name. Watch both the input and the paragraph.",
    "why": "Each change queues the current text. React uses the same next name for the input and paragraph, so they stay in sync.",
    "question": "Where can the handler read the newest text before React renders again?",
    "options": [
      "event.target.value",
      "The existing name snapshot"
    ],
    "answer": 0,
    "feedback": "Correct. The event supplies what the user just typed.",
    "hint": "Think about which value the browser event carries.",
    "preview": "LiveGreeting"
  },
  {
    "title": "Render several items from one array",
    "intro": "A list starts with data. Use map to turn each item into JSX, then React can display the new array of elements.",
    "code": "const topics = [{ id: 1, title: \"Props\" }, { id: 2, title: \"State\" }]\n\nfunction TopicList() {\n  return <ul>{topics.map(topic => (\n    <li key={topic.id}>{topic.title}</li>\n  ))}</ul>\n}",
    "lines": [
      [
        "topics",
        "An array holding two topic objects."
      ],
      [
        "map(topic => ...)",
        "Run the expression once for each topic and collect the resulting elements."
      ],
      [
        "key={topic.id}",
        "Give React the item’s identity among its siblings. The key is separate from visible text."
      ]
    ],
    "tryIt": "Predict how many rows appear and what each displays. Then run the example.",
    "why": "The array has two items, so map returns two list elements. Their titles appear as text. Stable IDs let React match rows when the data changes.",
    "question": "If the topics array gains one item, what normally happens on the next render?",
    "options": [
      "The JSX needs another handwritten li",
      "map creates one more list element"
    ],
    "answer": 1,
    "feedback": "Correct. map uses the data to decide how many elements to produce.",
    "hint": "Count how often map runs its callback.",
    "preview": "TopicList"
  }
]

lessons.push({
  title: 'Meet your first Effect',
  intro: 'Think of a timer as a service the browser runs. Rendering can describe the counter, while an Effect can start and stop the browser timer for that component.',
  code: `import React, { useEffect, useState } from 'react'

function Timer() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSeconds((current) => current + 1), 1000)
    return () => clearInterval(timer)
  }, [])
  return <p>Seconds: {seconds}</p>
}`,
  lines: [
    ['useEffect(() => { ... }, [])', 'After React puts Timer on the page, run the setup. The empty array tells React there are no changing inputs to this setup.'],
    ['setInterval(..., 1000)', 'Ask the browser to call a function every second. The state updater adds one to the previous count.'],
    ['return () => clearInterval(timer)', 'Give React the cleanup function. React calls it when Timer is removed, stopping the browser interval.'],
  ],
  tryIt: 'Run the example and let it count. Remove the timer and add it again. Predict the starting number before adding it back.',
  why: 'Removing the Timer removes its state and runs cleanup. Adding a Timer creates fresh state starting at zero and a fresh interval. In development, Strict Mode can also test cleanup with an extra setup and cleanup cycle.',
  question: 'Why does the interval setup belong in an Effect?',
  options: ['A timer needs to be started after commit and stopped when its component is removed', 'Every calculation in React needs an Effect'],
  answer: 0,
  feedback: 'Correct. The Effect manages the browser timer. The returned JSX describes only what appears.',
  hint: 'Think about the difference between calculating text and starting a browser service that keeps running.',
  preview: 'TimerPreview',
  next: 'Continue to the mastery curriculum',
})

export const firstLessons = lessons.map((lesson) => ({
  ...lesson,
  preview: previews[lesson.preview],
}))

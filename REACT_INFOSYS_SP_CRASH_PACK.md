# React and JavaScript Crash Pack for Infosys SP Pre Test

This is a one-day, exam-focused pack. It is designed for MCQs and code-reading questions, while still giving you small mental hands-on exercises so the concepts stick. It does not promise the exact Infosys paper; use your official training communication as the final syllabus.

## How to Use This Pack Today

For each topic:

1. Read the rule.
2. Trace the example by hand.
3. Answer the MCQs without looking at the key.
4. Explain the rule aloud in one sentence.

Do not spend today on styling. Prioritize JavaScript behavior, hooks, rendering, and data flow.

## One Day Plan

### Block 1: JavaScript required by React

Study functions, arrow functions, closures, arrays, `map`, `filter`, `reduce`, destructuring, spread, promises, and truthy/falsy values.

### Block 2: React foundations

Study JSX, components, props, state, events, conditional rendering, lists, and keys.

### Block 3: Hooks and behavior

Study `useState`, functional updates, `useEffect`, dependency arrays, cleanup, Rules of Hooks, and re-renders.

### Block 4: Exam practice

Solve the MCQs below twice. On the second attempt, explain why every wrong option is wrong.

## JavaScript Quick Reference

### `const`, `let`, and immutability

`const` prevents reassignment of the variable. It does not freeze an object or array.

```js
const user = { name: 'Asha' }
user.name = 'Ravi' // allowed
// user = {}       // not allowed
```

In React state, create a new array or object instead of mutating the old one:

```js
setItems([...items, newItem])
setUser({ ...user, name: 'Ravi' })
```

### Destructuring

```js
const user = { name: 'Asha', age: 22 }
const { name, age } = user
```

```js
const numbers = [10, 20]
const [first, second] = numbers
```

### Array methods

```js
numbers.map((number) => number * 2)       // new array
numbers.filter((number) => number > 10)   // matching items
numbers.reduce((sum, number) => sum + number, 0) // one result
```

### Truthy and falsy values

Falsy values include `false`, `0`, `''`, `null`, `undefined`, and `NaN`.

```jsx
{name && <p>Hello, {name}</p>}
```

If `name` is an empty string, the paragraph is not rendered.

### Closures

A function remembers variables from the scope where it was created:

```js
function makeGreeting(name) {
  return function () {
    return `Hello ${name}`
  }
}

const greeting = makeGreeting('Asha')
greeting() // Hello Asha
```

Closures explain many stale-state questions in React.

## React Foundations

### Components

A component is a function that returns JSX. Component names begin with uppercase letters.

```jsx
function Welcome() {
  return <h1>Welcome</h1>
}
```

Use it as:

```jsx
<Welcome />
```

### JSX rules

JSX must return one parent element or a Fragment:

```jsx
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
)
```

Use `className`, not `class`, and put JavaScript expressions inside `{}`.

```jsx
<div className="card">{user.name}</div>
```

### Props

Props are read-only values passed from parent to child:

```jsx
function Greeting({ name }) {
  return <p>Hello, {name}</p>
}

<Greeting name="Asha" />
```

Props can contain strings, numbers, arrays, objects, and functions:

```jsx
<Counter count={count} onReset={resetCount} />
```

Data normally flows down. A child communicates upward by calling a function received as a prop.

### State

`useState` gives a component a value and a setter:

```jsx
const [count, setCount] = useState(0)
```

Calling the setter schedules a re-render:

```jsx
setCount(10)
```

When the new value depends on the previous value, use a functional update:

```jsx
setCount((currentCount) => currentCount + 1)
```

This is safer when several updates are batched:

```jsx
setCount((c) => c + 1)
setCount((c) => c + 1)
// final value increases by 2
```

Do not expect the variable to change immediately in the same function:

```jsx
setName('Asha')
console.log(name) // may still be the previous render's value
```

State setters are not Promises. `.then()` does not work on them.

### Events

Pass a function, do not call it during rendering:

```jsx
<button onClick={handleClick}>Click</button>
```

For custom arguments:

```jsx
<button onClick={() => handleClick(5)}>Add 5</button>
```

React passes the event object when you use a handler directly:

```jsx
function handleChange(event) {
  setName(event.target.value)
}
```

### Conditional rendering

Use `&&` for “show if true”:

```jsx
{isLoggedIn && <Dashboard />}
```

Use a ternary for either/or:

```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```

### Lists and keys

```jsx
const topics = ['Props', 'State', 'Hooks']

<ul>
  {topics.map((topic) => (
    <li key={topic}>{topic}</li>
  ))}
</ul>
```

Keys give React a stable identity for each sibling. Prefer a database ID. Avoid array indexes when items can be inserted, deleted, or reordered.

### Controlled inputs

```jsx
const [email, setEmail] = useState('')

<input
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>
```

React state is the source of truth. This is a controlled input.

### `useEffect`

Use `useEffect` for side effects such as fetching data, timers, subscriptions, or synchronizing with an external system.

```jsx
useEffect(() => {
  document.title = `Count: ${count}`
}, [count])
```

Dependency behavior:

```jsx
useEffect(() => {})       // after every render
useEffect(() => {}, [])   // once after initial mount
useEffect(() => {}, [id]) // after mount and when id changes
```

Cleanup runs before the effect runs again and when the component unmounts:

```jsx
useEffect(() => {
  const timer = setInterval(() => console.log('tick'), 1000)

  return () => clearInterval(timer)
}, [])
```

Do not use an effect for simple values that can be calculated during rendering:

```jsx
const completed = tasks.filter((task) => task.done).length
```

This does not need `useEffect` or another state variable.

### Rules of Hooks

- Call hooks only at the top level of a component or custom hook.
- Do not call hooks inside loops, conditions, nested functions, or event handlers.
- Call hooks only from React components or custom hooks.
- Hook order must stay the same between renders.

## Mental Hands-On Drills

### Drill 1: Predict state updates

```jsx
const [count, setCount] = useState(0)

function handleClick() {
  setCount(count + 1)
  setCount(count + 1)
}
```

The final value usually increases by **1**, because both expressions use the same render's `count`. With functional updates, it increases by 2:

```jsx
setCount((c) => c + 1)
setCount((c) => c + 1)
```

### Drill 2: Trace props

```jsx
function Child({ value }) {
  return <p>{value * 2}</p>
}

function App() {
  return <Child value={4} />
}
```

Displayed value: **8**. The parent passes the number 4. The child reads it from props, evaluates `4 * 2`, and React displays the result inside the paragraph.

### Drill 3: Trace a list

```jsx
const values = [1, 2, 3]
values.map((value) => value * value)
```

Result: **`[1, 4, 9]`**. The callback returns `1 * 1`, then `2 * 2`, then `3 * 3`. `map` collects the results in a new array in the same order.

### Drill 4: Trace an effect

```jsx
useEffect(() => {
  console.log('effect')
}, [])
```

It runs after the component's initial render, not during the render itself. In development Strict Mode, React may intentionally run effects more than once to expose unsafe side effects.

## High Yield MCQs

Try each question before opening the answer.

### 1. What does `useState(0)` return?

A. A number only  
B. An object with value and setter  
C. An array containing the current value and setter  
D. A Promise

**Answer: C.** Array destructuring is commonly used as `const [value, setValue] = useState(0)`.

**Work it out:** React stores 0 for this Hook. Array destructuring reads the current state from the first position and the setter from the second. The setter requests a render and has no Promise return value.

### 2. Which is correct for a click handler?

A. `onClick={handleClick()}`  
B. `onClick="handleClick"`  
C. `onClick={handleClick}`  
D. `onClick={handleClick[]}`

**Answer: C.** Passing the function delays execution until the click.

**Work it out:** The bare name is a function value. Parentheses invoke the function while JSX is being evaluated. Quoting the name would produce a string instead of a click handler.

### 3. How do you pass `10` to a handler?

A. `onClick={handleClick(10)}`  
B. `onClick={() => handleClick(10)}`  
C. `onClick="handleClick(10)"`  
D. `onClick={handleClick[10]}`

**Answer: B.** The arrow function prevents immediate execution.

**Work it out:** The arrow function is created during rendering. Its body calls handleClick(10) only when React later invokes it in response to a click.

### 4. Which is the safer increment when the next value depends on the old value?

A. `setCount(count++)`  
B. `setCount(count + 1)` always  
C. `setCount((c) => c + 1)`  
D. `count = count + 1`

**Answer: C.** The updater receives the latest state value.

**Work it out:** Start at 0. React applies the first updater to 0 and the next updater to 1. Two ordinary replacements computed from the original count would both say 1.

### 5. What is a prop?

A. A CSS selector  
B. A value passed from parent to child  
C. A database record  
D. A hook that changes state

**Answer: B.** Props are read-only inputs to a component.

**Work it out:** In <Greeting name="Asha" />, the parent supplies the prop and the child reads it to compute its output. A later parent render can provide another value.

### 6. What is wrong with this?

```jsx
setName(event.target.value)
greet(name)
```

A. `setName` is not valid  
B. `greet` may receive the previous value  
C. `event` is always undefined  
D. JSX cannot use functions

**Answer: B.** State updates are scheduled; the current render's `name` may still be old.

**Work it out:** If the name is Ali before you type s, the event supplies Alis. The setter queues Alis for a future render. The currently executing handler still closes over Ali.

### 7. What does this render when `show` is false?

```jsx
{show && <p>Hello</p>}
```

A. `Hello`  
B. `false` as visible text  
C. Nothing  
D. An error

**Answer: C.** The right side is not rendered when the left side is false.

**Work it out:** Logical AND returns false without evaluating the right operand. React skips a boolean child. With 0 on the left instead, the expression returns the number 0, which React displays.

### 8. Why are keys used in lists?

A. To encrypt list items  
B. To style list items  
C. To give React stable identity for items  
D. To pass props automatically

**Answer: C.** Keys help React match old and new list items.

**Work it out:** If two sibling records switch places, their keys let React match each record with its previous component instance. Index keys can leave local draft state attached to the wrong record.

### 9. Which dependency array makes an effect run after every render?

A. `[]`  
B. `[id]`  
C. No dependency array  
D. `[false]`

**Answer: C.** No dependency array means the effect runs after every render.

**Work it out:** The setup runs after the initial commit and after later commits of the component. If the setup returned cleanup, React calls that before rerunning it. An explicit empty array changes the rule.

### 10. Which dependency array means initial mount only, ignoring Strict Mode development checks?

A. `[]`  
B. `[count]`  
C. No array  
D. `[mount]`

**Answer: A.** An empty dependency array does not depend on changing values.

**Work it out:** The first commit runs setup. Later commits have no changed dependency entries. A remount starts another setup, and root development Strict Mode may run an extra setup and cleanup cycle.

### 11. Where may hooks be called?

A. Inside any loop  
B. Inside event handlers  
C. At the top level of components or custom hooks  
D. Inside `if` blocks

**Answer: C.** Stable hook order is required.

**Work it out:** React associates ordinary Hook state with call order. Skipping a Hook inside an if can make later calls line up with the wrong slots. Keep the call unconditional and conditionally use its result or render a child.

### 12. Which input is controlled?

A. `<input />`  
B. `<input value={name} onChange={handleChange} />`  
C. `<input id="name" />`  
D. `<input placeholder="name" />`

**Answer: B.** React state controls the input's value.

**Work it out:** The input receives its displayed value from state. Its change handler sends the edited text back into state. The input ID and placeholder affect identification and presentation, not ownership.

### 13. What does `.map()` normally return?

A. A new array  
B. A Promise  
C. A boolean only  
D. The original array mutated

**Answer: A.** `.map()` transforms each item into a new array.

**Work it out:** For [1, 2].map(n => n * 2), the callback returns 2 and 4. map collects those results into a fresh array. React list rendering commonly uses the same transformation with JSX as the result.

### 14. What is the best way to update an object in state?

A. `user.name = 'Asha'`  
B. `setUser({ ...user, name: 'Asha' })`  
C. `user = { name: 'Asha' }`  
D. `setUser.name('Asha')`

**Answer: B.** Create a new object and preserve the other properties with spread.

**Work it out:** Spreading user preserves other top-level fields in a fresh object. Setting name after the spread replaces just that field. For a nested edit, copy the containing nested object too.

### 15. What does a child use to notify a parent?

A. A function passed as a prop  
B. Direct access to the parent's state  
C. A global variable only  
D. A CSS class

**Answer: A.** The parent passes a callback; the child calls it.

**Work it out:** The parent passes onSelect to a row. On click the row calls onSelect(id). The parent can update its own state and send the next selected value back through props.

### 16. What should not be used for ordinary React rendering?

A. JSX  
B. State  
C. `document.getElementById(...).innerHTML = ...`  
D. Conditional expressions

**Answer: C.** React should own the rendered UI. Direct DOM changes can be overwritten.

**Work it out:** If JSX displays a name, update the state it reads. Manual innerHTML edits bypass that description of the UI. A ref remains useful for imperative work such as focusing an input.

### 17. What happens when a state setter is called?

A. The component is permanently destroyed  
B. React schedules an update and may re-render the component  
C. A Promise is returned  
D. All props become mutable

**Answer: B.** React schedules a new render using the updated state.

**Work it out:** A setter queues a new value or updater. React can render the updated state after processing the queue. If the value equals the current one by Object.is, React can skip the update.

### 18. Which is a side effect?

A. `const total = price * quantity`  
B. `tasks.filter((task) => task.done)`  
C. Fetching data from a server  
D. Returning JSX

**Answer: C.** Fetching interacts with an external system.

**Work it out:** Multiplication and filtering can be pure calculations. Fetching talks to an external system. A click-driven request can be made in an event handler. A request tied to rendered inputs can be synchronized by an Effect or loader.

### 19. What happens if a component receives new props?

A. It may re-render with the new props  
B. It can mutate the parent's props  
C. It becomes a class component  
D. All state is automatically deleted

**Answer: A.** New props can cause the child to render again.

**Work it out:** React may render the existing child with the next props. State can survive when the child keeps the same identity. A type or key change can instead mount a different child.

### 20. What is the main reason to use a stable database ID as a key?

A. It makes the item's text uppercase  
B. It helps React preserve the identity of the same item  
C. It prevents all re-renders  
D. It makes CSS faster

**Answer: B.** Stable keys improve reconciliation when lists change.

**Work it out:** A stable ID identifies the same row across inserts and reorderings. It allows React to match old and new elements. It does not promise the row never renders again.

## Final Revision Checklist

Before the test, make sure you can explain:

- The difference between props and state.
- Why state setters do not immediately change the current variable.
- Why functional updates are safer for repeated updates.
- Why `onClick={fn}` differs from `onClick={fn()}`.
- Why controlled inputs need `value` and `onChange`.
- Why `useEffect` needs dependencies and cleanup.
- Why hooks cannot be called conditionally.
- Why list items need stable keys.
- How data moves from parent to child.
- How a child sends an event to a parent through a callback prop.
- When to use `map`, `filter`, and `reduce`.
- Why React state is preferred over direct DOM manipulation.

## Important Exam Reality

Public information about Infosys differs by hiring stage and test. The 2026 HackWithInfy terms describe coding assessments, while recent candidate reports about the Mysore pre-test describe MCQ-based technology preparation. Treat your official training email or portal instructions as authoritative.

## React A to Z Concept Map

Use this section for a final fast revision. The letters are memory anchors, not an official exam syllabus.

### A — API and Arrays

React apps commonly fetch data from APIs. JavaScript array methods such as `map`, `filter`, and `reduce` are used to transform data before rendering it.

### B — Batching

React may batch several state updates together. Use functional updates when updates depend on previous state.

### C — Components, Context, and Controlled Inputs

Components are functions that return UI. Context shares values through a component tree without passing props through every level. Controlled inputs receive their value from React state.

### D — Dependency Arrays

The second argument of `useEffect` controls when an Effect may re-run. No array means every render; `[]` means mount behavior; `[value]` means mount and changes to `value`.

### E — Effects and Events

Events are caused by a particular user action. Effects are caused by rendering and synchronize with external systems such as a network request, timer, browser API, or subscription.

### F — Forms and Fetching

Forms usually use controlled inputs. A submit handler commonly calls `event.preventDefault()`, validates state, and sends data to an API.

### G — JSX and the Render Tree

JSX is transformed into JavaScript calls. React builds a tree of elements and components, then updates the browser DOM when the rendered result changes.

### H — Hooks

Hooks are functions beginning with `use` that connect components to React features. Common hooks are `useState`, `useEffect`, `useRef`, `useContext`, `useReducer`, `useMemo`, and `useCallback`.

### I — Immutability

Do not mutate state arrays and objects in place. Create a new value with spread, `map`, `filter`, or another transformation, then pass it to the setter.

### J — JavaScript in JSX

Put expressions inside braces:

```jsx
<p>{user.name}</p>
```

Statements such as `if` cannot be placed directly inside JSX braces; calculate a value before `return`, or use a conditional expression.

### K — Keys

Keys identify sibling list items. A key should be stable, unique among siblings, and connected to the item identity.

### L — Lifting State Up

When two components need to coordinate, move their shared state to their closest common parent and pass values and callbacks down as props.

### M — Memoization

`useMemo` caches a calculated value. `useCallback` caches a function reference. Neither should be added automatically; use them when referential equality or an expensive calculation matters.

### N — Normalized State

Avoid duplicated or contradictory state. Store the smallest source of truth and calculate derived values during rendering.

### O — One-Way Data Flow

Data normally flows from parent to child through props. A child sends information back by calling a callback prop.

### P — Props and Pure Rendering

Props are read-only inputs. Rendering should be pure: given the same props and state, it should calculate the same UI and avoid side effects.

### Q — Queue of State Updates

State setters schedule updates. React processes updates and then renders with the new state. This is why a state variable does not immediately change inside the same handler.

### R — Re-render and Reconciliation

When state or props change, React may re-render a component. Reconciliation compares the new result with the previous tree and applies necessary DOM changes.

### S — Strict Mode and State Structure

Strict Mode adds development checks. Good state structure avoids redundant, duplicated, contradictory, or deeply nested state.

### T — Ternary and Tooling

Use a ternary for either/or rendering:

```jsx
{loading ? <Spinner /> : <Results />}
```

### U — `useState` and `useEffect`

`useState` stores component memory. `useEffect` synchronizes with external systems after a render commits.

### V — Virtual DOM Mental Model

“Virtual DOM” is a useful simplified model: React calculates a UI tree in JavaScript and commits the required changes to the browser DOM. Do not assume every render changes every DOM node.

### W — `useEffect` Warning Signs

An Effect that only calculates derived data, sets state from other state, or exists to respond to a click may be a sign that the logic belongs in rendering or an event handler instead.

### X — `React.memo` and Referential Equality

`React.memo` can skip a child render when its props are equal. New object and function literals have new references, which is why memoization can matter in specific cases.

### Y — Why React Re-renders

A state update re-renders the component that owns the state and can re-render descendants. A re-render is not the same as rebuilding the entire browser page.

### Z — Zero Direct DOM Manipulation

For ordinary UI, describe the result with state and JSX. Avoid using `innerHTML` or manual DOM updates to fight React’s rendering model.

## Hooks Explained for the Pre Test

### What Is a Hook?

A Hook is a special React function that lets a function component use React features. Hook names start with `use`.

```jsx
import { useState, useEffect } from 'react'
```

Hooks must be called at the top level of a component or custom Hook. React relies on the order of Hook calls remaining identical between renders.

Incorrect:

```jsx
if (isLoggedIn) {
  const [user, setUser] = useState(null)
}
```

Correct:

```jsx
const [user, setUser] = useState(null)

if (!isLoggedIn) {
  return <Login />
}
```

### `useState`: Render Snapshots

Each render sees a snapshot of state. Event handlers created during that render also see that snapshot.

```jsx
function Counter() {
  const [count, setCount] = useState(0)

  function handleClick() {
    console.log(count)
    setCount(count + 1)
    console.log(count)
  }
}
```

Both logs can print the same old value. The setter requests a future render; it does not rewrite the current render’s local variable.

### `useEffect`: The Correct Mental Model

Use an Effect when React must synchronize with something outside React:

- A network request.
- A timer.
- A browser API such as `document.title` or `localStorage`.
- A subscription or WebSocket.
- A non-React widget.

Do not use an Effect just because you can. If a value can be calculated from current props and state, calculate it during render.

```jsx
function Cart({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  return <p>Total: {total}</p>
}
```

No Effect is needed for `total`.

### `useEffect` Timing

The simplified sequence is:

1. State or props change.
2. React renders the component.
3. React commits the UI update.
4. React runs the Effect setup.
5. If dependencies change later, React runs the previous cleanup, then the new setup.
6. When the component unmounts, React runs the final cleanup.

```jsx
useEffect(() => {
  console.log('setup')

  return () => {
    console.log('cleanup')
  }
}, [roomId])
```

If `roomId` changes, the order is cleanup for the old room, then setup for the new room.

### Dependency Array Questions

```jsx
useEffect(() => {
  console.log('A')
})
```

Runs after every commit.

```jsx
useEffect(() => {
  console.log('B')
}, [])
```

Runs after initial mount. In development Strict Mode, React may run an extra setup-cleanup cycle to expose missing cleanup.

```jsx
useEffect(() => {
  console.log('C')
}, [count])
```

Runs after mount and when `count` changes according to dependency comparison.

### Cleanup

Cleanup must undo the setup:

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick')
  }, 1000)

  return () => clearInterval(timer)
}, [])
```

Other pairs to remember:

- connect / disconnect
- subscribe / unsubscribe
- addEventListener / removeEventListener
- start timer / clear timer
- start fetch / abort or ignore stale result

### Fetching in an Effect

```jsx
function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadUsers() {
      try {
        const response = await fetch('/api/users')
        if (!response.ok) throw new Error('Request failed')
        const data = await response.json()
        if (!ignore) setUsers(data)
      } catch (requestError) {
        if (!ignore) setError(requestError.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadUsers()

    return () => {
      ignore = true
    }
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>
  return <UserList users={users} />
}
```

MCQ traps:

- The Effect callback itself should not usually be `async`; create an inner async function.
- Check `response.ok`; `fetch` does not reject merely because the server returns HTTP 404 or 500.
- Cleanup prevents stale responses from updating a component after the relevant request is no longer current.
- The empty dependency array means the request is associated with mount behavior, not “run before render.”

### `useRef`

`useRef` stores a mutable value that persists across renders without causing a re-render when changed.

```jsx
const inputRef = useRef(null)

function focusInput() {
  inputRef.current.focus()
}

<input ref={inputRef} />
```

Use state for values that affect visible UI. Use refs for DOM nodes or mutable values that do not need to trigger rendering.

### `useContext`

Context lets a component read a value provided by an ancestor without passing it through every intermediate component.

```jsx
const ThemeContext = createContext('light')

function Button() {
  const theme = useContext(ThemeContext)
  return <button className={theme}>Save</button>
}
```

Context is not automatically global state management. A Provider value change can re-render consumers.

### `useReducer`

`useReducer` is useful when state transitions are numerous or related:

```jsx
const initialState = { count: 0 }

function reducer(state, action) {
  if (action.type === 'increment') {
    return { count: state.count + 1 }
  }
  if (action.type === 'reset') {
    return initialState
  }
  return state
}

const [state, dispatch] = useReducer(reducer, initialState)
```

The reducer must return a new state and should not mutate the old state.

### `useMemo` and `useCallback`

```jsx
const visibleItems = useMemo(
  () => items.filter((item) => item.active),
  [items],
)

const handleSave = useCallback(() => {
  save(itemId)
}, [itemId])
```

`useMemo` caches a value; `useCallback` caches a function reference. They are performance tools, not default requirements.

## Original Infosys SP Training Level Practice

These are original practice questions modeled around the reported React hooks and behavior focus. They are not leaked Infosys questions and may not match the exact paper.

### Training Question 1

```jsx
function App() {
  const [value, setValue] = useState(0)

  function click() {
    setValue(value + 1)
    setValue(value + 1)
  }

  return <button onClick={click}>{value}</button>
}
```

After one click, what appears?

A. 0  
B. 1  
C. 2  
D. Infinite loop

**Answer: B.** Both updates use the same render snapshot. Two functional updates would produce 2.

**Work it out:** Both replacement expressions read 0 in the original handler, so React queues 1 and then another 1. The final value is 1. Two functional updates would advance the pending value twice.

### Training Question 2

```jsx
function App({ id }) {
  useEffect(() => {
    console.log('load', id)
  }, [])

  return null
}
```

What is the main issue if the component must load whenever `id` changes?

A. `useEffect` cannot log  
B. `id` should be a dependency  
C. Effects run before rendering  
D. Props cannot be used in Effects

**Answer: B.** Use `[id]`; otherwise the Effect does not respond to later `id` changes.

**Work it out:** The setup captures id when it runs on mount. An empty array does not request another setup when the prop changes. With [id], React compares the old and new ID on each committed update.

### Training Question 3

```jsx
useEffect(() => {
  setTotal(price * quantity)
}, [price, quantity])
```

Which is the best React design?

A. Keep it exactly as written  
B. Calculate `const total = price * quantity` during render  
C. Put `total` in a ref  
D. Put `price` and `quantity` in Context

**Answer: B.** `total` is derived data and does not need another state variable or Effect.

**Work it out:** If quantity changes, the next render can multiply immediately. An Effect that stores the result first commits with the previous total, then queues a second render. Keep one source of truth unless the data has an independent lifetime.

### Training Question 4

```jsx
useEffect(() => {
  const id = setInterval(tick, 1000)
}, [])
```

What is missing?

A. A key  
B. A prop  
C. Cleanup with `clearInterval`  
D. A second component

**Answer: C.** Without cleanup, the timer can continue after unmounting.

**Work it out:** Save the interval ID returned by setInterval and return a cleanup function calling clearInterval(id). This reverses setup when the component exits or when React checks cleanup in development.

### Training Question 5

```jsx
function Child({ onChange }) {
  return <button onClick={() => onChange('done')}>Finish</button>
}
```

What is `onChange` most likely?

A. A CSS class  
B. A callback prop from the parent  
C. A built-in Hook  
D. A DOM ID

**Answer: B.** The parent passes a function; the child calls it.

**Work it out:** On click, the arrow calls the function supplied to Child and passes done. The parent chooses what to do with that argument. It can update state without Child directly changing it.

### Training Question 6

Which is valid?

A. `if (ready) useEffect(...)`  
B. `for (...) useState(...)`  
C. `useState(...)` at the top level of a component  
D. `button.onClick = useState(...)`

**Answer: C.** Hooks must be called unconditionally at the top level.

**Work it out:** The top-level call is valid because the component reaches it in the same order every time. A condition, loop, or event handler can change whether or when ordinary Hooks are called.

### Training Question 7

```jsx
const [name, setName] = useState('')

return (
  <input
    value={name}
    onChange={(e) => setName(e.target.value)}
  />
)
```

What kind of input is this?

A. Controlled  
B. Uncontrolled  
C. Read-only  
D. Server-side

**Answer: A.** React state supplies the value and handles changes.

**Work it out:** The state name supplies value to the input. The onChange callback reads the browser event and updates name. With defaultValue instead, the browser can own edits after initialization.

### Training Question 8

```jsx
const [items, setItems] = useState(['A'])
items.push('B')
setItems(items)
```

What is the concern?

A. `push` always returns a Promise  
B. The array was mutated in place  
C. State cannot contain arrays  
D. `setItems` accepts only strings

**Answer: B.** Prefer `setItems([...items, 'B'])`.

**Work it out:** push changes the original array. Passing that same reference to a setter may leave React with a value it considers unchanged. Spread into a fresh array to preserve previous snapshots.

### Training Question 9

```jsx
const [value, setValue] = useState(1)
const doubled = value * 2
```

Should `doubled` usually be another state variable?

A. Yes, always  
B. No, it is derived during rendering  
C. Only if it is a number  
D. Only inside an Effect

**Answer: B.** Avoid redundant state.

**Work it out:** When value changes from 1 to 2, the render naturally recalculates doubled from 2 to 4. A second state slot would introduce a value that could fall out of sync.

### Training Question 10

```jsx
const inputRef = useRef(null)
inputRef.current = 'hello'
```

What happens when `current` changes?

A. It automatically re-renders the component  
B. It does not by itself trigger a re-render  
C. It resets all state  
D. It calls `useEffect` immediately

**Answer: B.** Refs persist values without causing rendering.

**Work it out:** current is a property of the same ref object across renders. Setting the property is a mutation React does not subscribe to. Use state when the value must change the UI.

### Training Question 11

```jsx
useEffect(() => {
  console.log('run')
}, [user])
```

If `user` is a new object on every parent render, what can happen?

A. The Effect may run again because the reference changed  
B. The Effect can never run  
C. React compares all object fields deeply by default  
D. The component becomes uncontrolled

**Answer: A.** Dependencies are compared by identity using `Object.is` behavior.

**Work it out:** Even if two objects have matching fields, a newly constructed object fails an Object.is comparison with the old reference. That dependency change can restart the Effect.

### Training Question 12

```jsx
useEffect(async () => {
  const response = await fetch('/users')
}, [])
```

What is the recommended pattern?

A. Make the Effect callback async  
B. Define an inner async function and call it  
C. Put `await` in JSX  
D. Replace `useEffect` with `useState`

**Answer: B.** The Effect callback should return cleanup or nothing, not a Promise.

**Work it out:** An async function returns a Promise immediately. React expects synchronous setup to return cleanup or undefined. Define async work inside setup and return cleanup from the outer function.

### Training Question 13

```jsx
{loading && <Spinner />}
{error ? <ErrorView /> : <Results />}
```

Which statement is true?

A. Both expressions are invalid JSX  
B. The first uses `&&`; the second uses a ternary  
C. Both are loops  
D. Both require `useEffect`

**Answer: B.** These are two common conditional-rendering patterns.

**Work it out:** The first expression shows its node when loading is true. The second chooses exactly one of its branches from error. The two expressions are independent, so a spinner and a result could both appear.

### Training Question 14

```jsx
items.map((item, index) => <Row key={index} item={item} />)
```

When is an index key risky?

A. When the list can be reordered or items inserted/deleted  
B. When the list has fewer than 10 items  
C. When JSX uses a component  
D. Never

**Answer: A.** Index keys can make identity follow position instead of the item.

**Work it out:** After inserting at the front, key 0 can still identify the first position but now refer to a different record. The input draft may follow the position. A stable item ID makes the match follow the record.

### Training Question 15

```jsx
function App() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    console.log('effect')
  }, [show])

  return <button onClick={() => setShow(!show)}>Toggle</button>
}
```

When does the Effect run?

A. Only once before the first render  
B. After mount and whenever `show` changes  
C. Only when the button is clicked, before state changes  
D. Never

**Answer: B.** The dependency array contains `show`.

**Work it out:** The Effect runs after mounting with the initial show value. A click queues a change, React commits, then the changed dependency requests another setup.

### Training Question 16

Which statement about `useEffect` cleanup is correct?

A. Cleanup runs only if the browser tab closes  
B. Cleanup runs before a changed Effect is replaced and on unmount  
C. Cleanup must always be async  
D. Cleanup runs before the initial setup

**Answer: B.** Cleanup mirrors the previous setup.

**Work it out:** When the dependency changes, cleanup still belongs to the previous setup and sees its captured values. It runs before the replacement setup. Unmount runs the active cleanup once more.

### Training Question 17

```jsx
function App() {
  const [count, setCount] = useState(0)
  const message = `Count: ${count}`
  return <p>{message}</p>
}
```

What is the best description of `message`?

A. Derived value  
B. Effect  
C. Ref  
D. Prop

**Answer: A.** It is calculated from current state and need not be stored separately.

**Work it out:** The message is formatted using the count from the current render. Updating count naturally changes the next message. A separate setter for the same formatted value would duplicate information.

### Training Question 18

Which statement is correct about `React.memo`?

A. It guarantees no re-renders anywhere  
B. It can skip a child render when its props compare equal  
C. It replaces `useState`  
D. It makes props mutable

**Answer: B.** It is an optimization, not a correctness tool.

**Work it out:** memo can skip a prop-driven update when props compare equal. The child can still render in response to local state or consumed context. It is an optimization, so correctness should not depend on it.

### Training Question 19

Why can a child re-render even when the child’s own state did not change?

A. Parent re-render can cause descendants to render again  
B. CSS always triggers React rendering  
C. Props are always copied deeply  
D. Hooks run only in children

**Answer: A.** Parent rendering can propagate down the tree unless optimizations apply.

**Work it out:** A parent render normally evaluates and renders its child elements again. React might still find that the DOM does not need to change. A memoized child can skip some of those renders.

### Training Question 20

Which is the best place for a button-click POST request?

A. The click event handler  
B. A random top-level statement during render  
C. A list key  
D. A CSS file

**Answer: A.** The request is caused by the interaction. An Effect is for synchronization caused by rendering, not every event side effect.

**Work it out:** The click gives you both the intent and the relevant data. A handler or form action can send that request once for that interaction. Rendering should stay pure, and Effects suit synchronization tied to rendered inputs.

## Last Minute Hook Table

| Hook | Main purpose | Causes re-render when changed? |
| --- | --- | --- |
| `useState` | Component memory | Yes, through setter |
| `useEffect` | External synchronization | The Effect itself does not; state set inside it can |
| `useRef` | Persistent mutable value or DOM reference | No |
| `useContext` | Read a Provider value | Consumer updates when context value changes |
| `useReducer` | Structured state transitions | Yes, through dispatch |
| `useMemo` | Cache a calculated value | No by itself |
| `useCallback` | Cache a function reference | No by itself |

## Reliable Reading Sources

Use the official React documentation for definitions of Hooks, Effects, state, and sharing state:

- [React `useEffect` reference](https://react.dev/reference/react/useEffect)
- [React `useState` reference](https://react.dev/reference/react/useState)
- [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)
- [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
- [Managing State](https://react.dev/learn/managing-state)

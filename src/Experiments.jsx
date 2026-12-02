import React, {
  Component, Suspense, createContext, memo, use, useActionState, useContext,
  useDeferredValue, useEffect, useId, useOptimistic, useReducer, useRef,
  useState, useSyncExternalStore, useTransition,
} from 'react'
import { createPortal } from 'react-dom'

export function Composition() {
  const [name, setName] = useState('')
  const [show, setShow] = useState(true)
  return (
    <>
      <label>Name <input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <button onClick={() => setShow((value) => !value)}>Toggle greeting</button>
      {show && <Greeting name={name} />}
    </>
  )
}

function Greeting({ name }) {
  return <p>{name ? 'Hello, ' + name : 'Type your name.'}</p>
}

export function Queue() {
  const [count, setCount] = useState(0)
  const [seen, setSeen] = useState(null)
  return (
    <>
      <div className="lab-controls">
        <button onClick={() => { setCount(count + 1); setCount(count + 1); setSeen(count) }}>Replace twice</button>
        <button onClick={() => { setCount((n) => n + 1); setCount((n) => n + 1); setSeen(count) }}>Queue two updaters</button>
        <button onClick={() => { setCount(5); setCount((n) => n + 1); setCount(42); setSeen(count) }}>Mix replacements and updater</button>
      </div>
      <p>Displayed count {count}. Handler saw {seen ?? 'no click yet'}.</p>
    </>
  )
}

function EditableRow({ name }) {
  const [draft, setDraft] = useState('')
  return <p><label>{name} <input value={draft} onChange={(event) => setDraft(event.target.value)} /></label></p>
}

export function Identity() {
  const [order, setOrder] = useState(['Asha', 'Ravi'])
  const [strategy, setStrategy] = useState('name')
  return (
    <>
      <div className="lab-controls">
        <label>Key strategy <select value={strategy} onChange={(event) => setStrategy(event.target.value)}>
          <option value="name">Stable name</option><option value="index">Index</option>
        </select></label>
        <button onClick={() => setOrder((names) => [...names].reverse())}>Reverse rows</button>
      </div>
      <div key={strategy}>
        {order.map((name, index) => <EditableRow key={strategy === 'name' ? name : index} name={name} />)}
      </div>
    </>
  )
}

function Subscription({ room, log }) {
  useEffect(() => {
    log('Setup ' + room)
    return () => log('Cleanup ' + room)
  }, [room, log])
  return <p>Connected to room {room}.</p>
}

export function Effects() {
  const [room, setRoom] = useState('A')
  const [mounted, setMounted] = useState(false)
  const [other, setOther] = useState(0)
  const [logs, setLogs] = useState([])
  const log = React.useCallback((line) => setLogs((lines) => [...lines, line]), [])
  return (
    <>
      <div className="lab-controls">
        <button onClick={() => setMounted((value) => !value)}>{mounted ? 'Unmount' : 'Mount'} subscription</button>
        <button onClick={() => setRoom((value) => value === 'A' ? 'B' : 'A')}>Switch room</button>
        <button onClick={() => setOther((value) => value + 1)}>Unrelated update ({other})</button>
      </div>
      {mounted && <Subscription room={room} log={log} />}
      <ol aria-label="Effect trace">{logs.map((line, index) => <li key={index}>{line}</li>)}</ol>
    </>
  )
}

export function Race() {
  const [guard, setGuard] = useState(true)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  useEffect(() => {
    if (!query) return
    let ignore = false
    setTimeout(() => {
      if (!ignore) setResult(query)
    }, query === 'A' ? 1400 : 200)
    return () => { ignore = guard }
  }, [query, guard])
  return (
    <>
      <label><input type="checkbox" checked={guard} onChange={(event) => setGuard(event.target.checked)} /> Ignore stale responses</label>
      <div className="lab-controls">
        <button onClick={() => setQuery('A')}>Request slow A</button>
        <button onClick={() => setQuery('B')}>Request fast B</button>
      </div>
      <p>Requested {query || '—'}. Last accepted response {result || '—'}.</p>
    </>
  )
}

const Theme = createContext('Outside provider')
const ThemeConsumer = memo(function ThemeConsumer() {
  return <p>Memoized consumer reads {useContext(Theme)}.</p>
})

export function SharedState() {
  const [theme, toggle] = useReducer((current) => current === 'Light' ? 'Dark' : 'Light', 'Light')
  const [unrelated, setUnrelated] = useState(0)
  const input = useRef(null)
  const clicks = useRef(0)
  return (
    <Theme.Provider value={theme}>
      <div className="lab-controls">
        <button onClick={toggle}>Change context</button>
        <button onClick={() => { clicks.current++; input.current.focus() }}>Increment ref and focus</button>
        <button onClick={() => setUnrelated((n) => n + 1)}>Capture ref value ({unrelated})</button>
      </div>
      <ThemeConsumer />
      <label>Focus target <input ref={input} /></label>
      <p role="status">Captured ref count {unrelated}</p>
      <RefSnapshot capture={unrelated} clicks={clicks} />
    </Theme.Provider>
  )
}

function RefSnapshot({ capture, clicks }) {
  const [snapshot, setSnapshot] = useState(0)
  useEffect(() => { setSnapshot(clicks.current) }, [capture, clicks])
  return <p>Ref value at last capture {snapshot}.</p>
}

const words = ['React', 'Reducer', 'Reconciliation', 'Transition', 'Suspense', 'Context']
const Results = memo(function Results({ query }) {
  return <ul>{words.filter((word) => word.toLowerCase().includes(query.toLowerCase())).map((word) => <li key={word}>{word}</li>)}</ul>
})

export function Scheduling() {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const [tab, setTab] = useState('Overview')
  const [pending, startTransition] = useTransition()
  return (
    <>
      <label>Filter terms <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <p>Input “{query}”. Results query “{deferred}”. {query !== deferred && 'Results are catching up.'}</p>
      <Results query={deferred} />
      <div className="lab-controls">
        {['Overview', 'Details'].map((name) => <button key={name} onClick={() => startTransition(() => setTab(name))}>{name}</button>)}
      </div>
      <p>{pending ? 'Switching tabs…' : tab}</p>
    </>
  )
}

class LabBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    return this.state.error ? <p role="alert">Boundary caught {this.state.error.message}.</p> : this.props.children
  }
}

function Resource({ promise }) {
  return <p>Loaded {use(promise)}.</p>
}

export function Boundaries() {
  const [request, setRequest] = useState(null)
  const [pending, startTransition] = useTransition()
  function load(fail, deferred) {
    const promise = new Promise((resolve, reject) => setTimeout(() => {
      if (fail) reject(new Error('the simulated request failed'))
      else resolve('course data')
    }, 650))
    const next = { promise, fail }
    if (deferred) startTransition(() => setRequest(next))
    else setRequest(next)
  }
  return (
    <>
      <div className="lab-controls">
        <button onClick={() => load(false, false)}>Load urgently</button>
        <button onClick={() => load(false, true)}>Load in transition</button>
        <button onClick={() => load(true, false)}>Simulate rejection</button>
        <button onClick={() => setRequest(null)}>Clear request</button>
      </div>
      {pending && <p>Transition pending</p>}
      {request && <LabBoundary key={request.fail ? 'error' : 'success'}>
        <Suspense fallback={<p>Waiting for data…</p>}><Resource promise={request.promise} /></Suspense>
      </LabBoundary>}
    </>
  )
}

function SettingsForm({ save }) {
  const [status, action, pending] = useActionState(save, '')
  return (
    <form action={action}>
      <label>Display name <input name="name" required /></label>
      <button disabled={pending}>Save</button>
      <p role="status">{pending ? 'Saving…' : status}</p>
    </form>
  )
}

export function Actions() {
  const [saved, setSaved] = useState('Guest')
  const [preview, showPreview] = useOptimistic(saved)
  async function save(previous, formData) {
    const name = String(formData.get('name')).trim()
    showPreview(name)
    await new Promise((resolve) => setTimeout(resolve, 650))
    if (!name || name.toLowerCase() === 'fail') return 'Server rejected the name.'
    setSaved(name)
    return 'Saved successfully.'
  }
  return (
    <>
      <p>Displayed name {preview}. Confirmed name {saved}.</p>
      <SettingsForm save={save} />
    </>
  )
}

let storeValue = 0
const listeners = new Set()
function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
function getSnapshot() { return storeValue }
function StoreReadout() {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => 0)
  return <p>Shared external value {value}.</p>
}

export function ExternalStore() {
  return (
    <>
      <button onClick={() => { storeValue++; listeners.forEach((listener) => listener()) }}>Update external value</button>
      <StoreReadout />
      <StoreReadout />
    </>
  )
}

function ProfileLabel({ name }) {
  const id = useId()
  return <label htmlFor={id}>{name} <input id={id} /></label>
}

export function Rendering() {
  const [name, setName] = useState('Learner')
  const [markup, setMarkup] = useState('')

  async function generate() {
    try {
      const { renderToString } = await import('react-dom/server')
      setMarkup(renderToString(<ProfileLabel name={name} />))
    } catch {
      setMarkup('The HTML renderer could not load. Try again.')
    }
  }

  return (
    <>
      <label>Server render input <input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <button onClick={generate}>Generate HTML</button>
      <p>Server-rendered HTML string generated locally</p>
      <pre><code>{markup || 'Generate HTML to inspect the output.'}</code></pre>
      <p>Separate client render</p><ProfileLabel name={name} />
    </>
  )
}

export function Portals() {
  const host = useRef(null)
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  return (
    <>
      <div onClick={() => setCount((n) => n + 1)}>
        {open && createPortal(<button>Portal child</button>, host.current)}
      </div>
      <div ref={host} />
      <p>React parent received {count} clicks.</p>
      <button onClick={() => setOpen((value) => !value)}>Toggle portal</button>
    </>
  )
}

function taskReducer(tasks, action) {
  switch (action.type) {
    case 'add':
      return [...tasks, { id: action.id, title: action.title, done: false }]
    case 'toggle':
      return tasks.map((task) => task.id === action.id ? { ...task, done: !task.done } : task)
    case 'remove':
      return tasks.filter((task) => task.id !== action.id)
    default:
      return tasks
  }
}

export function Capstone() {
  const [tasks, dispatch] = useReducer(taskReducer, [
    { id: 'first', title: 'Trace a React state queue', done: false },
    { id: 'second', title: 'Explain Effect cleanup', done: true },
  ])
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('all')
  const nextId = useRef(0)
  const visible = filter === 'open' ? tasks.filter((task) => !task.done) : tasks
  const remaining = tasks.filter((task) => !task.done).length

  function addTask(event) {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    nextId.current++
    dispatch({ type: 'add', id: 'task-' + nextId.current, title })
    setDraft('')
  }

  return (
    <>
      <form onSubmit={addTask} className="lab-controls">
        <label>New task <input value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
        <button type="submit" disabled={!draft.trim()}>Add task</button>
      </form>
      <label>Show <select value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="all">All tasks</option><option value="open">Open tasks</option>
      </select></label>
      <p>{remaining} open of {tasks.length} tasks</p>
      {visible.length ? <ul>{visible.map((task) => (
        <li key={task.id}>
          <label><input type="checkbox" checked={task.done}
            onChange={() => dispatch({ type: 'toggle', id: task.id })} /> {task.title}</label>
          {' '}<button onClick={() => dispatch({ type: 'remove', id: task.id })} aria-label={'Remove ' + task.title}>Remove</button>
        </li>
      ))}</ul> : <p>No tasks match this filter.</p>}
    </>
  )
}

export const experiments = {
  Composition, Queue, Identity, Effects, Race, SharedState, Scheduling,
  Boundaries, Actions, ExternalStore, Rendering, Portals, Capstone,
}

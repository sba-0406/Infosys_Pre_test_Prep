import React, { useEffect, useReducer, useRef, useState } from 'react'

function DemoFrame({ title, children }) {
  return (
    <div className="demo-frame">
      <div className="demo-label">Interactive demo · {title}</div>
      {children}
    </div>
  )
}

function StateDemo() {
  const [count, setCount] = useState(0)
  return (
    <DemoFrame title="state and functional updates">
      <div className="demo-number">{count}</div>
      <div className="demo-actions">
        <button onClick={() => setCount((current) => current + 1)}>+1</button>
        <button onClick={() => setCount((current) => current + 5)}>+5</button>
        <button className="ghost" onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="demo-note">Each setter schedules a render. The functional form reads the latest queued value.</p>
    </DemoFrame>
  )
}

function PropsDemo() {
  const [selected, setSelected] = useState('Nobody yet')
  const people = [{ name: 'Asha', role: 'Builder' }, { name: 'Ravi', role: 'Debugger' }]
  return (
    <DemoFrame title="props and callbacks">
      <div className="people-grid">
        {people.map((person) => (
          <button key={person.name} className="person-card" onClick={() => setSelected(person.name)}>
            <strong>{person.name}</strong><span>{person.role}</span>
          </button>
        ))}
      </div>
      <p className="demo-note">Parent state: selected person is <strong>{selected}</strong>.</p>
    </DemoFrame>
  )
}

function FormDemo() {
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  function submit(event) {
    event.preventDefault()
    setSubmitted(true)
  }
  return (
    <DemoFrame title="controlled input and conditional UI">
      <form onSubmit={submit} className="demo-form">
        <input value={name} onChange={(event) => { setName(event.target.value); setSubmitted(false) }} placeholder="Type a name" />
        <button type="submit">Submit</button>
      </form>
      {submitted && name ? <p className="success">Submitted for {name}.</p> : <p className="demo-note">React state owns the input value.</p>}
    </DemoFrame>
  )
}

function ListDemo() {
  const [items, setItems] = useState([
    { id: 1, text: 'Understand props', done: true },
    { id: 2, text: 'Trace useEffect', done: false },
    { id: 3, text: 'Solve the quiz', done: false },
  ])
  const completed = items.filter((item) => item.done).length
  return (
    <DemoFrame title="lists and derived data">
      <p className="demo-note">{completed} of {items.length} complete. This count is derived, not stored.</p>
      <div className="demo-list">
        {items.map((item) => <button key={item.id} className={item.done ? 'list-item done' : 'list-item'} onClick={() => setItems(items.map((current) => current.id === item.id ? { ...current, done: !current.done } : current))}>{item.done ? '✓' : '○'} {item.text}</button>)}
      </div>
    </DemoFrame>
  )
}

function EffectDemo() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSeconds((current) => current + 1), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <DemoFrame title="effect with cleanup">
      <div className="demo-number">{seconds}s</div>
      <p className="demo-note">A timer is an external system. Cleanup stops it when this lesson changes.</p>
    </DemoFrame>
  )
}

function RefDemo() {
  const inputRef = useRef(null)
  return (
    <DemoFrame title="ref and imperative focus">
      <div className="demo-form"><input ref={inputRef} placeholder="Focus me" /><button onClick={() => inputRef.current.focus()}>Focus input</button></div>
      <p className="demo-note">Changing ref.current does not trigger a render.</p>
    </DemoFrame>
  )
}

function reducer(state, action) {
  if (action.type === 'increment') return { count: state.count + action.amount }
  if (action.type === 'reset') return { count: 0 }
  return state
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })
  return (
    <DemoFrame title="reducer and actions">
      <div className="demo-number">{state.count}</div>
      <div className="demo-actions"><button onClick={() => dispatch({ type: 'increment', amount: 1 })}>+1</button><button onClick={() => dispatch({ type: 'increment', amount: 5 })}>+5</button><button className="ghost" onClick={() => dispatch({ type: 'reset' })}>Reset</button></div>
      <p className="demo-note">The reducer converts current state plus action into next state.</p>
    </DemoFrame>
  )
}

export function LessonDemo({ type }) {
  if (type === 'state') return <StateDemo />
  if (type === 'props') return <PropsDemo />
  if (type === 'form') return <FormDemo />
  if (type === 'list') return <ListDemo />
  if (type === 'effect') return <EffectDemo />
  if (type === 'ref') return <RefDemo />
  if (type === 'reducer') return <ReducerDemo />
  return <DemoFrame title="mental model"><p className="demo-note">Select a lesson and connect its goal to the code example. The Build task is your hands-on checkpoint.</p></DemoFrame>
}

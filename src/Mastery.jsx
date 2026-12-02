import React, { useState } from 'react'
import QuestionSet from './QuestionSet'
import { tracks } from './masteryData'
import { experiments } from './Experiments'
import experimentSource from './Experiments.jsx?raw'

const rounds = Math.max(...tracks.map((track) => track.cases.length))
const questions = Array.from({ length: rounds }, (_, round) =>
  tracks.flatMap((track) => track.cases.slice(round, round + 1)),
).flat()
const LAST_TOPIC = 'react-mastery-last-topic'

function loadTopic() {
  try {
    const title = localStorage.getItem(LAST_TOPIC)
    return Math.max(0, tracks.findIndex((track) => track.title === title))
  } catch {
    return 0
  }
}

function Track({ track }) {
  const [reset, setReset] = useState(0)
  const Experiment = experiments[track.lab]
  return (
    <>
      <div className="lesson-heading">
        <span className="eyebrow">{track.level}</span>
        <h1>{track.title}</h1>
        <p>{track.goal}</p>
      </div>
      <section className="content-card">
        <h2>Mental model</h2>
        <ul>{track.notes.map((note) => <li key={note}>{note}</li>)}</ul>
      </section>
      <section className="demo-frame mastery-section">
        <h2>Browser lab</h2>
        <p>{track.tryIt}</p>
        <Experiment key={reset} />
        <button type="button" className="ghost mastery-section" onClick={() => setReset((n) => n + 1)}>Reset experiment</button>
        <details>
          <summary>Worked explanation</summary>
          <p>{track.result}</p>
        </details>
        <details>
          <summary>Complete runnable lab source</summary>
          <p>Find the <code>{track.lab}</code> export below. This is the source the course runs.</p>
          <pre><code>{experimentSource}</code></pre>
        </details>
      </section>
      <QuestionSet questions={track.cases} title="Predict and explain" />
    </>
  )
}

export default function Mastery() {
  const [index, setIndex] = useState(loadTopic)
  const [mode, setMode] = useState('learn')
  const [filter, setFilter] = useState('')
  const track = tracks[index]
  const visible = tracks.filter((entry) =>
    [entry.title, entry.level, entry.goal, ...entry.notes].join(' ').toLowerCase().includes(filter.trim().toLowerCase()),
  )

  function chooseTopic(entry) {
    setIndex(tracks.indexOf(entry))
    setMode('learn')
    try { localStorage.setItem(LAST_TOPIC, entry.title) } catch {}
    window.scrollTo(0, 0)
  }

  return (
    <div className="course-layout">
      <aside className="mastery-nav">
        <label>Find a topic<input type="search" value={filter} onChange={(event) => setFilter(event.target.value)} /></label>
        <nav className="lesson-nav" aria-label="Mastery topics">
          {visible.map((entry) => (
            <button key={entry.title} aria-current={mode === 'learn' && entry === track ? 'page' : undefined}
              className={mode === 'learn' && entry === track ? 'mastery-topic active' : 'mastery-topic'}
              onClick={() => chooseTopic(entry)}>
              <strong>{entry.title}</strong><small>{entry.level}</small>
            </button>
          ))}
          {!visible.length && <p>No matching topics.</p>}
        </nav>
      </aside>
      <main className="lesson-page">
        <div className="mastery-toolbar">
          <button className="next-button" aria-pressed={mode === 'learn'} onClick={() => setMode('learn')}>Study and experiment</button>
          <button className="next-button" aria-pressed={mode === 'exam'} onClick={() => setMode('exam')}>Mock exam ({questions.length})</button>
        </div>
        {mode === 'learn' ? <>
          <Track key={track.title} track={track} />
          <nav className="mastery-toolbar mastery-section" aria-label="Curriculum sequence">
            {index > 0 && <button className="next-button" onClick={() => chooseTopic(tracks[index - 1])}>Previous topic</button>}
            {index + 1 < tracks.length && <button className="next-button" onClick={() => chooseTopic(tracks[index + 1])}>Next topic</button>}
          </nav>
        </> : <QuestionSet questions={questions} mock title="Mixed React mock exam" />}
      </main>
    </div>
  )
}

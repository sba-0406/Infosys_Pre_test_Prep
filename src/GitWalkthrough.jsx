import React, { useState } from 'react'

export default function GitWalkthrough({ example }) {
  const [position, setPosition] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const step = example.steps[position]

  function go(next) {
    setPosition(next)
    setRevealed(false)
  }

  return (
    <section className="content-card mastery-section">
      <h2>Worked example</h2>
      <h3>{example.title}</h3>
      <p>{example.setup}</p>
      <p><strong>Move {position + 1} of {example.steps.length}</strong></p>
      <p><strong>Before</strong></p>
      <pre className="systems-transcript"><code>{step.before}</code></pre>
      <p><strong>Command</strong></p>
      <pre className="systems-transcript"><code>{step.command}</code></pre>
      <p>{step.predict}</p>
      <button className="next-button" aria-expanded={revealed} onClick={() => setRevealed((value) => !value)}>
        {revealed ? 'Hide result' : 'Reveal what changes'}
      </button>
      {revealed && <div className="mastery-section" aria-live="polite">
        <p><strong>After</strong></p>
        <pre className="systems-transcript"><code>{step.after}</code></pre>
        <p>{step.why}</p>
      </div>}
      <div className="mastery-toolbar mastery-section">
        <button className="next-button" disabled={position === 0} onClick={() => go(position - 1)}>Previous move</button>
        <button className="next-button" disabled={position === example.steps.length - 1}
          onClick={() => go(position + 1)}>Next move</button>
      </div>
      <p><strong>Watch for this</strong> {example.trap}</p>
    </section>
  )
}

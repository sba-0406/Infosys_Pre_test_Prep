import React, { useState } from 'react'
import { guidedLabs } from './guidedLabs'

export function GuidedLab({ lessonId }) {
  const lab = guidedLabs[lessonId]
  const [stepIndex, setStepIndex] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const [done, setDone] = useState([])

  if (!lab) return null
  const step = lab.steps[stepIndex]
  const isDone = done.includes(stepIndex)

  function selectStep(index) {
    setStepIndex(index)
    setShowSolution(false)
  }

  function completeStep() {
    setDone((current) => current.includes(stepIndex) ? current : [...current, stepIndex])
  }

  return (
    <section className="guided-lab">
      <div className="guided-heading"><div><span className="section-kicker">Guided lab · no searching required</span><h2>{lab.title}</h2><p>{lab.intro}</p></div><span className="guided-progress">{done.length}/{lab.steps.length} done</span></div>
      <div className="guided-body">
        <nav className="step-nav" aria-label="Guided lab steps">
          {lab.steps.map((item, index) => <button key={item.title} className={index === stepIndex ? 'step-link active' : 'step-link'} onClick={() => selectStep(index)}><span>{index + 1}</span><strong>{item.title}</strong>{done.includes(index) && <em>✓</em>}</button>)}
        </nav>
        <div className="step-content">
          <div className="step-meta"><span>Step {stepIndex + 1}</span>{isDone && <b>Completed</b>}</div>
          <h3>{step.title}</h3>
          <p className="step-action">Your task: {step.action}</p>
          <div className="guided-columns"><div><span className="mini-label">Use this code</span><pre><code>{step.code}</code></pre></div><div className="expected-box"><span className="mini-label">Expected result</span><p>{step.expected}</p><span className="mini-label">Why it works</span><p>{step.why}</p></div></div>
          <div className="step-actions"><button className="solution-button" onClick={() => setShowSolution((visible) => !visible)}>{showSolution ? 'Hide reminder' : 'Show what to check'}</button><button className={isDone ? 'step-done done' : 'step-done'} onClick={completeStep}>{isDone ? '✓ I did this' : 'I did this'}</button></div>
          {showSolution && <div className="solution-note">Compare your code against the snippet above. If it differs, make the smallest change needed, save, and observe the expected result. Then explain the “Why it works” sentence aloud.</div>}
        </div>
      </div>
    </section>
  )
}

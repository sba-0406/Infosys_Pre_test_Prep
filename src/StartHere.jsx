import React, { useState } from 'react'
import { firstLessons } from './firstLessons'
import QuestionSolution, { RevealAnswer } from './QuestionSolution'
import { questionDetails } from './questionDetails'

const STEP_KEY = 'react-first-lesson-v1'

function savedStep() {
  try {
    const value = Number(localStorage.getItem(STEP_KEY))
    return Number.isInteger(value) && value >= 0 && value < firstLessons.length ? value : 0
  } catch {
    return 0
  }
}

function FirstLesson({ lesson, detail, onNext, onBack }) {
  const [show, setShow] = useState(false)
  const [answer, setAnswer] = useState(null)
  const Preview = lesson.preview
  return (
    <>
      <h1>{lesson.title}</h1>
      <p>{lesson.intro}</p>
      <section className="content-card mastery-section">
        <h2>Read this piece of code</h2>
        <pre><code>{lesson.code}</code></pre>
        <dl className="first-terms">
          {lesson.lines.map(([line, meaning]) => (
            <div key={line}><dt><code>{line}</code></dt><dd>{meaning}</dd></div>
          ))}
        </dl>
      </section>
      <section className="demo-frame mastery-section">
        <h2>Try it here</h2>
        <p>{lesson.tryIt}</p>
        {show ? <div className="first-preview"><Preview /></div> :
          <button onClick={() => setShow(true)}>Run example</button>}
        {show && <p><strong>What happened?</strong> {lesson.why}</p>}
      </section>
      <section className="quiz-card mastery-section">
        <h2>Check your understanding</h2>
        <p>{lesson.question}</p>
        <div className="options">
          {lesson.options.map((option, index) => (
            <button key={option} aria-pressed={answer === index}
              className={answer === index ? (index === lesson.answer ? 'option correct' : 'option wrong') : 'option'}
              onClick={() => setAnswer(index)}>{option}</button>
          ))}
        </div>
        {answer !== null ? <QuestionSolution item={lesson} detail={detail} selected={answer} /> :
          <RevealAnswer item={lesson} detail={detail} />}
      </section>
      <nav className="mastery-toolbar mastery-section" aria-label="First steps lesson sequence">
        {onBack && <button className="next-button" onClick={onBack}>Previous step</button>}
        <button className="complete-button" onClick={onNext}>{lesson.next || 'Next step'}</button>
      </nav>
    </>
  )
}

export default function StartHere({ onFinish }) {
  const [index, setIndex] = useState(savedStep)
  const lesson = firstLessons[index]
  function go(next) {
    setIndex(next)
    try { localStorage.setItem(STEP_KEY, String(next)) } catch {}
    window.scrollTo(0, 0)
  }

  return (
    <main className="first-steps">
      <div className="first-nav">
        <label htmlFor="first-step">Step {index + 1} of {firstLessons.length}</label>
        <select id="first-step" value={index} onChange={(event) => go(Number(event.target.value))}>
          {firstLessons.map((entry, position) => <option value={position} key={entry.title}>{entry.title}</option>)}
        </select>
      </div>
      <FirstLesson key={index} lesson={lesson} detail={questionDetails.beginner[index]}
        onBack={index > 0 ? () => go(index - 1) : undefined}
        onNext={index + 1 < firstLessons.length ? () => go(index + 1) : onFinish} />
    </main>
  )
}

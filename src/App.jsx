import React, { useEffect, useMemo, useState } from 'react'
import { lessons } from './courseData'
import { LessonDemo } from './LessonDemo'
import { GuidedLab } from './GuidedLab'
import Mastery from './Mastery'
import StartHere from './StartHere'
import QuestionSolution, { RevealAnswer } from './QuestionSolution'
import { questionDetails } from './questionDetails'

const STORAGE_KEY = 'react-mastery-progress-v1'

function App() {
  const [view, setView] = useState('start')
  const [activeId, setActiveId] = useState(lessons[0].id)
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] } catch { return [] }
  })
  const [answers, setAnswers] = useState({})
  const [showAnswer, setShowAnswer] = useState({})
  const [isSidebarOpen, setSidebarOpen] = useState(false)

  const active = useMemo(() => lessons.find((lesson) => lesson.id === activeId) || lessons[0], [activeId])
  const completedCount = completed.length
  const progress = Math.round((completedCount / lessons.length) * 100)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
  }, [completed])

  function toggleComplete() {
    setCompleted((current) => current.includes(active.id) ? current.filter((id) => id !== active.id) : [...current, active.id])
  }

  function chooseLesson(id) {
    setActiveId(id)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectAnswer(questionIndex, optionIndex) {
    setAnswers((current) => ({ ...current, [`${active.id}-${questionIndex}`]: optionIndex }))
    setShowAnswer((current) => ({ ...current, [`${active.id}-${questionIndex}`]: true }))
  }

  return (
    <div className="course-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">R</span><div><strong>React Mastery Lab</strong><span>SP pre-test and real-world foundations</span></div></div>
        <a className="systems-back" href="?course=git">Git and Linux</a>
        <a className="systems-back" href="?course=java">Java and Python OOP</a>
        <a className="systems-back" href="?course=revision&subject=react">Final MCQ &amp; cheatsheets</a>
        <button className="next-button" onClick={() => setView((current) => current === 'start' ? 'mastery' : 'start')}>
          {view === 'start' ? 'Mastery curriculum' : 'Start from zero'}
        </button>
        {view === 'mastery' && <button className="next-button" onClick={() => setView('guided')}>Guided course</button>}
        {view === 'guided' && <button className="menu-button" onClick={() => setSidebarOpen((open) => !open)}>Lessons</button>}
        {view === 'guided' && <div className="progress-summary"><span>{completedCount}/{lessons.length} complete</span><div className="progress-track"><div style={{ width: `${progress}%` }} /></div></div>}
      </header>

      {view === 'start' ? <StartHere onFinish={() => { setView('mastery'); window.scrollTo(0, 0) }} /> :
        view === 'mastery' ? <Mastery /> : <div className="course-layout">
        <aside className={isSidebarOpen ? 'sidebar open' : 'sidebar'}>
          <div className="sidebar-intro"><span className="eyebrow">The path</span><h2>From first component to architecture.</h2><p>Each lesson has a mental model, trade-offs, a demo, a build task, and MCQs.</p></div>
          <nav className="lesson-nav" aria-label="React lessons">
            {lessons.map((lesson) => <button key={lesson.id} className={lesson.id === active.id ? 'lesson-link active' : 'lesson-link'} onClick={() => chooseLesson(lesson.id)}><span className="lesson-number">{lesson.number}</span><span><strong>{lesson.title}</strong><small>{completed.includes(lesson.id) ? 'Completed' : lesson.subtitle}</small></span><span className="lesson-check">{completed.includes(lesson.id) ? '✓' : ''}</span></button>)}
          </nav>
        </aside>

        <main className="lesson-page">
          <div className="lesson-heading"><span className="eyebrow">Lesson {active.number} of {lessons.length}</span><h1>{active.title}</h1><p>{active.goal}</p></div>

          <section className="demo-section"><LessonDemo type={active.demo} /></section>

          <GuidedLab key={active.id} lessonId={active.id} />

          <div className="content-grid">
            <section className="content-card"><span className="section-kicker">Understand</span><h2>Core ideas</h2><ul>{active.learn.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section className="content-card tradeoff-card"><span className="section-kicker">Think like an engineer</span><h2>Trade-offs and exceptions</h2><ul>{active.tradeoffs.map((item) => <li key={item}>{item}</li>)}</ul></section>
          </div>

          <section className="build-card"><div><span className="section-kicker">Hands-on checkpoint</span><h2>Build this</h2><p>{active.build}</p></div><pre><code>{active.code}</code></pre></section>

          <section className="quiz-section"><div className="section-heading"><div><span className="section-kicker">Check your understanding</span><h2>Training-style questions</h2></div><span className="quiz-count">{active.quiz.length} questions</span></div>
            {active.quiz.map((question, index) => {
              const key = `${active.id}-${index}`
              const selected = answers[key]
              const detail = questionDetails.guided[lessons.indexOf(active)][index]
              return (
                <article className="quiz-card" key={question.question}>
                  <div className="quiz-question"><span>Q{index + 1}</span><strong>{question.question}</strong></div>
                  <div className="options">
                    {question.options.map((option, optionIndex) => (
                      <button key={option} aria-pressed={selected === optionIndex}
                        className={selected === optionIndex ? (optionIndex === question.answer ? 'option correct' : 'option wrong') : 'option'}
                        onClick={() => selectAnswer(index, optionIndex)}>
                        {String.fromCharCode(65 + optionIndex)}. {option}
                      </button>
                    ))}
                  </div>
                  {showAnswer[key] ? <QuestionSolution item={question} detail={detail} selected={selected} /> :
                    <RevealAnswer item={question} detail={detail} />}
                </article>
              )
              return <article className="quiz-card" key={question.question}><div className="quiz-question"><span>Q{index + 1}</span><strong>{question.question}</strong></div><div className="options">{question.options.map((option, optionIndex) => <button key={option} className={selected === optionIndex ? (optionIndex === question.answer ? 'option correct' : 'option wrong') : 'option'} onClick={() => selectAnswer(index, optionIndex)}>{String.fromCharCode(65 + optionIndex)}. {option}</button>)}</div>{showAnswer[key] && <p className={selected === question.answer ? 'explanation correct-text' : 'explanation'}><strong>{selected === question.answer ? 'Correct. ' : 'Review. '}</strong>{question.explanation}</p>}</article>
            })}
          </section>

          <div className="lesson-footer"><button className={completed.includes(active.id) ? 'complete-button completed' : 'complete-button'} onClick={toggleComplete}>{completed.includes(active.id) ? '✓ Lesson complete' : 'Mark lesson complete'}</button>{lessons[lessons.findIndex((lesson) => lesson.id === active.id) + 1] && <button className="next-button" onClick={() => chooseLesson(lessons[lessons.findIndex((lesson) => lesson.id === active.id) + 1].id)}>Next lesson →</button>}</div>
        </main>
      </div>}
    </div>
  )
}

export default App

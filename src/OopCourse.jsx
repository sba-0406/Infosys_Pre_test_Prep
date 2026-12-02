import React, { useState } from 'react'
import QuestionSet from './QuestionSet'
import { oopCourses } from './oopCourses'

const storageKey = 'sp-oop-progress-v1'

function readProgress() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {} } catch { return {} }
}

export default function OopCourse({ initialCourse }) {
  const [language, setLanguage] = useState(initialCourse)
  const [progress, setProgress] = useState(readProgress)
  const [mode, setMode] = useState('lesson')
  const [exam, setExam] = useState(0)
  const course = oopCourses[language]
  const index = course.lessons[progress[language]] ? progress[language] : 0
  const lesson = course.lessons[index]

  function selectLesson(position) {
    const next = { ...progress, [language]: position }
    setProgress(next)
    setMode('lesson')
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch {}
    window.scrollTo(0, 0)
  }

  return (
    <>
      <header className="topbar">
        <div className="brand"><strong>Object-oriented programming</strong></div>
        {Object.entries(oopCourses).map(([id, entry]) => (
          <button className="next-button" key={id} aria-pressed={language === id}
            onClick={() => {
              setLanguage(id); setMode('lesson'); setExam(0)
              window.history.replaceState(null, '', '?course=' + id)
              document.title = entry.name + ' OOP Lab'
              window.scrollTo(0, 0)
            }}>{entry.name}</button>
        ))}
        <a className="systems-back" href="?course=react">React</a>
        <a className="systems-back" href="?course=git">Git and Linux</a>
        <a className="systems-back" href={'?course=revision&subject=' + language}>Final MCQ &amp; cheatsheets</a>
      </header>
      <div className="course-layout">
        <aside className="mastery-nav">
          <h2>{course.name} OOP</h2>
          <p>{course.version} · {course.lessons.length} lessons</p>
          <nav className="lesson-nav" aria-label={course.name + ' OOP lessons'}>
            {course.lessons.map((entry, position) => (
              <button key={entry.title} aria-current={mode === 'lesson' && index === position ? 'page' : undefined}
                className={mode === 'lesson' && index === position ? 'mastery-topic active' : 'mastery-topic'}
                onClick={() => selectLesson(position)}>{entry.title}</button>
            ))}
          </nav>
        </aside>
        <main className="lesson-page">
          <div className="mastery-toolbar">
            <button className="next-button" aria-pressed={mode === 'lesson'} onClick={() => setMode('lesson')}>Lessons</button>
            <button className="next-button" aria-pressed={mode === 'mock'} onClick={() => setMode('mock')}>Mock tests</button>
          </div>
          {mode === 'mock' ? <>
            <h1>{course.name} OOP mock tests</h1>
            <p>Original code-reading questions for pre-test practice. Use your onboarding instructions for official exam coverage.</p>
            <label>Practice set <select value={exam} onChange={(event) => setExam(Number(event.target.value))}>
              {course.exams.map((set, position) => <option key={set.name} value={position}>{set.name} ({set.questions.length})</option>)}
            </select></label>
            <QuestionSet key={language + '-exam-' + exam} questions={course.exams[exam].questions} mock />
          </> : <>
            <div className="lesson-heading">
              <span className="eyebrow">Lesson {index + 1} of {course.lessons.length}</span>
              <h1>{lesson.title}</h1><p>{lesson.intro}</p>
            </div>
            <section className="content-card">
              <h2>How it works</h2>
              <ul>{lesson.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
              <p><strong>How to trace it.</strong> {lesson.strategy}</p>
            </section>
            {index === 0 && <section className="content-card mastery-section">
              <h2>Four ideas you’ll build on</h2>
              <ul>
                <li><strong>Encapsulation.</strong> Keep data and the rules for changing it together.</li>
                <li><strong>Abstraction.</strong> Give callers just the operations they need to use an object.</li>
                <li><strong>Inheritance.</strong> Build a subtype that can reuse and extend a base type’s behavior.</li>
                <li><strong>Polymorphism.</strong> Call the same operation on different objects and let each provide its behavior.</li>
              </ul>
            </section>}
            <QuestionSet key={language + '-lesson-' + index} questions={lesson.practice} />
            {index + 1 < course.lessons.length && <button className="complete-button mastery-section"
              onClick={() => selectLesson(index + 1)}>Next lesson</button>}
            <p className="mastery-section">{course.links.map(([title, url]) =>
              <React.Fragment key={url}><a href={url}>{title}</a>{' · '}</React.Fragment>)}
              {course.version}</p>
          </>}
        </main>
      </div>
    </>
  )
}

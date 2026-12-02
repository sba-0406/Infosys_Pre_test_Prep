import React, { useState } from 'react'
import QuestionSet from './QuestionSet'
import { revisionSubjects } from './revisionData'
import { cheatsheets } from './cheatsheets'

const entries = Object.entries(revisionSubjects)
const allQuestions = entries.flatMap(([, entry]) => entry.questions.map((item) => ({
  ...item,
  section: entry.name + ' · ' + item.section,
})))

function Cheatsheet({ subject, course }) {
  return (
    <section className="mastery-section">
      <h2>{course.name} cheatsheet</h2>
      {cheatsheets[subject].map(([title, items]) => (
        <section key={title} className="content-card mastery-section">
          <h3>{title}</h3>
          <dl className="first-terms">
            {items.map(([concept, rule]) => (
              <div key={concept}><dt><code>{concept}</code></dt><dd>{rule}</dd></div>
            ))}
          </dl>
        </section>
      ))}
      <h3>Lesson-by-lesson recap</h3>
      {course.sections.map((section) => (
        <details className="git-command" key={section.title}>
          <summary>{section.title}</summary>
          {section.example && <pre><code>{section.example}</code></pre>}
          <ul>{section.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
        </details>
      ))}
    </section>
  )
}

export default function Revision({ initialSubject, initialView }) {
  const [subject, setSubject] = useState(initialSubject === 'all' || Object.hasOwn(revisionSubjects, initialSubject) ? initialSubject : 'react')
  const [view, setView] = useState(initialView === 'cheatsheets' ? 'cheatsheets' : 'mcq')
  const [section, setSection] = useState('')
  const course = revisionSubjects[subject]
  const questions = course?.questions ?? allQuestions
  const sections = [...new Set(questions.map((item) => item.section))]
  const selected = section ? questions.filter((item) => item.section === section) : questions
  const visibleSubjects = subject === 'all' ? entries : [[subject, course]]

  function navigate(nextSubject, nextView) {
    if (nextSubject !== subject) setSection('')
    setSubject(nextSubject)
    setView(nextView)
    const params = new URLSearchParams({ course: 'revision', subject: nextSubject, view: nextView })
    window.history.replaceState(null, '', '?' + params.toString())
    window.scrollTo(0, 0)
  }

  return (
    <>
      <header className="topbar">
        <div className="brand"><strong>Revision</strong></div>
        <a className="systems-back" href={'?course=' + (subject === 'all' ? 'react' : subject)}>Back to lessons</a>
      </header>
      <div className="course-layout">
        <aside className="mastery-nav">
          <h2>Subjects</h2>
          <nav className="lesson-nav" aria-label="Revision subjects">
            {entries.map(([id, item]) => (
              <button key={id} className={id === subject ? 'mastery-topic active' : 'mastery-topic'}
                aria-current={id === subject ? 'page' : undefined} onClick={() => navigate(id, view)}>
                <strong>{item.name}</strong><small>{item.questions.length} questions</small>
              </button>
            ))}
            <button className={subject === 'all' ? 'mastery-topic active' : 'mastery-topic'}
              aria-current={subject === 'all' ? 'page' : undefined} onClick={() => navigate('all', view)}>
              <strong>All subjects</strong><small>{allQuestions.length} questions</small>
            </button>
          </nav>
        </aside>
        <main className="lesson-page">
          <div className="mastery-toolbar" aria-label="Revision view" role="group">
            <button className="next-button" aria-pressed={view === 'mcq'} onClick={() => navigate(subject, 'mcq')}>Final MCQ</button>
            <button className="next-button" aria-pressed={view === 'cheatsheets'} onClick={() => navigate(subject, 'cheatsheets')}>Cheatsheets</button>
          </div>
          {view === 'mcq' ? <>
            <h1>{course?.name ?? 'All subjects'} final MCQ</h1>
            <p>Review lesson questions and mock questions together. Reveal answers individually or submit the whole set.</p>
            <p>Changing the subject or section starts a fresh attempt.</p>
            <label>Section <select value={section} onChange={(event) => setSection(event.target.value)}>
              <option value="">All sections ({questions.length})</option>
              {sections.map((name) => <option key={name} value={name}>{name}</option>)}
            </select></label>
            <QuestionSet key={subject + ':' + section} questions={selected} mock title="Revision questions" />
          </> : <>
            <h1>{course?.name ? course.name + ' quick revision' : 'Cheatsheets for all subjects'}</h1>
            <p>Use the quick rules for a first pass, then open individual lesson recaps for details.</p>
            {visibleSubjects.map(([id, item]) => <Cheatsheet key={id} subject={id} course={item} />)}
          </>}
        </main>
      </div>
    </>
  )
}

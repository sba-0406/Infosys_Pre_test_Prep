import React, { lazy, Suspense, useState } from 'react'
import { courses } from './systemsData'
import GitWalkthrough from './GitWalkthrough'
import { GitFoundations } from './GitFoundations'
import { gitExamples, gitPracticeSets } from './gitPractice'
import QuestionSet from './QuestionSet'
import { questionDetails } from './questionDetails'

const STORAGE = 'sp-systems-course-v1'
const CommandHandbook = lazy(() => import('./CommandHandbook'))

function readProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE)) || {} } catch { return {} }
}

export function matchCommand(input, command) {
  return input.trim() === command
}

function Terminal({ lesson, guided }) {
  const [step, setStep] = useState(0)
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState([])
  const current = lesson.steps[step]
  const latest = history.at(-1)

  function run(input) {
    if (!current || !input.trim()) return
    const matched = matchCommand(input, current.command)
    setHistory((items) => [...items, {
      command: input,
      output: matched ? current.output : guided ?
        'That command does not match this step. Compare it with the example above, or use Run this command.' :
        'Use the exact command shown for this step. Fill command inserts it for you.',
      why: matched ? current.why : '',
    }])
    if (matched) setStep(step + 1)
    setCommand('')
  }

  const transcript = (
    <pre className="systems-transcript" tabIndex={0} aria-label="Terminal transcript">
      <code>{history.map((entry) => '$ ' + entry.command + '\n' + entry.output).join('\n\n')}</code>
    </pre>
  )
  const form = (
    <form className="lab-controls" onSubmit={(event) => { event.preventDefault(); run(command) }}>
      <label>Command <input value={command} onChange={(event) => setCommand(event.target.value)}
        autoComplete="off" autoCapitalize="none" spellCheck={false} /></label>
      {!guided && <button type="button" className="ghost" onClick={() => setCommand(current.command)}>Fill command</button>}
      <button type="submit" disabled={!command.trim()}>Run typed command</button>
    </form>
  )

  return (
    <section className="demo-frame mastery-section" id="guided-terminal">
      <h2>{guided ? 'Start here: run the Git commands' : 'Guided terminal'}</h2>
      <p>{lesson.setup}</p>
      <p>{guided ? 'Click Run this command, read the result, then repeat. This is a simulation inside the page.' :
        'This simulator recognizes the commands in this exercise and uses a built-in transcript.'}</p>
      {guided && latest && <div aria-live="polite" className="content-card mastery-section">
        <p><strong>{latest.why ? 'Result of the previous step' : 'Try again'}</strong></p>
        <pre className="systems-transcript"><code>{'$ ' + latest.command + '\n' + latest.output}</code></pre>
        {latest.why && <p>{latest.why}</p>}
      </div>}
      {!guided && history.length > 0 && transcript}
      {!guided && step > 0 && <p><strong>What changed?</strong> {lesson.steps[step - 1].why}</p>}
      {current && <>
        <p><strong>Step {step + 1} of {lesson.steps.length}.</strong> {current.task}</p>
        <pre className="systems-transcript"><code>{current.command}</code></pre>
        {guided ? <>
          <button type="button" className="mastery-section" onClick={() => run(current.command)}>Run this command</button>
          <details className="mastery-section"><summary>Type the command yourself</summary>{form}</details>
        </> : form}
      </>}
      {!current && <p role="status"><strong>Lab complete.</strong> {guided ? 'Answer the question just below.' : 'Try the question below.'}</p>}
      {guided && history.length > 0 && <details className="mastery-section">
        <summary>See all commands and output so far</summary>{transcript}
      </details>}
      {history.length > 0 && <button className="ghost mastery-section" onClick={() => {
        setStep(0); setHistory([]); setCommand('')
      }}>Restart lab</button>}
    </section>
  )
}

function CommandList({ lesson }) {
  return (
    <dl className="first-terms">
      {lesson.steps.map(({ command, task, why }) => (
        <div key={command}>
          <dt><code>{command}</code></dt>
          <dd>{task} {why}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function SystemsCourse({ initialCourse }) {
  const [subject, setSubject] = useState(initialCourse)
  const [progress, setProgress] = useState(readProgress)
  const [mode, setMode] = useState('lesson')
  const [practiceSet, setPracticeSet] = useState(0)
  const course = courses[subject]
  const saved = progress[subject] ?? {}
  const index = course.lessons[saved.index] ? saved.index : 0
  const lesson = course.lessons[index]
  const complete = saved.complete ?? []
  const details = questionDetails.systems[subject]
  const lessonQuestion = { ...lesson.check, detail: details[index][0] }
  const examSets = [
    { name: 'Core concepts', questions: course.lessons.map((item, position) => ({
      ...item.exam, detail: details[position][1],
    })) },
    ...(subject === 'git' ? gitPracticeSets.map((set, setIndex) => ({
      ...set,
      questions: set.questions.map((item, position) => ({
        ...item, detail: questionDetails.gitExtra[setIndex][position],
      })),
    })) : []),
  ]
  const selectedSet = examSets[practiceSet] ?? examSets[0]

  function update(next) {
    const value = { ...progress, [subject]: { ...saved, ...next } }
    setProgress(value)
    try { localStorage.setItem(STORAGE, JSON.stringify(value)) } catch {}
  }

  function chooseTopic(position) {
    setMode('lesson')
    update({ index: position })
    window.scrollTo(0, 0)
  }

  return (
    <>
      <header className="topbar">
        <div className="brand"><strong>Git and Linux Lab</strong></div>
        {Object.entries(courses).map(([id, entry]) => (
          <button key={id} className="next-button" aria-pressed={id === subject} onClick={() => {
            setSubject(id); setMode('lesson'); setPracticeSet(0)
            window.history.replaceState(null, '', '?course=' + id)
            document.title = entry.name + ' Lab'
            window.scrollTo(0, 0)
          }}>{entry.name}</button>
        ))}
        <a className="systems-back" href="?course=react">React course</a>
        <a className="systems-back" href="?course=java">Java and Python OOP</a>
        <a className="systems-back" href={'?course=revision&subject=' + subject}>Final MCQ &amp; cheatsheets</a>
      </header>
      <div className="course-layout">
        <aside className="mastery-nav">
          <h2>{course.name}</h2>
          <p>{complete.length} of {course.lessons.length} lessons complete</p>
          <nav className="lesson-nav" aria-label={course.name + ' lessons'}>
            {course.lessons.map((item, position) => (
              <button key={item.title} className={mode === 'lesson' && index === position ? 'mastery-topic active' : 'mastery-topic'}
                aria-current={mode === 'lesson' && index === position ? 'page' : undefined}
                onClick={() => chooseTopic(position)}>{complete.includes(position) ? '✓ ' : ''}{item.title}</button>
            ))}
          </nav>
        </aside>
        <main className="lesson-page">
          <div className="mastery-toolbar">
            <button className="next-button" aria-pressed={mode === 'lesson'} onClick={() => setMode('lesson')}>Lesson</button>
            <button className="next-button" aria-pressed={mode === 'reference'} onClick={() => setMode('reference')}>Command reference</button>
            <button className="next-button" aria-pressed={mode === 'exam'} onClick={() => setMode('exam')}>Pre-test practice</button>
          </div>
          {mode === 'reference' ? <Suspense fallback={<p role="status">Loading command reference…</p>}>
            <CommandHandbook key={subject} subject={subject} />
          </Suspense> : mode === 'exam' ? <>
            <h1>{course.name} practice exam</h1>
            <p>Original questions for SP pre-test preparation. Use your onboarding instructions for official coverage.</p>
            {examSets.length > 1 && <label>Practice set <select value={practiceSet}
              onChange={(event) => setPracticeSet(Number(event.target.value))}>
              {examSets.map((set, number) => <option key={set.name} value={number}>{set.name} ({set.questions.length})</option>)}
            </select></label>}
            <QuestionSet key={subject + '-' + practiceSet} mock questions={selectedSet.questions} />
          </> : <>
            <div className="lesson-heading"><span className="eyebrow">Lesson {index + 1} of {course.lessons.length}</span>
              <h1>{lesson.title}</h1><p>{lesson.intro}</p></div>
            {subject === 'git' && <>
              <Terminal key={lesson.title} lesson={lesson} guided />
              <QuestionSet key={lesson.title} title="Check your understanding" questions={[lessonQuestion]} />
            </>}
            <section className="content-card"><h2>How it works</h2>
              <ul>{lesson.notes.map((note) => <li key={note}>{note}</li>)}</ul>
            </section>
            {subject === 'git' ? <details className="content-card mastery-section" key={lesson.title}>
              <summary>{index < 2 ? 'Optional: worked example and file simulator' : 'Optional: worked example and command list'}</summary>
              {index < 2 && <GitFoundations />}
              <GitWalkthrough example={gitExamples[index]} />
              <h3>Commands in this lesson</h3>
              <CommandList lesson={lesson} />
            </details> : <>
              <section className="content-card mastery-section">
                <h2>Commands in this lesson</h2>
                <CommandList lesson={lesson} />
              </section>
              <Terminal key={lesson.title} lesson={lesson} />
              <QuestionSet key={lesson.title} title="Check your understanding" questions={[lessonQuestion]} />
            </>}
            <div className="lesson-footer">
              <button className="complete-button" disabled={complete.includes(index)} onClick={() => update({
                complete: [...complete, index],
              })}>{complete.includes(index) ? 'Lesson complete' : 'Mark lesson complete'}</button>
              {index + 1 < course.lessons.length && <button className="next-button" onClick={() => chooseTopic(index + 1)}>Next lesson</button>}
            </div>
          </>}
        </main>
      </div>
    </>
  )
}

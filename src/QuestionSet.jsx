import React, { useState } from 'react'
import QuestionSolution from './QuestionSolution'

function Question({ item, number, response, reveal, choose, submitted }) {
  const shown = response.revealed || submitted
  return (
    <article className="quiz-card">
      {item.section && <p className="section-kicker">{item.section}</p>}
      <h3>{number}. {item.prompt}</h3>
      {item.code && <pre className="systems-transcript"><code>{item.code}</code></pre>}
      <div className="options" role="group" aria-label={item.prompt}>
        {item.options.map((option, index) => {
          let color = ''
          if (shown && index === item.answer) color = ' correct'
          else if (response.choice === index) color = shown ? ' wrong' : ' chosen'
          return (
            <button type="button" key={option} className={'option' + color}
              aria-pressed={response.choice === index} disabled={shown} onClick={() => choose(index)}>
              {String.fromCharCode(65 + index)}. {option}
            </button>
          )
        })}
      </div>
      {shown ? <QuestionSolution item={item} selected={response.choice} /> :
        <button className="next-button question-reveal" onClick={reveal}>Reveal answer</button>}
    </article>
  )
}

export default function QuestionSet({ questions, mock, title }) {
  const [responses, setResponses] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const correct = questions.filter((item, index) => responses[index]?.choice === item.answer).length
  const answered = questions.filter((_, index) => responses[index]?.choice !== undefined).length
  const previews = questions.filter((_, index) => responses[index]?.peeked).length

  function update(id, change) {
    setResponses((previous) => ({
      ...previous,
      [id]: { ...previous[id], ...change },
    }))
  }

  return (
    <section className="mastery-section">
      <h2>{title ?? (mock ? 'Mock questions' : 'Practice questions')}</h2>
      {mock && <p role="status">{submitted ? <strong>{correct}/{questions.length} correct</strong> :
        <>{answered}/{questions.length} answered · {previews} revealed before answering</>}</p>}
      {mock && <p>Select an option before revealing to record an attempt. If you reveal first, that question counts as unanswered.</p>}
      {questions.map((item, index) => {
        const response = responses[index] ?? {}
        return <Question key={item.id ?? index} item={item} number={index + 1} response={response} submitted={submitted}
          choose={(choice) => update(index, { choice })}
          reveal={() => update(index, { revealed: true, peeked: response.choice === undefined })} />
      })}
      <div className="lesson-footer">
        <button className="next-button" onClick={() => { setResponses({}); setSubmitted(false) }}>Reset answers</button>
        {mock && !submitted && <button className="complete-button" onClick={() => {
          setSubmitted(true)
          window.scrollTo(0, 0)
        }}>Submit and review all</button>}
      </div>
    </section>
  )
}

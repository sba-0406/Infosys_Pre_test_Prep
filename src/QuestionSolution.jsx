import React, { useState } from 'react'

export function RevealAnswer({ item, detail }) {
  const [shown, setShown] = useState(false)
  return shown ? <QuestionSolution item={item} detail={detail} /> :
    <button type="button" className="next-button question-reveal" onClick={() => setShown(true)}>Reveal answer</button>
}

export default function QuestionSolution({ item, detail = item.detail, selected }) {
  const correct = item.options[item.answer]
  const explanation = item.explanation ?? item.why ?? item.feedback
  const verdict = selected === undefined || selected === null
    ? 'Answer revealed'
    : selected === item.answer ? 'Correct' : 'Review your answer'

  return (
    <div className={selected === item.answer ? 'explanation correct-text question-solution' : 'explanation question-solution'}>
      <p><strong>{verdict}.</strong> {correct}</p>
      {detail && <>
        <p><strong>Work through it.</strong> {detail.trace}</p>
        {detail.trap && <p><strong>Common trap.</strong> {detail.trap}</p>}
      </>}
      {explanation && <p><strong>Rule to remember.</strong> {explanation}</p>}
      {item.edge && <p><strong>Change the premise.</strong> {item.edge}</p>}
    </div>
  )
}

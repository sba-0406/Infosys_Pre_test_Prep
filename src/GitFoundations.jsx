import React, { useState } from 'react'

const initial = { disk: 'A', staged: 'A', committed: 'A', count: 0 }

export function applyGitMove(state, move) {
  switch (move) {
    case 'stage':
      return { ...state, staged: state.disk }
    case 'unstage':
      return { ...state, staged: state.committed }
    case 'restore':
      return { ...state, disk: state.staged }
    case 'commit':
      return state.staged === state.committed ? state :
        { ...state, committed: state.staged, count: state.count + 1 }
    default:
      return state
  }
}

const controls = [
  ['stage', 'git add notes.txt', 'Copied the disk text into the staging area.'],
  ['commit', 'git commit -m "Save notes"', 'Saved the staged text as a new commit.'],
  ['unstage', 'git restore --staged notes.txt', 'Restored the staged copy from the last commit. The disk edit stayed where it was.'],
  ['restore', 'git restore notes.txt', 'Copied the staged text back onto disk. Any unstaged text was replaced.'],
]

export function GitFoundations() {
  const [state, setState] = useState(initial)
  const [feedback, setFeedback] = useState('')
  const staged = state.committed !== state.staged
  const unstaged = state.staged !== state.disk

  function perform(move, message) {
    setState(applyGitMove(state, move))
    setFeedback(move === 'commit' && !staged ? 'Nothing staged to commit. Check the middle copy and the last commit.' : message)
  }

  return (
    <section className="demo-frame mastery-section">
      <h2>Learn Git by moving one file</h2>
      <p>A repository is a folder plus Git’s recorded history. This lab starts with one saved commit containing the single line A. Git compares three versions of the same tracked file.</p>
      <dl className="git-layers">
        <div><dt>1. Working tree</dt><dd>The file you edit. <label>notes.txt <input value={state.disk}
          onChange={(event) => setState({ ...state, disk: event.target.value })} /></label></dd></div>
        <div><dt>2. Index (staging area)</dt><dd>The version prepared for your next commit. <pre>{state.staged || '(empty file)'}</pre></dd></div>
        <div><dt>3. HEAD commit</dt><dd>Your current saved snapshot. <pre>{state.committed || '(empty file)'}</pre></dd></div>
      </dl>
      <h3>Follow this sequence</h3>
      <ol>
        <li>Replace A in the input with B. Look at which copy changed.</li>
        <li>Click <code>git add notes.txt</code>. The middle copy now contains B.</li>
        <li>Replace B in the input with C. Predict what the commit will save.</li>
        <li>Click <code>git commit -m "Save notes"</code> and compare the three copies again.</li>
      </ol>
      <div className="lab-controls">
        {controls.map(([move, command, message]) => (
          <button key={move} onClick={() => perform(move, message)}><code>{command}</code></button>
        ))}
        <button className="ghost" onClick={() => { setState(initial); setFeedback('Lab restarted from A.') }}>Reset lab</button>
      </div>
      <p role="status">{feedback}</p>
      <dl className="first-terms">
        <div><dt><code>git status --short</code></dt><dd><code>{staged || unstaged ? (staged ? 'M' : ' ') + (unstaged ? 'M' : ' ') + ' notes.txt' : '(no output)'}</code> · Left column means staged. Right column means unstaged.</dd></div>
        <div><dt><code>git diff --cached</code></dt><dd>{staged ? JSON.stringify(state.committed) + ' → ' + JSON.stringify(state.staged) : 'No difference'} · Last commit to index.</dd></div>
        <div><dt><code>git diff</code></dt><dd>{unstaged ? JSON.stringify(state.staged) + ' → ' + JSON.stringify(state.disk) : 'No difference'} · Index to working file.</dd></div>
      </dl>
      <p>New commits made here {state.count}. The file and history belong to this simulation.</p>
    </section>
  )
}


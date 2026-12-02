import React, { useState } from 'react'
import { commandGroups } from './gitCommands'
import { gitMoreExamples } from './gitMoreExamples'
import { gitCommandIndex } from './gitCommandIndex'
import { linuxCommandGroups } from './linuxCommands'

const gitExamples = [...commandGroups, ...gitMoreExamples]
const explainedCommands = new Set(gitExamples.flatMap((group) => group.entries.map((entry) => entry.command)))
const gitGroups = [
  ...gitExamples,
  ...gitCommandIndex.map((group) => ({
    ...group,
    environment: 'From the local Git installation. Open the entry for its help command.',
    helpOnly: true,
    entries: group.entries.filter((entry) => !explainedCommands.has(entry.command)),
  })).filter((group) => group.entries.length),
]

const importantCommands = {
  git: new Set([
    'git init', 'git clone', 'git config', 'git status', 'git add', 'git add -A',
    'git diff', 'git diff --cached', 'git diff HEAD', 'git commit', 'git commit -am',
    'git log', 'git show', 'git branch', 'git switch', 'git checkout',
    'git merge', 'git merge --abort', 'git remote -v', 'git fetch', 'git pull --ff-only',
    'git push -u', 'git restore', 'git restore --staged', 'git reset --soft',
    'git reset --mixed', 'git reset --hard', 'git revert', 'git stash push -u',
    'git stash apply', 'git rebase', 'git cherry-pick', 'git reflog', 'git tag',
  ]),
  linux: new Set([
    'pwd', 'cd', 'ls', 'mkdir', 'rmdir', 'touch', 'cp', 'mv', 'rm', 'ln', 'find',
    'cat', 'less', 'head', 'tail', 'grep', 'sed', 'awk', 'cut', 'sort', 'uniq',
    'wc', 'tr', 'tee', 'xargs', 'diff',
    'export', 'read', 'printf', 'echo', 'test', '[ ]', '[[ ]]', '|', '> and >>',
    '<', '2> and 2>&1', '&& and ||', '$?', '$()', '&',
    'id', 'chmod', 'chown', 'umask', 'ps', 'top', 'kill', 'jobs', 'fg', 'bg',
    'df', 'du', 'tar', 'gzip', 'man',
  ]),
}

export function handbookGroups(subject) {
  return subject === 'git' ? gitGroups : linuxCommandGroups
}

export function commandPriorityGroups(subject, priority) {
  const important = importantCommands[subject]
  return handbookGroups(subject).map((group) => ({
    ...group,
    entries: group.entries.filter((entry) => important.has(entry.command) === (priority === 'important')),
  })).filter((group) => group.entries.length)
}

export function filterCommands(groups, category, search) {
  const words = search.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return groups.filter((group) => !category || group.title === category).map((group) => ({
    ...group,
    entries: group.entries.filter((entry) => {
      const searchable = [group.title, group.environment, ...Object.values(entry)].join(' ').toLowerCase()
      return words.every((word) => searchable.includes(word))
    }),
  })).filter((group) => group.entries.length)
}

export default function CommandHandbook({ subject }) {
  const [priority, setPriority] = useState('important')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const catalog = commandPriorityGroups(subject, priority)
  const groups = filterCommands(catalog, category, search)
  const count = groups.reduce((total, group) => total + group.entries.length, 0)
  const total = catalog.reduce((sum, group) => sum + group.entries.length, 0)

  function choosePriority(next) {
    setPriority(next)
    setCategory('')
  }

  return (
    <section>
      <h1>{subject === 'git' ? 'Git' : 'Linux and Bash'} command handbook</h1>
      <p>{subject === 'git' ?
        'Find worked syntax, useful flag variants, and help for the subcommands and guides in the local Git installation.' :
        'Find shell syntax and Linux tools by task. Available commands depend on your shell, distribution, and installed packages.'}</p>
      <div className="mastery-toolbar" role="group" aria-label="Command importance">
        <button type="button" className="next-button" aria-pressed={priority === 'important'}
          onClick={() => choosePriority('important')}>Most important</button>
        <button type="button" className="next-button" aria-pressed={priority === 'more'}
          onClick={() => choosePriority('more')}>More commands</button>
      </div>
      <p>{priority === 'important' ?
        'Start with these for pre-test revision. This is a study shortlist based on core workflows.' :
        'Look here for additional variants, specialized tools, and less common operations.'}</p>
      <p>Open any entry to read its syntax. Examples assume the named practice files or repository already exist.</p>
      <div className="mastery-toolbar command-filters">
        <label>Search commands <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <label>Category <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {catalog.map((group) => <option value={group.title} key={group.title}>{group.title}</option>)}
        </select></label>
      </div>
      <p role="status">{count} of {total} entries</p>
      {!count && <p>Try a shorter search, clear the category, or switch lists. Your search carries over.</p>}
      {groups.map(({ title, environment, helpOnly, entries }) => (
        <section key={title} className="content-card mastery-section">
          <h2>{title}</h2>
          {environment && <p>{environment}</p>}
          {entries.map(({ command, purpose, example, result, trap }) => (
            <details key={command} className="git-command">
              <summary><code>{command}</code> · {purpose}</summary>
              <p>{helpOnly || example.startsWith('man ') ? 'Read the manual' : 'Example'}</p>
              <pre className="systems-transcript"><code>{example}</code></pre>
              {result && <p>{result}</p>}
              {trap && <p><strong>Watch for this.</strong> {trap}</p>}
            </details>
          ))}
        </section>
      ))}
      <p className="mastery-section">{subject === 'git' ?
        <a href="https://git-scm.com/docs">Official Git reference</a> :
        <a href="https://man7.org/linux/man-pages/dir_all_by_section.html">Linux manual-page index</a>}</p>
    </section>
  )
}

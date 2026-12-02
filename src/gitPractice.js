export const gitExamples = [
  {
    "title": "From an ordinary folder to your first snapshot",
    "setup": "The folder contains notes.txt with the line “Start”. Keep your eye on the working tree, the index (staging area), and the last commit.",
    "trap": "Initialization, staging, and committing are three separate operations.",
    "steps": [
      {
        "before": "Working file: notes.txt\nGit repository: none",
        "command": "git init",
        "predict": "Where will notes.txt appear in Git now?",
        "after": "Working file: notes.txt\nIndex: empty\nCommits: none",
        "why": "Git creates the metadata it needs to track history. The original file stays where it was."
      },
      {
        "before": "Working file: notes.txt\nIndex: empty\nCommits: none",
        "command": "git status --short",
        "predict": "What does Git call a file it sees but has never staged?",
        "after": "?? notes.txt",
        "why": "The two question marks mean untracked. Status only reports what it sees."
      },
      {
        "before": "Working file: notes.txt\nIndex: empty\nCommits: none",
        "command": "git add notes.txt",
        "predict": "Did staging create your first commit?",
        "after": "Working file: notes.txt\nIndex: notes.txt contains Start\nCommits: none",
        "why": "Git now has a copy of the content ready for a future commit."
      }
    ]
  },
  {
    "title": "Stage one version, then type another",
    "setup": "README.md says A in the last commit. You edit it to B, stage B, then edit it to C.",
    "trap": "git diff shows B → C before committing. git diff --cached shows A → B.",
    "steps": [
      {
        "before": "HEAD: A | Index: A | Working file: B",
        "command": "git add README.md",
        "predict": "Which two locations will now contain B?",
        "after": "HEAD: A | Index: B | Working file: B",
        "why": "git add copies the current file content into the index. The last commit still contains A."
      },
      {
        "before": "HEAD: A | Index: B | Working file: C",
        "command": "git status --short",
        "predict": "Does Git report the staged edit, the unstaged edit, or both?",
        "after": "MM README.md",
        "why": "The left M compares HEAD with the index (A → B). The right M compares the index with the working file (B → C)."
      },
      {
        "before": "HEAD: A | Index: B | Working file: C",
        "command": "git commit -m \"Save README\"",
        "predict": "Will the new commit contain B or C?",
        "after": "HEAD: B | Index: B | Working file: C",
        "why": "The commit uses the index. C remains an unstaged modification."
      }
    ]
  },
  {
    "title": "Read a small commit graph",
    "setup": "Assume the tree is clean and main contains three linear commits called a111111, b222222 and c333333.",
    "trap": "A detached HEAD is useful for inspection. Make a branch if you want a durable name for new commits made there.",
    "steps": [
      {
        "before": "a111111 ← b222222 ← c333333 (main, HEAD)",
        "command": "git show --stat HEAD~2",
        "predict": "Which commit does Git inspect?",
        "after": "a111111",
        "why": "HEAD identifies c333333. The ~2 suffix follows two first-parent edges."
      },
      {
        "before": "a111111 ← b222222 ← c333333 (main, HEAD)",
        "command": "git switch --detach b222222",
        "predict": "What does HEAD point to afterward?",
        "after": "a111111 ← b222222 (HEAD) ← c333333 (main)",
        "why": "HEAD now names the commit directly. The branch still points to c333333."
      }
    ]
  },
  {
    "title": "See when a merge needs a new commit",
    "setup": "Compare two independent repositories. Run the same command in each while on main.",
    "trap": "The merge target is the checked-out branch. Switching branches changes which pointer will move.",
    "steps": [
      {
        "before": "A (main) ← B (feature)",
        "command": "git merge feature",
        "predict": "Can main move directly to B?",
        "after": "A ← B (main, feature)",
        "why": "B already contains A in its history. A fast-forward moves main to B."
      },
      {
        "before": "main: A → C\nfeature: A → B",
        "command": "git merge feature",
        "predict": "Assuming no conflict, does main point at B or at a new commit?",
        "after": "main: M (parents C and B)\nfeature: B",
        "why": "The branches diverged after A. A normal merge combines both lines of history and records both parents."
      }
    ]
  },
  {
    "title": "Resolve a disagreement over a single line",
    "setup": "Both branches changed the same port. You are on main, which uses 8080. Feature uses 9090.",
    "trap": "Open and inspect the resolved file before staging. Git can stage a file that still contains marker text.",
    "steps": [
      {
        "before": "main: port=8080\nfeature: port=9090",
        "command": "git merge feature",
        "predict": "What does Git need you to decide?",
        "after": "<<<<<<< HEAD\nport=8080\n=======\nport=9090\n>>>>>>> feature",
        "why": "Git stops the merge because both edits overlap. Decide which line (or combined result) the application should use."
      },
      {
        "before": "You replaced all markers with port=9090.\nThe index still records a conflict.",
        "command": "git add settings.txt",
        "predict": "Does staging keep the conflict or record your decision?",
        "after": "Index: resolved settings.txt contains port=9090\nMerge: still in progress",
        "why": "Staging replaces the unmerged index entries with your resolved version."
      },
      {
        "before": "All conflicted paths are staged.\nMerge is still in progress.",
        "command": "git commit -m \"Resolve port conflict\"",
        "predict": "When is the merge recorded in history?",
        "after": "main points to a merge commit.",
        "why": "The new commit records the resolution and both parents."
      }
    ]
  },
  {
    "title": "See the three versions of main",
    "setup": "A server received a commit while your local main and origin/main both still point to A.",
    "trap": "origin/main is local. It represents the last fetched view of the remote branch.",
    "steps": [
      {
        "before": "Local main: A\nLocal origin/main: A\nServer main: B",
        "command": "git fetch origin",
        "predict": "Which local pointer moves?",
        "after": "Local main: A\nLocal origin/main: B\nServer main: B",
        "why": "Fetch updates your local record of the server. The checked-out branch and files remain at A."
      },
      {
        "before": "Local main: A\nLocal origin/main: B\nServer main: B",
        "command": "git merge --ff-only origin/main",
        "predict": "What happens if A is an ancestor of B?",
        "after": "Local main: B\nLocal origin/main: B\nServer main: B",
        "why": "You explicitly integrate the fetched history. If it had diverged, --ff-only would refuse."
      }
    ]
  },
  {
    "title": "Undo the right layer",
    "setup": "These are two separate situations. First unstage an edit. Then undo a commit that teammates already have.",
    "trap": "Choose based on what should change: the working file, the index, or the history. Reset --hard can discard working changes.",
    "steps": [
      {
        "before": "HEAD: A | Index: B | Working file: B",
        "command": "git restore --staged README.md",
        "predict": "Do you lose the text B from your working file?",
        "after": "HEAD: A | Index: A | Working file: B",
        "why": "--staged affects the index. Without --staged, the usual restore source for a working-tree restore is the index."
      },
      {
        "before": "History: A → B (main)\nB added a line and has already been shared.\nIndex and working tree are clean.",
        "command": "git revert HEAD",
        "predict": "Is commit B erased?",
        "after": "History: A → B → C (main)\nC reverses the line added by B.",
        "why": "Revert records an inverse change as a fresh commit. Everyone can still see B in history."
      }
    ]
  },
  {
    "title": "Save unfinished edits before switching tasks",
    "setup": "You modified tracked notes.txt and created untracked scratch.txt.",
    "trap": "An ignore rule affects untracked paths. A tracked file can still report edits even if its name matches .gitignore.",
    "steps": [
      {
        "before": "Tracked change: notes.txt\nUntracked: scratch.txt",
        "command": "git stash push -u",
        "predict": "Which files will be put aside?",
        "after": "Working tree: clean (assuming no other changes)\nstash@{0}: notes edit and scratch.txt",
        "why": "-u includes untracked files. The usual stash excludes them."
      },
      {
        "before": "Working tree: clean\nstash@{0}: notes edit and scratch.txt",
        "command": "git stash apply",
        "predict": "Can you still find the stash afterward?",
        "after": "Working tree: saved edits restored\nstash@{0}: still present",
        "why": "Apply retains the entry. A successful pop restores the edits and drops the entry."
      }
    ]
  },
  {
    "title": "Follow a change across a different parent",
    "setup": "A is the common base. B changes the README on main. C changes a separate source file on your private topic branch.",
    "trap": "Rebase recreates a line of commits. Cherry-pick selects particular changes. Coordinate before rewriting published branch history.",
    "steps": [
      {
        "before": "main: A → B\ntopic (HEAD): A → C",
        "command": "git rebase main",
        "predict": "What becomes the parent of the recreated topic commit?",
        "after": "main: A → B\ntopic (HEAD): A → B → C′",
        "why": "Git reapplies C’s change on B. The new commit C′ has a different parent and ID."
      },
      {
        "before": "release (HEAD): A\nmain: A → B\ntopic: A → B → C′",
        "command": "git cherry-pick topic",
        "predict": "Will the release branch gain B as a separate commit?",
        "after": "release (HEAD): A → C″\nmain: A → B\ntopic: A → B → C′",
        "why": "This selects the tip commit’s change. Because the example changes a separate file, it can apply without the README commit."
      }
    ]
  },
  {
    "title": "Rescue a commit without moving current work",
    "setup": "main moved back by mistake. You remember the lost commit message “Add report”, but ordinary git log no longer shows it.",
    "trap": "Reflogs live locally and can expire. A rescue branch gives the commit a durable reference.",
    "steps": [
      {
        "before": "main: 12ab345\nLost tip ID: unknown",
        "command": "git reflog -3",
        "predict": "Where can you look for the prior HEAD value?",
        "after": "12ab345 HEAD@{0}: reset: moving to HEAD~1\na1b2c3d HEAD@{1}: commit: Add report",
        "why": "Ordinary log follows commit ancestry. Reflog records local movements of HEAD."
      },
      {
        "before": "main: 12ab345\nRecovered ID: a1b2c3d",
        "command": "git branch rescue a1b2c3d",
        "predict": "Which branch will be checked out afterward?",
        "after": "main (checked out): 12ab345\nrescue: a1b2c3d",
        "why": "Creating the rescue reference preserves the commit and leaves your current files alone."
      }
    ]
  }
]

export const gitPracticeSets = [
  {
    "name": "Predict what Git does",
    "questions": [
      {
        "prompt": "You run git add README.md while it contains B, then change it to C. What does git diff show?",
        "options": [
          "A → B",
          "B → C",
          "A → C"
        ],
        "answer": 1,
        "why": "Without --cached, diff compares the index with the working tree."
      },
      {
        "prompt": "HEAD has A, the index has B, and the working tree has C. What does git diff HEAD show for the tracked file?",
        "options": [
          "B → C",
          "A → B",
          "A → C"
        ],
        "answer": 2,
        "why": "With HEAD as the comparison base, Git compares the commit with the working tree."
      },
      {
        "prompt": "You stage a brand-new file and then edit it. What short status fits the file?",
        "options": [
          "AM",
          "??",
          " M"
        ],
        "answer": 0,
        "why": "A in the left column shows the addition is staged. M in the right column shows a further working-tree edit."
      },
      {
        "prompt": "What does git commit -am \"Fix\" skip?",
        "options": [
          "An unstaged modification to a tracked file",
          "A brand-new untracked file",
          "A tracked file deleted from disk"
        ],
        "answer": 1,
        "why": "The -a option stages modified and deleted tracked paths. Add untracked files explicitly."
      },
      {
        "prompt": "HEAD is a merge commit. What does HEAD^2 mean?",
        "options": [
          "The second parent",
          "The second-oldest reachable commit",
          "Two first-parent steps"
        ],
        "answer": 0,
        "why": "Caret with a number selects that parent. HEAD~2 follows two first-parent edges."
      },
      {
        "prompt": "A and B share a base. You are on A and merge B using --ff-only. Both branches have unique commits. What happens?",
        "options": [
          "Git refuses the merge",
          "Git creates a merge commit",
          "Git silently rebases A"
        ],
        "answer": 0,
        "why": "A fast-forward requires the current tip to be an ancestor of the target."
      },
      {
        "prompt": "You start a feature branch from the current main. What does creating it do to existing commits?",
        "options": [
          "Creates a new reference to the same commit",
          "Duplicates all commit objects",
          "Rewrites the main tip"
        ],
        "answer": 0,
        "why": "Branches are references. Both names can initially point to the same commit."
      },
      {
        "prompt": "A conflicted file has been edited but remains UU in git status --short. What is the next step if the edit is correct?",
        "options": [
          "git add that file",
          "git reset --soft",
          "git fetch"
        ],
        "answer": 0,
        "why": "Staging records the intended resolution in the index."
      },
      {
        "prompt": "You fetched origin and then the server got another commit. Is origin/main guaranteed to show that new commit?",
        "options": [
          "No, it is a local remote-tracking ref",
          "Yes, it is a live server pointer",
          "Yes, if main is clean"
        ],
        "answer": 0,
        "why": "It reflects your last fetched information."
      },
      {
        "prompt": "Your branch has an upstream. What two phases does a normal git pull perform?",
        "options": [
          "Fetch then integrate",
          "Stage then commit",
          "Commit then push"
        ],
        "answer": 0,
        "why": "Integration may merge or rebase depending on settings and options."
      },
      {
        "prompt": "A file is tracked and modified. What happens if its name is added to .gitignore?",
        "options": [
          "Its old history is erased",
          "Git removes it from the index automatically",
          "Its modification stays visible"
        ],
        "answer": 2,
        "why": "Ignore rules do not remove an existing index entry."
      },
      {
        "prompt": "Which pair can show both sides of changes for a tracked file with staged and unstaged edits?",
        "options": [
          "git fetch and git status --ignored",
          "git log and git tag",
          "git diff and git diff --cached"
        ],
        "answer": 2,
        "why": "Use git diff for index to disk and --cached for HEAD to index."
      }
    ]
  },
  {
    "name": "Undo, rewrite and recover",
    "questions": [
      {
        "prompt": "HEAD has A, the index has B, and disk has C. What is the disk value after git restore README.md?",
        "options": [
          "A",
          "B",
          "C"
        ],
        "answer": 1,
        "why": "A plain working-tree restore uses the index as the source. C is overwritten in this scenario."
      },
      {
        "prompt": "In a clean repo on main, what layers change with git reset --mixed HEAD~1?",
        "options": [
          "The branch pointer and index",
          "The branch pointer, index and working tree",
          "Only the branch pointer"
        ],
        "answer": 0,
        "why": "Mixed resets the index to the named commit and preserves working files."
      },
      {
        "prompt": "You need to undo a shared commit while keeping other commits and preserving shared history. What fits?",
        "options": [
          "git checkout --detach <commit>",
          "git revert <commit>",
          "git reset --hard <commit>"
        ],
        "answer": 1,
        "why": "Revert adds an inverse commit. A conflict may require resolution."
      },
      {
        "prompt": "You amend the latest commit. What happens to the old commit ID?",
        "options": [
          "It still names the same old object",
          "The old ID redirects automatically",
          "It gets overwritten with new contents"
        ],
        "answer": 0,
        "why": "Amending creates a new commit object. The old ID may still be reachable through reflog or another ref."
      },
      {
        "prompt": "After a successful git stash apply, what remains?",
        "options": [
          "The edits return and the entry is dropped",
          "Only untracked edits return",
          "The edits return and the stash entry remains"
        ],
        "answer": 2,
        "why": "Apply retains the stash. Pop normally drops it after a successful application."
      },
      {
        "prompt": "You run git stash push -u. What additional category does -u cover?",
        "options": [
          "Commits not yet pushed",
          "Untracked files",
          "Ignored files as well"
        ],
        "answer": 1,
        "why": "Use -a to include ignored files too."
      },
      {
        "prompt": "A published topic branch was rebased locally. Why might a normal push fail?",
        "options": [
          "The new history does not contain the remote branch tip",
          "Rebase disables all pushes",
          "A rebase always deletes the remote"
        ],
        "answer": 0,
        "why": "Replayed commits have new IDs. Coordinate before replacing a shared history."
      },
      {
        "prompt": "You cherry-pick a commit and the operation conflicts. After fixing and staging the files, what continues the operation?",
        "options": [
          "git merge --continue",
          "git fetch --continue",
          "git cherry-pick --continue"
        ],
        "answer": 2,
        "why": "Continue the specific operation in progress."
      },
      {
        "prompt": "What does git merge --squash feature prepare?",
        "options": [
          "A rewritten feature branch",
          "The combined changes without recording feature as a merge parent",
          "A two-parent merge commit immediately"
        ],
        "answer": 1,
        "why": "After the squash, committing normally records a single-parent commit on the current branch."
      },
      {
        "prompt": "A tag points at a release. You commit again on main. Does the tag move automatically?",
        "options": [
          "Yes",
          "No",
          "Only if the tag is annotated"
        ],
        "answer": 1,
        "why": "Branch refs advance with commits. A tag stays at its named object unless explicitly changed."
      },
      {
        "prompt": "A local commit no longer appears in git log main. What can help locate the former HEAD commit?",
        "options": [
          "git stash clear",
          "git status --ignored",
          "git reflog"
        ],
        "answer": 2,
        "why": "The reflog records recent local movements, which ordinary ancestry walks can omit."
      },
      {
        "prompt": "A commit created on detached HEAD is still checked out. What keeps it easy to find when you move away?",
        "options": [
          "Add its ID to .gitignore",
          "Create a branch pointing at HEAD",
          "Run git fetch origin"
        ],
        "answer": 1,
        "why": "The branch gives the commit a name and keeps it reachable."
      }
    ]
  }
]

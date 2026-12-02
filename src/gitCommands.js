export const commandGroups = [
  {
    "title": "Start a project and inspect changes",
    "entries": [
      {
        "command": "git init",
        "purpose": "Start tracking a directory",
        "example": "mkdir practice\ncd practice\ngit init",
        "result": "The directory becomes a local repository. Git creates its metadata while leaving your files in place.",
        "trap": "Initialization creates no commits or remote."
      },
      {
        "command": "git clone",
        "purpose": "Copy an existing repository",
        "example": "git clone <repository-url> practice\ncd practice\ngit remote -v",
        "result": "A normal clone downloads history, checks out a branch, and records a remote usually called origin. Replace the placeholder with a real URL.",
        "trap": "Clone creates a new local repository. Pull updates one you already have."
      },
      {
        "command": "git status",
        "purpose": "See what could be committed",
        "example": "git status\ngit status --short",
        "result": "If notes.txt has staged and unstaged edits, short status shows MM notes.txt. Left compares HEAD to index. Right compares index to disk.",
        "trap": "?? means untracked. Status compares versions without changing them."
      },
      {
        "command": "git status --ignored",
        "purpose": "Find ignored paths",
        "example": "git status --short --ignored",
        "result": "An ignored cache directory can appear with !!. This helps explain why it does not appear under ordinary status.",
        "trap": "Ignored and untracked are distinct, and tracked paths still report changes even after a matching ignore rule is added."
      },
      {
        "command": "git add",
        "purpose": "Stage selected file contents",
        "example": "git add notes.txt\ngit diff --cached",
        "result": "If notes.txt contained B when added, Git stages B. A later disk edit to C needs another add to update the index.",
        "trap": "Adding does not save a commit."
      },
      {
        "command": "git add -p",
        "purpose": "Stage pieces of an edit",
        "example": "git add -p notes.txt",
        "result": "Git presents changes in chunks. Answer y for a chunk you want in the next commit and n for one you want to leave on disk.",
        "trap": "Check git diff --cached afterward. Other edits may remain unstaged in the same file."
      },
      {
        "command": "git add -A",
        "purpose": "Stage all working changes",
        "example": "git status --short\ngit add -A\ngit diff --cached --stat",
        "result": "At repository scope this stages new files, edits, and deletions throughout the working tree. Read status before and after.",
        "trap": "It can stage unrelated work or secrets. Add named paths when a commit should be narrow."
      },
      {
        "command": "git diff",
        "purpose": "Compare disk with the index",
        "example": "git diff -- notes.txt",
        "result": "If HEAD has A, index has B and disk has C, this shows B → C. The -- separates revision options from a path.",
        "trap": "A fully staged file can produce no output here."
      },
      {
        "command": "git diff --cached",
        "purpose": "Compare the index with the last commit",
        "example": "git diff --cached -- notes.txt",
        "result": "In the A/B/C example, the diff shows A → B. These are the staged changes the next commit would record.",
        "trap": "--staged is another spelling."
      },
      {
        "command": "git diff HEAD",
        "purpose": "Compare tracked working contents with the last commit",
        "example": "git diff HEAD -- notes.txt",
        "result": "In the A/B/C example, the diff shows A → C and includes the effect of both staged and unstaged edits.",
        "trap": "Untracked files are absent. This comparison can hide intermediate index contents."
      },
      {
        "command": "git commit",
        "purpose": "Record a staged snapshot",
        "example": "git add notes.txt\ngit commit -m \"Explain setup\"\ngit status --short",
        "result": "The commit saves the index and advances the checked-out branch. -m provides its message.",
        "trap": "The message describes the change. It does not select what enters the commit."
      },
      {
        "command": "git commit -am",
        "purpose": "Stage tracked edits and commit together",
        "example": "git commit -am \"Update notes\"",
        "result": "-a stages changes and deletions to already tracked files. -m assigns the message.",
        "trap": "A new untracked file still needs git add. Existing staged changes can also enter this commit."
      },
      {
        "command": "git commit --amend",
        "purpose": "Replace the last commit locally",
        "example": "git add notes.txt\ngit commit --amend --no-edit",
        "result": "Git creates a replacement commit from the index. --no-edit keeps the previous message. The replacement generally has a new ID.",
        "trap": "Avoid amending a commit teammates are using unless the rewrite is coordinated."
      }
    ]
  },
  {
    "title": "Read and identify history",
    "entries": [
      {
        "command": "git log",
        "purpose": "Read commit ancestry",
        "example": "git log --oneline --graph --all",
        "result": "--oneline condenses subjects and IDs. --graph draws ancestry connections. --all starts from local refs in addition to HEAD.",
        "trap": "Log follows ancestry. A local ref can move and make some commits disappear from its usual log."
      },
      {
        "command": "git show",
        "purpose": "Inspect one commit or object",
        "example": "git show HEAD\ngit show HEAD:notes.txt",
        "result": "The first command usually shows metadata and a patch. HEAD:notes.txt reads that file’s committed contents directly.",
        "trap": "The current disk version may be different."
      },
      {
        "command": "git rev-parse",
        "purpose": "Resolve a ref to its full ID",
        "example": "git rev-parse HEAD",
        "result": "Prints the full object ID for the current commit. Run it before and after an amend to see the change in identity.",
        "trap": "HEAD~2 walks two first parents. HEAD^2 selects the second parent."
      },
      {
        "command": "git blame",
        "purpose": "See which revisions last changed lines",
        "example": "git blame -L 4,8 -- notes.txt",
        "result": "The result associates lines 4 through 8 with commits. Use git show on a commit to read its larger context.",
        "trap": "It identifies last changes to lines. Later formatting or movement may obscure original authorship."
      },
      {
        "command": "git log -S",
        "purpose": "Find changes in how often a string occurs",
        "example": "git log -S\"setupPort\" --oneline -- config.txt",
        "result": "Git finds commits where the number of occurrences of setupPort changed in the selected path.",
        "trap": "For matching added or removed patch lines with a regex, look at git log -G."
      },
      {
        "command": "git bisect",
        "purpose": "Find when a reproducible regression began",
        "example": "git bisect start\ngit bisect bad\ngit bisect good <known-good-id>\n# Test each selected commit, then use git bisect good or git bisect bad\ngit bisect reset",
        "result": "Git narrows the interval as you classify selected commits. At the end, reset returns to your original branch or commit.",
        "trap": "Use one consistent pass/fail test. Skip untestable revisions. Substitute a real known-good commit ID."
      }
    ]
  },
  {
    "title": "Branches, merges and tags",
    "entries": [
      {
        "command": "git branch",
        "purpose": "List or create a branch name",
        "example": "git branch experiment\ngit branch",
        "result": "The new experiment branch points to the current commit. The asterisk still marks your existing checked-out branch.",
        "trap": "Creating a branch and switching to it are separate operations."
      },
      {
        "command": "git switch",
        "purpose": "Change the checked-out branch",
        "example": "git switch experiment",
        "result": "Git updates HEAD and the checked-out files for experiment. If local changes would be overwritten, the switch can be refused.",
        "trap": "Use git switch -c experiment to create and switch in one step."
      },
      {
        "command": "git switch --detach",
        "purpose": "Inspect a commit without checking out a branch",
        "example": "git switch --detach HEAD~1",
        "result": "HEAD points directly at an older commit. The previously checked-out branch still points to its original tip.",
        "trap": "Create a branch at HEAD if you want to keep new commits made here easy to find."
      },
      {
        "command": "git checkout",
        "purpose": "Read older Git syntax",
        "example": "git checkout -b experiment",
        "result": "This creates and checks out a branch, like git switch -c experiment. Older examples use checkout for switching and restoring files.",
        "trap": "git checkout -- notes.txt has a different meaning and replaces disk contents using the index."
      },
      {
        "command": "git branch -d",
        "purpose": "Remove a branch that has been integrated",
        "example": "git switch main\ngit branch -d experiment",
        "result": "Git attempts to delete the local branch name and checks whether its tip is safely merged according to its upstream or HEAD.",
        "trap": "-D forces removal and can hide unmerged work. Check ancestry first."
      },
      {
        "command": "git merge",
        "purpose": "Combine another branch into the current branch",
        "example": "git switch main\ngit merge experiment",
        "result": "If main’s tip is an ancestor of experiment, Git can fast-forward. If they diverged, a normal merge records a combined result after resolving any conflicts.",
        "trap": "The checked-out branch receives the result."
      },
      {
        "command": "git merge --ff-only",
        "purpose": "Integrate only when no merge commit is needed",
        "example": "git merge --ff-only origin/main",
        "result": "If your branch has no unique commits and can advance straight to origin/main, this moves its tip. Divergence is refused.",
        "trap": "Refusal is a cue to inspect the two histories."
      },
      {
        "command": "git merge --abort",
        "purpose": "Back out of an in-progress merge",
        "example": "git status\ngit merge --abort",
        "result": "If a merge is still underway, Git attempts to reconstruct the pre-merge state.",
        "trap": "Reconstructing previous uncommitted edits may be difficult. Start merges from a clean working tree where practical."
      },
      {
        "command": "git tag",
        "purpose": "Name a specific release commit",
        "example": "git tag -a v1.0 -m \"First release\"\ngit show v1.0",
        "result": "This creates an annotated release tag at HEAD. Later commits advance the branch while the tag still identifies the release.",
        "trap": "A normal branch push may leave the tag local."
      }
    ]
  },
  {
    "title": "Remotes and collaboration",
    "entries": [
      {
        "command": "git remote -v",
        "purpose": "Inspect remote names and addresses",
        "example": "git remote -v",
        "result": "A cloned project commonly lists origin twice, once for fetch and once for push. origin is a configurable name.",
        "trap": "A remote name and a remote-tracking branch like origin/main are different things."
      },
      {
        "command": "git remote add",
        "purpose": "Connect a local repository to another repository",
        "example": "git remote add origin <repository-url>\ngit remote -v",
        "result": "This stores a URL under the name origin. It does not download history or push your commits.",
        "trap": "Use git remote set-url for an existing remote name. Replace the placeholder first."
      },
      {
        "command": "git fetch",
        "purpose": "Update local knowledge of a remote",
        "example": "git fetch origin\ngit log --oneline main..origin/main",
        "result": "The fetch updates remote-tracking refs according to configuration. The log then shows commits reachable from origin/main but absent from main.",
        "trap": "Your checked-out files and branch stay put."
      },
      {
        "command": "git pull --ff-only",
        "purpose": "Fetch and integrate a straightforward update",
        "example": "git pull --ff-only",
        "result": "Git fetches from the configured upstream, then moves your branch forward if it can do so directly.",
        "trap": "A plain pull can merge or rebase depending on configuration and options."
      },
      {
        "command": "git push -u",
        "purpose": "Publish a local branch and configure its upstream",
        "example": "git push -u origin experiment",
        "result": "If the push succeeds, the remote has an experiment branch and the local branch tracks it. Subsequent pull and push can use that relationship.",
        "trap": "Push transfers commits. Unstaged or staged-but-uncommitted changes stay local."
      },
      {
        "command": "git push --force-with-lease",
        "purpose": "Conditionally replace remote history",
        "example": "git push --force-with-lease origin experiment",
        "result": "In a coordinated rewrite, Git checks the expected remote tip before updating it. A mismatched tip can make the push fail.",
        "trap": "Even a successful lease can replace published history. Inspect the remote and coordinate first."
      }
    ]
  },
  {
    "title": "Undo and recover work",
    "entries": [
      {
        "command": "git restore",
        "purpose": "Replace working contents using the staged copy",
        "example": "git diff -- notes.txt\ngit restore -- notes.txt",
        "result": "If the index contains B and disk contains C, this writes B onto disk without making a new commit. Read the diff first.",
        "trap": "An unstaged C may be lost. The default source is the index."
      },
      {
        "command": "git restore --staged",
        "purpose": "Unstage without changing the working file",
        "example": "git restore --staged -- notes.txt\ngit status --short",
        "result": "If HEAD contains A and the other copies contain B, this puts A in the index and leaves B on disk.",
        "trap": "Compare with plain restore, which changes the working file."
      },
      {
        "command": "git reset --soft",
        "purpose": "Move the current branch and keep the index and disk",
        "example": "git reset --soft HEAD~1\ngit diff --cached --stat",
        "result": "On a private branch with a clean tree, this moves back one commit while keeping the later snapshot staged.",
        "trap": "The next commit can repackage the changes. Moving the tip rewrites the visible branch history."
      },
      {
        "command": "git reset --mixed",
        "purpose": "Move the current branch and reset the index",
        "example": "git reset --mixed HEAD~1\ngit diff --stat",
        "result": "The branch moves back one commit and the index follows it. The later disk changes remain available as unstaged changes in a typical tracked-file example.",
        "trap": "Mixed is the default when resetting to a revision with no mode."
      },
      {
        "command": "git reset --hard",
        "purpose": "Replace branch tip, index and working tree",
        "example": "git log --oneline -3\n# In an expendable practice repository only:\ngit reset --hard HEAD~1",
        "result": "The checkout returns to the older snapshot. Uncommitted tracked edits may be lost. Untracked paths in the way can also be removed.",
        "trap": "Reflog can often recover a former commit. It cannot reliably recover edits that were never committed."
      },
      {
        "command": "git revert",
        "purpose": "Undo a commit with a new commit",
        "example": "git revert <commit-id>",
        "result": "Git applies an inverse change on the current branch, creating a new commit when successful. Substitute the actual commit ID.",
        "trap": "Reverting a merge requires choosing a mainline parent with -m. Conflicts are still possible."
      },
      {
        "command": "git reflog",
        "purpose": "Inspect where local refs pointed earlier",
        "example": "git reflog -5\ngit branch rescue <found-id>",
        "result": "The first command lists local HEAD movements. After verifying the ID, the second creates a rescue branch at that commit.",
        "trap": "Reflog history is local and may expire."
      },
      {
        "command": "git clean -n",
        "purpose": "Preview removal of untracked files",
        "example": "git clean -n\ngit clean -nd",
        "result": "-n previews paths. Adding -d includes untracked directories in the preview. Inspect the output before considering a deletion.",
        "trap": "A forced clean removes paths that Git may have no saved copy of."
      }
    ]
  },
  {
    "title": "Shelve, replay and organize changes",
    "entries": [
      {
        "command": "git stash push -u",
        "purpose": "Temporarily save edits, including untracked files",
        "example": "git stash push -u -m \"Draft notes\"\ngit stash list",
        "result": "The stash records the working changes and includes untracked files with -u. -m labels the entry.",
        "trap": "Ignored files require -a if you intend to include them."
      },
      {
        "command": "git stash apply",
        "purpose": "Restore stashed work and retain the entry",
        "example": "git stash apply",
        "result": "The default is to apply the newest stash. It remains available even after a successful apply.",
        "trap": "pop normally drops an entry after successful application. A conflicting pop keeps it for recovery."
      },
      {
        "command": "git stash show",
        "purpose": "Inspect what a stash holds",
        "example": "git stash show -p",
        "result": "-p shows the patch of the selected or latest stash. Use this when you have forgotten what you put aside.",
        "trap": "Use --include-untracked when examining a stash that contains untracked files."
      },
      {
        "command": "git rebase",
        "purpose": "Replay private work on a different base",
        "example": "git switch experiment\ngit rebase main",
        "result": "If experiment and main diverged, Git can apply the experiment commits on top of main as new commit objects.",
        "trap": "If a conflict stops the rebase, resolve it, stage it, then use git rebase --continue, or use --abort to exit."
      },
      {
        "command": "git rebase -i",
        "purpose": "Reorganize a private commit sequence",
        "example": "git rebase -i HEAD~3",
        "result": "Git opens a list of recent commits. You can reorder them, reword messages, or combine a commit into a preceding one.",
        "trap": "This rewrites history. Squash combines changes and allows editing the combined message."
      },
      {
        "command": "git cherry-pick",
        "purpose": "Copy one commit’s change to the current branch",
        "example": "git switch release\ngit cherry-pick <fix-id>",
        "result": "Git applies the selected change to release and normally records a new commit. Replace the placeholder with the fix ID.",
        "trap": "Earlier prerequisites may be missing. Inspect the patch and test the result."
      },
      {
        "command": "git rm --cached",
        "purpose": "Stop tracking a file while keeping the local copy",
        "example": "git rm --cached -- generated.log\n# Add generated.log to .gitignore, stage the rule, then commit.",
        "result": "The index records removal while your local copy stays on disk. The next commit records the removal and any staged ignore rule.",
        "trap": "On other checkouts, integrating the removal can remove the previously tracked file. Old history still contains it."
      },
      {
        "command": "git check-ignore -v",
        "purpose": "Find an ignore rule affecting a path",
        "example": "git check-ignore -v -- artifacts/report.txt",
        "result": "Git prints the source file, line, and matching rule if the untracked path is ignored.",
        "trap": "Tracked paths are normally excluded from this analysis. --no-index can help diagnose the rule itself."
      },
      {
        "command": "git mv",
        "purpose": "Rename a tracked path and stage the changes",
        "example": "git mv old.txt new.txt\ngit status --short",
        "result": "Git moves the file and updates the index. The next commit records the old path gone and the new path present.",
        "trap": "Rename detection is based on comparison and similarity. It is not a separately stored rename record."
      }
    ]
  }
]

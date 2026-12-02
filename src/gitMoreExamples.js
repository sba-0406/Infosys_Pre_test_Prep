const entries = [
  [
    "git config",
    "Read effective configuration and its source",
    "git config --list --show-origin",
    "Shows which files supply values. --global targets user-wide settings and --local targets the repository."
  ],
  [
    "git help",
    "Discover installed Git commands",
    "git help -a\ngit help -g\ngit help revisions",
    "-a lists commands. -g lists guides. The revision guide explains expressions such as HEAD~2 and main..topic."
  ],
  [
    "git version",
    "Show the installed Git version",
    "git version",
    "Use the version to check whether newer commands or flags are available."
  ],
  [
    "git grep",
    "Search Git-tracked project text",
    "git grep -n \"TODO\" HEAD",
    "Searches the committed tree at HEAD and reports line numbers. Omit HEAD to search tracked working-tree files."
  ],
  [
    "git ls-files",
    "Inspect paths recorded in the index",
    "git ls-files --stage",
    "Lists each entry’s mode, object ID and stage number. An ordinary resolved entry has stage zero."
  ],
  [
    "git ls-tree",
    "Inspect files in a saved tree",
    "git ls-tree -r --name-only HEAD",
    "Shows file paths in the committed snapshot. Compare with git ls-files, which reads the index by default."
  ],
  [
    "git cat-file",
    "Inspect a Git object",
    "git cat-file -t HEAD\ngit cat-file -p HEAD",
    "-t shows the type. -p prints a readable form of the commit object."
  ],
  [
    "git hash-object",
    "Compute a file’s Git object ID",
    "git hash-object --no-filters notes.txt",
    "Computes the object identifier from the bytes without storing the object."
  ],
  [
    "git symbolic-ref",
    "Read the branch name behind HEAD",
    "git symbolic-ref --short HEAD",
    "Prints the current branch name. A detached HEAD points directly to a commit and this command fails there."
  ],
  [
    "git show-ref",
    "List local refs with object IDs",
    "git show-ref --heads",
    "Shows local branch refs and IDs. It does not query the server."
  ],
  [
    "git ls-remote",
    "Read refs advertised by a configured remote",
    "git ls-remote --heads origin",
    "Queries the remote for branch refs without fetching their histories."
  ],
  [
    "git merge-base",
    "Find a common ancestor for branches",
    "git merge-base main topic",
    "Prints a suitable common ancestor ID. With --is-ancestor, Git reports the answer via exit status."
  ],
  [
    "git rev-list",
    "List or count reachable commits",
    "git rev-list --count main..topic",
    "Counts commits reachable from topic but excluded by main. This is directional."
  ],
  [
    "git cherry",
    "Compare changes even when commit IDs differ",
    "git cherry -v main topic",
    "For each listed topic commit, a minus indicates an equivalent patch is already upstream. A plus means Git found no equivalent."
  ],
  [
    "git describe",
    "Name a commit using a nearby tag",
    "git describe --tags --always HEAD",
    "May include a tag, count and abbreviated ID. --always falls back to an ID if no suitable tag is found."
  ],
  [
    "git shortlog",
    "Summarize commits by author",
    "git shortlog -sn HEAD",
    "-s gives counts rather than subjects. -n sorts by count."
  ],
  [
    "git range-diff",
    "Compare two versions of a patch series",
    "git range-diff main..old-topic main..topic",
    "Useful after a rebase or review revisions. Compare the changes commit by commit."
  ],
  [
    "git worktree",
    "Inspect additional checkouts attached to one repository",
    "git worktree list",
    "Each worktree has its own checked-out files and index. They share most repository data."
  ],
  [
    "git submodule",
    "Inspect nested repositories tracked by the parent",
    "git submodule status --recursive",
    "The parent records a particular submodule commit. Recursive status descends into nested submodules."
  ],
  [
    "git sparse-checkout",
    "Inspect which paths are selected for checkout",
    "git sparse-checkout list",
    "A sparse checkout limits the paths populated locally. A partial clone instead limits which objects are initially downloaded."
  ],
  [
    "git apply",
    "Check or apply patch contents",
    "git apply --check change.patch",
    "Checks whether the patch can apply without changing files. Plain git apply does not create a commit."
  ],
  [
    "git format-patch",
    "Export commits as email-style patches",
    "git format-patch -1 --stdout HEAD",
    "Prints a patch for the latest commit with author and message metadata. git am can turn such patches back into commits."
  ],
  [
    "git archive",
    "Export committed files without repository metadata",
    "git archive --format=zip --output=project.zip HEAD",
    "Packages the committed tree. Working edits and the .git directory are outside the archive."
  ],
  [
    "git fsck",
    "Check repository objects and connectivity",
    "git fsck --full",
    "Reports object integrity problems. Dangling objects can also occur during normal history editing."
  ],
  [
    "git count-objects",
    "Summarize loose and packed repository objects",
    "git count-objects -vH",
    "Shows object counts and human-readable storage sizes."
  ]
]

export const gitMoreExamples = [{
  title: 'Configuration, inspection and advanced workflows',
  entries: entries.map(([command, purpose, example, result]) => ({ command, purpose, example, result })),
}]

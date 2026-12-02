export const cheatsheets = {
  react: [
    ['Rendering and events', [
      ['Render → commit', 'Render calculates a tree from props and state. Commit applies needed DOM updates. A render can run without committing.'],
      ['onClick={handleClick}', 'Pass a function. Use () => handleClick(id) for arguments. Calling the handler in JSX executes it during render.'],
      ['Conditional JSX', 'condition && <Item /> can display 0 when condition is numeric zero. Use count > 0 when you want a boolean.'],
    ]],
    ['State and identity', [
      ['setCount(n => n + 1)', 'An updater transforms pending state. In one handler two setCount(count + 1) calls from zero both queue 1. Two functional increments produce 2.'],
      ['Props and controlled inputs', 'Props flow down and callbacks report events up. Use value from state and onChange to keep an input controlled.'],
      ['Type, parent position and sibling key', 'These determine whether React preserves local state. Stable item keys follow records during reorder. Changing a key can reset a subtree.'],
    ]],
    ['Hooks and Effects', [
      ['useEffect(setup, [value])', 'Set up external synchronization after commit. When the dependency changes, cleanup runs with the old values before the next setup. Unmount runs cleanup.'],
      ['No array vs [] vs [value]', 'Every component commit vs mount behavior vs mount and changed dependencies. Root Strict Mode can add an initial setup and cleanup cycle in development.'],
      ['useRef vs useState', 'Ref writes do not schedule rendering. State can drive visible UI. Use a functional updater when you only need the pending previous state.'],
      ['Rules of Hooks', 'Call ordinary Hooks at the top level of components or custom Hooks. React 19 use(resource) has its own conditional-call exception.'],
    ]],
    ['Advanced behavior', [
      ['memo / useMemo / useCallback', 'Skip some prop-driven renders, cache a calculated value, or cache a function reference, respectively. Context and local state still update a memoized consumer.'],
      ['Suspense and transitions', 'Suspense reacts to supported pending reads during render. Transitions mark updates as non-urgent. Keep the controlled input update urgent.'],
      ['SSR and hydration', 'SSR makes HTML. Hydration attaches React to matching initial HTML. Effects run on the client.'],
    ]],
  ],
  git: [
    ['The three copies', [
      ['git status --short', 'Left column is HEAD → index. Right column is index → disk. MM means both changed. ?? means untracked.'],
      ['git add / git commit', 'Add snapshots selected disk contents into the index. Commit saves the index. Editing a file again after add leaves an unstaged edit.'],
      ['git diff / git diff --cached / git diff HEAD', 'Index → disk / HEAD → index / HEAD → disk for tracked files. Use all three to locate a change.'],
    ]],
    ['Branches and collaboration', [
      ['git branch / git switch', 'Branch creates or lists refs. Switch checks one out. switch -c creates and checks out in one step.'],
      ['git merge feature', 'Merges into your current branch. A fast-forward can move its tip without a merge commit. A conflict needs editing, staging, and completion.'],
      ['git fetch / git pull / git push', 'Fetch updates remote-tracking refs locally. Pull fetches then integrates. Push publishes commits and refs.'],
    ]],
    ['Undo and recover', [
      ['git restore file / git restore --staged file', 'Plain restore copies index → disk. With --staged, the usual source is HEAD and the destination is the index.'],
      ['git reset --soft / --mixed / --hard', 'For revision resets, all move the current tip. Mixed also resets the index. Hard also updates disk and can lose working changes.'],
      ['git revert / git reflog', 'Revert creates an inverse commit. Reflog helps locate earlier local ref values. Create a rescue branch at a recovered ID before moving existing work.'],
      ['git rebase / git cherry-pick / git stash push -u', 'Replay a line of changes on a new base, apply selected commits, or temporarily put aside edits including untracked files.'],
    ]],
  ],
  linux: [
    ['Navigation and text', [
      ['pwd / cd / ls -a', 'Read the current path, change directory, or list all entries including dotfiles. .. means parent and / begins an absolute path.'],
      ['find . -type f -name "*.log"', 'Search recursively for regular files. Quoting leaves the pattern for find to match.'],
      ['grep -n / -v / -F', 'Show line numbers, invert matches, or match a fixed string. head and tail select lines at either end.'],
      ['sort | uniq -c', 'Sort groups equal lines together so uniq can count adjacent duplicates. wc -l counts newline characters.'],
    ]],
    ['Streams and exit status', [
      ['|  >  >>  2>', 'Pipe stdout to the next command, overwrite a file, append, or redirect stderr.'],
      ['> out 2>&1', 'Redirect stdout first, then make stderr copy that destination. Reversing these redirections changes the result.'],
      ['&& / || / $?', 'Run on success, run on failure, or read the previous status. A Bash pipeline normally returns the last stage’s status unless pipefail changes the result.'],
      ['Single quotes vs double quotes', 'Single quotes preserve literal text. Double quotes permit variable expansion and generally keep it in one argument.'],
    ]],
    ['Permissions, processes and storage', [
      ['chmod 640 report', 'Owner read/write (4+2), group read (4), others none. Directory x permits traversal.'],
      ['ps / kill -TERM / kill -KILL', 'Inspect process details, request cooperative termination, or force termination. Check the PID before signaling.'],
      ['df -h / du -sh / ln -s', 'Report filesystem usage, estimate directory size, or create a symbolic link that can dangle if its target disappears.'],
    ]],
  ],
  java: [
    ['Objects and dispatch', [
      ['Class vs reference', 'new allocates a separate object. Assignment and argument passing copy reference values. A field change can be visible through aliases.'],
      ['Overload vs override', 'Choose overloads at compile time from declared types. Then dispatch an overridable instance method using the runtime receiver type.'],
      ['Fields and static methods', 'These are selected from compile-time types when accessed through a reference. Hiding is distinct from overriding.'],
      ['Widening, boxing, varargs', 'Look for ordinary fixed-arity applicability first, then boxing, then variable-arity invocation. Among eligible candidates, compare specificity.'],
    ]],
    ['Construction and contracts', [
      ['super(...) / this(...)', 'Java 17 constructors delegate to a superclass or another constructor. The compiler supplies a default constructor only when none is declared.'],
      ['final / abstract / interface', 'A final reference can point to a mutable object. Abstract classes can have constructors. Unrelated default-method conflicts require resolution.'],
      ['Override rules', 'Visibility cannot narrow. A reference return can be covariant. Checked exceptions can be narrowed or omitted.'],
    ]],
    ['Equality, collections and exceptions', [
      ['== / equals / hashCode', 'Reference == checks identity. equals can compare values. Equal keys must hash alike, and hash-relevant state must remain stable in the map.'],
      ['List<? extends T> / List<? super T>', 'Read from an extends producer and write T to a super consumer. List<Integer> does not extend List<Number>.'],
      ['Arrays and unboxing', 'Covariant arrays can fail at runtime when the actual element type is narrower. Unboxing a null wrapper throws NullPointerException.'],
      ['try-with-resources', 'Close in reverse order. A body exception stays primary if closing also throws.'],
    ]],
  ],
  python: [
    ['Objects and class state', [
      ['is vs ==', 'Identity and value equality answer separate questions. Use is None for the singleton check. Assignment binds a name and does not copy an object.'],
      ['Class vs instance attributes', 'Reads can fall back to the class. Ordinary assignment sets an instance attribute. Mutating a shared class list can affect all readers.'],
      ['__new__ / __init__', 'Creation happens before initialization. __init__ must return None. A subclass initializer calls the base initializer explicitly when needed.'],
      ['Mutable defaults', 'Function defaults are evaluated at definition time. Use None plus a fresh value in the body, or field(default_factory=list) in a dataclass.'],
    ]],
    ['Methods, inheritance and lookup', [
      ['self / cls / staticmethod', 'Instance access binds self for ordinary methods. classmethod binds cls. staticmethod has no automatic receiver.'],
      ['super() and MRO', 'Continue searching after the defining class in the receiver’s MRO. In a diamond, the next class can be a sibling.'],
      ['Descriptors and properties', 'Data descriptors outrank an instance dictionary. The instance can shadow non-data descriptors. __getattr__ handles missing access.'],
      ['__name and __slots__', 'Name mangling avoids accidental subclass collisions. Slots constrain attributes when the instance has no dictionary.'],
    ]],
    ['Contracts and protocols', [
      ['__eq__ / __hash__', 'Equal hashable values must have matching hashes. Defining equality without an explicit hash usually makes instances unhashable. Use NotImplemented for unsupported comparisons.'],
      ['Frozen and shallow', 'Frozen dataclasses prevent ordinary field rebinding. A list in a frozen field can still mutate. Shallow copies share nested references.'],
      ['__iter__ / __next__ / __exit__', 'An iterator yields until StopIteration. A truthy context manager exit can suppress an exception from the with body.'],
    ]],
  ],
}

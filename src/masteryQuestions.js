const scenarios = [
  [
    [
      "What happens if Parent defines Child inside its own body and renders <Child /> after every update?",
      "",
      1,
      "Child state always persists|Child can remount each time Parent renders|Only the DOM node type matters",
      "A new function object is a different component type. React replaces the previous child subtree.",
      "Move the definition to module scope and pass data through props."
    ],
    [
      "What displays here?",
      "const count = 0\nreturn <div>{count && <Badge />}</div>",
      2,
      "Badge|Nothing|0",
      "JavaScript && returns its first falsy operand. React renders numeric zero as text.",
      "Use count > 0 && … to produce a boolean left operand."
    ]
  ],
  [
    [
      "The input shows A. You type B after it. What does this handler log?",
      "onChange={e => {\n  setName(e.target.value)\n  console.log(name, e.target.value)\n}}",
      0,
      "A, AB|AB, AB|A, A",
      "name is the current render snapshot. The input event exposes the newly edited value.",
      "Read e.target.value for immediate work, then render the greeting from state."
    ],
    [
      "Which change lets two sibling inputs always mirror each other?",
      "",
      2,
      "Initialize both local states from the same prop|Copy a ref into each input|Store one value in their parent and pass value plus callback",
      "Sharing an initial value does not share later changes. Both children need one owner.",
      "Independent drafts can stay local when synchronization is only needed on submit."
    ]
  ],
  [
    [
      "Starting at 0, what is the new state after this single click?",
      "setCount(count + 5)\nsetCount(n => n * 2)\nsetCount(count + 1)",
      1,
      "11|1|10",
      "The queue sets 5, transforms it to 10, then replaces it with 1 computed from the old count.",
      "Remove the final replacement and the result is 10."
    ],
    [
      "How do you store a function doWork itself as the next state?",
      "",
      2,
      "setFn(doWork)|setFn(doWork())|setFn(() => doWork)",
      "React treats a function passed directly to the setter as an updater.",
      "The same distinction applies to a lazy useState initializer."
    ]
  ],
  [
    [
      "Rows use their array indexes as keys. What happens to the first row’s draft if rows are reversed?",
      "",
      0,
      "It follows the first position|It follows the item ID automatically|It always resets",
      "With index keys and the same component type, React sees the same identities at those positions.",
      "Give rows stable item keys to make the draft follow its item."
    ],
    [
      "Does switching these branches necessarily reset Form state?",
      "return active ? <Form mode=\"edit\" /> : <Form mode=\"view\" />",
      1,
      "Yes, every ternary resets state|No, it is the same type at the same position|Yes, changing any prop resets state",
      "React matches the rendered tree, independent of which source branch produced that position.",
      "Give each mode a different key to ask for a reset."
    ]
  ],
  [
    [
      "Which update preserves a previous snapshot of a nested object?",
      "const [user, setUser] = useState({ profile: { name: \"A\" }, id: 1 })",
      1,
      "user.profile.name = \"B\"; setUser({ ...user })|setUser(u => ({ ...u, profile: { ...u.profile, name: \"B\" } }))|setUser({ profile: { name: \"B\" } })",
      "Copy the changed nested object and its containing object. Preserve other fields.",
      "For deeply nested data consider a flatter shape or a library that produces immutable updates."
    ],
    [
      "When should a filtered list be separate state?",
      "",
      2,
      "Whenever filter runs|Whenever the result is an array|When the result has independent meaning or a separate lifetime",
      "A value that is always calculated from existing data can be derived in render.",
      "An intentionally frozen snapshot of search results may need its own state."
    ]
  ],
  [
    [
      "What logs on mount A, then update to B, then unmount in production?",
      "useEffect(() => {\n  log(\"open \" + room)\n  return () => log(\"close \" + room)\n}, [room])",
      0,
      "open A, close A, open B, close B|open A, open B, close B|open A, close B, open B, close B",
      "Cleanup closes over the previous effect values. On dependency change cleanup runs before the replacement setup.",
      "Root Strict Mode can add an initial setup and cleanup in development."
    ],
    [
      "Why does this Effect rerun on unrelated commits?",
      "const options = { room }\nuseEffect(() => connect(options), [options])",
      2,
      "React deeply compares room|Effects ignore all dependencies|options is a fresh object each render",
      "Dependency comparison uses Object.is. New object identity changes even if room is stable. The example assumes connect returns cleanup.",
      "Create options inside setup and depend on room."
    ]
  ],
  [
    [
      "An interval created at count 0 uses this setup. After five ticks, what is count?",
      "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 100)\n  return () => clearInterval(id)\n}, [])",
      1,
      "5|1|0",
      "The interval closes over count = 0, so each tick requests 1.",
      "Use setCount(n => n + 1) to transform the latest pending state."
    ],
    [
      "Which call may be conditional inside a React component?",
      "",
      2,
      "useState|useEffect|use(resource)",
      "The React use API has a specific condition/loop exception. Ordinary Hooks require stable call order.",
      "use still belongs in a component or Hook and cannot be wrapped in try/catch."
    ]
  ],
  [
    [
      "Why can slow search A replace newer fast search B?",
      "",
      0,
      "Promise completion can be out of request order|React always commits search alphabetically|A setter delays until both requests finish",
      "Each async continuation can enqueue a result independently. Last resolution is not necessarily the latest intent.",
      "Use a per-request cleanup guard or cancellation. A supported loader or query library can manage this."
    ],
    [
      "What is wrong with passing an async setup function to useEffect?",
      "useEffect(async () => { await load() }, [])",
      1,
      "await forces a render loop|Setup returns a Promise where React expects cleanup or nothing|Async functions cannot fetch",
      "An async function always returns a Promise. React expects the setup return value to have cleanup semantics.",
      "Call an inner async function and return cleanup synchronously."
    ]
  ],
  [
    [
      "Does changing ref.current schedule a render?",
      "",
      1,
      "Yes, if the value is a string|No|Yes, if the ref is attached to a node",
      "A ref is a mutable cell. A ref write alone does not notify React.",
      "Choose state if a value should drive visible output."
    ],
    [
      "A tooltip must measure itself and reposition before the user sees it. Which Hook is designed for this?",
      "",
      2,
      "useId|useEffectEvent|useLayoutEffect",
      "Layout Effects run after DOM changes and before repaint, making them suitable for layout measurement.",
      "If a pre-paint update is unnecessary, prefer a passive Effect or CSS."
    ]
  ],
  [
    [
      "Why did a memoized child render after its context provider changed?",
      "",
      0,
      "The child subscribes to context independently of props|memo permanently freezes context|memo compares context deeply",
      "memo can skip prop-driven work. Context subscriptions and local state can still update the child.",
      "Read context in a wrapper and pass the needed scalar to a memoized presentational child."
    ],
    [
      "Two components call useCounter(). One increments. What happens in the other?",
      "Assume useCounter only wraps an internal useState.",
      2,
      "Its counter increments too|Its state is reset|Its counter stays the same",
      "Hook calls occupy separate state positions in each component instance.",
      "A shared provider or store changes the ownership model."
    ]
  ],
  [
    [
      "Why can this memoized child rerender on every Parent update?",
      "return <MemoChild options={{ compact: true }} />",
      0,
      "The options object has new identity|memo skips only object props|JSX forces child state to reset",
      "Default memo uses Object.is per prop. The new options object fails the comparison.",
      "Pass compact as a boolean or stabilize options when profiling justifies it."
    ],
    [
      "A custom comparator ignores onSave. What can go wrong?",
      "",
      1,
      "The DOM must be remounted|Child can retain an older handler closure|React silently replaces onSave with null",
      "If rendering is skipped, the child may keep the old callback and its captured values.",
      "Compare function props as well as data, or remove the custom comparator."
    ]
  ],
  [
    [
      "Which state should stay urgent in a large filter UI?",
      "",
      2,
      "Only the filtered list|Both must use transitions|The controlled input value",
      "Immediate input feedback must track keystrokes. Results can lag with a deferred value or separate transitioned state.",
      "A deferred value can still compute several renders. It does not debounce network requests."
    ],
    [
      "When does a function passed to startTransition run?",
      "",
      0,
      "Immediately|After all urgent renders finish|Only after a timeout",
      "Calling startTransition marks eligible updates inside the callback. It invokes the callback immediately.",
      "A long synchronous loop inside that callback still blocks the JavaScript thread."
    ]
  ],
  [
    [
      "Will this activate a Suspense fallback?",
      "useEffect(() => { fetchData().then(setData) }, [])",
      1,
      "Yes, every pending Promise suspends|No, the fetch runs after commit|Yes, if the dependency array is empty",
      "Suspense responds to a supported suspension during rendering. This Effect requires explicit loading UI.",
      "A stable Promise read through use can suspend during render."
    ],
    [
      "A resource Promise read by use rejects. Which boundary handles the failure?",
      "",
      2,
      "Only the Suspense fallback|Neither boundary can handle it|A nearest eligible Error Boundary",
      "Suspense renders pending UI. A rejected resource throws an error during the read.",
      "Give the boundary an explicit reset path or reset its identity to retry."
    ]
  ],
  [
    [
      "What should happen to an optimistic rename when the Action fails and leaves base state unchanged?",
      "",
      0,
      "The confirmed name is shown again|It automatically retries forever|The optimistic name becomes permanent",
      "The optimistic overlay is temporary. When the Action finishes, the unchanged base name is shown.",
      "Show an error result so the reversal makes sense to the user."
    ],
    [
      "Where should a SubmitButton call useFormStatus?",
      "",
      1,
      "In the component creating a form below itself|In a child rendered inside the form|Anywhere under the root",
      "The Hook reads form status from an ancestor form.",
      "useActionState can provide a pending flag in the owning component."
    ]
  ],
  [
    [
      "What is wrong with this store getter?",
      "function getSnapshot() { return { count: store.count } }",
      2,
      "It must return a Promise|Only booleans are valid snapshots|It returns a new identity even when the store is unchanged",
      "React expects a cached snapshot until the underlying value changes.",
      "Return a primitive count or cache an immutable object by store version."
    ],
    [
      "What must getServerSnapshot provide to support hydration?",
      "",
      0,
      "Compatible initial data on server and hydrating client|A new random value on every render|The browser’s current DOM",
      "Hydration initially expects an equivalent snapshot. Transfer initial store data when needed.",
      "After hydration the client store can advance independently."
    ]
  ],
  [
    [
      "A timestamp differs between server and first client render. What is the robust fix?",
      "",
      1,
      "Suppress hydration warnings everywhere|Make initial output deterministic from shared inputs|Replace useState with useMemo",
      "Hydration expects matching output. Send a timestamp through props or render a stable placeholder then update on the client.",
      "A narrowly scoped suppression can be appropriate for an unavoidable mismatch, without fixing its cause."
    ],
    [
      "Which statement about Client Components is accurate?",
      "",
      2,
      "They can never produce server HTML|They all run Effects on the server|A framework may prerender them to HTML before hydration",
      "Client Component describes the module boundary and allowed interactive APIs. HTML prerendering is a different concern.",
      "Server Components can render Client Components, with suitable values passed across the boundary."
    ]
  ],
  [
    [
      "A portal button is placed in a sibling DOM node. Does its React parent onClick fire?",
      "Assume nothing stops propagation.",
      0,
      "Yes, event propagation follows React ancestry|No, portals disable bubbling|Only if both nodes share the same CSS class",
      "Portal placement changes DOM location, while React tracks the original owner tree.",
      "Move the portal higher in the React tree or stop propagation where appropriate."
    ],
    [
      "How do you stop a form submit from navigating while keeping bubbling?",
      "",
      1,
      "event.stopPropagation()|event.preventDefault()|return false",
      "The browser default submit action is separate from propagation.",
      "A click can keep its default behavior while a handler stops it from reaching ancestors."
    ]
  ],
  [
    [
      "What differs between class and Hook object state for this update?",
      "Current value: { x: 1, y: 2 }\nNew value passed to setter: { x: 3 }",
      2,
      "Both merge|Both replace|Class setState merges; Hook setter replaces",
      "With class setState the top-level y remains. A Hook setter receives the full next value.",
      "Neither automatically merges nested objects."
    ],
    [
      "Which error generally escapes a class Error Boundary?",
      "",
      0,
      "A throw in a normal click handler|A throw while rendering a child|A rejected Promise thrown while a child reads it in render",
      "Error Boundary recovery concerns React rendering and lifecycle work. Normal event handlers require their own error handling.",
      "React 19 async Transition Actions can route errors to boundaries under their own API semantics."
    ]
  ],
  [
    [
      "What is a strong integration test for stale response handling?",
      "",
      2,
      "Assert the Hook call count|Inspect raw React internals|Resolve request B before A and assert B stays visible",
      "The ordered responses reproduce the failure and the visible assertion expresses the user contract.",
      "A test that resolves requests in order can miss the race completely."
    ],
    [
      "A render log appears but the DOM did not change. What conclusion follows?",
      "",
      1,
      "The component definitely mounted|Rendering and committing are separate|React must have crashed",
      "React can produce identical host output, or begin render work that never commits. Development checks can also repeat renders.",
      "Check DOM behavior or an Effect when you specifically need evidence of a commit."
    ]
  ],
  [
    [
      "Where should a filter go if users must share it via copied links?",
      "",
      0,
      "URL search parameters|A module-level ref|A private child state only",
      "The URL provides addressability and navigation history.",
      "An unsaved draft can stay local while the submitted filter goes in the URL."
    ],
    [
      "After a successful server edit, what should a remote cache typically do?",
      "",
      2,
      "Clear all unrelated local state|Skip any reconciliation|Update or invalidate relevant cached records",
      "Remote data can be stale across consumers. A cache policy keeps views consistent after mutations.",
      "An optimistic patch also needs a rollback strategy and a plan for concurrent writes."
    ]
  ]
]

scenarios.push([
  ['Two tasks have the same title. Which value should the toggle action carry?', '', 1,
    'The displayed title|The stable ID|The position in the filtered list',
    'The stable ID identifies exactly one task regardless of filtering and duplicate text.',
    'A server or persistent store should provide IDs that remain stable across reloads.'],
  ['Why does checking the last open task show an empty list immediately?', '', 0,
    'The visible list is recalculated from updated state|The filter deletes completed tasks|An Effect clears the array',
    'Toggle changes done. Render filters out completed tasks without changing the underlying collection.',
    'A separate stored filtered list would need another update or could become stale.'],
])

// Additional scenarios combine rules from more than one lesson.
scenarios[2].push(["What is the pending state after these updates, starting at 3?","setCount(n => n + 2)\nsetCount(count * 2)\nsetCount(n => n - 4)",1,"6|2|0","The queue computes 5, replaces it with 6 from the original snapshot, then subtracts 4.","Changing the middle update to n => n * 2 yields 6."])
scenarios[3].push(["A keyed card moves from one parent list to another. Does its local draft automatically travel?","",1,"Yes, keys are global|No, the key identifies it only among siblings|Yes, if both lists use map","The two parent positions are different. React removes the old subtree and mounts the card under the new parent.","Keep the draft above both lists or in a store keyed by item ID."])
scenarios[5].push(["Why might you choose two Effects instead of one with [roomId, userId]?","One opens a room connection. The other records that this user viewed the room.",2,"Cleanup cannot appear in an Effect with two dependencies|React supports only one dependency per Effect|Independent processes have different reasons to rerun","Bundling processes makes a user change reconnect the room unnecessarily. Separate their dependencies and lifetimes.","If both external operations truly form one transaction, a single setup and cleanup may represent the process better."])
scenarios[5].push(["An Effect sets state on every run and reading it changes an Effect dependency. What follows?","useEffect(() => setValue({ ...value }), [value])",0,"Repeated Effect-driven updates|A single update since fields are equal|No rerender because the original object is unchanged","The new object changes identity, which changes the dependency and schedules the next Effect.","If this is just a derivation, remove the Effect and compute the value during render."])
scenarios[7].push(["A POST runs because a user clicked Save. Where should it usually start?","",2,"In render|In an Effect watching isSaving|In the submit event or form Action","The interaction is the cause. Use the handler or Action to preserve that intent and make ownership clear.","A read that follows the currently displayed query can be render-driven synchronization or a loader."])
scenarios[10].push(["An expensive memoized calculation captures currency, but currency is absent from dependencies. What is the risk?","const total = useMemo(() => convert(items, currency), [items])",1,"Every currency change forces recalculation|The cached total can be stale after currency changes|React rewrites currency to its previous value","The calculation reads currency. With stable items React can reuse the result computed with the old currency.","Include currency or remove memoization if the calculation is cheap."])
scenarios[11].push(["What can happen if the user types during a slow transitioned render?","",0,"React can interrupt lower-priority rendering to handle the input|React must always finish the transition first|The transition spawns a JavaScript worker","Interruptible rendering lets urgent work take precedence. Component rendering still runs on the JavaScript thread.","Synchronous work in an event handler cannot be interrupted by React."])
scenarios[12].push(["Where should you declare lazy(() => import(...)) to keep component state stable across parent renders?","",2,"Inside the parent render|In an Effect that updates a component ref|At module scope","The lazy wrapper is a component type. Recreating it inside a parent render can reset child state.","Suspense supplies the loading UI while the module is pending. Use an Error Boundary for a rejected load."])
scenarios[15].push(["Why is reading localStorage in JSX risky for SSR?","return <p>{localStorage.getItem(\"theme\")}</p>",1,"React stops accepting text nodes|It is browser-only and initial client output may also disagree with server markup|SSR automatically encrypts the result","Render a shared deterministic default or transfer the preference from a source both environments can read.","If a client Effect reads storage after hydration, the initial HTML can match before the theme updates."])
scenarios[18].push(["A test passes outside Strict Mode but mounting duplicates listeners under root Strict Mode. Where do you look first?","",2,"List key generation|CSS event bubbling|Whether cleanup removes the same listener that setup registered","The development setup–cleanup–setup cycle exposes incomplete cleanup. Remove the exact callback from the same target.","If Strict Mode is scoped away from the root, initial Effect re-runs can differ from the root case."])

export const questionBank = scenarios.map((group) => group.map(
  ([prompt, code, answer, options, why, edge]) => ({
    prompt, code, answer, options: options.split('|'), why, edge,
  }),
))

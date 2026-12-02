import { questionBank } from './masteryQuestions'
import { questionDetails } from './questionDetails'

const modules = [
  {
    "level": "Foundation",
    "title": "JSX, components and composition",
    "lab": "Composition",
    "goal": "Read UI as a function of inputs.",
    "tryIt": "Type a name, hide the greeting, then show it again. Predict where the name survives.",
    "result": "App owns the input state. Unmounting the greeting removes that child, while the parent keeps its state.",
    "notes": [
      "JSX braces evaluate expressions. Uppercase tags refer to components. Fragments group siblings without a DOM wrapper.",
      "Props can include JSX through children. Keep component definitions at module scope to preserve their identity.",
      "Render code computes what the UI should look like. Side effects belong to event handlers or Effects."
    ]
  },
  {
    "level": "Foundation",
    "title": "Props, events and controlled inputs",
    "lab": "Composition",
    "goal": "Trace who reads a value and who can change it.",
    "tryIt": "Type into Name and trace onChange → state → Greeting props.",
    "result": "The input displays React state. Its event sends the latest text into the next render.",
    "notes": [
      "Props are read-only snapshots. Put shared state in the closest common owner and pass callback props to children.",
      "Controlled text inputs use value plus onChange. Uncontrolled inputs use defaultValue and let the browser own the draft.",
      "Pass a handler with onClick={fn}. Wrap custom arguments in an arrow function."
    ]
  },
  {
    "level": "Foundation",
    "title": "State snapshots and update queues",
    "lab": "Queue",
    "goal": "Predict the result of mixed setters in one event.",
    "tryIt": "Reset, then try each button. Compare displayed state with the value the handler saw.",
    "result": "Replacement entries overwrite the accumulator. Functional updates transform it. The running handler keeps its original snapshot.",
    "notes": [
      "State setters request an update and return no Promise. An updater must be pure.",
      "Batched updates in a single event can share a render. Separate intentional clicks normally see the updated state.",
      "A function passed directly to a setter is treated as an updater. Wrap it if the function itself is the state."
    ]
  },
  {
    "level": "Foundation",
    "title": "Lists, keys and reconciliation",
    "lab": "Identity",
    "goal": "Explain where React preserves state when siblings move.",
    "tryIt": "Type into Asha’s field, reverse the rows, then repeat with index keys.",
    "result": "Stable keys move the draft with the item. Index keys keep drafts in the same positions. Switching key strategy remounts the lab rows.",
    "notes": [
      "React matches component identity using type and tree position, including sibling keys when present.",
      "Keys belong on the element returned by map. They need sibling uniqueness and stable item identity.",
      "Changing a key deliberately resets state. The key itself is reserved and is unavailable as a normal prop."
    ]
  },
  {
    "level": "Foundation",
    "title": "State structure and immutable updates",
    "lab": "Identity",
    "goal": "Choose a source of truth and avoid hidden mutation.",
    "tryIt": "Reverse the rows several times. Inspect how the array is copied before reverse.",
    "result": "reverse mutates its receiver. The lab reverses a fresh array so the prior snapshot stays intact.",
    "notes": [
      "Compute filtered results and totals during render. Store the information needed to derive them.",
      "Copy each changed level of a nested object. Spread copies just one level.",
      "Use a status such as idle, saving or failed to rule out impossible combinations of flags."
    ]
  },
  {
    "level": "Core Hooks",
    "title": "Effects, dependencies and cleanup",
    "lab": "Effects",
    "goal": "Trace setup and cleanup across commits.",
    "tryIt": "Mount the subscription, trigger an unrelated update, switch room, then unmount. Predict each log.",
    "result": "The previous Effect cleans up its captured room before the next setup. Root Strict Mode adds a development-only setup → cleanup → setup check.",
    "notes": [
      "With no array, setup follows every commit of the component. With [], setup follows mounting. With [room], setup also follows changed dependencies.",
      "Dependencies come from the reactive values read by the Effect. React compares entries with Object.is.",
      "Separate external synchronization from calculations and user-triggered actions. Cleanup should undo setup."
    ]
  },
  {
    "level": "Core Hooks",
    "title": "Closures, stale values and Hook order",
    "lab": "Queue",
    "goal": "Distinguish a closure snapshot from the latest pending update.",
    "tryIt": "Queue two updaters and compare the logged snapshot with the final value.",
    "result": "Each render creates a fresh closure. React passes the pending state into each updater when it processes the queue.",
    "notes": [
      "Ordinary Hooks must run in the same order at the top level of components or custom Hooks.",
      "A delayed callback retains its render snapshot. Use an updater when you only need to transform prior state.",
      "For a subscription that must read latest values without resubscribing, consider an Effect Event on React versions that support it. Its use belongs inside Effect logic."
    ]
  },
  {
    "level": "Core Hooks",
    "title": "Async Effects and out-of-order requests",
    "lab": "Race",
    "goal": "Protect a newer result from an older response.",
    "tryIt": "Disable the guard, click slow A, then fast B within a second. Reset and repeat with the guard on.",
    "result": "Without the guard A can overwrite B. With cleanup, each request captures its own ignore flag. The simulation leaves timers running to expose the ordering.",
    "notes": [
      "Effect setup returns cleanup or nothing. Put await inside an inner async function.",
      "AbortController can cancel supported work. An ignore flag can suppress stale results without cancelling the transport.",
      "A fetch can resolve with HTTP 404 or 500. Check response.ok and model loading, error, and success explicitly."
    ]
  },
  {
    "level": "Core Hooks",
    "title": "Refs, DOM access and useId",
    "lab": "SharedState",
    "goal": "Distinguish a persistent imperative value from rendered state.",
    "tryIt": "Click Increment ref and focus twice, then Capture ref value.",
    "result": "The DOM command runs immediately. The displayed snapshot changes when the capture update leads to an Effect reading the ref.",
    "notes": [
      "Refs retain mutable values without scheduling a render. Use event handlers or committed Effects to access DOM refs.",
      "useId is for stable accessibility relationships such as label and input. It is unsuitable for data-driven list keys.",
      "useLayoutEffect lets you measure before repaint, at the cost of blocking paint. useEffect is the default for subscriptions."
    ]
  },
  {
    "level": "Core Hooks",
    "title": "Reducers, Context and custom Hooks",
    "lab": "SharedState",
    "goal": "Trace a shared value through a provider and a memoized consumer.",
    "tryIt": "Click Change context and inspect the memoized consumer.",
    "result": "Dispatch computes the next theme. Context readers update when the nearest provider’s value changes.",
    "notes": [
      "Reducers are pure functions of previous state and action. Dispatch queues the action, keeping transition logic centralized.",
      "Context distributes a value. Context combined with a reducer can share state plus dispatch, while splitting providers can narrow subscriptions.",
      "A custom Hook shares logic. Each call owns independent state unless it connects to a shared source."
    ]
  },
  {
    "level": "Engineering",
    "title": "Memoization and referential equality",
    "lab": "Scheduling",
    "goal": "Choose optimizations based on measured work and stable identities.",
    "tryIt": "Filter the terms. Read the memoized Results component and follow which prop receives the deferred value.",
    "result": "memo can skip Results when its query stays equal. Once deferred query changes, Results must recompute.",
    "notes": [
      "memo compares props individually with Object.is by default. State and consumed context still update a memoized component.",
      "useMemo caches a calculation. useCallback caches a function identity. Correctness should survive cache eviction.",
      "A comparator that ignores a function prop can keep a stale closure. Compare its cost against rendering. Profile production-like builds."
    ]
  },
  {
    "level": "Engineering",
    "title": "Transitions and deferred rendering",
    "lab": "Scheduling",
    "goal": "Keep input responsive while lower priority work catches up.",
    "tryIt": "Type in the filter and switch tabs. The dataset is small, so pending states can be brief.",
    "result": "Input changes are urgent. Deferred results can temporarily lag. startTransition invokes its callback immediately and marks eligible updates as non-urgent.",
    "notes": [
      "Use transitions for non-urgent state you control and useDeferredValue for a value you receive or need to lag.",
      "A transition can be interrupted by urgent work. It does not make an expensive synchronous calculation cheaper.",
      "Keep controlled input updates urgent. For immediate state updates after await, wrap the setter in another startTransition when required by the API."
    ]
  },
  {
    "level": "Engineering",
    "title": "Suspense, lazy and Error Boundaries",
    "lab": "Boundaries",
    "goal": "Separate pending resources from failed ones.",
    "tryIt": "Load urgently, then after it resolves load in a transition. Finally simulate rejection.",
    "result": "The first pending render uses the fallback. A transition can retain revealed content. Rejected resource reads reach the Error Boundary.",
    "notes": [
      "Suspense responds to supported render-time reads such as lazy modules and stable Promises read with use.",
      "Fetching in an Effect does not activate Suspense. A fresh Promise on every render can keep a retry from settling.",
      "Error boundaries catch descendant render errors. Ordinary event handler errors and independent timer errors need their own handling."
    ]
  },
  {
    "level": "Engineering",
    "title": "React 19 Actions and optimistic updates",
    "lab": "Actions",
    "goal": "Trace pending feedback, confirmation and rollback.",
    "tryIt": "Submit a real name. Then type fail and submit again. Watch both name fields.",
    "result": "The optimistic name appears during the Action. A successful response updates the base value. A rejection result leaves the base value intact.",
    "notes": [
      "useActionState gives you action state, a dispatching action and a pending flag. Its reducer receives previous state first.",
      "useFormStatus reads the nearest parent form’s status from a descendant. A form function Action receives FormData.",
      "useOptimistic overlays a temporary result during an Action. The server remains authoritative. Treat validation errors as an explicit action result."
    ]
  },
  {
    "level": "Engineering",
    "title": "External stores and subscription consistency",
    "lab": "ExternalStore",
    "goal": "Read external values safely across rendering work.",
    "tryIt": "Update the store and compare both subscribers.",
    "result": "Both consumers read the same snapshot. Subscription callbacks tell React to read it again. The lab’s module store intentionally outlives experiment remounts.",
    "notes": [
      "useSyncExternalStore takes subscribe, getSnapshot, and optionally getServerSnapshot for server rendering.",
      "Return an immutable cached snapshot until the store changes. Returning a fresh object on every read can cause repeated rendering.",
      "Keep subscription identity stable when possible. For app-owned state, useState or useReducer is often simpler."
    ]
  },
  {
    "level": "Expert",
    "title": "SSR, hydration and Server Components",
    "lab": "Rendering",
    "goal": "Distinguish server HTML, hydration and server-only component execution.",
    "tryIt": "Change the name, click Generate HTML, then compare the HTML string with the separate client render.",
    "result": "The lab displays real renderToString output. In an SSR app, hydrateRoot attaches React to pre-existing HTML and expects the first client output to agree.",
    "notes": [
      "SSR produces HTML. Hydration makes existing HTML interactive. Server Components execute in a server environment and send a framework-managed representation.",
      "Client Components may still be prerendered to HTML. Effects run only on the client.",
      "Server Components require supporting framework or bundler integration. Client-boundary values must be serializable according to the framework’s React protocol."
    ]
  },
  {
    "level": "Expert",
    "title": "Portals, event propagation and accessibility",
    "lab": "Portals",
    "goal": "Distinguish DOM placement from React ancestry.",
    "tryIt": "Open the portal and click its child. Observe the React parent counter.",
    "result": "The button moves in the DOM, yet its React parent receives the event. Context follows the React tree too.",
    "notes": [
      "Use a portal to escape clipping or stacking contexts. It preserves React ancestry.",
      "A real modal needs focus management, keyboard support, accessible naming and an appropriate approach to background interaction.",
      "stopPropagation affects propagation. preventDefault affects the browser default action. They solve different problems."
    ]
  },
  {
    "level": "Expert",
    "title": "Class components and lifecycle migration",
    "lab": "Boundaries",
    "goal": "Read legacy React without forcing lifecycle logic into one Effect.",
    "tryIt": "Trigger rejection and inspect the LabBoundary class in the source.",
    "result": "getDerivedStateFromError changes what the boundary renders. componentDidCatch can report the error.",
    "notes": [
      "Class setState shallow-merges an object into state. Hook state setters replace their value.",
      "componentDidMount, componentDidUpdate, and componentWillUnmount can express synchronization. A Hook Effect groups setup with its own cleanup by concern.",
      "PureComponent shallowly compares props and state. An Error Boundary still commonly uses a class or a wrapper library."
    ]
  },
  {
    "level": "Expert",
    "title": "Testing behavior and debugging React",
    "lab": "Effects",
    "goal": "Turn a symptom into a reproducible check.",
    "tryIt": "Mount, switch, and unmount. Write the expected log mentally before comparing it with the trace.",
    "result": "A robust test checks externally visible behavior or resource cleanup under a controlled scenario. Include the Strict Mode setup cycle in your assumptions.",
    "notes": [
      "Test interactions using accessible labels and roles. Await async results and wrap direct React updates in act when needed.",
      "Mock at boundaries such as the network rather than replacing the component logic under test.",
      "To debug, reproduce the smallest case and identify whether it is a render snapshot, identity, timing, or external synchronization issue."
    ]
  },
  {
    "level": "Expert",
    "title": "Architecture, routing and server state",
    "lab": "Race",
    "goal": "Choose state ownership by lifetime, sharing and source of truth.",
    "tryIt": "Replay the race and identify which behavior would belong in a router loader or query cache for a real app.",
    "result": "A loader or cache can coordinate cancellation, deduplication, invalidation and routes. Local demo state remains useful for illustrating the race.",
    "notes": [
      "Route and shareable filters can live in the URL. Ephemeral inputs often belong in local state. Remote records benefit from a cache with explicit invalidation.",
      "Context, external stores, and URL state solve different distribution and persistence needs.",
      "A router, query cache, and SSR framework are ecosystem choices. Keep loading, empty, failure and retry behavior explicit."
    ]
  }
]

modules.push({
  level: 'Capstone',
  title: 'Task board integration lab',
  lab: 'Capstone',
  goal: 'Combine forms, callbacks, reducers, keys, refs, and derived data in one working application.',
  tryIt: 'Add two tasks with the same title. Switch to Open tasks and check one of them. Predict its visibility and the open count before each action.',
  result: 'The reducer targets a stable ID, so duplicate titles work. Checking a task removes it from the open view, while the underlying item remains in All tasks.',
  notes: [
    'The form owns a controlled draft. The reducer owns task transitions. The filter is separate because it describes the view.',
    'The open count and visible list derive from tasks. Changing the filter leaves task data intact.',
    'Generate IDs when creating items. A ref can track a local sequence without a render. A persistent or collaborative app needs durable IDs and server reconciliation.',
  ],
})

export const tracks = modules.map((module, index) => ({
  ...module,
  cases: questionBank[index].map((item, position) => ({ ...item, detail: questionDetails.mastery[index][position] })),
}))

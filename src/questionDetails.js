// Entries follow the order of the questions in each course data file.
export const questionDetails = {
  "beginner": [
    {
      "trace": "The browser already has the empty div with id root. JavaScript finds that div. React attaches its root there and adds the app’s DOM below it.",
      "trap": "The address bar is browser chrome. HTML IDs name elements inside a document."
    },
    {
      "trace": "createRoot prepares React to manage a specific container. The render call receives the element that should appear. The example passes a heading whose visible text is Hello, React!",
      "trap": "Creating the root alone supplies no element to display."
    },
    {
      "trace": "Defining Hello creates a JavaScript function. Including <Hello /> in the tree gives React a component element to evaluate. A standalone definition creates no heading in the DOM.",
      "trap": "Returning JSX inside a function does not execute the function."
    },
    {
      "trace": "Inside <h2>Hello, name!</h2>, name is part of a text child. Inside <h2>Hello, {name}!</h2>, JSX evaluates the expression and uses its result.",
      "trap": "Using a word that matches a variable name does not trigger interpolation by itself."
    },
    {
      "trace": "The parent creates a Greeting element with a name prop. React calls Greeting with those inputs. Two elements can therefore pass different names to the same component definition.",
      "trap": "Setting a fixed name inside Greeting would remove this flexibility."
    },
    {
      "trace": "When JavaScript encounters handleClick(), it calls the function immediately and evaluates to its return value. The expression handleClick evaluates to a function object React can call later.",
      "trap": "Writing a call as the value of onClick usually makes it run during render rather than on the click."
    },
    {
      "trace": "The first render receives 0. Clicking queues 1 through setCount. The next render receives 1 and returns a button with updated text.",
      "trap": "Changing an ordinary local variable does not schedule a React update and the next function call creates its own locals."
    },
    {
      "trace": "The closure begins with count = 0. It queues count = 1 and seen = 0. Only after processing those requests does React render the new pair of values.",
      "trap": "Do not read the setter as an assignment to the local const count."
    },
    {
      "trace": "After typing, the browser reports the new string in event.target.value. The handler forwards it to React. The next render uses that same new name in both the input value and the paragraph.",
      "trap": "Inside the handler, the existing name binding is still from the render that created it."
    },
    {
      "trace": "map invokes its callback for each item. If a third item is added, the callback produces a third li, and React has another element to display.",
      "trap": "The array controls the number of rows. A key marks identity rather than deciding how many rows render."
    },
    {
      "trace": "React commits the timer text, then the Effect registers a browser interval. The callback uses a functional updater. On unmount, cleanup clears the exact interval ID captured by setup.",
      "trap": "An interval in the render body could start again each time seconds changes and would have no matching cleanup."
    }
  ],
  "guided": [
    [
      {
        "trace": "Given props and state, the component computes a description of UI. React can call it again before any DOM changes. Event handlers or Effects handle work such as writes, timers, and subscriptions.",
        "trap": "Putting side effects in render can repeat them even when React never commits that render."
      },
      {
        "trace": "The build step transforms a tag such as <Welcome /> into a JavaScript expression that describes an element. React reads that description when it renders the tree.",
        "trap": "JSX syntax resembles HTML, but it is neither a styling framework nor a browser API."
      }
    ],
    [
      {
        "trace": "A lowercase tag such as button becomes a built-in host element. A capitalized tag such as Card refers to the JavaScript value in scope.",
        "trap": "Naming your function card and rendering <card /> makes React treat it as an element name."
      },
      {
        "trace": "A Fragment combines siblings into one JSX expression. React includes the Fragment’s children in the output without adding a wrapping div.",
        "trap": "Use a real element if the wrapper needs CSS layout, semantics, or a DOM ref."
      }
    ],
    [
      {
        "trace": "A parent might write <Greeting name=\"Asha\" />. React passes name to the child as part of its props for that render. The child reads it to compute output.",
        "trap": "To change what is passed, update the owner’s state or data. The child should not mutate the prop."
      },
      {
        "trace": "The parent supplies a callback, for example onChoose. The child calls onChoose(id) in response to an event, and the parent can update the state it owns.",
        "trap": "Calling an imported component or changing DOM manually does not update the parent’s React state."
      }
    ],
    [
      {
        "trace": "The first array position is the current state snapshot, initially 0. The second is the setter function. Array destructuring assigns local names to these return values.",
        "trap": "The setter requests work. It does not return a Promise that resolves to new state."
      },
      {
        "trace": "Suppose two updater functions are queued from count = 0. React feeds 0 into the first, then 1 into the next, producing 2.",
        "trap": "Two replacements computed as count + 1 in the same handler can both be 1."
      }
    ],
    [
      {
        "trace": "Pass value from state and use onChange to put the latest input text into state. Then React renders the controlled input from that updated source of truth.",
        "trap": "An id, CSS class, or form wrapper does not make an input controlled."
      },
      {
        "trace": "In a client-handled form, preventDefault stops the native submit navigation. Your handler can then validate data, update state, or submit it itself.",
        "trap": "stopPropagation would affect event bubbling rather than navigation. A native submit may be intentional in other forms."
      }
    ],
    [
      {
        "trace": "React uses the key among siblings to match the same logical row across renders. A stable ID lets a row’s state travel with that item during reorder.",
        "trap": "A key does not prevent all renders. Index keys can attach a row’s state to a different item when the order changes."
      },
      {
        "trace": "Derive the count by filtering tasks for done and reading the result length. Whenever tasks changes, the next render computes the matching count.",
        "trap": "A separate count must be updated everywhere tasks changes. A ref does not schedule an update for display."
      }
    ],
    [
      {
        "trace": "When a component needs to connect to an external service or timer, set it up in an Effect and use cleanup to undo it. A pure total can be calculated during render.",
        "trap": "A user-triggered POST usually belongs in the submit action, even though it is a side effect in the general sense."
      },
      {
        "trace": "An Effect established for room A cleans up A before setting up room B. On unmount the currently active setup cleans up again.",
        "trap": "In root development Strict Mode, an extra setup–cleanup cycle can test that this symmetry is correct."
      }
    ],
    [
      {
        "trace": "Writing ref.current changes a mutable field on the same ref. React has not been asked to calculate new UI, so a render is not scheduled by this write alone.",
        "trap": "Use state for an update that must be rendered. A ref can hold an interval ID or DOM node."
      },
      {
        "trace": "A Provider supplies a shared value to descendants that call useContext. Intermediate components can stop forwarding that same value through each layer.",
        "trap": "Context does not create writable state by itself or remove the need for Effects."
      }
    ],
    [
      {
        "trace": "Given the current state and a dispatched action, calculate and return the next state. React can invoke the reducer again to check purity or process queued updates.",
        "trap": "Side effects and in-place mutations make repeated calls unpredictable."
      },
      {
        "trace": "A custom Hook can call useState internally, but each caller gets its own state positions. Two calls to useToggle can therefore toggle independently.",
        "trap": "A shared Context provider or store can share actual values. The custom function alone shares implementation."
      }
    ],
    [
      {
        "trace": "useMemo takes a calculation and dependency list. On a render with equivalent dependencies, React can reuse the earlier calculated value instead of redoing the work.",
        "trap": "useCallback caches a function reference. React.memo can skip some prop-driven component renders."
      },
      {
        "trace": "Measure first. Memoization is useful when repeated expensive calculation or unstable prop identity creates a real cost, and dependencies are stable enough for reuse.",
        "trap": "A cache that is invalidated on every render can add work. Correct behavior should not depend on a performance cache."
      }
    ]
  ],
  "mastery": [
    [
      {
        "trace": "On the first render Parent creates function F1 and React mounts it. The next parent render creates F2 at the same JSX position. React compares the component types, sees F1 ≠ F2, and discards the old child state.",
        "trap": "Matching JSX spelling or matching the final HTML tag is insufficient. The function identity matters."
      },
      {
        "trace": "Evaluate the expression before considering React: 0 && anything evaluates to 0 without evaluating the right side. Number children are displayed as text.",
        "trap": "React skips booleans and nullish children. Zero is a number even though JavaScript treats it as falsy."
      }
    ],
    [
      {
        "trace": "The input before the event is A. The DOM event reports AB, so setName queues AB. The following log still reads the name binding from the render that installed this handler, alongside the fresh event value.",
        "trap": "A state setter is neither a synchronous assignment nor a Promise to await."
      },
      {
        "trace": "Choose one owner for the text. Both inputs receive that owner’s value. Either input’s callback updates the owner, so its next render supplies the same new value to both.",
        "trap": "Same initial props do not link separate state cells. Mutating refs does not schedule a render."
      }
    ],
    [
      {
        "trace": "Both count + expressions use 0, so the queued operations are replace with 5, multiply by 2, and replace with 1. Applying them in order gives 5 → 10 → 1.",
        "trap": "Do not evaluate the last count + 1 using the pending accumulator. Only the updater receives that accumulator."
      },
      {
        "trace": "The outer arrow is what React invokes as the updater. Its return value is the function object doWork, which becomes state without invoking doWork.",
        "trap": "Passing doWork directly would invoke it as an updater. Calling doWork() first would store its result."
      },
      {
        "trace": "With count = 3, the operations are add 2, replace with 6, then subtract 4. The pending values are 5 → 6 → 2.",
        "trap": "The middle expression captures 3. Reading it as an updater would instead double 5."
      }
    ],
    [
      {
        "trace": "Before reversal, key 0 is the first row and holds its draft. After reversal, key 0 is still the first row, now receiving the other item. React keeps the draft with that identity.",
        "trap": "Passing an item ID as an ordinary prop does not override an index key."
      },
      {
        "trace": "Compare the rendered trees: each branch puts a Form of the same type in the same slot. Only its mode prop changes. React can reuse the component and its state.",
        "trap": "A ternary is JavaScript syntax. It does not create a boundary or force a remount."
      },
      {
        "trace": "Keys are matched in the children of a particular parent. Removing the card from parent A unmounts it there, and inserting it under parent B mounts a new instance.",
        "trap": "A globally unique ID can identify your data, but the key does not transfer React state between parent lists."
      }
    ],
    [
      {
        "trace": "Read the previous user, create a new profile object with the updated name, and place that profile in a new user object. Unchanged fields can keep their references.",
        "trap": "Spreading only the outer object after mutating profile still changes the old snapshot’s nested object."
      },
      {
        "trace": "If results should always match items and filter, calculate them from those two inputs. When results should stay frozen until an explicit action, they represent independent information worth storing.",
        "trap": "The fact that a result is an array or takes work to compute is not a reason to duplicate it in state."
      }
    ],
    [
      {
        "trace": "Mount records open A. The update to B cleans up the setup that captured A, then runs setup with B. Unmount cleans up the last setup, which captured B.",
        "trap": "Cleanup belongs to its own setup and does not read the newest room by default."
      },
      {
        "trace": "Each render allocates a different object. React compares the options dependency by identity, so even an unrelated update makes this slot different.",
        "trap": "Identical object fields do not make references equal. Moving construction into the Effect can let it depend on room directly."
      },
      {
        "trace": "Trace a userId change with roomId fixed. A combined Effect tears down the room connection along with refreshing the viewing record. Separate Effects can update only the viewing record.",
        "trap": "Splitting by independent process is the reason. A dependency list can contain multiple values."
      },
      {
        "trace": "Setup creates a new object and schedules a render. The next value has a new reference, so the dependency changes. The Effect runs again and repeats the cycle.",
        "trap": "Equal property values are not enough to stop an identity-driven loop."
      }
    ],
    [
      {
        "trace": "The interval callback was created with count = 0. Every tick evaluates that same 0 + 1. The screen reaches 1 and subsequent ticks keep requesting 1.",
        "trap": "The number of callbacks is five. The number of distinct next state values is one."
      },
      {
        "trace": "An ordinary Hook call must keep the same ordering across render paths. React permits use(resource) to be called in a conditional or loop under its own rules.",
        "trap": "That exception does not extend to useState or useEffect. Do not try to catch a suspension by wrapping use in try/catch."
      }
    ],
    [
      {
        "trace": "Start A, then B. If B resolves first it makes the UI show B. When A resolves later its unguarded continuation makes the UI show A, although the user most recently asked for B.",
        "trap": "The Promise result that arrives last need not represent the most recent request."
      },
      {
        "trace": "React calls setup and interprets its return as a cleanup function or undefined. Async functions immediately return a Promise, even with no explicit return value.",
        "trap": "Place async work inside setup, catch its errors, and return cleanup from the outer synchronous function."
      },
      {
        "trace": "The POST is the consequence of a particular submit. Send it in that handler or action, using the data captured for that interaction.",
        "trap": "Linking a write to rendering can replay it for reasons unrelated to a new user submit."
      }
    ],
    [
      {
        "trace": "Changing current mutates the same ref object. React does not get a request to render. A separate update may render a view that observes a new value later.",
        "trap": "Use state for a value that must update the UI. A ref is useful for an imperative handle or a timer ID."
      },
      {
        "trace": "React commits the tooltip DOM so you can measure it. A layout Effect reads the dimensions and can request positioning before the browser paints the intermediate geometry.",
        "trap": "Passive Effects normally suit external synchronization. Use a layout Effect when the paint order actually matters."
      }
    ],
    [
      {
        "trace": "A memoized child can skip a parent-driven render based on its props. Reading Context subscribes it to the provider. A new provider value can update the consumer even with identical props.",
        "trap": "Memoization cannot freeze the values of subscriptions in the child."
      },
      {
        "trace": "Each component has its own Hook state slots. Calling the same function in two places reuses the implementation, so incrementing one slot changes only its owner.",
        "trap": "Use shared state through a common parent, provider or store to coordinate values."
      }
    ],
    [
      {
        "trace": "Every parent render evaluates the object literal again, producing a fresh reference. Default memo comparison sees a changed options prop and lets the child render.",
        "trap": "Shallow comparison checks the option object as a prop. It does not recursively test compact."
      },
      {
        "trace": "The original render passed a callback closing over original props or state. If the comparator ignores a changed callback, a skipped render can keep that older callback active.",
        "trap": "Everything the child observes, including callbacks, belongs in a custom equality decision."
      },
      {
        "trace": "With the same items identity, memo can reuse its cached total after only currency changes. The result can then display amounts calculated for the old currency.",
        "trap": "Performance caching does not discover omitted dependencies automatically."
      }
    ],
    [
      {
        "trace": "On a keystroke, give the text field the new value immediately. Expensive result rendering can use a deferred copy or transitioned state, so slow results need not delay typing.",
        "trap": "Transitioning the controlled input state itself makes its displayed value lag the typing."
      },
      {
        "trace": "Calling startTransition(action) immediately enters action. When action calls a setter, React can schedule that update with transition priority.",
        "trap": "The callback body is ordinary synchronous JavaScript until it yields. startTransition is not setTimeout."
      },
      {
        "trace": "Urgent input work can arrive as React is preparing lower-priority results. React can prioritize the urgent render, then resume or redo lower-priority work.",
        "trap": "This scheduling does not interrupt an arbitrary synchronous loop inside your own event handler."
      }
    ],
    [
      {
        "trace": "The component renders before its Effect starts. The Promise is created after commit and later calls a setter. During render, no supported read suspended.",
        "trap": "Putting a Suspense boundary around any useEffect fetch does not make it track that request."
      },
      {
        "trace": "A pending resource can suspend and show a loading fallback. When the promise rejects, reading it throws an error, so an eligible Error Boundary can display error UI.",
        "trap": "Suspense’s loading fallback does not itself explain or handle a failed request."
      },
      {
        "trace": "Declaring lazy at module scope creates a stable wrapper component type. React can keep it at the same child slot when a parent renders again.",
        "trap": "Creating the lazy wrapper inside the parent can introduce a new type and reset child state."
      }
    ],
    [
      {
        "trace": "Keep the confirmed server value as the base. The optimistic overlay previews the rename during the action. When the action fails without updating the base, the overlay clears and the confirmed name reappears.",
        "trap": "The overlay is not a durable commit. Show an error so users understand why the preview disappeared."
      },
      {
        "trace": "React finds the nearest ancestor form for useFormStatus. Put SubmitButton inside the form so its Hook can observe that ancestor’s pending submission.",
        "trap": "Calling it where the same component returns a descendant form does not put the Hook inside that form."
      }
    ],
    [
      {
        "trace": "React reads the snapshot again to check whether the store changed. Each call creates a different object even with identical count, so the result looks perpetually changed.",
        "trap": "A shallowly identical value is still a different reference. Return a primitive or cache an immutable snapshot."
      },
      {
        "trace": "Server rendering uses a snapshot to create HTML. The first hydrating render must use equivalent initial data so its React output matches that HTML.",
        "trap": "The browser store can read newer data afterward. Do not use random or per-environment initial values during hydration."
      }
    ],
    [
      {
        "trace": "If the server outputs one timestamp and the first client render calculates another, the text disagrees. Pass the same timestamp to both, or use a shared initial placeholder and update after hydration.",
        "trap": "Suppression can silence a narrowly unavoidable warning. It does not make the initial trees agree."
      },
      {
        "trace": "A framework can generate initial HTML for a Client Component. The browser then hydrates the interactive portion. Client Component describes which module and interactive features are available.",
        "trap": "Effects still run on the client. Client Component does not mean the server never produces HTML for it."
      },
      {
        "trace": "During server rendering, localStorage is unavailable. Even a typeof guard may choose different text in the browser’s first render, violating hydration expectations.",
        "trap": "Read browser storage after hydration or provide deterministic shared initial data."
      }
    ],
    [
      {
        "trace": "The portal mounts its DOM elsewhere, but its element stays under the same React ancestor. React dispatches the click through that ancestry unless propagation is stopped.",
        "trap": "DOM placement and React ownership are different relationships."
      },
      {
        "trace": "Cancel the browser’s submit action with preventDefault. The event can still continue to parent listeners.",
        "trap": "stopPropagation affects who receives the event, not whether the browser performs its default action."
      }
    ],
    [
      {
        "trace": "Starting from {x:1,y:2}, class setState({x:3}) produces {x:3,y:2}; a Hook setter given the same object produces {x:3}.",
        "trap": "Class object setState merges top-level keys only. Spread nested data explicitly when preserving it."
      },
      {
        "trace": "A click handler executes in response to an event outside the child render path. A boundary handles descendant rendering or lifecycle failures, not ordinary click handler throws.",
        "trap": "Handle expected event failures in the event or action. A rejected resource read during render is a different case."
      }
    ],
    [
      {
        "trace": "Start A then B with controllable requests. Resolve B, wait for its visible output, then resolve A. The assertion should still read B after A has completed.",
        "trap": "Checking only that B appeared once misses a later overwrite. Hook call counts do not express the user-visible behavior."
      },
      {
        "trace": "A component function can run while React computes output, yet the DOM may be unchanged or the render may never commit. The render log proves only that the function ran.",
        "trap": "Do not infer mounting or DOM mutations from a render log alone."
      },
      {
        "trace": "Setup registers a listener. The development cleanup must remove that same listener from the same target. The second setup should then leave exactly one listener.",
        "trap": "A fresh arrow passed to removeEventListener is a different function even if it has the same body."
      }
    ],
    [
      {
        "trace": "Put the applied filter into a query parameter. When another user opens the link, initialize the filter by reading that parameter.",
        "trap": "A local ref or child state is unavailable to the person opening the copied link."
      },
      {
        "trace": "Find the records or queries affected by the server mutation. Write the confirmed result into the cache or invalidate those queries so they can be refreshed.",
        "trap": "Clearing all unrelated local state wastes work and may delete unsaved UI state."
      }
    ],
    [
      {
        "trace": "Give each task a stable identifier and carry that ID in the toggle action. The reducer updates the matching ID no matter where filtering put the row.",
        "trap": "A title can be shared by multiple tasks. A visible index can change as filters or sorting change."
      },
      {
        "trace": "Toggle changes the task’s done flag in the reducer. The next render filters the new task array and finds zero open items, so it displays the empty message.",
        "trap": "The view filter does not delete tasks. Switch to All to see the completed item."
      }
    ]
  ],
  "systems": {
    "git": [
      [
        {
          "trace": "Before init there are only disk files. After init Git has metadata and an empty index. Stage a file and commit it to create the first saved snapshot.",
          "trap": "An empty repository is different from a repository containing an empty commit."
        },
        {
          "trace": "In a regular clone, look inside the top-level .git directory for refs, objects and repository configuration. A linked worktree can point elsewhere with a .git file.",
          "trap": "A remote is a separate repository. You can inspect local history with the network disconnected."
        }
      ],
      [
        {
          "trace": "Set HEAD=A, index=B, and disk=C. With --cached Git compares A to B, which previews the staged part of your change.",
          "trap": "Plain git diff compares B to C, the changes still on disk."
        },
        {
          "trace": "When you run add while the file says B, Git records B in the index. Edit the working file to C, then commit. The saved snapshot has B and the disk still has C.",
          "trap": "commit does not reread the newest disk version of an already staged file."
        }
      ],
      [
        {
          "trace": "HEAD normally points at main. Before the commit main points at A. The new commit B names A as its parent and main advances to B. HEAD still points at main.",
          "trap": "Another branch pointing at A remains where it was."
        },
        {
          "trace": "With main checked out, HEAD follows refs/heads/main. In detached mode it points directly to a particular commit. The main pointer stays where it was.",
          "trap": "Detached means no checked-out branch. It does not indicate repository corruption."
        }
      ],
      [
        {
          "trace": "If main points at A and the target points at descendant B, Git can move main directly from A to B. The existing path already captures both histories.",
          "trap": "A new two-parent merge commit is generally needed when both branches have diverged, or can be requested with --no-ff."
        },
        {
          "trace": "HEAD identifies feature before the merge. Git combines main into feature and updates feature on success. main still points where it did.",
          "trap": "Read git merge X as bringing X into the currently checked-out branch."
        }
      ],
      [
        {
          "trace": "Editing the file changes disk only. Stage the edited file with git add so Git replaces the unmerged index entries with one resolved version. Then continue the merge.",
          "trap": "Staging does not inspect the text for stray conflict marker lines. Read the file before staging."
        },
        {
          "trace": "An in-progress merge has merge metadata plus an index that may be conflicted. git merge --abort attempts to restore the state from before it started.",
          "trap": "Revert creates a new inverse commit for existing history. It is not an abort command."
        }
      ],
      [
        {
          "trace": "When the server moves from A to B, fetching updates your local origin/main to B. Your local main and checked-out files can remain at A until you integrate.",
          "trap": "Remote-tracking refs are stored locally. They are different from your editable local branches."
        },
        {
          "trace": "Suppose you and a teammate both started at A, then created L and R separately. Updating remote R to L would drop R from that branch because R is not an ancestor of L.",
          "trap": "Pushing more often or staging files cannot resolve divergent history. Fetch and inspect first."
        }
      ],
      [
        {
          "trace": "If B introduced a bad line on a shared branch, revert can create C that removes that change. Both B and C remain visible to collaborators.",
          "trap": "Reset moves a reference and can require rewriting published history. Reverting may still conflict."
        },
        {
          "trace": "Start with HEAD, index and disk all at B. Soft reset moves the branch back to A. Index and disk stay at B, so the A → B change is staged.",
          "trap": "Mixed reset changes the index too. Hard reset changes the worktree as well."
        }
      ],
      [
        {
          "trace": "If tracked notes.txt changed and scratch.txt is new, plain stash normally saves the tracked edit and leaves scratch.txt untracked. Add -u to include untracked files.",
          "trap": "Ignored files remain a separate category. Including those requires -a."
        },
        {
          "trace": "Git already has an index entry for the tracked path. An ignore rule filters eligible untracked paths, leaving that entry intact. Removing the index entry with git rm --cached keeps the working copy.",
          "trap": "The ignore rule does not erase old commits containing the file."
        }
      ],
      [
        {
          "trace": "A commit ID depends in part on its parent. If C is replayed on B in place of A, the rewritten commit C′ has a different parent and a new ID even if its patch is unchanged.",
          "trap": "A rebase that has nothing to replay need not create new commits."
        },
        {
          "trace": "Check out your target branch and cherry-pick the fix’s commit ID. Git applies that commit’s patch and generally records a new commit in your history.",
          "trap": "Merging combines branch histories. Cherry-picking can miss changes that the fix depends on."
        }
      ],
      [
        {
          "trace": "When HEAD moves in your clone, Git records that movement in its local reflog. Another clone has different movements and its own record.",
          "trap": "Fetching commits and refs does not copy another clone’s reflog."
        },
        {
          "trace": "After verifying the ID, git branch rescue <id> creates a ref at the recovered commit without switching branches or editing files. You can decide how to integrate from there.",
          "trap": "A hard reset also changes the index and working tree. Recovery can begin without that disruption."
        }
      ]
    ],
    "linux": [
      [
        {
          "trace": "Start in /home/learner and run cd projects. pwd then reports /home/learner/projects, because it reads the shell’s current location.",
          "trap": "The current directory may differ from the account’s home directory."
        },
        {
          "trace": "Given notes.txt and .profile, ordinary ls shows notes.txt. ls -a includes .profile and the special . and .. entries.",
          "trap": "A leading dot is a name convention, not a permission setting."
        }
      ],
      [
        {
          "trace": "Split /home/learner into components and remove the last component for one .. step. The result is /home.",
          "trap": "Only a second .. would reach the filesystem root from that starting directory."
        },
        {
          "trace": "cp notes.txt archive/ creates archive/notes.txt and leaves notes.txt in place. mv changes where the original path points or renames it.",
          "trap": "Path movement and content duplication are different operations."
        }
      ],
      [
        {
          "trace": "Given one ERROR line and one INFO line, grep -v ERROR keeps INFO because it inverts the usual matching decision.",
          "trap": "Use -n for line numbers. -v changes which lines qualify."
        },
        {
          "trace": "In basic regular expressions a dot typically matches one character. With -F, grep interprets the supplied pattern as literal text and finds a real period.",
          "trap": "The shell quotes preserve the argument. The -F flag changes how grep interprets it."
        }
      ],
      [
        {
          "trace": "If log.txt already contains one line, echo done >> log.txt appends another. A single > opens the file with truncation before the command writes.",
          "trap": "2> changes the destination of error output and also truncates its target by default."
        },
        {
          "trace": "For > out 2>&1, stdout first points to out and then stderr duplicates that destination. For 2>&1 > out, stderr copies the original stdout first, then stdout moves to out.",
          "trap": "Duplicating a descriptor copies its current destination. It does not create a link that follows later redirects."
        }
      ],
      [
        {
          "trace": "Read 640 as three independent digits. Owner 6 = 4+2 gives read and write. Group 4 gives read. Others 0 gives no bits.",
          "trap": "Only 1 supplies execute within a digit. There is no execute bit anywhere in 640."
        },
        {
          "trace": "Directory execute permits searching or traversing a known path, subject to permissions on every path component and the target. Read controls listing entries.",
          "trap": "Directory read by itself does not let you open known children. Creating entries generally needs write plus execute."
        }
      ],
      [
        {
          "trace": "With quotes, find sees the characters *.log and evaluates the pattern for each name it visits. Without quotes the shell can expand it to filenames in the starting directory before find begins.",
          "trap": "Quote the pattern, not the entire find command."
        },
        {
          "trace": "find . -type f visits entries and keeps regular files. Directories require -type d, and a symbolic link itself is a different type.",
          "trap": "A file named like a directory or ending in .txt is classified by filesystem type, not spelling."
        }
      ],
      [
        {
          "trace": "kill PID normally sends TERM. You can request another signal with a flag, such as -KILL or -HUP.",
          "trap": "The command name is not a promise of immediate termination. Delivery and what the process does next are separate."
        },
        {
          "trace": "TERM gives a process a chance to close files or save work if it handles the signal. KILL forces termination without running the process’s cleanup code.",
          "trap": "A process can ignore TERM. That does not make immediate escalation the default choice."
        }
      ],
      [
        {
          "trace": "The shell removes the single quotes but leaves the characters $HOME untouched. echo therefore receives a literal dollar sign followed by HOME.",
          "trap": "Double quotes still allow variable expansion while keeping the result grouped."
        },
        {
          "trace": "NAME=Alisha creates or updates a variable in the shell. An unexported variable stays out of the environment passed to children until you export it.",
          "trap": "If the name was already exported, assigning a fresh value normally preserves its export attribute."
        }
      ],
      [
        {
          "trace": "A symbolic link contains a pathname. Remove that pathname and the link object can remain, but its path no longer resolves.",
          "trap": "A hard link gives the same inode another name, so removing one name can leave the file reachable through another."
        },
        {
          "trace": "df reports filesystem capacity and available blocks. du walks files and directories to estimate the space those entries account for.",
          "trap": "df and du can reasonably differ, such as when a deleted file remains open by a process."
        }
      ],
      [
        {
          "trace": "The shell runs the left command and checks its exit status. A nonzero status short-circuits &&, leaving the right command unexecuted.",
          "trap": "stdout text does not determine success. A command can succeed while producing no output."
        },
        {
          "trace": "false exits with 1, and true exits with 0. Bash normally makes the pipeline’s status that of the last stage, so the answer is 0.",
          "trap": "With pipefail enabled the rightmost nonzero stage determines the overall failure."
        }
      ]
    ]
  },
  "gitExtra": [
    [
      {
        "trace": "After add, B belongs to the index. Editing C only touches disk. Plain diff compares the index against disk, so B is the old side and C the new side.",
        "trap": "A comes into the comparison when you ask for HEAD or compare staged changes."
      },
      {
        "trace": "HEAD names a commit that stores A. Passing it explicitly makes Git compare the tracked working copy C against A. The intermediate index content B is not one endpoint in this comparison.",
        "trap": "Plain git diff uses the index as its old side. --cached uses the index as its new side."
      },
      {
        "trace": "The path was absent in HEAD and now exists in the index, so Git reports A on the left. A later disk edit compared to the staged file gives M on the right.",
        "trap": "?? is for an untracked path that has not been added."
      },
      {
        "trace": "The -a option sweeps modifications and deletions of tracked files into the index. -m supplies the message. An untracked file is still outside that sweep.",
        "trap": "The shorthand does not mean git add -A."
      },
      {
        "trace": "Find the two parent edges of the merge commit. The first usually points to the prior current branch tip, while the second points to the merged-in tip in an ordinary two-parent merge.",
        "trap": "HEAD~2 follows the first-parent path twice. HEAD^2 chooses one parent edge."
      },
      {
        "trace": "For a fast-forward the current tip must lie on a path behind the target tip. Since each has a unique commit after the shared base, neither tip can simply advance to the other.",
        "trap": "A normal merge could create another commit. --ff-only explicitly refuses that outcome."
      },
      {
        "trace": "Git writes a new ref called feature with the same commit ID as main. The saved object and history can be shared by both names. Committing on one later moves only that branch.",
        "trap": "A branch does not duplicate a project directory or all existing commit objects."
      },
      {
        "trace": "UU means the index still records unmerged sides. Once the final text is correct, stage that file so the index records the resolution. Then finish the merge.",
        "trap": "Manual editing alone does not replace the index entries."
      },
      {
        "trace": "Fetch recorded the server’s tip at the time of the fetch. A later server commit changes the server branch, while your local origin/main stays where that fetch left it.",
        "trap": "Use another fetch to update the local record."
      },
      {
        "trace": "Git first downloads refs and objects, then integrates the selected history into the current branch. Depending on configuration or flags, that may fast-forward, merge, rebase, or refuse.",
        "trap": "Pull does not stage local edits or publish them to the remote."
      },
      {
        "trace": "The path remains present in the index because it is already tracked. Editing it still changes a tracked file. An ignore rule suppresses eligible untracked files only.",
        "trap": "Untracking a file needs an index change. Deleting or rewriting history is a separate operation."
      },
      {
        "trace": "Suppose HEAD is A, the index B, and disk C. git diff --cached shows A → B and git diff shows B → C. Together they expose both sides of the staging boundary.",
        "trap": "git diff HEAD alone shows the net A → C result and can hide B."
      }
    ],
    [
      {
        "trace": "The default source for a plain path restore is the index. Copy B from the index onto disk, leaving HEAD at A and the index at B.",
        "trap": "Using --staged would target the index instead of overwriting disk C."
      },
      {
        "trace": "Reset moves main from its tip B back to A. Mixed mode updates the index to A. Disk stays as B, so the difference appears as unstaged changes for paths still tracked.",
        "trap": "Soft keeps the old index. Hard also resets disk."
      },
      {
        "trace": "If a shared commit added a line, revert applies the inverse change as a new commit. The original commit and later shared commits remain in history.",
        "trap": "Resetting back would remove later history from the branch reference, which violates the premise."
      },
      {
        "trace": "Commit objects are content-addressed. Amend writes a replacement snapshot or metadata as a new commit object and moves the branch. The previous ID still identifies its original object while it remains available.",
        "trap": "Git does not update an existing commit object in place."
      },
      {
        "trace": "Apply copies the saved changes back into your working state while leaving the stash stored. Check stash list afterward to see the entry remain.",
        "trap": "Pop normally removes it after successful application. A conflicting pop keeps the entry."
      },
      {
        "trace": "Default stash saves tracked changes. -u adds ordinary untracked files such as a new scratch file to what it records.",
        "trap": "Ignored files are their own category. Adding them to the stash requires -a."
      },
      {
        "trace": "Rebase recreates commits on a new base. If the server still points to an original commit that is not an ancestor of the new tip, the update is non-fast-forward.",
        "trap": "Changing staged files cannot repair this branch-history relationship. Coordinate any replacement."
      },
      {
        "trace": "The operation recorded is cherry-pick. After editing and staging the resolution, --continue uses that saved state to finish applying the selected commit.",
        "trap": "Use the subcommand for the operation in progress. merge --continue continues a merge."
      },
      {
        "trace": "The squash step prepares the net changes in the working tree and index. A subsequent commit records them on the current branch with one parent in the ordinary case.",
        "trap": "The feature tip does not become a second parent, and feature itself is not rewritten."
      },
      {
        "trace": "A tag is an explicit name for an object. Committing while main is checked out advances main only. The release tag still points to its named object.",
        "trap": "Annotated and lightweight tags both remain at their targets unless updated explicitly."
      },
      {
        "trace": "git log main walks ancestors from the current branch tip. A reset can move that tip backward, leaving the later commit outside that walk. The HEAD reflog can still list the former value.",
        "trap": "Reflog is local and can expire. Once you find the commit, create a durable branch if needed."
      },
      {
        "trace": "While detached HEAD points to the new commit, create a branch name at HEAD. After you switch, that name still references and preserves your work.",
        "trap": "Fetch does not name a local detached commit. An ignore rule applies to file paths, not commit IDs."
      }
    ]
  ]
}

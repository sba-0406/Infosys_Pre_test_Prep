# React Mastery Lab

This folder is now a self-paced React course rather than a single finished app.
The learning loop is:

1. Read the mental model for one lesson.
2. Interact with its demo.
3. Study the trade-offs and exceptions.
4. Complete the build checkpoint in your own code.
5. Answer the quiz and mark the lesson complete.

## Start the course

```powershell
npm.cmd run dev
```

Open the Vite URL, then work through the lessons in order. Progress is saved in
your browser.

## Course structure

The dashboard in `src/App.jsx` is the course shell. Lessons live in
`src/courseData.js`, and interactive concept demos live in `src/LessonDemo.jsx`.

The path moves from components and JSX through props, state, forms, lists,
Effects, refs, Context, reducers, custom Hooks, and performance architecture.

## Files to keep

- `REACT_NOTES.md` — short notes from the first learning sessions.
- `REACT_INFOSYS_SP_CRASH_PACK.md` — exam-focused reading, Hooks reference, and practice questions.
- `src/courseData.js` — the structured curriculum and quizzes.
- `src/LessonDemo.jsx` — small interactive examples.
- `src/App.jsx` — the learning dashboard.

The goal is not just to memorize APIs. For each concept, learn what it does,
when it is appropriate, what trade-off it introduces, and what breaks when it
is misused.

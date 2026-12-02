# React Learning Notes

These notes summarize the React basics learned while building the hands-on app in this folder.

## What React Is

React is a JavaScript library for building web interfaces from reusable pieces called components.

The basic idea is:

1. Write a component.
2. Return the UI it should display.
3. React puts that UI on the page and updates it when the data changes.

## The React Entry Point

`index.html` contains the empty place where React will render:

```html
<div id="root"></div>
```

`src/main.jsx` connects React to that element:

```jsx
import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

The important part is:

```jsx
createRoot(document.getElementById('root')).render(<App />)
```

It means: find the element with the ID `root`, then render the `App` component inside it.

## Components

A component is a JavaScript function that returns JSX.

```jsx
function App() {
  return <h1>Hello, React!</h1>
}

export default App
```

Component names must start with an uppercase letter:

```jsx
function WelcomeMessage() {
  return <p>I am learning React by building.</p>
}
```

You can use a component like an HTML element:

```jsx
function App() {
  return (
    <main>
      <h1>My Learning List</h1>
      <WelcomeMessage />
    </main>
  )
}
```

## JSX

JSX looks like HTML, but it is written inside JavaScript.

```jsx
function App() {
  return (
    <main>
      <h1>My Learning List</h1>
      <p>I am learning React by building.</p>
    </main>
  )
}
```

When JSX has multiple elements, they need one parent element. A Fragment is a parent that does not add an extra HTML element:

```jsx
function App() {
  return (
    <>
      <header>Top section</header>
      <nav>Navigation links</nav>
      <main>
        <section>A grouped topic</section>
      </main>
      <footer>Bottom section</footer>
    </>
  )
}
```

The shorthand `<>...</>` is called a React Fragment.

## Semantic HTML

These are normal HTML elements that describe the purpose of content:

```html
<header>Top section</header>
<nav>Navigation links</nav>
<main>Main page content</main>
<section>A grouped topic</section>
<footer>Bottom section</footer>
```

`<main>` means the primary content of the page. It is usually used once per page. It does not automatically add styling.

Semantic HTML helps people understand the structure of a page and helps assistive technologies such as screen readers.

## Props

Props are values passed from a parent component to a child component.

```jsx
function WelcomeMessage({ name }) {
  return <p>Welcome, {name}!</p>
}

function App() {
  return (
    <main>
      <WelcomeMessage name="React learner" />
    </main>
  )
}
```

Here, `name="React learner"` is a prop. The component receives it through `{ name }` and displays it with `{name}`.

Props make components reusable:

```jsx
<WelcomeMessage name="Asha" />
<WelcomeMessage name="Sam" />
```

## Events

React event handlers let a component respond to user actions:

```jsx
function handleClick() {
  console.log('The button was clicked')
}

<button onClick={handleClick}>Click me</button>
```

Pass the function itself to `onClick`. Do not call it immediately:

```jsx
// Correct: runs when clicked
onClick={handleClick}

// Incorrect: runs while rendering
onClick={handleClick()}
```

To pass your own arguments, use an arrow function:

```jsx
function handleClick(amount) {
  console.log(amount)
}

<button onClick={() => handleClick(5)}>Add 5</button>
```

## State With useState

State is a component's memory. Updating state causes React to render the component again.

```jsx
import React, { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount((currentCount) => currentCount + 1)
  }

  return (
    <>
      <p>You clicked {count} times.</p>
      <button onClick={handleClick}>Click me</button>
    </>
  )
}
```

The two values from `useState` are:

- `count`: the current value.
- `setCount`: the function used to change it.

When the new value depends on the previous value, use the updater form:

```jsx
setCount((currentCount) => currentCount + 1)
```

State setters are not Promises. Do not use `.then()` on them.

## Controlled Inputs

An input can be controlled by React state:

```jsx
const [name, setName] = useState('')

<input
  value={name}
  onChange={(event) => setName(event.target.value)}
  placeholder="Enter your name"
/>

<p>Hello, {name}!</p>
```

The input displays `name`, and `onChange` updates `name` whenever the user types.

## State Updates Are Scheduled

This can use the previous value:

```jsx
setName(event.target.value)
greeting(name)
```

But `greeting(name)` may receive the old `name`, because React has not applied the new state during that same event handler. This is why a greeting can appear one character behind.

Usually, render from state instead:

```jsx
{name ? <p>Hello, {name}!</p> : <p>Please enter your name.</p>}
```

If the newest input value is needed immediately, store it in a local variable first:

```jsx
const newName = event.target.value
setName(newName)
```

## Conditional Rendering

Use JavaScript conditions to decide what React displays.

```jsx
const [showMessage, setShowMessage] = useState(true)

function toggleMessage() {
  setShowMessage((currentValue) => !currentValue)
}

{showMessage && <p>This message can be shown or hidden.</p>}
```

The `&&` expression means: render the paragraph only when `showMessage` is true.

For either/or content, use a ternary:

```jsx
{name ? <p>Hello, {name}!</p> : <p>Please enter your name.</p>}
```

## Let React Update the Page

Avoid manually changing React-managed elements with:

```jsx
document.getElementById('insertDiv').innerHTML = '<p>Hello!</p>'
```

React may overwrite that change during a later render. Store the message in state and render it with JSX instead:

```jsx
const [message, setMessage] = useState('')

setMessage('Hello!')

<div>{message}</div>
```

## The Main Ideas Still Ahead

The next concepts to learn are:

1. Rendering lists with `.map()`.
2. List keys.
3. Passing functions as props.
4. Forms and submitting data.

## Running This Project

From this folder, run:

```powershell
npm.cmd run dev
```

Then open the URL shown by Vite, usually `http://localhost:5173/`.

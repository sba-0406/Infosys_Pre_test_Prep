import React, { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import SystemsCourse from './SystemsCourse.jsx'
import './index.css'

const params = new URLSearchParams(window.location.search)
const course = params.get('course')
const systems = course === 'git' || course === 'linux'
const oop = course === 'java' || course === 'python'
const OopCourse = lazy(() => import('./OopCourse'))
const Revision = lazy(() => import('./Revision'))
if (systems) document.title = course === 'git' ? 'Git Lab' : 'Linux Lab'
if (oop) document.title = course === 'java' ? 'Java OOP Lab' : 'Python OOP Lab'
if (course === 'revision') document.title = 'Final MCQ and Cheatsheets'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {course === 'revision' ? <Suspense fallback={<p role="status">Loading revision…</p>}>
      <Revision initialSubject={params.get('subject')} initialView={params.get('view')} />
    </Suspense> : oop ? <Suspense fallback={<p role="status">Loading OOP course…</p>}>
      <OopCourse initialCourse={course} />
    </Suspense> : systems ? <SystemsCourse initialCourse={course} /> : <App />}
  </StrictMode>,
)

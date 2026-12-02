import { firstLessons } from './firstLessons'
import { lessons } from './courseData'
import { tracks } from './masteryData'
import { courses } from './systemsData'
import { gitPracticeSets } from './gitPractice'
import { oopCourses } from './oopCourses'
import { questionDetails } from './questionDetails'
import crashPack from '../REACT_INFOSYS_SP_CRASH_PACK.md?raw'

const plain = (text) => text.replaceAll('`', '').trim()

export function crashPackQuestions(markdown) {
  const blocks = [...markdown.matchAll(/^### (\d+\. .+|Training Question \d+)\r?\n([\s\S]*?)(?=^#{2,3} |$(?![\s\S]))/gm)]
  return blocks.map(([, title, body], index) => {
    const code = [...body.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((match) => match[1].trim()).join('\n\n')
    const text = body.replace(/```[^\n]*\n[\s\S]*?```/g, '')
    const options = [...text.matchAll(/^([A-D])\. (.+)$/gm)].map((match) => plain(match[2]))
    const answer = text.match(/^\*\*Answer: ([A-D])\.\*\* (.+)$/m)
    const trace = text.match(/^\*\*Work it out:\*\* (.+)$/m)
    const training = title.startsWith('Training Question')
    const statement = text.trim().split(/^A\. /m)[0]
    return {
      id: 'crash-' + index,
      section: training ? 'Crash pack · training questions' : 'Crash pack · high-yield MCQs',
      prompt: plain(training ? statement : title.replace(/^\d+\. /, '')),
      code,
      options,
      answer: answer ? answer[1].charCodeAt(0) - 65 : -1,
      why: answer ? plain(answer[2]) : '',
      detail: trace ? { trace: plain(trace[1]) } : undefined,
    }
  })
}

function fromSection(subject, section, items, details) {
  return items.map((item, index) => ({
    ...item,
    id: subject + '-' + index,
    section,
    prompt: item.prompt ?? item.question,
    detail: details?.[index] ?? item.detail,
  }))
}

function systemsRevision(subject, name) {
  const course = courses[subject]
  const details = questionDetails.systems[subject]
  return {
    name,
    questions: [
      ...course.lessons.flatMap((lesson, index) =>
        fromSection(subject + '-lesson-' + index, lesson.title, [lesson.check, lesson.exam], details[index])),
      ...(subject === 'git' ? gitPracticeSets.flatMap((set, index) =>
        fromSection('git-mock-' + index, set.name, set.questions, questionDetails.gitExtra[index])) : []),
    ],
    sections: course.lessons.map((lesson) => ({
      title: lesson.title,
      rules: lesson.notes,
      example: lesson.steps[0].command,
    })),
  }
}

function oopRevision(subject) {
  const course = oopCourses[subject]
  return {
    name: course.name + ' OOP',
    questions: [
      ...course.lessons.flatMap((lesson, index) => fromSection(subject + '-lesson-' + index, lesson.title, lesson.practice)),
      ...course.exams.flatMap((exam, index) => fromSection(subject + '-mock-' + index, exam.name, exam.questions)),
    ],
    sections: course.lessons.map((lesson) => ({
      title: lesson.title,
      rules: [...lesson.rules, lesson.strategy],
    })),
  }
}

export const revisionSubjects = {
  react: {
    name: 'React',
    questions: [
      ...firstLessons.flatMap((lesson, index) => fromSection('react-start-' + index, 'Start from zero · ' + lesson.title,
        [lesson], [questionDetails.beginner[index]])),
      ...lessons.flatMap((lesson, index) => fromSection('react-guided-' + index, 'Guided · ' + lesson.title,
        lesson.quiz, questionDetails.guided[index])),
      ...tracks.flatMap((track, index) => fromSection('react-mastery-' + index, 'Mastery · ' + track.title, track.cases)),
      ...crashPackQuestions(crashPack),
    ],
    sections: [
      ...firstLessons.map((lesson) => ({
        title: 'Start from zero · ' + lesson.title,
        rules: [lesson.why],
      })),
      ...lessons.map((lesson) => ({
        title: 'Guided · ' + lesson.title,
        rules: lesson.learn,
      })),
      ...tracks.map((track) => ({ title: track.title, rules: track.notes })),
    ],
  },
  git: systemsRevision('git', 'Git'),
  linux: systemsRevision('linux', 'Linux & Bash'),
  java: oopRevision('java'),
  python: oopRevision('python'),
}

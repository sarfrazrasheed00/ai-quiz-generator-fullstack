import type { Question } from '../types/quiz'

export const sampleQuestions: Question[] = [
  {
    id: 1,
    type: 'mcq',
    question: 'Which keyword is used to define a function in Python?',
    options: ['function', 'def', 'func', 'define'],
    correctAnswer: 'def',
    explanation: 'The def keyword is used to define a function in Python.',
    marks: 1
  },
  {
    id: 2,
    type: 'true_false',
    question: 'Python is a dynamically typed programming language.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Python determines object types at runtime.',
    marks: 1
  },
  {
    id: 3,
    type: 'descriptive',
    question: 'Explain the difference between a list and a tuple in Python.',
    explanation: 'Lists are mutable, while tuples are immutable.',
    marks: 5
  }
]
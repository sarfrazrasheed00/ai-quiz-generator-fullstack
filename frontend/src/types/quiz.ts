export type QuizConfig = {
  topic: string
  difficulty: string
  questionType: string
  totalQuestions: number
  instructions: string
}

export type QuestionType = 'mcq' | 'true_false' | 'descriptive'

export type Question = {
  id: number
  type: QuestionType
  question: string
  options?: string[] | null
  correctAnswer?: string | null
  explanation: string
  marks: number
}

export type QuestionProps = {
  question: Question
  currentQuestionIndex: number
  totalQuestions: number
  selectedAnswer: string
  onAnswerChange: (questionId: number, answer: string) => void
}

export type QuizResult = {
  totalQuestions: number
  correctAnswers: number
  incorrectAnswers: number
  unansweredQuestions: number
  earnedMarks: number
  totalMarks: number
  percentage: number
}

export type QuizResponse = {
  questions: Question[]
}
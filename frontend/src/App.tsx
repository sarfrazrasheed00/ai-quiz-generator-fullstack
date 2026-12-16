import type {
  QuizConfig,
  QuizResult,
  Question,
  EvaluationResponse
} from './types/quiz'

import { generateQuiz, evaluateAnswer } from './services/api'

import { useState } from 'react'
import Header from './components/Header'
import QuizSettings from './components/QuizSettings'
import MCQQuestion from './components/MCQQuestion'
import TrueFalseQuestion from './components/TrueFalseQuestion'
import DescriptiveQuestion from './components/DescriptiveQuestion'
import QuizNavigation from './components/QuizNavigation'
import QuizResults from './components/QuizResults'
import AnswerReview from './components/AnswerReview'
import './App.css'

type Screen = 'settings' | 'quiz' | 'results'

function App() {
  const [screen, setScreen] = useState<Screen>('settings')

  const [quizConfig, setQuizConfig] = useState<QuizConfig>({
    topic: '',
    difficulty: 'beginner',
    questionType: 'mcq',
    totalQuestions: 5,
    instructions: '',
    mcqMarks: 1,
    trueFalseMarks: 1,
    descriptiveMarks: 5
  })

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  
  const [answers, setAnswers] = useState<Record<number, string>>({})
  
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  
  const [questions, setQuestions] = useState<Question[]>([])
  const currentQuestion = questions[currentQuestionIndex]

  const [isLoading, setIsLoading] = useState(false)

  const [error, setError] = useState('')

  const [evaluations, setEvaluations] = useState<
    Record<number, EvaluationResponse>
  >({})

  const [isEvaluating, setIsEvaluating] = useState(false)

  async function handleGenerateQuiz() {
    if (isLoading) return

    setIsLoading(true)
    setError('')

    try {
      const response = await generateQuiz(quizConfig)

      setQuestions(response.questions)
      setQuizResult(null)
      setAnswers({})
      setEvaluations({})
      setCurrentQuestionIndex(0)
      setScreen('quiz')

    } catch (error) {
      console.error(error)

      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )

    } finally {
      setIsLoading(false)
    }
  }

  async function handleSubmitQuiz() {
      if (isEvaluating) return

      setIsEvaluating(true)

      try {
        const descriptiveQuestions = questions.filter(
          (question) => question.type === 'descriptive'
        )

        const evaluationResults: Record<number, EvaluationResponse> = {}

        for (const question of descriptiveQuestions) {
          const userAnswer = answers[question.id]?.trim() ?? ''

          if (!userAnswer) continue

          const response = await evaluateAnswer({
            questionId: question.id,
            question: question.question,
            referenceAnswer: question.explanation,
            userAnswer: userAnswer,
            maxMarks: question.marks
          })

          evaluationResults[question.id] = response
        }

        setEvaluations(evaluationResults)

        const result = calculateScore(evaluationResults)

        setQuizResult(result)
        setScreen('results')

      } catch (error) {
        console.error(error)

        alert(
          error instanceof Error
            ? error.message
            : 'Failed to evaluate answers'
        )

      } finally {
        setIsEvaluating(false)
      }
    }

  function handleRestartQuiz() {
    setScreen('settings')
  }

  function handleNextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  function handlePreviousQuestion() {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  function handleAnswerChange(questionId: number, answer: string) {
    if (isEvaluating) return

    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer
    }))
  }

  function calculateScore(
  evaluationResults: Record<number, EvaluationResponse>
): QuizResult {

  let correctAnswers = 0
  let incorrectAnswers = 0
  let unansweredQuestions = 0

  let objectiveMarks = 0
  let objectiveTotalMarks = 0

  let descriptiveMarks = 0
  let descriptiveTotalMarks = 0

  questions.forEach((question) => {

    const userAnswer = answers[question.id]?.trim() ?? ''

    if (question.type === 'descriptive') {

      descriptiveTotalMarks += question.marks

      if (!userAnswer) {
        unansweredQuestions++
      } else {
        const evaluation = evaluationResults[question.id]

        descriptiveMarks += evaluation?.earnedMarks ?? 0
      }

    } else {

      objectiveTotalMarks += question.marks

      if (!userAnswer) {
        unansweredQuestions++
      } else if (answers[question.id] === question.correctAnswer) {
        correctAnswers++
        objectiveMarks += question.marks
      } else {
        incorrectAnswers++
      }

    }
  })

  const earnedMarks = objectiveMarks + descriptiveMarks
  const totalMarks = objectiveTotalMarks + descriptiveTotalMarks

  const percentage =
    totalMarks > 0 ? (earnedMarks / totalMarks) * 100 : 0

  return {
    totalQuestions: questions.length,
    correctAnswers,
    incorrectAnswers,
    unansweredQuestions,
    earnedMarks,
    totalMarks,
    percentage,
    objectiveMarks,
    objectiveTotalMarks,
    descriptiveMarks,
    descriptiveTotalMarks
  }
}

  return (
    <div className="app">
      <Header
        topic={screen !== 'settings' ? quizConfig.topic : undefined}
      />

      {screen === 'settings' && (
        <QuizSettings
          onGenerate={handleGenerateQuiz}
          quizConfig={quizConfig}
          setQuizConfig={setQuizConfig}
          isLoading={isLoading}
          error={error}
        />
      )}

      {screen === 'quiz' && currentQuestion && (
      <>
        {currentQuestion.type === 'mcq' && (
          <MCQQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
          />
        )}

        {currentQuestion.type === 'true_false' && (
          <TrueFalseQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
          />
        )}

        {currentQuestion.type === 'descriptive' && (
          <DescriptiveQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
          />
        )}

        <QuizNavigation
          onNext={handleNextQuestion}
          onPrevious={handlePreviousQuestion}
          onSubmit={handleSubmitQuiz}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          isEvaluating={isEvaluating}
        />
      </>
    )}

      {screen === 'results' && quizResult !== null && (
        <>
          <QuizResults
            result={quizResult}
            onRestart={handleRestartQuiz}
          />
          <AnswerReview
            questions={questions}
            answers={answers}
            evaluations={evaluations}
          />
        </>
      )}
    </div>
  )
}

export default App
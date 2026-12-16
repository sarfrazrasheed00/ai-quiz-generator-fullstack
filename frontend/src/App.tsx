import type { QuizConfig, QuizResult, Question } from './types/quiz'
import { generateQuiz } from './services/api'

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
    instructions: ''
  })

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  
  const [answers, setAnswers] = useState<Record<number, string>>({})
  
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  
  const [questions, setQuestions] = useState<Question[]>([])
  const currentQuestion = questions[currentQuestionIndex]

  const [isLoading, setIsLoading] = useState(false)

  const [error, setError] = useState('')

  async function handleGenerateQuiz() {
    if (isLoading) return

    setIsLoading(true)
    setError('')

    try {
      const response = await generateQuiz(quizConfig)

      setQuestions(response.questions)
      setQuizResult(null)
      setAnswers({})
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

  function handleSubmitQuiz() {
    const result = calculateScore()

    setQuizResult(result)
    setScreen('results')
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
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer
    }))
  }

  function calculateScore(): QuizResult {
    let correctAnswers = 0
    let incorrectAnswers = 0
    let unansweredQuestions = 0
    let earnedMarks = 0
    let totalMarks = 0

    const objectiveQuestions = questions.filter(
      (question) => question.type !== 'descriptive'
    )

    objectiveQuestions.forEach((question) => {
      totalMarks += question.marks

      const userAnswer = answers[question.id]

      if (!userAnswer) {
        unansweredQuestions++
      } else if (userAnswer === question.correctAnswer) {
        correctAnswers++
        earnedMarks += question.marks
      } else {
        incorrectAnswers++
      }
    })

    const percentage =
      totalMarks > 0 ? (earnedMarks / totalMarks) * 100 : 0

    return {
      totalQuestions: objectiveQuestions.length,
      correctAnswers,
      incorrectAnswers,
      unansweredQuestions,
      earnedMarks,
      totalMarks,
      percentage
    }
  }

  console.log(quizResult)

  return (
    <div className="app">
      <Header />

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
          />
        </>
      )}
    </div>
  )
}

export default App
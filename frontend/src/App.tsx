import type { QuizConfig } from './types/quiz'
import { sampleQuestions } from './data/sampleQuestions'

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

  const currentQuestion = sampleQuestions[currentQuestionIndex]

  const [answers, setAnswers] = useState<Record<number, string>>({})

  function handleGenerateQuiz() {
    console.log(quizConfig)
    setAnswers({})
    setCurrentQuestionIndex(0)
    setScreen('quiz')
  }

  function handleSubmitQuiz() {
    console.log(answers)
    setScreen('results')
  }

  function handleRestartQuiz() {
    setScreen('settings')
  }

  function handleNextQuestion() {
    if (currentQuestionIndex < sampleQuestions.length - 1) {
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

  return (
    <div className="app">
      <Header />

      {screen === 'settings' && (
        <QuizSettings
          onGenerate={handleGenerateQuiz}
          quizConfig={quizConfig}
          setQuizConfig={setQuizConfig}
        />
      )}

      {screen === 'quiz' && (
      <>
        {currentQuestion.type === 'mcq' && (
          <MCQQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={sampleQuestions.length}
            selectedAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
          />
        )}

        {currentQuestion.type === 'true_false' && (
          <TrueFalseQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={sampleQuestions.length}
            selectedAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
          />
        )}

        {currentQuestion.type === 'descriptive' && (
          <DescriptiveQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={sampleQuestions.length}
            selectedAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
          />
        )}

        <QuizNavigation
          onNext={handleNextQuestion}
          onPrevious={handlePreviousQuestion}
          onSubmit={handleSubmitQuiz}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={sampleQuestions.length}
        />
      </>
    )}

      {screen === 'results' && (
        <>
          <QuizResults onRestart={handleRestartQuiz} />
          <AnswerReview />
        </>
      )}
    </div>
  )
}

export default App
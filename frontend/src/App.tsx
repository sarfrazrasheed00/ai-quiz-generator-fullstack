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

  function handleGenerateQuiz() {
    console.log(quizConfig)
    setCurrentQuestionIndex(1)
    setScreen('quiz')
  }

  function handleSubmitQuiz() {
    setScreen('results')
  }

  function handleRestartQuiz() {
    setScreen('settings')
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
            <MCQQuestion question={currentQuestion} />
          )}

          {currentQuestion.type === 'true_false' && (
            <TrueFalseQuestion question={currentQuestion} />
          )}

          {currentQuestion.type === 'descriptive' && (
            <DescriptiveQuestion question={currentQuestion} />
          )}

          <QuizNavigation onSubmit={handleSubmitQuiz} />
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
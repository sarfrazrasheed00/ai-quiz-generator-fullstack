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

type QuizConfig = {
  topic: string
  difficulty: string
  questionType: string
  totalQuestions: number
  instructions: string
}

function App() {
  const [screen, setScreen] = useState<Screen>('settings')

  const [quizConfig, setQuizConfig] = useState<QuizConfig>({
    topic: '',
    difficulty: 'beginner',
    questionType: 'mcq',
    totalQuestions: 5,
    instructions: ''
  })

  function handleGenerateQuiz() {
    console.log(quizConfig)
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
          <MCQQuestion />
          <TrueFalseQuestion />
          <DescriptiveQuestion />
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